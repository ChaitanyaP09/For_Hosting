import React, { useEffect, useState } from 'react';
import logo from '../assets/logo.png';

const Preloader = () => {
  const [showPreloader, setShowPreloader] = useState(true);
  const [fadeInLogo, setFadeInLogo] = useState(false);

  useEffect(() => {
    // Start fade-in after a short delay to simulate smoothness
    const fadeInTimeout = setTimeout(() => {
      setFadeInLogo(true);
    }, 100); // small delay before starting fade-in

    // Hide preloader after 2s
    const hideTimeout = setTimeout(() => {
      setShowPreloader(false);
    }, 2000);

    return () => {
      clearTimeout(fadeInTimeout);
      clearTimeout(hideTimeout);
    };
  }, []);

  if (!showPreloader) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-t from-[#f8f3ec] to-[#e0c8ac]">
      <img
        src={logo}
        alt="Law Firm Logo"
        className={`w-72 h-36 transition-opacity duration-1000 ${fadeInLogo ? 'opacity-100' : 'opacity-0'}`}
      />
    </div>
  );
};

export default Preloader;
