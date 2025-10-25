import React from 'react';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import { Link as ScrollLink } from 'react-scroll';
import { navigation } from '../data';

const Navbar = () => {
  const navigate = useNavigate();

  const handleNavClick = (item) => {
    if (window.location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        const section = document.getElementById(item.href);
        if (section) section.scrollIntoView({ behavior: 'smooth' });
      }, 500);
    }
  };

  return (
    <nav className='hidden lg:flex'>
      <ul className='lg:flex space-x-6 font-heading font-semibold text-sm text-primary'>
        {navigation.map((item, index) => (
          <li key={index}>
            {window.location.pathname === '/' ? (
              <ScrollLink
                to={item.href}
                smooth={true}
                offset={-120}
                spy={true}
                className='hover:text-accent-hover transition-all duration-300 cursor-pointer'
              >
                {item.name}
              </ScrollLink>
            ) : (
              <span
                onClick={() => handleNavClick(item)}
                className='hover:text-accent-hover transition-all duration-300 cursor-pointer'
              >
                {item.name}
              </span>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Navbar;
