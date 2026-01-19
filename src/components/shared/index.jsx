import { useInView } from '../../animations';

// Animated Text Component - Word by word reveal with CSS
export const AnimatedText = ({ text, className, delay = 0 }) => {
    const words = text.split(' ');
    return (
        <span className={className}>
            {words.map((word, i) => (
                <span
                    key={i}
                    className="animated-word"
                    style={{ animationDelay: `${delay + i * 0.1}s` }}
                >
                    {word}&nbsp;
                </span>
            ))}
        </span>
    );
};

// Magnetic Button Component (simplified - CSS hover only)
export const MagneticButton = ({ children, className, href, onClick, type }) => {
    if (type === 'button') {
        return (
            <button type="submit" className={`magnetic-btn ${className}`} onClick={onClick}>
                {children}
            </button>
        );
    }

    return (
        <a href={href} className={`magnetic-btn ${className}`} target={href?.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
            {children}
        </a>
    );
};

// Reveal Section Component with IntersectionObserver
export const RevealSection = ({ children, className = '' }) => {
    const [ref, isInView] = useInView();

    return (
        <div ref={ref} className={`reveal-section ${isInView ? 'in-view' : ''} ${className}`}>
            {children}
        </div>
    );
};

// Fade In component
export const FadeIn = ({ children, delay = 0, className = '' }) => {
    const [ref, isInView] = useInView();

    return (
        <div
            ref={ref}
            className={`fade-in ${isInView ? 'in-view' : ''} ${className}`}
            style={{ animationDelay: `${delay}s` }}
        >
            {children}
        </div>
    );
};
