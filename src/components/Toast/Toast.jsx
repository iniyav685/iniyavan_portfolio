import { useEffect } from 'react';
import './Toast.css';

const Toast = ({ message, type = 'info', show, onClose, duration = 4000 }) => {
    useEffect(() => {
        if (show) {
            const timer = setTimeout(() => {
                onClose();
            }, duration);

            return () => clearTimeout(timer);
        }
    }, [show, duration, onClose]);

    if (!show) return null;

    return (
        <div className={`toast-container ${type} animate-toast-in`}>
            <div className="toast-content">
                <div className={`toast-icon ${type}`}>
                    {type === 'success' ? '✓' : type === 'error' ? '✕' : 'ℹ'}
                </div>
                <div className="toast-message">{message}</div>
                <button className="toast-close" onClick={onClose}>×</button>
            </div>
            <div className="toast-progress-bar">
                <div className="toast-progress" style={{ animationDuration: `${duration}ms` }} />
            </div>
        </div>
    );
};

export default Toast;
