import { motion } from 'framer-motion';
import './Background.css';

const Background = () => {
    return (
        <div className="animated-bg">
            <motion.div
                className="gradient-orb orb-1"
                animate={{
                    x: [0, 100, -50, 0],
                    y: [0, -80, 60, 0],
                    scale: [1, 1.2, 0.9, 1]
                }}
                transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
                className="gradient-orb orb-2"
                animate={{
                    x: [0, -80, 100, 0],
                    y: [0, 100, -50, 0],
                    scale: [1, 0.8, 1.3, 1]
                }}
                transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
                className="gradient-orb orb-3"
                animate={{
                    x: [0, 50, -100, 0],
                    y: [0, -100, 80, 0]
                }}
                transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
            />
            <div className="grid-overlay" />
        </div>
    );
};

export default Background;
