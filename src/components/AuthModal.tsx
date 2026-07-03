import React, { useState } from 'react';
import { X, Lock, Mail, User as UserIcon, Shield, CheckCircle, AlertCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { api } from '../lib/api';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAuthSuccess: (user: any) => void;
}

export default function AuthModal({ isOpen, onClose, onAuthSuccess }: AuthModalProps) {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [role, setRole] = useState<'Customer' | 'Agent' | 'Admin'>('Customer');
  
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    setLoading(true);

    try {
      if (isLogin) {
        const user = await api.login({ email, password });
        setSuccess(`Welcome back, ${user.name}!`);
        setTimeout(() => {
          onAuthSuccess(user);
          onClose();
        }, 1500);
      } else {
        const user = await api.register({ name, email, password, role });
        setSuccess(`Account registered successfully as ${role}!`);
        setTimeout(() => {
          onAuthSuccess(user);
          onClose();
        }, 1500);
      }
    } catch (err: any) {
      setError(err.message || 'Authentication failed. Please verify your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-55 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 10 }}
        className="bg-white rounded-3xl p-6 md:p-8 border border-gray-100 shadow-2xl w-full max-w-md relative overflow-hidden"
      >
        {/* Background Accent Gradients */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-[#D4AF37]/5 rounded-full filter blur-xl" />
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-[#0F2D52]/5 rounded-full filter blur-xl" />

        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-full bg-gray-50 hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-all cursor-pointer z-10"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="mb-6 text-center">
          <span className="text-[10px] tracking-widest font-bold font-mono text-[#D4AF37] uppercase block mb-1">
            SECURE ACCESS GATEWAY
          </span>
          <h2 className="text-2xl font-sans font-bold text-[#0F2D52] tracking-tight">
            {isLogin ? 'Welcome back to Elysian' : 'Join Elysian Estates'}
          </h2>
          <p className="text-xs text-gray-500 font-light mt-1">
            {isLogin ? 'Login to access schedules, bookings, & payments' : 'Create an enterprise profile to explore elite portfolios'}
          </p>
        </div>

        {/* Tab Selectors */}
        <div className="flex bg-gray-50 p-1.5 rounded-2xl mb-6 border border-gray-150">
          <button
            onClick={() => { setIsLogin(true); setError(null); }}
            className={`flex-1 text-center py-2 text-xs font-bold uppercase tracking-wider rounded-xl transition-all cursor-pointer ${
              isLogin ? 'bg-[#0F2D52] text-white shadow-sm' : 'text-gray-500 hover:text-gray-800'
            }`}
          >
            Sign In
          </button>
          <button
            onClick={() => { setIsLogin(false); setError(null); }}
            className={`flex-1 text-center py-2 text-xs font-bold uppercase tracking-wider rounded-xl transition-all cursor-pointer ${
              !isLogin ? 'bg-[#0F2D52] text-white shadow-sm' : 'text-gray-500 hover:text-gray-800'
            }`}
          >
            Register
          </button>
        </div>

        {/* Action Status Prompts */}
        {error && (
          <div className="mb-5 p-3 rounded-xl bg-red-50 border border-red-100 flex items-start gap-2.5 text-xs text-red-700 animate-shake">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        {success && (
          <div className="mb-5 p-3 rounded-xl bg-emerald-50 border border-emerald-100 flex items-start gap-2.5 text-xs text-emerald-800 animate-pulse">
            <CheckCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{success}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {!isLogin && (
            <div>
              <label className="block text-[10px] uppercase tracking-widest font-bold text-gray-400 mb-1">Full Name</label>
              <div className="relative">
                <span className="absolute left-3 top-2.5 text-gray-400">
                  <UserIcon className="w-4 h-4" />
                </span>
                <input
                  type="text"
                  required
                  placeholder="e.g. Alexis Jordan"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-gray-50 text-xs py-2.5 pl-10 pr-3 rounded-xl border border-gray-200 focus:border-[#0F2D52] focus:bg-white outline-none transition-all"
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-[10px] uppercase tracking-widest font-bold text-gray-400 mb-1">Email Address</label>
            <div className="relative">
              <span className="absolute left-3 top-2.5 text-gray-400">
                <Mail className="w-4 h-4" />
              </span>
              <input
                type="email"
                required
                placeholder="e.g. user@elysian.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-gray-50 text-xs py-2.5 pl-10 pr-3 rounded-xl border border-gray-200 focus:border-[#0F2D52] focus:bg-white outline-none transition-all"
              />
            </div>
          </div>

          <div>
            <label className="block text-[10px] uppercase tracking-widest font-bold text-gray-400 mb-1">Password</label>
            <div className="relative">
              <span className="absolute left-3 top-2.5 text-gray-400">
                <Lock className="w-4 h-4" />
              </span>
              <input
                type="password"
                required
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-gray-50 text-xs py-2.5 pl-10 pr-3 rounded-xl border border-gray-200 focus:border-[#0F2D52] focus:bg-white outline-none transition-all"
              />
            </div>
          </div>

          {!isLogin && (
            <div>
              <label className="block text-[10px] uppercase tracking-widest font-bold text-gray-400 mb-1">User Segment Access</label>
              <div className="relative">
                <span className="absolute left-3 top-2.5 text-gray-400">
                  <Shield className="w-4 h-4" />
                </span>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value as any)}
                  className="w-full bg-gray-50 text-xs py-2.5 pl-10 pr-3 rounded-xl border border-gray-200 focus:border-[#0F2D52] focus:bg-white outline-none transition-all cursor-pointer"
                >
                  <option value="Customer">Customer (View & Book tours)</option>
                  <option value="Agent">Agent (Post listings, manage leads)</option>
                  <option value="Admin">Admin (Full administrative credentials)</option>
                </select>
              </div>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 px-4 bg-[#0F2D52] hover:bg-[#1a3f6d] text-white rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-300 shadow-md cursor-pointer flex items-center justify-center gap-2"
          >
            {loading ? (
              <span className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
            ) : isLogin ? (
              'Verify Credentials'
            ) : (
              'Create Security Profile'
            )}
          </button>
        </form>

        <div className="text-center mt-6 text-[10px] text-gray-400 font-mono">
          <span>Protected by AES-256 SSL & Antigravity Security Guard</span>
        </div>
      </motion.div>
    </div>
  );
}
