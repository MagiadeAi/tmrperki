import { useRef, useState, useEffect } from 'react';
import './VideoPlayer.css';

const VideoPlayer = ({ videoUrl, title, aspectRatio }) => {
    const videoRef = useRef(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [isLoaded, setIsLoaded] = useState(false);

    const handleMouseEnter = () => {
        if (videoRef.current && isLoaded) {
            videoRef.current.play().catch(error => {
                console.log("Autoplay prevented:", error);
            });
            setIsPlaying(true);
        }
    };

    const handleMouseLeave = () => {
        if (videoRef.current) {
            videoRef.current.pause();
            setIsPlaying(false);
        }
    };

    const handleLoadedData = () => {
        setIsLoaded(true);
    };

    return (
        <div
            className={`video-player-container aspect-${aspectRatio.replace(':', '-')}`}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
        >
            <div className={`video-placeholder ${isLoaded ? 'loaded' : ''}`}>
                <div className="loader"></div>
            </div>

            <video
                ref={videoRef}
                className={`custom-video ${isPlaying ? 'playing' : ''} ${isLoaded ? 'visible' : ''}`}
                src={videoUrl}
                loop
                muted
                playsInline
                onLoadedData={handleLoadedData}
            />

            <div className="video-overlay">
                <h3 className="video-title">{title}</h3>
            </div>
        </div>
    );
};

export default VideoPlayer;
