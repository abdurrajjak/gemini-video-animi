import { GenerateVideosOperation } from '@google/genai';

// @google/genai-sdk: Fix: Replaced custom VideoOperation interface with a type alias to the official GenerateVideosOperation from the SDK to ensure type compatibility with API responses.
export type VideoOperation = GenerateVideosOperation;

export interface VideoSegment {
  id: string;
  url: string;
  operation: VideoOperation;
  duration: number; // in seconds
}
