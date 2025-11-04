
import React, { useState } from 'react';
import GenerateIcon from './icons/GenerateIcon';

interface PromptInputProps {
  onSubmit: (prompt: string) => void;
  isGenerating: boolean;
}

const PromptInput: React.FC<PromptInputProps> = ({ onSubmit, isGenerating }) => {
  const [prompt, setPrompt] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (prompt.trim() && !isGenerating) {
      onSubmit(prompt.trim());
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-2xl mx-auto">
      <div className="relative">
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="e.g., A neon hologram of a cat driving at top speed"
          className="w-full h-28 p-4 pr-28 bg-gray-800 border-2 border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 resize-none"
          disabled={isGenerating}
        />
        <button
          type="submit"
          disabled={isGenerating || !prompt.trim()}
          className="absolute top-1/2 right-4 -translate-y-1/2 bg-blue-600 text-white font-semibold rounded-lg px-5 py-3 flex items-center gap-2 hover:bg-blue-700 disabled:bg-gray-600 disabled:cursor-not-allowed transition-all duration-300 ease-in-out transform hover:scale-105 disabled:scale-100"
        >
          <GenerateIcon className="w-5 h-5" />
          <span>Generate</span>
        </button>
      </div>
       <p className="text-center text-sm text-gray-500 mt-2">
            Note: Video sound generation is not yet supported by the API.
        </p>
    </form>
  );
};

export default PromptInput;
