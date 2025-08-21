import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { closeMenu } from '../utils/appSlice';
import { useSearchParams, useLocation } from 'react-router-dom';
import { YOUTUBE_CHANNEL_API, YOUTUBE_VIDEO_API } from '../utils/constants';
import { GoBell } from "react-icons/go";
import { BiLike, BiDislike } from "react-icons/bi";
import { PiShareFat } from "react-icons/pi";
import { MdOutlineFileDownload } from "react-icons/md";
import { setChannel } from '../utils/channelSlice';
import CommentsContainer from './CommentsContainer';
import LiveChat from './LiveChat';


const WatchPage = () => {
  const [searchParams] = useSearchParams();
  const videoId = searchParams.get("v");

  const dispatch = useDispatch();
  const location = useLocation();
  const video = location.state?.video;
  const currentChannel = useSelector((store) => store.channel.currentChannel);

  useEffect(() => {
    dispatch(closeMenu());

    if (videoId) {
      getVideoAndChannelDetails(videoId);
    }
  }, [videoId]);

  const getVideoAndChannelDetails = async (videoId) => {
    try {
      const videoData = await fetch(`${YOUTUBE_VIDEO_API}&id=${videoId}`);
      const videoJson = await videoData.json();
      const video = videoJson?.items?.[0];
      const channelId = video?.snippet?.channelId;

      if (channelId) {
        const channelRes = await fetch(`${YOUTUBE_CHANNEL_API}&id=${channelId}`);
        const channelJson = await channelRes.json();
        dispatch(setChannel(channelJson?.items?.[0]));
      }
    } catch (err) {
      console.error("Failed to fetch video or channel data", err);
    }
  };

  return (
  <div className='flex flex-col lg:flex-row gap-6 p-6'>
    <div className="">
      {/* Video player */}
      <div className=" w-[1000px] h-[600px] mx-auto">
        <iframe
          className="w-full h-full rounded-lg shadow"
          src={`https://www.youtube.com/embed/${videoId}?autoplay=1&mute=0&rel=0&modestbranding=1&showinfo=0&enablejsapi=1`}
          title="YouTube video player"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      </div>

      {/* Video info section */}
      <div className="max-w-4xl mx-auto mt-4">
        <h1 className="text-xl font-bold">{video?.snippet?.title}</h1>

        {/* Channel info and actions */}
        <div className="flex flex-wrap items-center justify-between mt-4 gap-4">
          {currentChannel && (
            <div className="flex items-center gap-3">
              <img
                src={currentChannel.snippet?.thumbnails?.default?.url}
                alt="channel logo"
                className="h-12 w-12 rounded-full cursor-pointer"
              />
              <div className="cursor-pointer">
                <h2 className="text-md font-bold">{currentChannel.snippet?.title}</h2>
                <p className="text-sm text-gray-600">{currentChannel.snippet?.customUrl}</p>
              </div>
            </div>
          )}

          <div className="flex flex-wrap items-center gap-3">
            <button className="flex items-center px-4 py-2 rounded-full bg-black text-white hover:bg-gray-800">
              <GoBell className="mr-2" />
              <span>Subscribe</span>
            </button>

            <div className="flex items-center bg-gray-100 rounded-full overflow-hidden">
              <button className="flex items-center px-3 py-2 hover:bg-gray-200">
                <BiLike className="mr-1" />
                <span>Like</span>
              </button>
              <div className="w-[1px] h-5 bg-gray-400"></div>
              <button className="px-3 py-2 hover:bg-gray-200">
                <BiDislike />
              </button>
            </div>

            <button className="flex items-center px-4 py-2 bg-gray-100 rounded-full hover:bg-gray-200">
              <PiShareFat className="mr-2" />
              <span>Share</span>
            </button>

            <button className="flex items-center px-4 py-2 bg-gray-100 rounded-full hover:bg-gray-200">
              <MdOutlineFileDownload className="mr-2" />
              <span>Download</span>
            </button>
          </div>
        </div>
      </div>
            <CommentsContainer/>
    </div>
      <div className='w-full lg:w-[400px] max-h-[calc(100vh-100px)] sticky top-20 '>
       <LiveChat/>
          
      </div>
      </div>
  );
};

export default WatchPage;