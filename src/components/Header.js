import { useEffect, useState } from 'react';
import { GiHamburgerMenu } from "react-icons/gi";
import { FaRegUserCircle } from "react-icons/fa";
import { IoNotifications } from "react-icons/io5";
import { CiSearch } from "react-icons/ci";
import { useDispatch, useSelector } from 'react-redux';
import { toggleMenu } from '../utils/appSlice';
import { YOUTUBE_SEARCH_API } from '../utils/constants';
import { Link } from 'react-router-dom';
import { cacheResult } from '../utils/searchSlice';

const Header = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [results, setResults] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);

  const dispatch = useDispatch();
  const searchCache = useSelector((store) => store.search); // ✅ Access cached results

  useEffect(() => {
    const timer = setTimeout(() => {
      if (searchCache[searchQuery]) {
        setResults(searchCache[searchQuery]); // ✅ Use cached data
      } else {
        if (searchQuery.trim()) getSearchSuggestions();
      }
    }, 200);

    return () => {
      clearTimeout(timer);
    };
  }, [searchQuery]);

  const getSearchSuggestions = async () => {
    try {
      const data = await fetch(YOUTUBE_SEARCH_API + searchQuery);
      const json = await data.json();
      setResults(json.items || []);
      console.log(json);

      // ✅ Update cache in Redux
      dispatch(
        cacheResult({
          [searchQuery]: json.items || [],
        })
      );
    } catch (err) {
      console.error("Failed to fetch suggestions:", err);
    }
  };

  const toggleMenuHandler = () => {
    dispatch(toggleMenu());
  };

  return (
    <div className='sticky top-0 bg-white z-50 grid grid-flow-col shadow-lg p-1 m-1 h-14'>
      <div className='flex items-center col-span-1'>
        <GiHamburgerMenu
          className='h-8 w-6 mx-2 cursor-pointer hover:bg-gray-100 rounded-full p-1'
          onClick={toggleMenuHandler}
        />
        <a href="https://www.youtube.com/">
          <img
            src="https://1000logos.net/wp-content/uploads/2017/05/Youtube-Logo.png"
            alt="Youtube Logo"
            className='h-12 mx-2'
          />
        </a>
      </div>

      <div className="col-span-10 flex justify-center px-10 h-10">
        <div className="flex flex-col w-full max-w-2xl relative">
          <div className='flex w-full'>
            <input
              type="text"
              className="flex-1 border border-[#c6c6c6] rounded-l-full px-4 py-2 outline-none"
              placeholder="Search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setShowSuggestions(true)}
              onBlur={() => setTimeout(() => setShowSuggestions(false), 100)}
            />
            <button className="border border-[#c6c6c6] border-l-0 rounded-r-full px-4 py-2 bg-gray-100 hover:bg-gray-200">
              <CiSearch className="w-5 h-5" />
            </button>
          </div>

          {showSuggestions && results.length > 0 && (
            <div className='absolute top-full bg-white mt-1 border border-gray-200 max-h-96 py-2 px-5 w-full overflow-y-auto shadow-lg rounded-lg'>
              <ul>
                {results.map((item) => (
                  <li
                    className='px-4 py-2 hover:bg-gray-100 cursor-pointer'
                    key={item.id.videoId}
                  >
                    <Link
                      to={`/watch?v=${item.id.videoId}`}
                      className='flex p-2 gap-2 items-center'
                    >
                      <img
                        src={item.snippet?.thumbnails?.default?.url}
                        alt="thumb"
                        className='w-12 h-9 rounded'
                      />
                      <div>
                        <p>{item.snippet.title}</p>
                        <p>{item.snippet.channelTitle}</p>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

      <div className='flex col-span-1 items-center justify-end space-x-4 mr-4'>
        <IoNotifications className='h-6 w-6 cursor-pointer hover:bg-gray-100 rounded-full p-1' />
        <FaRegUserCircle className='h-6 w-6 cursor-pointer hover:bg-gray-100 rounded-full' />
      </div>
    </div>
  );
};

export default Header;