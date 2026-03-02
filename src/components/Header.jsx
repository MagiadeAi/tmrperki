import './Header.css';

const Header = () => {
    return (
        <header className="header">
            <div className="header-container container">
                <a href="#" className="header-logo">
                    TMR.
                </a>
                <nav className="header-nav">
                    <a href="#works" className="nav-link">Works</a>
                    <a href="#testimonials" className="nav-link">Testimonials</a>
                    <a href="mailto:hello@tmrpeki.com" className="nav-link">Hire Me ↗</a>
                </nav>
            </div>
        </header>
    );
};

export default Header;
