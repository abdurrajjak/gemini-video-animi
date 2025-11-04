
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { VideoSegment } from '../types';

interface VideoPlayerProps {
  segments: VideoSegment[];
  onExtend: (prompt: string) => void;
  isExtending: boolean;
}

const VideoPlayer: React.FC<VideoPlayerProps> = ({ segments, onExtend, isExtending }) => {
  const [currentSegmentIndex, setCurrentSegmentIndex] = useState(0);
  const [extendPrompt, setExtendPrompt] = useState('');
  const videoRef = useRef<HTMLVideoElement>(null);

  const totalDuration = segments.reduce((sum, seg) => sum + seg.duration, 0);

  useEffect(() => {
    setCurrentSegmentIndex(0);
  }, [segments.length]);
  
  const handleNextSegment = useCallback(() => {
    setCurrentSegmentIndex(prevIndex => (prevIndex + 1) % segments.length);
  }, [segments.length]);

  useEffect(() => {
    const videoElement = videoRef.current;
    if (videoElement) {
      videoElement.addEventListener('ended', handleNextSegment);
      return () => {
        videoElement.removeEventListener('ended', handleNextSegment);
      };
    }
  }, [handleNextSegment, segments, currentSegmentIndex]);

  const handleExtendClick = () => {
    if (extendPrompt.trim() && !isExtending) {
      onExtend(extendPrompt.trim());
    }
  };
  
  if (segments.length === 0) {
      return null;
  }

  return (
    <div className="w-full max-w-4xl mx-auto mt-8 bg-gray-800 rounded-2xl overflow-hidden shadow-lg border border-gray-700">
      <div className="aspect-video bg-black relative">
        <video
          ref={videoRef}
          key={segments[currentSegmentIndex]?.id}
          className="w-full h-full object-contain"
          src={segments[currentSegmentIndex]?.url}
          autoPlay
          muted
          playsInline
          controls
        />
        <div className="absolute top-4 left-4 bg-black bg-opacity-60 text-white text-sm px-3 py-1 rounded-full">
            Segment {currentSegmentIndex + 1} / {segments.length}
        </div>
        <div className="absolute top-4 right-4 bg-black bg-opacity-60 text-white text-sm px-3 py-1 rounded-full">
            Total Duration: {Math.round(totalDuration)}s / 30s
        </div>
      </div>
      
      {totalDuration < 30 && (
          <div className="p-4 md:p-6 bg-gray-800 border-t border-gray-700">
            <h3 className="text-lg font-semibold text-white mb-3">Extend Your Video</h3>
            <div className="flex flex-col sm:flex-row gap-4">
              <input
                type="text"
                value={extendPrompt}
                onChange={(e) => setExtendPrompt(e.target.value)}
                placeholder="Describe what happens next..."
                className="flex-grow bg-gray-700 border border-gray-600 rounded-lg px-4 py-2 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                disabled={isExtending}
              />
              <button
                onClick={handleExtendClick}
                disabled={isExtending || !extendPrompt.trim()}
                className="bg-purple-600 text-white font-semibold rounded-lg px-6 py-2 flex items-center justify-center gap-2 hover:bg-purple-700 disabled:bg-gray-600 disabled:cursor-not-allowed transition-all duration-300 ease-in-out transform hover:scale-105 disabled:scale-100"
              >
                {isExtending ? 'Extending...' : 'Extend (+7s)'}
              </button>
            </div>
          </div>
      )}
    </div>
  );
};

export default VideoPlayer;
