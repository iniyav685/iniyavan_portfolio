import './Navbar.css';

const Navbar = ({ menuItems }) => {
    return (
        <header className="nav-fixed animate-slide-down">
            <div className="container nav-content">
                <div className="nav-logo">
                    <span className="logo-bracket">&lt;</span>
                    INIYAVAN
                    <span className="logo-bracket">/&gt;</span>
                </div>
                <nav className="nav-links">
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
            </div>
        </header>
    );
};

export default Navbar;
