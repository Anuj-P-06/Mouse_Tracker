import React, { useState, useEffect } from 'react';

const MouseTracker = () => {
  const [mouseX, setMouseX] = useState(0);
  const [mouseY, setMouseY] = useState(0);

  // useEffect to track mouse movement
  useEffect(() => {
    const handleMouseMove = (event) => {
      setMouseX(event.clientX);
      setMouseY(event.clientY);
    };

    // Add event listener when component mounts
    window.addEventListener('mousemove', handleMouseMove);

    // Cleanup: remove event listener when component unmounts
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []); // Empty array = runs only once when component mounts

  return (
    <div className="min-h-screen bg-blue-500 flex items-center justify-center text-white">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-8">Mouse Tracker</h1>
        
        <div className="bg-white/20 rounded-lg p-8 text-2xl">
          <p>Mouse X: {mouseX}px</p>
          <p>Mouse Y: {mouseY}px</p>
        </div>
        
        <p className="mt-8 text-lg">
          Move your mouse around the screen!
        </p>

        <div className="mt-8 text-sm bg-white/10 rounded-lg p-4">
          <p className="font-bold">useEffect does:</p>
          <p>• Adds mouse listener when app starts</p>
          <p>• Updates X,Y coordinates as you move</p>
          <p>• Cleans up listener when app closes</p>
        </div>
      </div>
    </div>
  );
};

export default MouseTracker;