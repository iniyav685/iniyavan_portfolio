import { useState } from 'react';
import { motion } from 'framer-motion';
import { RevealSection, MagneticButton } from '../shared';
import './Contact.css';

const emailEndpoint = import.meta.env.VITE_API_GATEWAY_ENDPOINT;

const Contact = ({ contactData }) => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await fetch(emailEndpoint, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ name, email, message }),
            });
            if (response.ok) {
                alert("Message sent!");
                setName('');
                setEmail('');
                setMessage('');
            } else {
                alert("Failed to send message. Please try again.");
            }
        } catch (error) {
            console.error("Error:", error);
            alert("Failed to send message. Please try again.");
        }
    };

    return (
        <section className="section" id="contact">
            <div className="container contact-container">
                <RevealSection>
                    <motion.h2 className="section-heading section-heading-center">
                        <span className="heading-number">04.</span>
                        <span className="heading-text">Get In Touch</span>
                    </motion.h2>
                </RevealSection>

                <RevealSection>
                    <p className="text-body contact-description">
                        {contactData.description}
                    </p>
                </RevealSection>

                <div className="contact-wrapper">
                    <motion.div
                        className="glass-card"
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                    >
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
                                ></textarea>
                            </div>
                            <MagneticButton type="button" className="btn btn-primary btn-glow submit-btn">
                                Send Message
                            </MagneticButton>
                        </form>
                    </motion.div>

                    <motion.div
                        className="contact-info"
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                    >
                        <div className="glass-card">
                            <h3 className="heading-md">Let's Connect</h3>
                            <p className="text-body">
                                <strong className="text-accent">Email:</strong><br />
                                <a href={`mailto:${contactData.email}`}>{contactData.email}</a>
                            </p>
                        </div>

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
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
