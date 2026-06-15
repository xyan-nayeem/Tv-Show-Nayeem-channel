import { useEffect, Suspense, lazy, useRef } from 'react';
import { Helmet } from 'react-helmet';
import Lenis from 'lenis';
import VideoPlayer from '../components/player/VideoPlayer';
import useStore from '../store/store';
import { parseM3U } from '../utils/m3uParser';

const LazyChannelGrid = lazy(() => import('../components/grid/ChannelGrid'));

const Home = () => {
  const fileInputRef = useRef(null);
  const { setChannels, setActiveChannel } = useStore();

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smooth: true,
    });

    let rafId;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);
    
    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      const parsedChannels = parseM3U(e.target.result);
      if (parsedChannels?.length > 0) {
        setChannels(parsedChannels);
        setActiveChannel(parsedChannels[0]);
      } else {
        alert('Invalid or empty M3U file!');
      }
    };
    reader.readAsText(file);
    event.target.value = ''; 
  };

  return (
    <div className="relative min-h-screen bg-black text-white font-sans overflow-x-hidden selection:bg-indigo-500/30">
      <Helmet>
        <title>Xyan Nayeemm | Pro Live Streaming</title>
      </Helmet>
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-200 h-125 bg-indigo-600/20 rounded-full blur-[120px] pointer-events-none -z-10"></div>
      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-10">
        <header className="flex items-center justify-between py-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-linear-to-br from-indigo-500 to-cyan-400 rounded-xl flex items-center justify-center shadow-lg">
              <span className="font-black text-xl">N</span>
            </div>
            <h1 className="text-2xl font-extrabold tracking-tight">
              Nayeem<span className="text-transparent bg-clip-text bg-linear-to-r from-indigo-400 to-cyan-400">Sports</span>
            </h1>
          </div>
          <div className="text-lg font-semibold ">
            Welcome to Nayeem Sports!
          </div>
          <button onClick={() => fileInputRef.current.click()} className="px-6 py-2.5 text-sm font-bold bg-white/5 hover:bg-white/10 rounded-full transition-all border border-white/10">
            Load Custom M3U
          </button>
          <input type="file" accept=".m3u,.m3u8" ref={fileInputRef} className="hidden" onChange={handleFileUpload} />
        </header>
        <section>
          <VideoPlayer />
        </section>
        <section className="pb-24">
          <h2 className="text-3xl font-black mb-8">Live Channels</h2>
          <Suspense fallback={<div className="h-60 w-full animate-pulse bg-white/5 rounded-3xl" />}>
            <LazyChannelGrid />
          </Suspense>
        </section>
      </main>
    </div>
  );
};

export default Home;