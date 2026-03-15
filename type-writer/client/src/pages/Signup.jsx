import { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { motion } from 'framer-motion';

const Signup = () => {
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const { register } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await register(username, email, password);
            navigate('/');
        } catch (err) {
            setError(err.response?.data?.message || 'Registration failed');
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-md p-8 rounded-2xl glass-panel relative"
        >
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-primary/20 rounded-full blur-[80px] -z-10"></div>

            <div className="text-center mb-8">
                <h2 className="text-3xl font-bold font-mono tracking-tight mb-2 text-shadow-glow">Create Account</h2>
                <p className="text-textMuted text-sm">Join the typing leaderboard.</p>
            </div>

            {error && (
                <div className="bg-error/10 border border-error/20 text-error px-4 py-3 rounded-lg mb-6 text-sm">
                    {error}
                </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                    <label className="block text-sm font-medium text-textMuted mb-2">Username</label>
                    <input
                        type="text"
                        required
                        className="w-full bg-surfaceLight/50 border border-white/10 rounded-lg px-4 py-3 text-textMain focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                        placeholder="TypeMaster99"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-textMuted mb-2">Email Address</label>
                    <input
                        type="email"
                        required
                        className="w-full bg-surfaceLight/50 border border-white/10 rounded-lg px-4 py-3 text-textMain focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                        placeholder="you@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-textMuted mb-2">Password</label>
                    <input
                        type="password"
                        required
                        className="w-full bg-surfaceLight/50 border border-white/10 rounded-lg px-4 py-3 text-textMain focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                        placeholder="••••••••"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                </div>

                <button
                    type="submit"
                    className="w-full bg-primary text-background font-bold py-3 rounded-lg hover:bg-primary/90 neon-glow transition-all active:scale-95 mt-4"
                >
                    Sign Up
                </button>
            </form>

            <p className="text-center mt-6 text-sm text-textMuted">
                Already have an account?{' '}
                <Link to="/login" className="text-primary hover:text-white transition-colors">
                    Sign in
                </Link>
            </p>
        </motion.div>
    );
};

export default Signup;
