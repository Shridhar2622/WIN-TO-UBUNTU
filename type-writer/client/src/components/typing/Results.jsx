import { motion } from 'framer-motion';
import { RotateCcw, Save, Trophy } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const Results = ({ stats, history, onRestart, onSave, isSaving, saveError, user }) => {
    // Map history to chart data format
    const chartData = history.map((h, i) => ({
        second: i + 1,
        wpm: h.wpm,
        errors: h.errors
    }));

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="w-full max-w-4xl mx-auto p-8 glass-panel rounded-2xl relative"
        >
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-[100px] -z-10"></div>

            <div className="flex justify-between items-start mb-10">
                <div>
                    <h2 className="text-3xl font-bold font-mono text-shadow-glow mb-2">Test Complete</h2>
                    <p className="text-textMuted">Here's how you peformed.</p>
                </div>
                <div className="flex gap-4">
                    <button
                        onClick={onRestart}
                        className="flex items-center gap-2 px-4 py-2 bg-surfaceLight text-textMain rounded-lg hover:bg-white/10 transition-colors"
                    >
                        <RotateCcw size={18} />
                        Restart
                    </button>
                    {user && (
                        <button
                            onClick={onSave}
                            disabled={isSaving}
                            className="flex items-center gap-2 px-4 py-2 bg-primary text-background font-bold rounded-lg hover:bg-primary/90 neon-glow transition-all active:scale-95 disabled:opacity-50"
                        >
                            <Save size={18} />
                            {isSaving ? 'Saving...' : 'Save Result'}
                        </button>
                    )}
                </div>
            </div>

            {saveError && (
                <div className="mb-6 p-3 bg-error/10 text-error rounded-lg border border-error/20 text-sm">
                    {saveError}
                </div>
            )}

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-10">
                <div className="p-6 bg-surfaceLight/50 rounded-xl border border-white/5">
                    <div className="text-textMuted text-sm mb-1 uppercase tracking-wider font-semibold">WPM</div>
                    <div className="text-4xl font-black text-primary font-mono">{stats.wpm}</div>
                </div>
                <div className="p-6 bg-surfaceLight/50 rounded-xl border border-white/5">
                    <div className="text-textMuted text-sm mb-1 uppercase tracking-wider font-semibold">Accuracy</div>
                    <div className="text-4xl font-black text-accent font-mono">{stats.accuracy}%</div>
                </div>
                <div className="p-6 bg-surfaceLight/50 rounded-xl border border-white/5">
                    <div className="text-textMuted text-sm mb-1 uppercase tracking-wider font-semibold">Errors</div>
                    <div className="text-4xl font-black text-error font-mono">{stats.errors}</div>
                </div>
                <div className="p-6 bg-surfaceLight/50 rounded-xl border border-white/5">
                    <div className="text-textMuted text-sm mb-1 uppercase tracking-wider font-semibold">Keystrokes</div>
                    <div className="text-4xl font-black text-textMain font-mono">{stats.totalTyped}</div>
                </div>
            </div>

            {/* Chart */}
            <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={chartData} margin={{ top: 5, right: 0, left: -20, bottom: 0 }}>
                        <defs>
                            <linearGradient id="colorWpm" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#60a5fa" stopOpacity={0.3} />
                                <stop offset="95%" stopColor="#60a5fa" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <XAxis dataKey="second" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                        <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                        <Tooltip
                            contentStyle={{ backgroundColor: '#161920', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
                            itemStyle={{ color: '#e2e8f0' }}
                        />
                        <Area type="monotone" dataKey="wpm" stroke="#60a5fa" strokeWidth={3} fillOpacity={1} fill="url(#colorWpm)" />
                    </AreaChart>
                </ResponsiveContainer>
            </div>

        </motion.div>
    );
};

export default Results;
