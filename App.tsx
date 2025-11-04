import React, { useState, useEffect, useCallback } from 'react';
import { generateInitialVideo, extendVideo } from './services/geminiService';
import { VideoSegment, VideoOperation } from './types';
import ApiKeySelector from './components/ApiKeySelector';
import Loader from './components/Loader';
import PromptInput from './components/PromptInput';
import VideoPlayer from './components/VideoPlayer';

// @google/genai-sdk: Fix: Removed the conflicting global declaration for window.aistudio to rely on pre-existing global type definitions.

const App: React.FC = () => {
    const [apiKeySelected, setApiKeySelected] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const [isGenerating, setIsGenerating] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [videoSegments, setVideoSegments] = useState<VideoSegment[]>([]);

    const checkApiKey = useCallback(async () => {
        try {
            if (window.aistudio && await window.aistudio.hasSelectedApiKey()) {
                setApiKeySelected(true);
            } else {
                setApiKeySelected(false);
            }
        } catch (e) {
            console.error("Error checking API key:", e);
            setApiKeySelected(false);
        } finally {
            setIsLoading(false);
        }
    }, []);

    useEffect(() => {
        checkApiKey();
    }, [checkApiKey]);

    const handleKeySelection = () => {
        // Assume key selection is successful to improve UX, then re-check.
        setApiKeySelected(true);
        setIsLoading(false);
        checkApiKey();
    };
    
    const processVideoResult = (operation: VideoOperation, duration: number) => {
        if (operation.response?.generatedVideos?.[0]?.video?.uri) {
            const apiKey = process.env.API_KEY || '';
            const newSegment: VideoSegment = {
                id: new Date().toISOString(),
                url: `${operation.response.generatedVideos[0].video.uri}&key=${apiKey}`,
                operation: operation,
                duration: duration,
            };
            setVideoSegments(prev => [...prev, newSegment]);
            setError(null);
        } else if (operation.error) {
             setError(`Generation failed: ${operation.error.message}`);
        } else {
            setError("Generation failed: No video was returned.");
        }
    }
    
    const handleError = (err: unknown, isApiKeyError: boolean = false) => {
         if (err instanceof Error) {
            console.error(err);
            const errorMessage = err.message;
            if (isApiKeyError || errorMessage.includes('API key not found') || errorMessage.includes('Requested entity was not found')) {
                 setError("API Key error. Please re-select your API key.");
                 setApiKeySelected(false);
            } else {
                 setError(errorMessage);
            }
        } else {
            setError("An unknown error occurred.");
        }
    }

    const handleGenerate = async (prompt: string) => {
        setIsGenerating(true);
        setError(null);
        setVideoSegments([]);
        try {
            const resultOperation = await generateInitialVideo(prompt);
            processVideoResult(resultOperation, 4);
        } catch (err) {
            handleError(err, true);
        } finally {
            setIsGenerating(false);
        }
    };
    
    const handleExtend = async (prompt: string) => {
        const lastSegment = videoSegments[videoSegments.length - 1];
        if (!lastSegment) {
            setError("No base video to extend.");
            return;
        }
        
        setIsGenerating(true);
        setError(null);
        
        try {
            const resultOperation = await extendVideo(prompt, lastSegment.operation);
            processVideoResult(resultOperation, 7);
        } catch (err) {
            handleError(err);
        } finally {
            setIsGenerating(false);
        }
    };

    if (isLoading) {
        return (
             <div className="flex items-center justify-center min-h-screen">
                 <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
            </div>
        );
    }

    if (!apiKeySelected) {
        return <ApiKeySelector onKeySelect={handleKeySelection} />;
    }

    return (
        <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center p-4 sm:p-6 md:p-8 relative">
            {isGenerating && <Loader />}
            <header className="w-full text-center mb-8">
                <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">Gemini Video Animator</h1>
                <p className="text-lg text-gray-400 mt-2">Bring your creative prompts to life with AI-powered video.</p>
            </header>
            
            <main className="w-full flex flex-col items-center">
                <PromptInput onSubmit={handleGenerate} isGenerating={isGenerating} />
                
                 {error && (
                    <div className="mt-6 max-w-2xl w-full bg-red-900 border border-red-700 text-red-200 px-4 py-3 rounded-lg text-center" role="alert">
                        <strong className="font-bold">Error: </strong>
                        <span className="block sm:inline">{error}</span>
                    </div>
                )}
                
                <VideoPlayer segments={videoSegments} onExtend={handleExtend} isExtending={isGenerating} />
            </main>
        </div>
    );
};

export default App;
