import { useState } from 'react';
import { RevealSection, MagneticButton } from '../shared';
import Toast from '../Toast/Toast';
import './Contact.css';

const emailEndpoint = import.meta.env.VITE_API_GATEWAY_ENDPOINT;

const Contact = ({ contactData }) => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [toast, setToast] = useState({ show: false, message: '', type: 'info' });

    const showToast = (message, type) => {
        setToast({ show: true, message, type });
    };

    const hideToast = () => {
        setToast(prev => ({ ...prev, show: false }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            const response = await fetch(emailEndpoint, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ name, email, message }),
            });

            if (response.ok) {
                showToast("Message sent successfully!", "success");
                setName(''); setEmail(''); setMessage('');
            } else {
                showToast("Failed to send message. Please try again.", "error");
            }
        } catch (error) {
            console.error("Error:", error);
            showToast("Failed to send message. Please try again.", "error");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <section className="section" id="contact">
            <div className="container contact-container">
                <RevealSection>
                    <h2 className="section-heading section-heading-center">
                        <span className="heading-number">04.</span>
                        <span className="heading-text">Get In Touch</span>
                    </h2>
                </RevealSection>

                <RevealSection>
                    <p className="text-body contact-description">
                        {contactData.description}
                    </p>
                </RevealSection>

                <div className="contact-wrapper">
                    <RevealSection className="contact-form-wrapper">
                        <div className="glass-card">
                            <form onSubmit={handleSubmit}>
                                <div className="form-group">
                                    <label className="form-label" htmlFor="name">Name</label>
                                    <input
                                        className="form-input"
                                        type="text"
                                        id="name"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        required
                                        disabled={isSubmitting}
                                    />
                                </div>
                                <div className="form-group">
                                    <label className="form-label" htmlFor="email">Email</label>
                                    <input
                                        className="form-input"
                                        type="email"
                                        id="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        required
                                        disabled={isSubmitting}
                                    />
                                </div>
                                <div className="form-group">
                                    <label className="form-label" htmlFor="message">Message</label>
                                    <textarea
                                        className="form-textarea"
                                        id="message"
                                        rows="5"
                                        value={message}
                                        onChange={(e) => setMessage(e.target.value)}
                                        required
                                        disabled={isSubmitting}
                                    ></textarea>
                                </div>
                                <button
                                    type="submit"
                                    className="btn btn-primary btn-glow submit-btn"
                                    disabled={isSubmitting}
                                >
                                    {isSubmitting ? 'Sending...' : 'Send Message'}
                                </button>
                            </form>
                        </div>
                    </RevealSection>

                    <div className="contact-info">
                        <RevealSection>
                            <div className="glass-card">
                                <h3 className="heading-md">Let's Connect</h3>
                                <p className="text-body">
                                    <strong className="text-accent">Email:</strong><br />
                                    <a href={`mailto:${contactData.email}`}>{contactData.email}</a>
                                </p>
                            </div>
                        </RevealSection>

                        <RevealSection>
                            <div className="glass-card">
                                <h3 className="heading-md">Socials</h3>
                                <div className="social-links">
                                    {contactData.socialLinks.map((link) => (
                                        <MagneticButton
                                            key={link.id}
                                            href={link.url}
                                            className="btn btn-outline btn-sm"
                                        >
                                            {link.name}
                                        </MagneticButton>
                                    ))}
                                </div>
                            </div>
                        </RevealSection>
                    </div>
                </div>
            </div>

            <Toast
                show={toast.show}
                message={toast.message}
                type={toast.type}
                onClose={hideToast}
            />
        </section>
    );
};

export default Contact;
