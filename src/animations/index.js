// Animation Variants for Framer Motion

export const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.15,
            delayChildren: 0.3
        }
    },
};

export const itemVariants = {
    hidden: { opacity: 0, y: 60, scale: 0.9 },
    visible: {
        opacity: 1,
        y: 0,
        scale: 1,
        transition: {
            duration: 0.8,
            ease: [0.22, 1, 0.36, 1]
        }
    },
};

export const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 1,
            ease: [0.22, 1, 0.36, 1]
        }
    },
};

export const fadeInLeft = {
    hidden: { opacity: 0, x: -50 },
    visible: {
        opacity: 1,
        x: 0,
        transition: {
            duration: 1,
            ease: [0.22, 1, 0.36, 1]
        }
    },
};

export const fadeInRight = {
    hidden: { opacity: 0, x: 50 },
    visible: {
        opacity: 1,
        x: 0,
        transition: {
            duration: 0.8,
            delay: 0.2,
            ease: [0.22, 1, 0.36, 1]
        }
    },
};

export const scaleIn = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
        opacity: 1,
        scale: 1,
        transition: {
            duration: 0.8,
            ease: [0.22, 1, 0.36, 1]
        }
    },
};

export const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1,
            delayChildren: 0.2
        }
    },
};

export const orbAnimation1 = {
    x: [0, 100, -50, 0],
    y: [0, -80, 60, 0],
    scale: [1, 1.2, 0.9, 1]
};

export const orbAnimation2 = {
    x: [0, -80, 100, 0],
    y: [0, 100, -50, 0],
    scale: [1, 0.8, 1.3, 1]
};

export const orbAnimation3 = {
    x: [0, 50, -100, 0],
    y: [0, -100, 80, 0]
};

export const floatAnimation = {
    y: [0, -20, 0],
    transition: {
        duration: 4,
        repeat: Infinity,
        ease: "easeInOut"
    }
};

export const pulseAnimation = {
    scale: [1, 2],
    opacity: [0.5, 0],
    transition: {
        duration: 2,
        repeat: Infinity
    }
};
