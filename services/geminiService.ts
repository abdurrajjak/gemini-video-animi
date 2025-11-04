
import { GoogleGenAI } from "@google/genai";
import { VideoOperation } from "../types";

const POLLING_INTERVAL = 10000; // 10 seconds

// This function needs to be declared at the top level
const getAiClient = () => {
    if (!process.env.API_KEY) {
        throw new Error("API key not found. Please select an API key.");
    }
    return new GoogleGenAI({ apiKey: process.env.API_KEY });
};

const pollOperation = async (operation: VideoOperation): Promise<VideoOperation> => {
    let currentOperation = operation;
    const ai = getAiClient();

    while (!currentOperation.done) {
        await new Promise(resolve => setTimeout(resolve, POLLING_INTERVAL));
        try {
            currentOperation = await ai.operations.getVideosOperation({ operation: currentOperation });
        } catch (error) {
            console.error("Polling failed:", error);
            // Re-throw a more informative error
            if (error instanceof Error) {
                 throw new Error(`Failed to poll operation status: ${error.message}`);
            }
            throw new Error('An unknown error occurred during polling.');
        }
    }
    return currentOperation;
};

export const generateInitialVideo = async (prompt: string): Promise<VideoOperation> => {
    const ai = getAiClient();
    let operation = await ai.models.generateVideos({
        model: 'veo-3.1-generate-preview',
        prompt: prompt,
        config: {
            numberOfVideos: 1,
            resolution: '720p',
            aspectRatio: '16:9',
        }
    });

    return pollOperation(operation);
};

export const extendVideo = async (prompt: string, previousVideo: VideoOperation): Promise<VideoOperation> => {
    if (!previousVideo.response?.generatedVideos?.[0]?.video) {
        throw new Error("Invalid previous video data for extension.");
    }

    const ai = getAiClient();
    let operation = await ai.models.generateVideos({
        model: 'veo-3.1-generate-preview',
        prompt: prompt,
        video: previousVideo.response.generatedVideos[0].video,
        config: {
            numberOfVideos: 1,
            resolution: '720p',
            aspectRatio: previousVideo.response.generatedVideos[0].video.aspectRatio,
        }
    });

    return pollOperation(operation);
};
