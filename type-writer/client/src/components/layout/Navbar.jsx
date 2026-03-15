import { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import { Keyboard, LogOut, User as UserIcon, Trophy } from 'lucide-react';

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogout = async () => {
        await logout();
        navigate('/login');
    };

    return (
        <nav className="glass-panel sticky top-0 z-50 px-6 py-4 flex items-center justify-between">
            <Link to="/" className="flex items-center gap-3 group text-textMain hover:text-primary transition-colors">
                <div className="p-2 bg-primary/10 rounded-lg group-hover:bg-primary/20 group-hover:neon-glow transition-all">
                    <Keyboard size={24} className="text-primary" />
                </div>
                <span className="font-mono font-bold text-xl tracking-tighter">TYPE<span className="text-primary">WRITER</span></span>
            </Link>

            <div className="flex items-center gap-6 text-sm font-medium">
                <Link to="/leaderboard" className="flex items-center gap-2 text-textMuted hover:text-accent transition-colors">
                    <Trophy size={18} />
                    <span className="hidden sm:inline">Leaderboard</span>
                </Link>

                {user ? (
                    <>
                        <Link to="/profile" className="flex items-center gap-2 text-textMuted hover:text-textMain transition-colors">
                            <UserIcon size={18} />
                            <span>{user.username}</span>
                        </Link>
                        <button
                            onClick={handleLogout}
                            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-surface/50 border border-white/5 hover:bg-error/10 hover:text-error hover:border-error/20 transition-all text-textMuted"
                        >
                            <LogOut size={16} />
                            Logout
                        </button>
                    </>
                ) : (
                    <>
                        <Link to="/login" className="px-4 py-2 text-textMuted hover:text-textMain transition-colors">
                            Log in
                        </Link>
                        <Link to="/signup" className="px-6 py-2 rounded-lg bg-primary text-background font-bold hover:bg-primary/90 neon-glow transition-all active:scale-95">
                            Sign up
                        </Link>
                    </>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
