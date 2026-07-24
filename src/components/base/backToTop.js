import { useEffect, useState } from 'react';
import { FiArrowUp } from 'react-icons/fi';

function BackToTop() {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const onScroll = () => setVisible(window.scrollY > 300);
        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll(); // set initial state (e.g. if the page loads already scrolled)
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <button
            type="button"
            aria-label="Back to top"
            onClick={scrollToTop}
            className={`back-to-top ${visible ? 'show' : ''}`}
        >
            <FiArrowUp size={24} />
        </button>
    );
}

export default BackToTop;
