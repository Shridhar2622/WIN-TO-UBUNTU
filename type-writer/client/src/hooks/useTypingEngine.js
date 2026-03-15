import { useState, useEffect, useCallback, useRef } from 'react';

// Generates a random set of words (we can expand this dictionary later or fetch it)
const WORDS = "the quick brown fox jumps over the lazy dog light dark night sun moon star galaxy universe time space code hack build create design typing keyboard mouse screen monitor laptop phone web app internet data logic math physics science nature life magic wonder dream sleep awake think act learn grow evolve".split(' ');

export const useTypingEngine = (wordCount = 30) => {
    const [words, setWords] = useState('');
    const [userInput, setUserInput] = useState('');
    const [status, setStatus] = useState('waiting'); // 'waiting', 'running', 'finished'
    const [timeLeft, setTimeLeft] = useState(30);
    const [duration, setDuration] = useState(30);
    const [stats, setStats] = useState({ wpm: 0, accuracy: 100, errors: 0, totalTyped: 0 });
    const [history, setHistory] = useState([]); // tracks WPM over time for the chart

    const timerRef = useRef(null);

    const generateWords = useCallback((count) => {
        const randomized = Array.from({ length: count }, () => WORDS[Math.floor(Math.random() * WORDS.length)]);
        return randomized.join(' ');
    }, []);

    const resetTest = useCallback((newDuration = duration) => {
        setWords(generateWords(60)); // Buffer words
        setUserInput('');
        setStatus('waiting');
        setTimeLeft(newDuration);
        setDuration(newDuration);
        setStats({ wpm: 0, accuracy: 100, errors: 0, totalTyped: 0 });
        setHistory([]);
        if (timerRef.current) clearInterval(timerRef.current);
    }, [duration, generateWords]);

    useEffect(() => {
        resetTest();
    }, [resetTest]);

    const calculateStats = useCallback((input, currentWords, timeElapsed) => {
        let errors = 0;
        for (let i = 0; i < input.length; i++) {
            if (input[i] !== currentWords[i]) {
                errors++;
            }
        }
        const correctChars = input.length - errors;
        const accuracy = input.length === 0 ? 100 : Math.max(0, Math.round((correctChars / input.length) * 100));
        // Gross WPM calculation (all chars / 5) / time
        const minutes = timeElapsed / 60;
        const wpm = minutes > 0 ? Math.round((correctChars / 5) / minutes) : 0;

        return { wpm, accuracy, errors, totalTyped: input.length };
    }, []);

    const handleCharInput = useCallback((char) => {
        if (status === 'finished') return;
        if (status === 'waiting') {
            setStatus('running');
        }

        setUserInput((prev) => {
            const newInput = prev + char;
            // Expand text if user is reaching the end
            if (newInput.length > words.length - 20) {
                setWords((w) => w + ' ' + generateWords(20));
            }
            return newInput;
        });
    }, [status, words, generateWords]);

    const handleDelete = useCallback(() => {
        if (status === 'finished') return;
        setUserInput((prev) => prev.slice(0, -1));
    }, [status]);


    useEffect(() => {
        if (status === 'running') {
            timerRef.current = setInterval(() => {
                setTimeLeft((prev) => {
                    if (prev <= 1) {
                        clearInterval(timerRef.current);
                        setStatus('finished');
                        return 0;
                    }
                    return prev - 1;
                });

                // Track history every second
                setUserInput((currentInput) => {
                    setHistory((prevHistory) => [
                        ...prevHistory,
                        calculateStats(currentInput, words, duration - (timeLeft - 1))
                    ]);
                    return currentInput;
                });

            }, 1000);
        }
        return () => clearInterval(timerRef.current);
    }, [status, words, duration, timeLeft, calculateStats]);


    // Live update stats on input change
    useEffect(() => {
        if (status === 'running') {
            setStats(calculateStats(userInput, words, duration - timeLeft || 1));
        }
    }, [userInput, status, words, duration, timeLeft, calculateStats]);

    return {
        words,
        userInput,
        status,
        timeLeft,
        duration,
        stats,
        history,
        resetTest,
        handleCharInput,
        handleDelete
    };
};
