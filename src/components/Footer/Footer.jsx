import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container">
                <p className="text-body text-sm">
                    Designed & Built by <span className="text-accent">Iniyavan</span> © {new Date().getFullYear()}
                </p>
            </div>
        </footer>
    );
};

export default Footer;
