import { motion } from 'framer-motion';
import { AnimatedText, MagneticButton } from '../shared';
import './Hero.css';

const Hero = ({ heroData }) => {
    return (
        <section className="section hero-section" id="home">
            <div className="container hero-container">
                <div className="hero-content-wrapper">
                    {/* Intro Line */}
                    <motion.div
                        className="hero-intro"
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                    >
                        <span className="intro-line" />
                        <span className="intro-text">Hello, I'm</span>
                    </motion.div>

                    {/* Main Title with Character Animation */}
                    <div className="hero-title-wrapper">
                        <motion.h1 className="hero-title">
                            <AnimatedText text={heroData.title} delay={0.5} />
                        </motion.h1>
                        <motion.div
                            className="title-decoration"
                            initial={{ width: 0 }}
                            animate={{ width: '100%' }}
                            transition={{ duration: 1.5, delay: 1.5, ease: [0.22, 1, 0.36, 1] }}
                        />
                    </div>

                    {/* Role/Tagline */}
                    <motion.p
                        className="hero-tagline"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, delay: 1.2, ease: [0.22, 1, 0.36, 1] }}
                    >
                        <span className="tagline-highlight">Developer</span>
                        <span className="tagline-divider">×</span>
                        <span className="tagline-highlight">Architect</span>
                    </motion.p>

                    {/* Description */}
                    <motion.p
                        className="hero-description"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, delay: 1.4, ease: [0.22, 1, 0.36, 1] }}
                    >
                        {heroData.description}
                    </motion.p>

                    {/* CTA Buttons */}
                    <motion.div
                        className="hero-cta"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, delay: 1.6, ease: [0.22, 1, 0.36, 1] }}
                    >
                        <MagneticButton href={heroData.ctaLink} className="btn btn-primary btn-glow">
                            <span>{heroData.ctaButton}</span>
                            <motion.span
                                className="btn-arrow"
                                animate={{ x: [0, 5, 0] }}
                                transition={{ duration: 1.5, repeat: Infinity }}
                            >
                                →
                            </motion.span>
                        </MagneticButton>
                        <MagneticButton href="#projects" className="btn btn-outline">
                            View Work
                        </MagneticButton>
                    </motion.div>
                </div>

                {/* Scroll Indicator */}
                <motion.div
                    className="scroll-indicator"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 2.5 }}
                >
                    <motion.div
                        className="scroll-line"
                        animate={{ scaleY: [0, 1, 0] }}
                        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                    />
                    <span>Scroll</span>
                </motion.div>
            </div>

            {/* Floating Elements */}
            <div className="floating-elements">
                <motion.div
                    className="float-shape shape-1"
                    animate={{
                        rotate: 360,
                        y: [0, -20, 0]
                    }}
                    transition={{
                        rotate: { duration: 20, repeat: Infinity, ease: "linear" },
                        y: { duration: 4, repeat: Infinity, ease: "easeInOut" }
                    }}
                />
                <motion.div
                    className="float-shape shape-2"
                    animate={{
                        rotate: -360,
                        x: [0, 30, 0]
                    }}
                    transition={{
                        rotate: { duration: 25, repeat: Infinity, ease: "linear" },
                        x: { duration: 5, repeat: Infinity, ease: "easeInOut" }
                    }}
                />
                <motion.div
                    className="float-shape shape-3"
                    animate={{
                        y: [0, 40, 0],
                        opacity: [0.3, 0.6, 0.3]
                    }}
                    transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                />
            </div>
        </section>
    );
};

export default Hero;
