import React, { useEffect } from 'react';

const ThemeSwitch = ({ setStyleIndex }) => {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.altKey && e.key.toLowerCase() === 'q') {
        setStyleIndex((prev) => (prev + 1) % 3);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [setStyleIndex]);

  return null;
};

export default ThemeSwitch;
