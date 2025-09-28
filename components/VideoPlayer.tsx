
import React, { forwardRef } from 'react';

interface VideoPlayerProps {
    src: string;
}

const VideoPlayer = forwardRef<HTMLVideoElement, VideoPlayerProps>(({ src }, ref) => {
    return (
        <div className="w-full aspect-video bg-black rounded-xl overflow-hidden shadow-2xl">
            <video 
                ref={ref} 
                src={src} 
                controls 
                className="w-full h-full"
            />
        </div>
    );
});

VideoPlayer.displayName = 'VideoPlayer';

export default VideoPlayer;
