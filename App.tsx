
import React, { useState, useRef, useCallback } from 'react';
import type { SearchResultItem } from './types';
import { uploadVideo, queryTranscript } from './services/api';
import FileUpload from './components/FileUpload';
import VideoPlayer from './components/VideoPlayer';
import SearchPanel from './components/SearchPanel';
import { SpinnerIcon } from './components/Icons';

type AppState = 'idle' | 'loading' | 'ready' | 'error';

const App: React.FC = () => {
    const [appState, setAppState] = useState<AppState>('idle');
    const [uuid, setUuid] = useState<string | null>(null);
    const [videoSrc, setVideoSrc] = useState<string | null>(null);
    const [searchResults, setSearchResults] = useState<SearchResultItem[]>([]);
    const [isSearching, setIsSearching] = useState<boolean>(false);
    const [errorMessage, setErrorMessage] = useState<string | null>(null);

    const videoRef = useRef<HTMLVideoElement>(null);

    const handleFileSelect = useCallback(async (file: File) => {
        setAppState('loading');
        setErrorMessage(null);
        setVideoSrc(URL.createObjectURL(file));

        try {
            const { uuid } = await uploadVideo(file);
            setUuid(uuid);
            setAppState('ready');
        } catch (error) {
            setErrorMessage(error instanceof Error ? error.message : 'An unknown error occurred during upload.');
            setAppState('error');
            if (videoSrc) {
                URL.revokeObjectURL(videoSrc);
            }
            setVideoSrc(null);
        }
    }, [videoSrc]);

    const handleSearch = useCallback(async (query: string) => {
        if (!uuid) return;
        setIsSearching(true);
        setErrorMessage(null);

        try {
            const result = await queryTranscript(uuid, query);
            setSearchResults(result.results);
        } catch (error) {
            setErrorMessage(error instanceof Error ? error.message : 'An unknown error occurred during search.');
            setSearchResults([]);
        } finally {
            setIsSearching(false);
        }
    }, [uuid]);

    const handleTimestampClick = (startTime: number) => {
        if (videoRef.current) {
            videoRef.current.currentTime = startTime;
            videoRef.current.play();
        }
    };
    
    const handleReset = () => {
        if(videoSrc) URL.revokeObjectURL(videoSrc);
        setAppState('idle');
        setUuid(null);
        setVideoSrc(null);
        setSearchResults([]);
        setIsSearching(false);
        setErrorMessage(null);
    };

    const renderContent = () => {
        switch (appState) {
            case 'loading':
                return (
                    <div className="text-center text-white">
                        <SpinnerIcon className="w-12 h-12 mx-auto mb-4" />
                        <h2 className="text-xl font-semibold">Processing Video...</h2>
                        <p className="text-gray-400">This may take a few minutes. Please wait.</p>
                    </div>
                );
            case 'ready':
                return (
                    <div className="w-full max-w-7xl mx-auto flex flex-col lg:flex-row gap-8 p-4 md:p-8">
                        <div className="flex-grow lg:w-2/3">
                           <VideoPlayer ref={videoRef} src={videoSrc!} />
                        </div>
                        <div className="lg:w-1/3 flex-shrink-0">
                           <SearchPanel 
                                onSearch={handleSearch}
                                onTimestampClick={handleTimestampClick}
                                results={searchResults}
                                isSearching={isSearching}
                                onReset={handleReset}
                           />
                        </div>
                    </div>
                );
            case 'error':
                 return (
                    <div className="text-center text-white bg-red-900/50 p-8 rounded-lg">
                        <h2 className="text-2xl font-bold mb-2 text-red-400">An Error Occurred</h2>
                        <p className="text-red-200 mb-6">{errorMessage}</p>
                        <button onClick={handleReset} className="bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded-lg transition-colors">
                            Try Again
                        </button>
                    </div>
                );
            case 'idle':
            default:
                return <FileUpload onFileSelect={handleFileSelect} />;
        }
    };

    return (
        <main className="min-h-screen bg-gray-900 text-gray-200 flex flex-col items-center justify-center p-4">
            { (appState !== 'ready' && appState !== 'loading') && 
              <div className="text-center mb-8">
                <h1 className="text-5xl font-bold text-white">Video Content Search</h1>
                <p className="text-gray-400 mt-2">Upload a video to search its transcribed content.</p>
              </div>
            }
            {renderContent()}
        </main>
    );
};

export default App;
