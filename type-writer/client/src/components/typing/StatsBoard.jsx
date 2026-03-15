import { Clock, Hash, Target, Zap } from 'lucide-react';

const StatsBoard = ({ timeLeft, duration, stats, status, onDurationChange }) => {
    const timeOptions = [15, 30, 60, 120];

    return (
        <div className="w-full max-w-4xl mx-auto mb-8 flex flex-col sm:flex-row items-center justify-between gap-6 opacity-80 hover:opacity-100 transition-opacity">
            {/* Time Controls (only active when waiting) */}
            <div className="flex bg-surfaceLight/50 p-1 rounded-lg border border-white/5">
                {timeOptions.map((t) => (
                    <button
                        key={t}
                        onClick={() => status === 'waiting' && onDurationChange(t)}
                        disabled={status !== 'waiting'}
                        className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all ${duration === t
                                ? 'bg-primary text-background shadow-lg neon-glow'
                                : 'text-textMuted hover:text-textMain hover:bg-white/5'
                            } ${status !== 'waiting' ? 'opacity-50 cursor-not-allowed' : ''}`}
                    >
                        {t}s
                    </button>
                ))}
            </div>

            {/* Live Stats */}
            <div className="flex items-center gap-6 font-mono">
                <div className="flex items-center gap-2 text-primary">
                    <Zap size={18} className="opacity-70" />
                    <span className="text-xl font-bold">{stats.wpm}</span>
                    <span className="text-xs text-textMuted uppercase tracking-wider">WPM</span>
                </div>

                <div className="w-px h-6 bg-border"></div>

                <div className="flex items-center gap-2 text-accent">
                    <Target size={18} className="opacity-70" />
                    <span className="text-xl font-bold">{stats.accuracy}%</span>
                    <span className="text-xs text-textMuted uppercase tracking-wider">ACC</span>
                </div>

                <div className="w-px h-6 bg-border"></div>

                <div className="flex items-center gap-2 text-warning">
                    <Clock size={18} className="opacity-70" />
                    <span className={`text-xl font-bold ${timeLeft <= 5 && status === 'running' ? 'text-error animate-pulse' : 'text-textMain'}`}>
                        {timeLeft}s
                    </span>
                </div>
            </div>
        </div>
    );
};

export default StatsBoard;
