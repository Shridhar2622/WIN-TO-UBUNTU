import { useEffect, useRef, useMemo } from 'react';
import { motion } from 'framer-motion';

const TypingArea = ({ words, userInput, status, onChar, onDelete, onReset }) => {
    const hiddenInputRef = useRef(null);
    const containerRef = useRef(null);
    const textContainerRef = useRef(null);
    const activeWordRef = useRef(null);

    // Scroll handling
    useEffect(() => {
        if (activeWordRef.current && textContainerRef.current) {
            const container = textContainerRef.current;
            const activeEl = activeWordRef.current;

            // Smoothly scroll down if the active word gets too low
            if (activeEl.offsetTop > container.scrollTop + 60) {
                container.scrollTo({
                    top: activeEl.offsetTop - 40,
                    behavior: 'smooth'
                });
            } else if (userInput.length === 0) {
                container.scrollTo({ top: 0, behavior: 'smooth' });
            }
        }
    }, [userInput]);

    // Auto focus the hidden input, and keep focus unless clicking away
    useEffect(() => {
        if (status !== 'finished') {
            hiddenInputRef.current?.focus();
        }
    }, [status]);

    const handleClick = () => {
        hiddenInputRef.current?.focus();
    };

    useEffect(() => {
        const handleGlobalKeyDown = (e) => {
            // If focused on another viable input field, don't hijack
            if (document.activeElement.tagName === 'INPUT' && document.activeElement !== hiddenInputRef.current) return;
            if (document.activeElement.tagName === 'TEXTAREA') return;

            // Focus our hidden input to maintain caret visibility
            if (document.activeElement !== hiddenInputRef.current) {
                hiddenInputRef.current?.focus();
            }

            if (status === 'finished') {
                if (e.key === 'Tab') {
                    e.preventDefault();
                    onReset();
                }
                return;
            }

            // Ignore modifier keys only
            if (['Shift', 'Control', 'Alt', 'Meta', 'Tab', 'Escape'].includes(e.key)) return;

            if (e.key === 'Backspace') {
                e.preventDefault(); // preventing back page navigation if any
                onDelete();
                return;
            }

            if (e.key.length === 1) {
                if (e.key === ' ') e.preventDefault(); // prevent scroll
                onChar(e.key);
            }
        };

        window.addEventListener('keydown', handleGlobalKeyDown);
        return () => window.removeEventListener('keydown', handleGlobalKeyDown);
    }, [status, onChar, onDelete, onReset]);

    const characters = useMemo(() => words.split(''), [words]);

    return (
        <div
            className="relative w-full max-w-4xl mx-auto py-8 cursor-text group"
            onClick={handleClick}
            ref={containerRef}
        >
            {/* Hidden input to capture mobile keyboard events and handle focus natively */}
            <input
                type="text"
                ref={hiddenInputRef}
                className="absolute opacity-0 pointer-events-none w-0 h-0"
                autoComplete="off"
                autoCorrect="off"
                autoCapitalize="off"
                spellCheck="false"
            />

            {/* Fade overlay for words that are far ahead */}
            <div className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-background to-transparent z-10 pointer-events-none"></div>

            <div ref={textContainerRef} className="text-2xl md:text-3xl leading-relaxed font-mono relative text-textMuted tracking-wide h-[160px] overflow-hidden scroll-smooth">
                {status === 'waiting' && !userInput && (
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20 bg-background/50 backdrop-blur-sm pointer-events-none">
                        <span className="text-sm font-sans bg-surfaceLight px-4 py-2 rounded-full border border-white/10 text-textMain">
                            Click to focus & start typing
                        </span>
                    </div>
                )}

                <div className="flex flex-wrap gap-x-[0.25em]">
                    {words.split(' ').map((word, wordIdx) => {
                        // Find the global character index bounds for this word
                        const wordStartIdx = words.split(' ').slice(0, wordIdx).join(' ').length + (wordIdx > 0 ? 1 : 0);
                        const wordChars = word.split('');
                        const isCurrentWord = userInput.length >= wordStartIdx && userInput.length <= wordStartIdx + word.length;

                        return (
                            <div key={wordIdx} className="mb-2 flex" ref={isCurrentWord ? activeWordRef : null}>
                                {wordChars.map((char, charOffset) => {
                                    const charIdx = wordStartIdx + charOffset;
                                    const isTyped = charIdx < userInput.length;
                                    const isCurrent = charIdx === userInput.length;
                                    const typedChar = userInput[charIdx];
                                    const isCorrect = isTyped && typedChar === char;
                                    const isError = isTyped && typedChar !== char;

                                    return (
                                        <span
                                            key={charIdx}
                                            className={`relative transition-colors duration-200 ${isCorrect ? 'text-primary text-shadow-glow' :
                                                isError ? 'text-error' :
                                                    isCurrent ? 'text-textMain' : 'text-textMuted/40' // untyped
                                                }`}
                                        >
                                            {char}
                                            {/* Caret */}
                                            {isCurrent && status !== 'finished' && hiddenInputRef.current === document.activeElement && (
                                                <motion.div
                                                    layoutId="caret"
                                                    className="absolute -left-[1px] top-[10%] bottom-[10%] w-[3px] bg-primary rounded-full neon-glow animate-caret-blink"
                                                    initial={false}
                                                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                                                />
                                            )}
                                            {/* Excess incorrect characters */}
                                            {isError && typedChar !== char && typedChar !== ' ' && (
                                                <span className="absolute -top-4 left-0 text-xs text-error/60 font-sans">
                                                    {typedChar}
                                                </span>
                                            )}
                                        </span>
                                    )
                                })}
                                {/* Space after word */}
                                {wordIdx < words.split(' ').length - 1 && (
                                    <span
                                        className={`relative transition-colors duration-200 ${userInput.length > wordStartIdx + word.length ?
                                            (userInput[wordStartIdx + word.length] === ' ' ? 'text-transparent' : 'bg-error/30')
                                            : ''
                                            }`}
                                    >
                                        &nbsp;
                                        {/* Caret on space */}
                                        {userInput.length === wordStartIdx + word.length && status !== 'finished' && hiddenInputRef.current === document.activeElement && (
                                            <motion.div
                                                layoutId="caret"
                                                className="absolute left-0 top-[10%] bottom-[10%] w-[3px] bg-primary rounded-full neon-glow animate-caret-blink"
                                                initial={false}
                                                transition={{ type: "spring", stiffness: 500, damping: 30 }}
                                            />
                                        )}
                                    </span>
                                )}
                            </div>
                        )
                    })}
                </div>
            </div>
        </div>
    );
};

export default TypingArea;
