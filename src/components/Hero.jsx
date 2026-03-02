import './Hero.css';

const Hero = () => {
    return (
        <section className="hero container">
            <div className="hero-content">
                <div className="hero-text-side">
                    <h1 className="hero-title">
                        TMR<br />peki
                    </h1>
                    <p className="hero-subtitle">
                        Crafting cinematic stories through motion.
                    </p>
                    <p className="hero-description">
                        I help creators and brands turn ideas into powerful visual narratives that drive attention and engagement.
                    </p>

                    <div className="hero-actions">
                        <a href="#long-form" className="btn btn-primary">▶ Showreel</a>
                        <a href="mailto:hello@tmrpeki.com" className="btn btn-secondary">✉ Hire Me</a>
                        <a href="#short-form" className="btn btn-secondary">📂 My Works</a>
                    </div>
                </div>

                <div className="hero-visual-side">
                    <div className="floating-video-card">
                        <video
                            src="https://res.cloudinary.com/dksrjgxdr/video/upload/v1772491678/4_cjdcbp.mp4"
                            autoPlay
                            loop
                            muted
                            playsInline
                            className="floating-video"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
