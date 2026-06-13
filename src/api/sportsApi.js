/**
 * src/api/sportsApi.js
 * লোকাল JSON ফাইল থেকে বাংলাদেশি চ্যানেল লোড করা
 */
import bdChannelsData from '../data/bdChannels.json';

export const fetchSportsChannels = async () => {
  try {
    // গ্রিড ডিজাইনের জন্য র্যান্ডম সাইজ ও গ্রেডিয়েন্টের তালিকা
    const sizes = [
      'col-span-1 row-span-1', 
      'md:col-span-2 row-span-1', 
      'col-span-1 row-span-2', 
      'md:col-span-2 row-span-2'
    ];
    
    const gradients = [
      'from-blue-900/50 to-slate-900/80', 
      'from-red-900/50 to-slate-900/80', 
      'from-emerald-900/50 to-slate-900/80', 
      'from-purple-900/50 to-slate-900/80',
      'from-orange-900/50 to-slate-900/80', 
      'from-indigo-900/50 to-slate-900/80'
    ];

    // JSON ডেটাগুলোকে আপনার গ্রিড ডিজাইনের ফরম্যাটে ম্যাপ করা হচ্ছে
    const sportsChannels = bdChannelsData.map((channel, index) => ({
      id: channel.id || `ch-${index}`,
      name: channel.name,
      category: channel.group || 'Live TV',
      
      // লোগো না থাকলে একটি ডিফল্ট ছবি দেখাবে
      poster: channel.logo && channel.logo.startsWith('http') 
        ? channel.logo 
        : 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&q=80&w=300', 
      
      streamUrl: channel.url,
      
      size: sizes[Math.floor(Math.random() * sizes.length)],
      gradient: gradients[Math.floor(Math.random() * gradients.length)]
    }));

    // ফেক ডিলে (Network Request সিমুলেট করার জন্য)
    await new Promise(resolve => setTimeout(resolve, 800));

    return sportsChannels;
  } catch (error) {
    console.error("Data Load Error:", error);
    throw error;
  }
};