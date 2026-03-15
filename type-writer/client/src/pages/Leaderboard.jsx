import { useState, useEffect } from 'react';
import axios from 'axios';
import { Trophy, Medal, Award } from 'lucide-react';
import { format } from 'date-fns';

const Leaderboard = () => {
    const [board, setBoard] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchLeaderboard = async () => {
            try {
                const { data } = await axios.get('http://localhost:5000/api/results/leaderboard');
                setBoard(data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchLeaderboard();
    }, []);

    return (
        <div className="w-full max-w-5xl mx-auto py-12">
            <div className="text-center mb-12">
                <h1 className="text-4xl font-mono font-bold text-shadow-glow flex justify-center items-center gap-3">
                    <Trophy className="text-accent neon-glow rounded-full" size={36} />
                    Global Leaderboard
                </h1>
                <p className="text-textMuted mt-2">Top speeds of all time.</p>
            </div>

            <div className="glass-panel rounded-2xl overflow-hidden p-2">
                {loading ? (
                    <div className="p-12 text-center text-textMuted animate-pulse">Loading top scores...</div>
                ) : board.length === 0 ? (
                    <div className="p-12 text-center text-textMuted">No scores recorded yet.</div>
                ) : (
                    <div className="space-y-2">
                        {board.map((user, idx) => (
                            <div
                                key={idx}
                                className={`flex items-center justify-between p-4 rounded-xl border border-transparent transition-all hover:bg-white/5 ${idx === 0 ? 'bg-accent/10 border-accent/20' : ''
                                    }`}
                            >
                                <div className="flex items-center gap-6">
                                    <div className="w-8 font-mono font-bold text-textMuted text-right">
                                        {idx + 1}
                                    </div>
                                    {idx === 0 ? <Trophy className="text-accent" size={24} /> :
                                        idx === 1 ? <Medal className="text-gray-400" size={24} /> :
                                            idx === 2 ? <Award className="text-amber-700" size={24} /> :
                                                <div className="w-6"></div>}

                                    <div>
                                        <div className="font-bold text-lg">{user.username}</div>
                                        <div className="text-xs text-textMuted">{format(new Date(user.createdAt), 'MMM dd, yyyy')}</div>
                                    </div>
                                </div>

                                <div className="flex items-center gap-8 text-right">
                                    <div>
                                        <div className="text-xs text-textMuted uppercase tracking-wider font-semibold">Accuracy</div>
                                        <div className="font-mono">{user.accuracy}%</div>
                                    </div>
                                    <div className="w-24">
                                        <div className="text-xs text-primary uppercase tracking-wider font-bold mb-1">WPM</div>
                                        <div className="text-3xl font-mono font-black text-primary text-shadow-glow">{user.wpm}</div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Leaderboard;
