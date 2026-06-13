import { useEffect, useRef } from 'react';
import Hls from 'hls.js';
import useStore from '../../store/store';

const VideoPlayer = () => {
  const videoRef = useRef(null);
  const { activeChannel } = useStore();

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !activeChannel?.streamUrl) return;

    let hls;

    if (Hls.isSupported()) {
      hls = new Hls({ 
        enableWorker: true, 
        lowLatencyMode: true,
        debug: false
      });
      
      hls.loadSource(activeChannel.streamUrl);
      hls.attachMedia(video);
      
      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        video.play().catch((err) => console.log("Autoplay prevented:", err));
      });

      hls.on(Hls.Events.ERROR, (event, data) => {
        if (data.fatal) {
          console.error("HLS Fatal Error:", data);
          switch (data.type) {
            case Hls.ErrorTypes.NETWORK_ERROR:
              hls.startLoad();
              break;
            case Hls.ErrorTypes.MEDIA_ERROR:
              hls.recoverMediaError();
              break;
            default:
              hls.destroy();
              break;
          }
        }
      });
    }
    else if (video.canPlayType('application/vnd.apple.mpegurl')) {
      video.src = activeChannel.streamUrl;
      video.addEventListener('loadedmetadata', () => {
        video.play().catch((err) => console.log("Autoplay prevented:", err));
      });
    }

    return () => {
      if (hls) {
        hls.destroy();
      }
    };
  }, [activeChannel]);

  return (
    <div className="relative w-full aspect-video rounded-3xl overflow-hidden bg-black border border-white/10 shadow-2xl">
      <video 
        ref={videoRef} 
        className="w-full h-full object-cover" 
        controls 
        playsInline 
        muted
      />
      <div className="absolute top-4 left-4 bg-black/50 px-4 py-1 rounded-full backdrop-blur-md text-xs font-bold uppercase tracking-widest text-white">
        {activeChannel?.name || 'Select Channel'}
      </div>
    </div>
  );
};

export default VideoPlayer;