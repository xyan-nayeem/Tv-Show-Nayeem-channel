export const parseM3U = (m3uText) => {
  const lines = m3uText.split(/\r?\n/); 
  const channels = [];
  let currentChannel = null;

  lines.forEach(line => {
    line = line.trim();
    if (!line) return;

    if (line.startsWith('#EXTINF:')) {
      const nameMatch = line.match(/,(.+)$/);
      const logoMatch = line.match(/tvg-logo="([^"]+)"/);
      
      currentChannel = {
        id: Math.random().toString(36).substr(2, 9),
        name: nameMatch ? nameMatch[1].trim() : 'Unnamed Channel',
        category: 'Live TV',
        poster: logoMatch ? logoMatch[1] : 'https://via.placeholder.com/150',
        size: 'col-span-1 row-span-1',
      };
    } else if (line.startsWith('http') && currentChannel) {
      currentChannel.streamUrl = line;
      channels.push(currentChannel);
      currentChannel = null;
    }
  });

  return channels;
};