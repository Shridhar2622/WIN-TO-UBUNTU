import { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import axios from 'axios';
import { motion } from 'framer-motion';
import { format } from 'date-fns';
import { Target, Zap, Clock } from 'lucide-react';

const Profile = () => {
    const { user } = useContext(AuthContext);
    const [history, setHistory] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchHistory = async () => {
            try {
                const { data } = await axios.get('http://localhost:5000/api/results', { withCredentials: true });
                setHistory(data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        if (user) {
            fetchHistory();
        } else {
            setLoading(false);
        }
    }, [user]);

    if (!user) {
        return (
            <div className="w-full flex-grow flex items-center justify-center">
                <div className="glass-panel p-8 text-center rounded-2xl">
                    <h2 className="text-2xl font-mono mb-4">Not Logged In</h2>
                    <p className="text-textMuted">Please log in to view your profile.</p>
                </div>
            </div>
        );
    }

    const averageWpm = history.length > 0 ? Math.round(history.reduce((acc, curr) => acc + curr.wpm, 0) / history.length) : 0;
    const topWpm = history.length > 0 ? Math.max(...history.map(h => h.wpm)) : 0;

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full max-w-5xl mx-auto py-12"
        >
            <div className="flex items-center justify-between mb-12">
                <div>
                    <h1 className="text-4xl font-mono font-bold text-shadow-glow mb-2">{user.username}</h1>
                    <p className="text-textMuted">Joined {format(new Date(user.createdAt || Date.now()), 'MMM yyyy')}</p>
                </div>
            </div>

            {loading ? (
                <div className="animate-pulse flex space-x-4">
                    <div className="flex-1 space-y-4 py-1">
                        <div className="h-4 bg-surfaceLight rounded w-3/4"></div>
                        <div className="space-y-2">
                            <div className="h-4 bg-surfaceLight rounded"></div>
                            <div className="h-4 bg-surfaceLight rounded w-5/6"></div>
                        </div>
                    </div>
                </div>
            ) : (
                <>
                    {/* Quick Stats */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                        <div className="glass-panel p-6 rounded-2xl flex items-center gap-6 border border-primary/20 bg-primary/5">
                            <div className="p-4 bg-primary/20 rounded-xl text-primary neon-glow">
                                <Zap size={32} />
                            </div>
                            <div>
                                <div className="text-sm text-primary uppercase font-bold tracking-wider mb-1">Top WPM</div>
                                <div className="text-4xl font-mono font-black">{topWpm}</div>
                            </div>
                        </div>
                        <div className="glass-panel p-6 rounded-2xl flex items-center gap-6">
                            <div className="p-4 bg-surfaceLight rounded-xl text-textMuted">
                                <Target size={32} />
                            </div>
                            <div>
                                <div className="text-sm text-textMuted uppercase font-bold tracking-wider mb-1">Average WPM</div>
                                <div className="text-4xl font-mono font-black">{averageWpm}</div>
                            </div>
                        </div>
                        <div className="glass-panel p-6 rounded-2xl flex items-center gap-6">
                            <div className="p-4 bg-surfaceLight rounded-xl text-textMuted">
                                <Clock size={32} />
                            </div>
                            <div>
                                <div className="text-sm text-textMuted uppercase font-bold tracking-wider mb-1">Tests Taken</div>
                                <div className="text-4xl font-mono font-black">{history.length}</div>
                            </div>
                        </div>
                    </div>

                    {/* History Table */}
                    <h2 className="text-2xl font-mono font-bold mb-6">Recent History</h2>
                    <div className="glass-panel rounded-2xl overflow-hidden">
                        {history.length === 0 ? (
                            <div className="p-12 text-center text-textMuted">No tests taken yet. Start typing!</div>
                        ) : (
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="bg-surfaceLight/50 border-b border-white/5">
                                        <th className="p-4 text-sm uppercase tracking-wider text-textMuted font-semibold">Date</th>
                                        <th className="p-4 text-sm uppercase tracking-wider text-textMuted font-semibold">WPM</th>
                                        <th className="p-4 text-sm uppercase tracking-wider text-textMuted font-semibold">Accuracy</th>
                                        <th className="p-4 text-sm uppercase tracking-wider text-textMuted font-semibold">Time</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-white/5">
                                    {history.slice(0, 10).map((result) => (
                                        <tr key={result._id} className="hover:bg-white/5 transition-colors">
                                            <td className="p-4 text-textMain">{format(new Date(result.createdAt), 'MMM dd, yyyy HH:mm')}</td>
                                            <td className="p-4 font-mono font-bold text-primary">{result.wpm}</td>
                                            <td className="p-4 font-mono">{result.accuracy}%</td>
                                            <td className="p-4 font-mono text-textMuted">{result.duration}s</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        )}
                    </div>
                </>
            )}
        </motion.div>
    );
};

export default Profile;
