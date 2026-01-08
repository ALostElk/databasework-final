'use client';

import { useEffect, useState } from 'react';

export default function TypingEffect({ texts, speed = 100, pause = 2000 }) {
    const [textIndex, setTextIndex] = useState(0);
    const [charIndex, setCharIndex] = useState(0);
    const [isDeleting, setIsDeleting] = useState(false);
    const [currentText, setCurrentText] = useState('');

    useEffect(() => {
        const handleTyping = () => {
            const fullText = texts[textIndex];

            if (isDeleting) {
                setCurrentText(fullText.substring(0, charIndex - 1));
                setCharIndex(charIndex - 1);
            } else {
                setCurrentText(fullText.substring(0, charIndex + 1));
                setCharIndex(charIndex + 1);
            }

            if (!isDeleting && charIndex === fullText.length) {
                setTimeout(() => setIsDeleting(true), pause);
            } else if (isDeleting && charIndex === 0) {
                setIsDeleting(false);
                setTextIndex((prev) => (prev + 1) % texts.length);
            }
        };

        const timer = setTimeout(handleTyping, isDeleting ? speed / 2 : speed);
        return () => clearTimeout(timer);
    }, [charIndex, isDeleting, texts, textIndex, speed, pause]);

    return (
        <span style={{ borderRight: '2px solid var(--primary)', paddingRight: '4px' }}>
            {currentText}
        </span>
    );
}
