import './Testimonials.css';

const testimonials = [
    {
        id: 1,
        text: "TMRpeki completely transformed our channel's retention. The pacing is relentless but never sacrifices the story.",
        author: "Alex Rivers",
        role: "Gaming Creator (2M+ Subs)"
    },
    {
        id: 2,
        text: "The comedic timing and sound design are unmatched. Our average view duration went up by 40% after the first video.",
        author: "Sarah Jenkins",
        role: "Entertainment Brand"
    },
    {
        id: 3,
        text: "Professional, fast, and understands the YouTube meta better than anyone I've worked with. Highly recommended.",
        author: "Marcus Doe",
        role: "Tech Reviewer"
    }
];

const Testimonials = () => {
    return (
        <section id="testimonials" className="testimonials-section container">
            <h2 className="section-title testimonials-title">What Creators Say</h2>

            <div className="testimonials-grid">
                {testimonials.map((t) => (
                    <div key={t.id} className="testimonial-card">
                        <p className="testimonial-text">"{t.text}"</p>
                        <div className="testimonial-author-group">
                            <h4 className="testimonial-author">{t.author}</h4>
                            <span className="testimonial-role">{t.role}</span>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Testimonials;
