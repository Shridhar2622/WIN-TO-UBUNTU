import { useContext, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useTypingEngine } from '../hooks/useTypingEngine';
import TypingArea from '../components/typing/TypingArea';
import StatsBoard from '../components/typing/StatsBoard';
import Results from '../components/typing/Results';
import Keyboard from '../components/typing/Keyboard';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';

const Home = () => {
    const { user } = useContext(AuthContext);
    const engine = useTypingEngine();
    const [isSaving, setIsSaving] = useState(false);
    const [saveError, setSaveError] = useState(null);

    const handleSaveResult = async () => {
        if (!user) return;
        setIsSaving(true);
        setSaveError(null);
        try {
            await axios.post('http://localhost:5000/api/results', {
                wpm: engine.stats.wpm,
                accuracy: engine.stats.accuracy,
                duration: engine.duration,
                mode: 'time' // or hardcode based on future features
            });
            // Optional: show a success toast or change button state to "Saved"
        } catch (err) {
            setSaveError('Failed to save result. Connection error.');
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <div className="w-full flex-grow flex flex-col justify-center max-w-5xl mx-auto py-12">

            {/* Background ambient light */}
            <div className="fixed top-1/3 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-[120px] pointer-events-none"></div>
            <div className="fixed top-1/2 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-[120px] pointer-events-none"></div>

            <AnimatePresence mode="wait">
                {engine.status !== 'finished' ? (
                    <motion.div
                        key="typing"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="w-full"
                    >
                        <StatsBoard
                            timeLeft={engine.timeLeft}
                            duration={engine.duration}
                            stats={engine.stats}
                            status={engine.status}
                            onDurationChange={(t) => engine.resetTest(t)}
                        />

                        <div className="mt-12 glass-panel p-8 md:p-12 rounded-2xl">
                            <TypingArea
                                words={engine.words}
                                userInput={engine.userInput}
                                status={engine.status}
                                onChar={engine.handleCharInput}
                                onDelete={engine.handleDelete}
                                onReset={() => engine.resetTest(engine.duration)}
                            />

                            {engine.status === 'waiting' && (
                                <div className="text-center mt-12 text-sm text-textMuted flex items-center justify-center gap-4 opacity-60">
                                    <span><kbd className="px-2 py-1 bg-surfaceLight rounded border border-white/10 font-sans">Tab</kbd> - Restart</span>
                                </div>
                            )}
                        </div>

                        <Keyboard />
                    </motion.div>
                ) : (
                    <Results
                        key="results"
                        stats={engine.stats}
                        history={engine.history}
                        user={user}
                        onRestart={() => engine.resetTest(engine.duration)}
                        onSave={handleSaveResult}
                        isSaving={isSaving}
                        saveError={saveError}
                    />
                )}
            </AnimatePresence>

        </div>
    );
};

export default Home;
