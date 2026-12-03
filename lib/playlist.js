// Songs for the Music app ("W House"). Each one plays from YouTube through a hidden
// player, so only the site's own player shows. To add a song, add its YouTube video id
// (the part after "v=" or "youtu.be/"). The video has to allow embedding.
export const PLAYLIST = [
  { id: "Fn_bOEx44FU", title: "Soak Up The Sun (Surf Mesa Remix)", artist: "Sheryl Crow, Surf Mesa" },
  { id: "X5gXyT05HTE", title: "Fade (Grant Nelson Big Room Remix)", artist: "Solu Music, KimBlee" },
  { id: "JtpvDw3-xJo", title: "Still Sleepless", artist: "D.O.D, Carla Monroe" },
  { id: "yIBhAWJYF5k", title: "Comes and Goes", artist: "KETTAMA" },
  { id: "l9Q7GISatW0", title: "Clarity", artist: "Zedd, Foxes" },
  { id: "tTRVzla9jZw", title: "crystallized (Subtronics Remix)", artist: "John Summit, Subtronics, Inéz" },
  { id: "jsfaRHPdBG8", title: "I'm Not Alone (2009 Remaster)", artist: "Calvin Harris" },
  { id: "Bq7pZROD5Hg", title: "Afro In 95 (Needed U)", artist: "House 4 House" },
  { id: "1tErlZsor9A", title: "Sofia", artist: "vonce" },
  { id: "3S8X4hEs2l4", title: "Innerbloom (Radio Edit)", artist: "RÜFÜS DU SOL" },
  { id: "cl3b7dDBLpo", title: "Thinking About You", artist: "Calvin Harris, Ayah Marar" },
  { id: "iR2tIyj8_y8", title: "Flowers (Sunship Edit)", artist: "Sweet Female Attitude, Sunship" },
  { id: "TZ6P7sNtXIE", title: "Just The Way You Are (Full Intention Mix)", artist: "Milky, Full Intention" },
  { id: "qduZx7rhYlI", title: "Just Your Doll", artist: "Snow Strippers" },
  { id: "ywjYBs49rBo", title: "Love Somebody", artist: "cutback!" },
  { id: "ajUMhpotf8k", title: "Talk To You", artist: "ANOTR, 54 Ultra" },
  { id: "MqsQI2Di2xY", title: "Under Your Spell", artist: "Snow Strippers" },
  { id: "Oc5H8P6myac", title: "3am", artist: "Łaszewo" },
  { id: "Ko48B3zznwQ", title: "DON'T BELIEVE IT", artist: "John Summit, Absolutely" },
  { id: "7jtv0WqG89I", title: "Fancy Footwork", artist: "Chris Lorenzo, Chromeo" },
  { id: "EPVdGy9SBHI", title: "Afraid To Feel", artist: "LF SYSTEM" },
];

// the whole playlist on YouTube, for the "Open on YouTube" link
export const PLAYLIST_URL = `https://www.youtube.com/watch_videos?video_ids=${PLAYLIST.map((t) => t.id).join(",")}`;
