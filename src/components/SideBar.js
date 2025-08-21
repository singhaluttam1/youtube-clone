import React from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router';

const SideBar = () => {
  const isMenuOpen = useSelector((store) => store.app.isMenuOpen);
  if (!isMenuOpen) return null;

  return (
    <div className="p-5 shadow-lg w-25 bg-white h-full text-sm">
      {/* Explore Section */}
      <h1 className="font-bold pt-5">Explore</h1>
      <ul className="pl-2">
        <li className="py-1 hover:bg-gray-100 cursor-pointer">
          <Link to="/">Home</Link></li>
        <li className="py-1 hover:bg-gray-100 cursor-pointer">Trending</li>
        <li className="py-1 hover:bg-gray-100 cursor-pointer">Shorts</li>
        <li className="py-1 hover:bg-gray-100 cursor-pointer">Subscriptions</li>
      </ul>

      {/* Library Section */}
      <h1 className="font-bold pt-5">Library</h1>
      <ul className="pl-2">
        <li className="py-1 hover:bg-gray-100 cursor-pointer">History</li>
        <li className="py-1 hover:bg-gray-100 cursor-pointer">Watch Later</li>
        <li className="py-1 hover:bg-gray-100 cursor-pointer">Liked Videos</li>
        <li className="py-1 hover:bg-gray-100 cursor-pointer">Your Videos</li>
      </ul>

      {/* Categories Section */}
      <h1 className="font-bold pt-5">Categories</h1>
      <ul className="pl-2">
        <li className="py-1 hover:bg-gray-100 cursor-pointer">Music</li>
        <li className="py-1 hover:bg-gray-100 cursor-pointer">Gaming</li>
        <li className="py-1 hover:bg-gray-100 cursor-pointer">Live</li>
        <li className="py-1 hover:bg-gray-100 cursor-pointer">News</li>
      </ul>

      {/* More From YouTube */}
      <h1 className="font-bold pt-5">More from YouTube</h1>
      <ul className="pl-2">
        <li className="py-1 hover:bg-gray-100 cursor-pointer">YouTube Premium</li>
        <li className="py-1 hover:bg-gray-100 cursor-pointer">YouTube Music</li>
        <li className="py-1 hover:bg-gray-100 cursor-pointer">YouTube Kids</li>
      </ul>
    </div>
  );
};

export default SideBar;