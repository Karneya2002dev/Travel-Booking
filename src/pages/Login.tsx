import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAppDispatch } from '@/hooks/useAppDispatch';
import { loginSuccess } from '@/store/authSlice';
import { Mail, Lock, Eye, EyeOff, Bus } from 'lucide-react';
import { motion } from 'framer-motion';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const handleLogin = () => {
    setLoading(true);
    setTimeout(() => {
      dispatch(loginSuccess({
        user: { id: '1', name: 'Rahul Sharma', email, phone: '+91 98765 43210' },
        token: 'mock-token',
      }));
      setLoading(false);
      navigate('/');
    }, 1500);
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-sm"
      >
        <div className="text-center mb-8">
          <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center mx-auto mb-3">
            <Bus className="w-6 h-6 text-primary-foreground" />
          </div>
          <h1 className="text-2xl font-bold">Welcome back</h1>
          <p className="text-sm text-muted-foreground">Login to your BusGo account</p>
        </div>

        <div className="bg-card rounded-2xl border p-6 space-y-4">
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="email" value={email} onChange={e => setEmail(e.target.value)}
              className="w-full pl-9 pr-3 py-3 rounded-xl bg-secondary text-sm border-0 outline-none focus:ring-2 focus:ring-primary/20"
              placeholder="Email address"
            />
          </div>
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type={showPass ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)}
              className="w-full pl-9 pr-10 py-3 rounded-xl bg-secondary text-sm border-0 outline-none focus:ring-2 focus:ring-primary/20"
              placeholder="Password"
            />
            <button onClick={() => setShowPass(!showPass)} className="absolute right-3 top-1/2 -translate-y-1/2">
              {showPass ? <EyeOff className="w-4 h-4 text-muted-foreground" /> : <Eye className="w-4 h-4 text-muted-foreground" />}
            </button>
          </div>

          <button
            onClick={handleLogin}
            disabled={!email || !password || loading}
            className="w-full py-3 bg-primary text-primary-foreground rounded-xl font-semibold text-sm hover:opacity-90 transition-opacity disabled:opacity-40"
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>

          <p className="text-center text-xs text-muted-foreground">
            Don't have an account?{' '}
            <Link to="/signup" className="text-primary font-medium">Sign Up</Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;
