// CSS Animation utilities - no dependencies needed!

// Intersection Observer hook for scroll-triggered animations
import { useEffect, useRef, useState } from 'react';

export const useInView = (options = {}) => {
    const ref = useRef(null);
    const [isInView, setIsInView] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                setIsInView(true);
                observer.unobserve(entry.target);
            }
        }, { threshold: 0.1, ...options });

        if (ref.current) {
            observer.observe(ref.current);
        }

        return () => observer.disconnect();
    }, []);

    return [ref, isInView];
};

// Staggered animation delay helper
export const getStaggerDelay = (index, baseDelay = 0.1) => ({
    animationDelay: `${index * baseDelay}s`
});
