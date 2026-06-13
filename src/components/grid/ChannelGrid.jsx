import { useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import useStore from '../../store/store';
import { fetchSportsChannels } from '../../api/sportsApi';

const ChannelGrid = () => {
  const { setActiveChannel, activeChannel, setChannels } = useStore();

  const { data: apiChannels, isLoading, isError } = useQuery({
    queryKey: ['sportsChannels'],
    queryFn: fetchSportsChannels,
    staleTime: 5 * 60 * 1000,
  });

  useEffect(() => {
    if (apiChannels && apiChannels.length > 0) {
      setChannels(apiChannels);
      if (!activeChannel) {
        setActiveChannel(apiChannels[0]);
      }
    }
  }, [apiChannels, setChannels, activeChannel, setActiveChannel]);

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 animate-pulse">
        {[...Array(8)].map((_, i) => (
          <div key={i} className="h-40 bg-white/5 border border-white/5 rounded-3xl"></div>
        ))}
      </div>
    );
  }

  if (isError) {
    return (
      <div className="w-full py-16 text-center border border-red-500/20 bg-red-500/5 rounded-3xl">
        <h3 className="text-xl font-bold text-red-400">Failed to load channels</h3>
        <p className="text-white/40 mt-2">Please check your connection and try again.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
      {apiChannels?.map((channel) => {
        const isActive = activeChannel?.id === channel.id;

        return (
          <button
            key={channel.id}
            onClick={() => {
              window.scrollTo({ top: 0, behavior: 'smooth' });
              setActiveChannel(channel);
            }}
            className={`
              relative flex flex-col justify-end p-6 h-40 rounded-3xl border transition-all duration-500 overflow-hidden text-left
              group cursor-pointer backdrop-blur-xl
              ${isActive 
                ? 'border-indigo-500/50 bg-indigo-500/10 shadow-[0_8px_32px_0_rgba(99,102,241,0.2)] scale-[1.02]' 
                : 'border-white/10 bg-white/5 hover:border-white/20 hover:bg-white/10'}`}>
            {/* glow effect */}
            <div className={`absolute inset-0 opacity-10 transition-opacity duration-500 group-hover:opacity-20 bg-linear-to-br ${channel.gradient || 'from-indigo-500 to-purple-600'}`}></div>
            {/* content */}
            <div className="relative z-10">
              <span className={`
                inline-block mb-2 text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full border transition-colors
                ${isActive 
                  ? 'bg-indigo-500/20 text-indigo-300 border-indigo-500/50' 
                  : 'bg-white/5 text-white/40 border-white/5 group-hover:border-white/10'}`}>
                {channel.category}
              </span>
              <h3 className="text-xl font-bold text-white leading-snug drop-shadow-md">
                {channel.name}
              </h3>
            </div>
            {/* active indicator */}
            {isActive && (
              <div className="absolute top-4 right-4">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-indigo-500"></span>
                </span>
              </div>
            )}
          </button>
        );
      })}
    </div>
  );
};

export default ChannelGrid;