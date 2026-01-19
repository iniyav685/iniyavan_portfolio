import { useState, useEffect } from 'react';
import './Navbar.css';

const Navbar = ({ menuItems }) => {
    const [isOpen, setIsOpen] = useState(false);

    // Lock body scroll when menu is open
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';

        }
        return () => {
            document.body.style.overflow = 'unset';
        }
    }, [isOpen]);

    const toggleMenu = () => setIsOpen(!isOpen);

    const handleLinkClick = () => {
        setIsOpen(false);
    };

    return (
        <header className="nav-fixed animate-slide-down">
            <div className="container nav-content">
                <div className="nav-logo">
                    <span className="logo-bracket">&lt;</span>
                    INIYAVAN
                    <span className="logo-bracket">/&gt;</span>
                </div>

                {/* Desktop Navigation */}
                <nav className="nav-links desktop-nav">
                    {menuItems.map((item, i) => (
                        <a
                            key={item.id}
                            href={`#${item.id}`}
                            className="nav-link"
                            style={{ animationDelay: `${0.5 + i * 0.1}s` }}
                        >
                            {item.label}
                        </a>
                    ))}
                </nav>

                {/* Mobile Menu Toggle */}
                <button
                    className={`menu-toggle ${isOpen ? 'open' : ''}`}
                    onClick={toggleMenu}
                    aria-label="Toggle Navigation"
                >
                    <span className="hamburger-line"></span>
                    <span className="hamburger-line"></span>
                    <span className="hamburger-line"></span>
                </button>

                {/* Mobile Modal Navigation */}
                <div className={`mobile-nav-overlay ${isOpen ? 'open' : ''}`}>
                    <nav className="mobile-nav-links">
                        {menuItems.map((item, i) => (
                            <a
                                key={item.id}
                                href={`#${item.id}`}
                                className="mobile-nav-link"
                                onClick={handleLinkClick}
                                style={{
                                    animationDelay: isOpen ? `${0.2 + i * 0.1}s` : '0s',
                                    opacity: isOpen ? undefined : 0
                                }}
                            >
                                <span className="mobile-nav-number">0{i + 1}.</span>
                                {item.label}
                            </a>
                        ))}
                    </nav>
                </div>
            </div>
        </header>
    );
};

export default Navbar;
