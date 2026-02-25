import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAppDispatch } from '@/hooks/useAppDispatch';
import { loginSuccess } from '@/store/authSlice';
import { Mail, Lock, User, Phone, Bus } from 'lucide-react';
import { motion } from 'framer-motion';

const Signup = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhoneVal] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const handleSignup = () => {
    setLoading(true);
    setTimeout(() => {
      dispatch(loginSuccess({
        user: { id: '1', name, email, phone },
        token: 'mock-token',
      }));
      setLoading(false);
      navigate('/');
    }, 1500);
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-sm">
        <div className="text-center mb-8">
          <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center mx-auto mb-3">
            <Bus className="w-6 h-6 text-primary-foreground" />
          </div>
          <h1 className="text-2xl font-bold">Create Account</h1>
          <p className="text-sm text-muted-foreground">Join BusGo today</p>
        </div>
        <div className="bg-card rounded-2xl border p-6 space-y-4">
          <div className="relative">
            <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input value={name} onChange={e => setName(e.target.value)} className="w-full pl-9 pr-3 py-3 rounded-xl bg-secondary text-sm border-0 outline-none focus:ring-2 focus:ring-primary/20" placeholder="Full name" />
          </div>
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input type="email" value={email} onChange={e => setEmail(e.target.value)} className="w-full pl-9 pr-3 py-3 rounded-xl bg-secondary text-sm border-0 outline-none focus:ring-2 focus:ring-primary/20" placeholder="Email address" />
          </div>
          <div className="relative">
            <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input type="tel" value={phone} onChange={e => setPhoneVal(e.target.value)} className="w-full pl-9 pr-3 py-3 rounded-xl bg-secondary text-sm border-0 outline-none focus:ring-2 focus:ring-primary/20" placeholder="Phone number" />
          </div>
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input type="password" value={password} onChange={e => setPassword(e.target.value)} className="w-full pl-9 pr-3 py-3 rounded-xl bg-secondary text-sm border-0 outline-none focus:ring-2 focus:ring-primary/20" placeholder="Password" />
          </div>
          <button onClick={handleSignup} disabled={!name || !email || !password || loading} className="w-full py-3 bg-primary text-primary-foreground rounded-xl font-semibold text-sm hover:opacity-90 transition-opacity disabled:opacity-40">
            {loading ? 'Creating account...' : 'Sign Up'}
          </button>
          <p className="text-center text-xs text-muted-foreground">
            Already have an account? <Link to="/login" className="text-primary font-medium">Login</Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default Signup;
