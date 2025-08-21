// constants.js
const API_KEY = process.env.REACT_APP_YOUTUBE_API_KEY;
const REGION_CODE = process.env.REACT_APP_REGION_CODE;
const CHANNEL_ID = process.env.REACT_APP_CHANNEL_ID;

export const YOUTUBE_VIDEO_API = `https://youtube.googleapis.com/youtube/v3/videos?part=snippet,contentDetails,statistics&chart=mostPopular&maxResults=50&regionCode=${REGION_CODE}&key=${API_KEY}`;

export const YOUTUBE_CHANNEL_API = `https://www.googleapis.com/youtube/v3/channels?part=snippet&id=${CHANNEL_ID}&key=${API_KEY}`;

export const YOUTUBE_SEARCH_API = `https://www.googleapis.com/youtube/v3/search?part=snippet&maxResults=8&key=${API_KEY}&q=`;

export const LIVECHAT_COUNT = process.env.REACT_APP_LIVECHAT_COUNT || 20;

fetch(YOUTUBE_VIDEO_API)
  .then((res) => res.json())
  .then((data) => {
  })
  .catch((err) => {
    console.error("Error fetching video details:", err);
  });
