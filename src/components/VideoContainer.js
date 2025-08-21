import React, { useEffect, useState } from 'react';
import { YOUTUBE_VIDEO_API, YOUTUBE_CHANNEL_API } from "../utils/constants";
import VideoCard, { AdVideoCard } from './VideoCard';
import { useNavigate } from 'react-router-dom';
import { setChannel } from '../utils/channelSlice';
import { useDispatch } from 'react-redux';
import Shimmer from './Shimmer';

const VideoContainer = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [videos, setVideos] = useState([]);

  const getVideos = async () => {
    try {
      const data = await fetch(YOUTUBE_VIDEO_API);
      const json = await data.json();
      setVideos(json.items || []);
    } catch (err) {
      console.error("Failed to fetch videos:", err);
    }
  };

  const handleVideoClick = async (video) => {
    const channelId = video?.snippet?.channelId;
    const videoId = typeof video.id === 'object' ? video.id.videoId : video.id;
    

    try {
      if (channelId) {
        const data = await fetch(`${YOUTUBE_CHANNEL_API}&id=${channelId}`);
        const json = await data.json();
        dispatch(setChannel(json?.items?.[0]));
      }
      navigate(`/watch?v=${videoId}`, { state: { video } });
    } catch (err) {
      console.error("Error fetching channel:", err);
    }
  };

  useEffect(() => {
    getVideos();
  }, []);

  return (
    <div className='flex flex-wrap gap-4 px-4 py-2'>
      {videos.length === 0 ? (
        <Shimmer/>
      ) : (
        videos.map((video, index) => {
          if (!video.snippet) return null;
          const isAd = index === 0;
          return (
            <div
              key={video.id.videoId || video.id}
              className='cursor-pointer'
              onClick={() => handleVideoClick(video)}
            >
              {isAd ? <AdVideoCard info={video} /> : <VideoCard info={video} />}
            </div>
          );
        })
      )}
    </div>
  );
};

export default VideoContainer;