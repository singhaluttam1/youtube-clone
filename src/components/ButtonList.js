import React, { useEffect, useRef, useState } from 'react';
import Button from './Button';
import { GrNext,GrPrevious } from 'react-icons/gr';

const ButtonList = () => {
  const scrollRef = useRef(null);

  const list = [
    "All", "Gaming", "Songs", "Movies", "Live", "Cricket", "News", "Cooking",
    "Technology", "Education", "Comedy", "Sports", "Travel", "Fashion",
    "Vlogs", "Motivation", "Health", "Science", "Finance", "DIY", "Photography"
  ];
   const[showLeftButton,setShowLeftButton]=useState(false)
   const[showRightButton,setShowRightButton]=useState(true)

  const handleScrollNext = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({
        left: 400, // scrolls 400px to the right
        behavior: 'smooth',
      });
    }
  };
  const handleScrollPrev=()=>{
    if(scrollRef.current){
      scrollRef.current.scrollBy({
        left:-400,
        behavior:'smooth'
      })
    }
  }

  const checkScrollPosition=()=>{
    if(scrollRef.current){
      const {scrollLeft,scrollWidth,clientWidth}=scrollRef.current
      setShowLeftButton(scrollLeft>0)
      setShowRightButton(scrollLeft<scrollWidth-clientWidth)
    }
  }
  useEffect(()=>{
    const currentRef=scrollRef.current;
    if(!currentRef) return
    currentRef.addEventListener('scroll',checkScrollPosition)
    checkScrollPosition()
    return()=>{
      currentRef.removeEventListener('scroll',checkScrollPosition)

    }
  },[])

  return (
    <div className="relative w-full">
      {/* Left Scroll Arrow */}
      
      {showLeftButton&&
      <div className="pointer-events-none absolute top-0 left-0 h-full w-24 bg-gradient-to-r from-white to-transparent flex items-center justify-start pr-2 z-10">
        <button
          onClick={handleScrollPrev}
          className="pointer-events-auto bg-white rounded-full p-2 shadow"
        >
          <GrPrevious size={20} />
        </button>
      </div>
      }
      {/* Scrollable container */}
      <div
        ref={scrollRef}
        className="flex overflow-x-scroll no-scrollbar space-x-4 px-4 py-2">
        {list.map((item, index) => (
          <Button key={index} name={item} />
        ))}
      </div>

      {/* Floating next arrow */}
      {showRightButton &&
      <div className="pointer-events-none absolute top-0 right-0 h-full w-24 bg-gradient-to-l from-white to-transparent flex items-center justify-end pr-2 z-10">
        <button
          onClick={handleScrollNext}
          className="pointer-events-auto bg-white rounded-full p-2 shadow"
        >
          <GrNext size={20} />
        </button>
      </div>
      }
    </div>
  );
};

export default ButtonList;