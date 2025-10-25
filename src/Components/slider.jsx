import React, { useState, useEffect } from "react";

function CustomCarousel({ children }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [slideDone, setSlideDone] = useState(true);
  const [timeID, setTimeID] = useState(null);

  useEffect(() => {
    if (slideDone) {
      setSlideDone(false);
      setTimeID(
        setTimeout(() => {
          slideNext();
          setSlideDone(true);
        }, 5000)
      );
    }
    return () => clearTimeout(timeID);
  }, [slideDone]);

  const slideNext = () => {
    setActiveIndex((val) => (val >= children.length - 1 ? 0 : val + 1));
  };

  const slidePrev = () => {
    setActiveIndex((val) => (val <= 0 ? children.length - 1 : val - 1));
  };

  const AutoPlayStop = () => {
    if (timeID > 0) {
      clearTimeout(timeID);
      setSlideDone(false);
    }
  };

  const AutoPlayStart = () => {
    if (!slideDone) setSlideDone(true);
  };

  return (
    <div
      className="relative w-full max-w-6xl mx-auto 
                 mt-[80px] sm:mt-[90px] md:mt-[100px] lg:mt-[110px] 
                 overflow-hidden rounded-xl shadow-lg bg-white"
      onMouseEnter={AutoPlayStop}
      onMouseLeave={AutoPlayStart}
    >
      <div
        className="flex transition-transform duration-1000 ease-in-out"
        style={{ transform: `translateX(-${activeIndex * 100}%)` }}
      >
        {children.map((item, index) => (
          <div key={index} className="min-w-full flex justify-center items-center">
            {React.cloneElement(item, {
              className: `${item.props.className || ""} h-[60%] object-contain`,
            })}
          </div>
        ))}
      </div>

      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex space-x-3">
        {children.map((_, index) => (
          <button
            key={index}
            className={`w-3 h-3 rounded-full border border-gray-400 transition-all duration-300 ${
              activeIndex === index ? "bg-yellow-500 scale-110" : "bg-gray-200"
            }`}
            onClick={(e) => {
              e.preventDefault();
              setActiveIndex(index);
            }}
          ></button>
        ))}
      </div>

      <button
        className="absolute left-3 top-1/2 -translate-y-1/2 
                   text-gray-700 bg-white/70 rounded-full shadow-md 
                   w-8 h-8 flex items-center justify-center 
                   hover:bg-yellow-400 hover:text-white transition"
        onClick={(e) => {
          e.preventDefault();
          slidePrev();
        }}
      >
        {"<"}
      </button>
      <button
        className="absolute right-3 top-1/2 -translate-y-1/2 
                   text-gray-700 bg-white/70 rounded-full shadow-md 
                   w-8 h-8 flex items-center justify-center 
                   hover:bg-yellow-400 hover:text-white transition"
        onClick={(e) => {
          e.preventDefault();
          slideNext();
        }}
      >
        {">"}
      </button>
    </div>
  );
}

export default CustomCarousel;
