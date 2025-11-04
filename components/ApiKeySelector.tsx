
import React from 'react';

interface ApiKeySelectorProps {
  onKeySelect: () => void;
}

const ApiKeySelector: React.FC<ApiKeySelectorProps> = ({ onKeySelect }) => {
  const handleSelectKey = async () => {
    try {
      // @ts-ignore
      await window.aistudio.openSelectKey();
      onKeySelect();
    } catch (error) {
      console.error("Error opening API key selection dialog:", error);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900 p-4 text-center">
      <div className="max-w-md w-full bg-gray-800 rounded-lg p-8 shadow-2xl">
        <h1 className="text-3xl font-bold text-white mb-4">Welcome to Video Animator</h1>
        <p className="text-gray-400 mb-6">
          To generate videos, you need to select a Gemini API key. This enables access to the powerful Veo model.
        </p>
        <button
          onClick={handleSelectKey}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-lg transition duration-300 ease-in-out transform hover:scale-105"
        >
          Select API Key
        </button>
        <p className="text-xs text-gray-500 mt-4">
          By using this service, you agree to the associated costs. For more information, please see the{' '}
          <a
            href="https://ai.google.dev/gemini-api/docs/billing"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-400 hover:underline"
          >
            billing documentation
          </a>.
        </p>
      </div>
    </div>
  );
};

export default ApiKeySelector;
