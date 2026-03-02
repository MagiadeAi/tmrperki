import VideoPlayer from './VideoPlayer';
import './VideoGrid.css';

const VideoGrid = ({ title, videos, aspectRatio }) => {
    return (
        <section className="video-section container">
            <h2 className="section-title">{title}</h2>

            <div className={`video-grid ${aspectRatio === '9:16' ? 'grid-portrait' : 'grid-landscape'}`}>
                {videos.map((video) => (
                    <VideoPlayer
                        key={video.id}
                        videoUrl={video.url}
                        title={video.title}
                        aspectRatio={aspectRatio}
                    />
                ))}
            </div>
        </section>
    );
};

export default VideoGrid;
