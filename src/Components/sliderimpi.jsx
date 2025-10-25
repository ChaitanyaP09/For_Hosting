import React from "react";
import CustomCarousel from "./slider"; 

import img1 from "../assets/AI1.jpg";
import img2 from "../assets/2.jpg";
import img3 from "../assets/3.jpg";
import img4 from "../assets/4.jpg";

export default function SliderDemo() {
  return (
    <div id='home' className="w-full max-w-4xl mx-auto mt-10">
      <CustomCarousel>
        {[img1, img2, img3, img4].map((src, i) => (
          <img key={i} src={src} alt={`Slide ${i + 1}`} className="w-full h-[20vh] object-cover" />
        ))}
      </CustomCarousel>
    </div>
  );
}
