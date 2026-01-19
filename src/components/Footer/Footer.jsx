import { motion } from 'framer-motion';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container">
                <motion.p
                    className="text-body text-sm"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                >
                    Designed & Built by <span className="text-accent">Iniyavan</span> © {new Date().getFullYear()}
                </motion.p>
            </div>
        </footer>
    );
};

export default Footer;
