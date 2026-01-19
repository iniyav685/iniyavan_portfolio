import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import './CustomCursor.css';

const CustomCursor = () => {
    const [cursorPosition, setCursorPosition] = useState({ x: 0, y: 0 });
    const [isHovering, setIsHovering] = useState(false);

    useEffect(() => {
        const handleMouseMove = (e) => {
            setCursorPosition({ x: e.clientX, y: e.clientY });
        };

        const handleMouseOver = (e) => {
            if (e.target.closest('a, button, .hoverable')) {
                setIsHovering(true);
            } else {
                setIsHovering(false);
            }
        };

        window.addEventListener('mousemove', handleMouseMove);
        window.addEventListener('mouseover', handleMouseOver);

        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('mouseover', handleMouseOver);
        };
    }, []);

    return (
        <>
            <motion.div
                className="custom-cursor"
                animate={{
                    x: cursorPosition.x - 20,
                    y: cursorPosition.y - 20,
                    scale: isHovering ? 1.5 : 1
                }}
                transition={{ type: 'spring', stiffness: 150, damping: 20, mass: 0.5 }}
            />
            <motion.div
                className="cursor-dot"
                animate={{
                    x: cursorPosition.x - 4,
                    y: cursorPosition.y - 4
                }}
                transition={{ type: 'spring', stiffness: 300, damping: 25, mass: 0.2 }}
            />
        </>
    );
};

export default CustomCursor;
