
import React, { useState } from 'react';
import type { SearchResultItem } from '../types';
import { SpinnerIcon, SearchIcon, ResetIcon } from './Icons';

interface SearchPanelProps {
    onSearch: (query: string) => void;
    onTimestampClick: (time: number) => void;
    onReset: () => void;
    results: SearchResultItem[];
    isSearching: boolean;
}

const formatTimestamp = (seconds: number): string => {
    const date = new Date(0);
    date.setSeconds(seconds);
    const minutes = date.getUTCMinutes().toString().padStart(2, '0');
    const secs = date.getUTCSeconds().toString().padStart(2, '0');
    return `${minutes}:${secs}`;
};

const SearchPanel: React.FC<SearchPanelProps> = ({ onSearch, onTimestampClick, onReset, results, isSearching }) => {
    const [query, setQuery] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (query.trim()) {
            onSearch(query.trim());
        }
    };

    return (
        <div className="bg-gray-800 rounded-xl p-6 shadow-lg h-full flex flex-col">
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-bold text-white">Search Content</h2>
                <button 
                    onClick={onReset} 
                    className="p-2 text-gray-400 hover:text-white hover:bg-gray-700 rounded-full transition-colors"
                    title="Upload another video"
                >
                    <ResetIcon className="w-5 h-5" />
                </button>
            </div>
            <form onSubmit={handleSubmit} className="flex gap-2 mb-4">
                <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search in video..."
                    className="flex-grow bg-gray-700 text-white rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-red-500 border border-transparent"
                />
                <button
                    type="submit"
                    disabled={isSearching}
                    className="bg-red-600 text-white font-bold p-2 rounded-lg hover:bg-red-700 disabled:bg-red-800 disabled:cursor-not-allowed flex items-center justify-center w-12 h-10"
                >
                    {isSearching ? <SpinnerIcon className="w-5 h-5" /> : <SearchIcon className="w-5 h-5"/>}
                </button>
            </form>

            <div className="flex-grow overflow-y-auto pr-2 -mr-2">
                {results.length > 0 ? (
                    <ul className="space-y-3">
                        {results.map((item, index) => (
                            <li key={index} onClick={() => onTimestampClick(item.timestamp[0])} className="bg-gray-700/50 p-4 rounded-lg cursor-pointer hover:bg-gray-700 transition-colors">
                                <div className="flex justify-between items-start">
                                    <p className="text-gray-300 flex-1 pr-4">"{item.text}"</p>
                                    <span className="bg-red-500/80 text-white text-xs font-mono font-bold px-2 py-1 rounded">
                                        {formatTimestamp(item.timestamp[0])}
                                    </span>
                                </div>
                                <div className="text-xs text-gray-400 mt-2">
                                    Speaker: <span className="font-semibold">{item.speaker}</span> | Similarity: <span className="font-semibold">{(item.similarity * 100).toFixed(1)}%</span>
                                </div>
                            </li>
                        ))}
                    </ul>
                ) : (
                    <div className="text-center text-gray-500 pt-10">
                        <p>No search results yet.</p>
                        <p>Enter a query to find relevant parts of the video.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default SearchPanel;
