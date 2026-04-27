import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ChefHat, Lock, Mail, ArrowRight, Loader2 } from 'lucide-react';
import { api } from '../api';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const googleBtnRef = useRef(null);
  const googleInitRef = useRef(false);

  const googleClientId = useMemo(() => import.meta.env.VITE_GOOGLE_CLIENT_ID, []);
  const isValidGoogleClientId = useMemo(() => {
    if (!googleClientId) return false;
    if (typeof googleClientId !== 'string') return false;
    const v = googleClientId.trim();
    return v.endsWith('.apps.googleusercontent.com');
  }, [googleClientId]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      const { data } = await api.post('/api/auth/login', {
        email,
        password,
      });
      
      localStorage.setItem('userInfo', JSON.stringify(data));
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Authentication failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!isValidGoogleClientId) return;
    if (!googleBtnRef.current) return;

    const initGoogle = () => {
      if (googleInitRef.current) return;
      if (!window.google?.accounts?.id) return;

      googleInitRef.current = true;
      window.google.accounts.id.initialize({
        client_id: googleClientId,
        callback: async (response) => {
          try {
            setError('');
            const { data } = await api.post('/api/auth/google', {
              credential: response.credential,
            });

            localStorage.setItem('userInfo', JSON.stringify(data));
            navigate('/dashboard');
          } catch (err) {
            const status = err?.response?.status;
            const serverMessage = err?.response?.data?.message;
            const clientMessage = err?.message;
            setError(
              serverMessage ||
                (status ? `Google sign-in failed (HTTP ${status}).` : null) ||
                clientMessage ||
                'Google sign-in failed.'
            );
          }
        },
      });

      googleBtnRef.current.innerHTML = '';
      window.google.accounts.id.renderButton(googleBtnRef.current, {
        theme: 'outline',
        size: 'large',
        width: 360,
      });
    };

    // If the script has already loaded, init immediately.
    if (window.google?.accounts?.id) {
      initGoogle();
      return;
    }

    // Otherwise, attach onload to the existing script tag.
    const existing = document.querySelector('script[src="https://accounts.google.com/gsi/client"]');
    if (existing) {
      const prevOnload = existing.onload;
      existing.onload = (...args) => {
        if (typeof prevOnload === 'function') prevOnload(...args);
        initGoogle();
      };
    }
  }, [googleClientId, navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-20 relative overflow-hidden">
      {/* Background elements to match the cinematic feel */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-[#bc5090]/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-[#ffa600]/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-md w-full glass-card p-10 relative z-10 border-white/5">
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-[#bc5090] to-[#8a508f] p-0.5 mb-6 shadow-2xl">
            <div className="w-full h-full bg-[#00202e] rounded-[14px] flex items-center justify-center">
              <ChefHat className="w-8 h-8 text-[#bc5090]" />
            </div>
          </div>
          <h1 className="text-4xl font-black text-white mb-2 tracking-tighter">
            <span className="text-gradient-light">Welcome</span> <span className="text-gradient-warm">Back</span>
          </h1>
          <p className="text-slate-400 text-sm font-light">Access your private culinary dashboard</p>
        </div>

        {error && (
          <div className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-xs text-center animate-pulse">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase tracking-[0.2em] text-[#bc5090] ml-1">Email Address</label>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none transition-colors group-focus-within:text-[#bc5090]">
                <Mail className="h-5 w-5 text-slate-500" />
              </div>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="block w-full pl-12 pr-4 py-4 bg-white/5 border border-white/10 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-[#bc5090]/50 focus:border-transparent transition-all"
                placeholder="julian@reserve.com"
              />
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between ml-1">
              <label className="text-[10px] font-black uppercase tracking-[0.2em] text-[#bc5090]">Password</label>
              <a href="#" className="text-[10px] text-slate-500 hover:text-white transition-colors">Forgot?</a>
            </div>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none transition-colors group-focus-within:text-[#bc5090]">
                <Lock className="h-5 w-5 text-slate-500" />
              </div>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="block w-full pl-12 pr-4 py-4 bg-white/5 border border-white/10 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-[#bc5090]/50 focus:border-transparent transition-all"
                placeholder="••••••••"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full btn-primary py-4 flex items-center justify-center gap-3 group relative overflow-hidden"
          >
            {loading ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <>
                <span>Sign In</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </>
            )}
          </button>
        </form>

        <div className="mt-6">
          {isValidGoogleClientId ? (
            <div className="flex flex-col items-center gap-3">
              <div className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">Or</div>
              <div ref={googleBtnRef} className="w-full flex justify-center" />
            </div>
          ) : (
            <p className="text-slate-500 text-[10px] text-center mt-2">
              Set <span className="text-slate-300 font-bold">VITE_GOOGLE_CLIENT_ID</span> to enable Google login.
            </p>
          )}
        </div>

        <div className="mt-10 text-center">
          <p className="text-slate-400 text-sm font-light">
            New to Epicurean?{' '}
            <Link to="/register" className="text-white font-bold hover:text-[#bc5090] transition-colors underline decoration-[#bc5090]/30 underline-offset-4">
              Create an Account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;

