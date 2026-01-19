import { motion } from 'framer-motion';
import './Navbar.css';

const Navbar = ({ menuItems }) => {
    return (
        <motion.header
            className="nav-fixed"
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
            <div className="container nav-content">
                <motion.div
                    className="nav-logo"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                >
                    <span className="logo-bracket">&lt;</span>
                    INIYAVAN
                    <span className="logo-bracket">/&gt;</span>
                </motion.div>
                <nav className="nav-links">
                    {menuItems.map((item, i) => (
                        <motion.a
                            key={item.id}
                            href={`#${item.id}`}
                            className="nav-link"
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.8 + i * 0.1 }}
                        >
                            {item.label}
                        </motion.a>
                    ))}
                </nav>
            </div>
        </motion.header>
    );
};

export default Navbar;
