
import React, { useState, useEffect } from 'react';

const loadingMessages = [
  "Warming up the animation engine...",
  "This can take a few minutes...",
  "Rendering pixels into motion...",
  "Composing your visual masterpiece...",
  "Almost there, adding the final touches...",
  "The AI is working its magic...",
];

const Loader: React.FC = () => {
  const [message, setMessage] = useState(loadingMessages[0]);

  useEffect(() => {
    const interval = setInterval(() => {
      setMessage(prevMessage => {
        const currentIndex = loadingMessages.indexOf(prevMessage);
        const nextIndex = (currentIndex + 1) % loadingMessages.length;
        return loadingMessages[nextIndex];
      });
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="absolute inset-0 bg-gray-900 bg-opacity-80 backdrop-blur-sm flex flex-col items-center justify-center z-50">
      <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
      <p className="mt-4 text-lg text-gray-300 font-medium">{message}</p>
    </div>
  );
};

export default Loader;
