import './Contact.css';

const Contact = () => {
    return (
        <footer className="contact container">
            <div className="contact-content">
                <h2 className="contact-title">Ready to build something?</h2>
                <a href="mailto:hello@tmrpeki.com" className="contact-link">
                    Get in touch ↗
                </a>
            </div>
            <div className="contact-bottom">
                <p>© {new Date().getFullYear()} TMRpeki. All rights reserved.</p>
                <p>Los Angeles, CA</p>
            </div>
        </footer>
    );
};

export default Contact;
