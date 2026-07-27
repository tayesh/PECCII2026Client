import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://peccii.pust.ac.bd';

const Login = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        username: '',
        password: ''
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
        setError('');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const response = await fetch(`${API_BASE_URL}/api/admin/login`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData),
                credentials: 'include', // Important for HttpOnly cookies
            });

            const data = await response.json();

            if (response.ok) {
                // Success! Cookie is set by the server automatically
                navigate('/peadccminii/pecciiregistrations');
            } else {
                setError(data.message || 'Login failed. Please check your credentials.');
            }
        } catch (err) {
            console.error('Login error:', err);
            setError('Network error. Please try again later.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-[80vh] flex items-center justify-center bg-gray-50 lg:px-20 px-4 py-10">
            <div className="max-w-6xl w-full grid lg:grid-cols-2 grid-cols-1 bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100">
                
                {/* Left Column: Branding */}
                <div className="bg-gradient-to-br from-[#923330] via-[#681e1c] to-[#3c0a08] p-12 flex flex-col justify-center items-center text-center text-white relative overflow-hidden">
                    {/* Decorative background circle */}
                    <div className="absolute -top-20 -left-20 w-64 h-64 bg-white opacity-5 rounded-full"></div>
                    <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-white opacity-5 rounded-full"></div>
                    
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="z-10"
                    >
                        <img
                            src="https://i.ibb.co.com/S4K1gzMn/peccii.png"
                            alt="PECCII Logo"
                            className="w-32 h-32 mx-auto mb-8 rounded-full border-4 border-white/20 p-2 bg-white/10"
                        />
                        <h1 className="text-4xl font-bold mb-4 tinos-bold">PECCII-2026</h1>
                        <p className="text-xl text-red-100/80 mb-8 max-w-md mx-auto leading-relaxed">
                            International Conference on Power, Electronics, Communications, Computing, and Intelligent Infrastructure
                        </p>
                        <div className="inline-block px-6 py-2 bg-white/10 backdrop-blur-md rounded-full border border-white/20 text-sm font-medium tracking-wider uppercase">
                            Admin Panel Access
                        </div>
                    </motion.div>
                </div>

                {/* Right Column: Login Form */}
                <div className="p-12 flex flex-col justify-center">
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        <h2 className="text-3xl font-bold text-gray-800 mb-2">Welcome Back</h2>
                        <p className="text-gray-500 mb-10">Please enter your credentials to access the admin dashboard.</p>

                        {error && (
                            <motion.div 
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 text-red-700 text-sm rounded-r-lg"
                            >
                                {error}
                            </motion.div>
                        )}

                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">Username</label>
                                <input
                                    type="text"
                                    name="username"
                                    value={formData.username}
                                    onChange={handleChange}
                                    placeholder="Enter your username"
                                    className="w-full px-4 py-4 rounded-xl border border-gray-200 focus:border-[#923330] focus:ring-2 focus:ring-[#923330]/20 transition-all outline-none bg-gray-50"
                                    required
                                    disabled={loading}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">Password</label>
                                <input
                                    type="password"
                                    name="password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    placeholder="••••••••"
                                    className="w-full px-4 py-4 rounded-xl border border-gray-200 focus:border-[#923330] focus:ring-2 focus:ring-[#923330]/20 transition-all outline-none bg-gray-50"
                                    required
                                    disabled={loading}
                                />
                            </div>

                            <motion.button
                                whileHover={{ scale: 1.01 }}
                                whileTap={{ scale: 0.99 }}
                                type="submit"
                                disabled={loading}
                                className={`w-full py-4 bg-[#923330] hover:bg-[#3c0a08] text-white font-bold rounded-xl shadow-lg shadow-red-900/20 transition-all duration-300 transform flex items-center justify-center ${loading ? 'opacity-70 cursor-not-allowed' : ''}`}
                            >
                                {loading ? (
                                    <>
                                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                        </svg>
                                        Authenticating...
                                    </>
                                ) : 'Sign In'}
                            </motion.button>
                        </form>

                        <div className="mt-10 text-center">
                            <p className="text-sm text-gray-500">
                                Authorized personnel only. All access attempts are logged.
                            </p>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default Login;
