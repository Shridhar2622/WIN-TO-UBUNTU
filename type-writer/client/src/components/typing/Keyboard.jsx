import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Keyboard = () => {
    const [pressedKeys, setPressedKeys] = useState([]);

    useEffect(() => {
        const handleKeyDown = (e) => {
            // Prevent default for spacebar scrolling if focused somewhere
            if (e.key === ' ' && e.target === document.body) {
                e.preventDefault();
            }

            // Skip modifier keys
            if (['Shift', 'Control', 'Alt', 'Meta', 'Tab', 'Escape', 'CapsLock'].includes(e.key)) return;

            const keyLabel = e.key === ' ' ? 'SPACE' : e.key.toUpperCase();

            // Random unique ID
            const newKey = {
                id: Date.now() + Math.random(),
                label: keyLabel,
            };

            setPressedKeys((prev) => {
                // Keep only the last 4 keys
                const updated = [...prev, newKey].slice(-4);
                return updated;
            });

            // Remove the key smoothly after 1.5 seconds
            setTimeout(() => {
                setPressedKeys((prev) => prev.filter(k => k.id !== newKey.id));
            }, 1500);
        };

        window.addEventListener('keydown', handleKeyDown);

        return () => {
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, []);

    return (
        <div className="w-full max-w-4xl mx-auto mt-12 p-6 h-28 flex justify-center items-center">
            <div className="flex gap-4 min-h-[4rem] items-center relative">
                <AnimatePresence mode="popLayout">
                    {pressedKeys.map((keyObj) => {
                        const isSpace = keyObj.label === 'SPACE';

                        return (
                            <motion.div
                                key={keyObj.id}
                                layout
                                initial={{ opacity: 0, scale: 0.5, y: -20 }}
                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.8, y: 20 }}
                                transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                                className={`
                                    relative flex items-center justify-center rounded-lg border uppercase font-mono font-bold text-lg
                                    ${isSpace ? 'w-32 h-14' : 'w-14 h-14'}
                                    text-primary neon-glow bg-[rgba(96,165,250,0.2)] border-[rgba(96,165,250,0.5)] shadow-[0_0_15px_rgba(96,165,250,0.5)]
                                `}
                            >
                                {!isSpace && keyObj.label}
                                {isSpace && '␣'}

                                {/* Inner glow specifically for active keys */}
                                <div className="absolute inset-0 bg-primary/30 blur-md rounded-lg -z-10"></div>
                            </motion.div>
                        );
                    })}
                </AnimatePresence>
            </div>
        </div>
    );
};

export default Keyboard;
