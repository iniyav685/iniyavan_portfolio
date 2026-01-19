import { AnimatedText, MagneticButton } from '../shared';
import './Hero.css';

const Hero = ({ heroData }) => {
    return (
        <section className="section hero-section" id="home">
            <div className="container hero-container">
                <div className="hero-content-wrapper">
                    {/* Intro Line */}
                    <div className="hero-intro animate-fade-in-left" style={{ animationDelay: '0.2s' }}>
                        <span className="intro-line" />
                        <span className="intro-text">Hello, I'm</span>
                    </div>

                    {/* Main Title */}
                    <div className="hero-title-wrapper">
                        <h1 className="hero-title">
                            <AnimatedText text={heroData.title} delay={0.5} />
                        </h1>
                        <div className="title-decoration" />
                    </div>

                    {/* Role/Tagline */}
                    <p className="hero-tagline animate-fade-in-up" style={{ animationDelay: '1.2s' }}>
                        <span className="tagline-highlight">Developer</span>
                        <span className="tagline-divider">×</span>
                        <span className="tagline-highlight">Architect</span>
                    </p>

                    {/* Description */}
                    <p className="hero-description animate-fade-in-up" style={{ animationDelay: '1.4s' }}>
                        {heroData.description}
                    </p>

                    {/* CTA Buttons */}
                    <div className="hero-cta animate-fade-in-up" style={{ animationDelay: '1.6s' }}>
                        <MagneticButton href={heroData.ctaLink} className="btn btn-primary btn-glow">
                            <span>{heroData.ctaButton}</span>
                            <span className="btn-arrow">→</span>
                        </MagneticButton>
                        <MagneticButton href="#projects" className="btn btn-outline">
                            View Work
                        </MagneticButton>
                    </div>
                </div>

                {/* Scroll Indicator */}
                <div className="scroll-indicator animate-fade-in" style={{ animationDelay: '2.5s' }}>
                    <div className="scroll-line" />
                    <span>Scroll</span>
                </div>
            </div>

            {/* Floating Elements */}
            <div className="floating-elements">
                <div className="float-shape shape-1" />
                <div className="float-shape shape-2" />
                <div className="float-shape shape-3" />
            </div>
        </section>
    );
};

export default Hero;
