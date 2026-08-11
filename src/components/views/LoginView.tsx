import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { ShoppingBag, Lock, Mail, User, ShieldCheck } from 'lucide-react';

export const LoginView: React.FC = () => {
  const { login, signup } = useApp();

  const [mode, setMode] = useState<'login' | 'signup'>('login');

  // Login form state
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginRole, setLoginRole] = useState('Admin');
  const [loginError, setLoginError] = useState('');

  // Signup form state
  const [signupName, setSignupName] = useState('');
  const [signupEmail, setSignupEmail] = useState('');
  const [signupPassword, setSignupPassword] = useState('');
  const [signupConfirmPassword, setSignupConfirmPassword] = useState('');
  const [signupError, setSignupError] = useState('');

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');

    if (!loginEmail.trim() || !loginPassword.trim()) {
      setLoginError('Please enter email and password');
      return;
    }

    const success = login(loginEmail.trim(), loginPassword.trim(), loginRole);
    if (!success) {
      setLoginError('Please enter email and password');
    }
  };

  const handleSignupSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSignupError('');

    if (!signupName.trim() || !signupEmail.trim() || !signupPassword.trim() || !signupConfirmPassword.trim()) {
      setSignupError('Please fill in all required fields');
      return;
    }

    if (signupPassword !== signupConfirmPassword) {
      setSignupError('Passwords do not match');
      return;
    }

    const success = signup(signupName.trim(), signupEmail.trim(), signupPassword.trim());
    if (!success) {
      setSignupError('Please fill in all required fields');
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-slate-900 border border-slate-800 rounded-lg p-6 sm:p-8 space-y-6">
        
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-lg bg-emerald-600 flex items-center justify-center mx-auto text-white">
            <ShoppingBag className="w-6 h-6" />
          </div>
          <h1 className="text-xl font-bold text-white">Supermarket POS</h1>
          <p className="text-xs text-slate-400">
            {mode === 'login' ? 'Sign in to access store management' : 'Create an account to get started'}
          </p>
        </div>

        {/* Auth Mode Toggle */}
        <div className="flex border-b border-slate-800 pb-1 gap-2 text-sm font-medium">
          <button
            type="button"
            onClick={() => {
              setMode('login');
              setLoginError('');
              setSignupError('');
            }}
            className={`flex-1 py-2 rounded-md text-xs font-semibold text-center transition ${
              mode === 'login'
                ? 'bg-slate-800 text-white'
                : 'text-slate-400 hover:text-white'
            }`}
            id="tab-login-btn"
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('signup');
              setLoginError('');
              setSignupError('');
            }}
            className={`flex-1 py-2 rounded-md text-xs font-semibold text-center transition ${
              mode === 'signup'
                ? 'bg-slate-800 text-white'
                : 'text-slate-400 hover:text-white'
            }`}
            id="tab-signup-btn"
          >
            Create Account
          </button>
        </div>

        {/* LOGIN FORM */}
        {mode === 'login' && (
          <form onSubmit={handleLoginSubmit} className="space-y-4">
            {loginError && (
              <div
                className="p-3 bg-red-950/60 border border-red-800/80 rounded-md text-xs text-red-300 font-medium"
                id="login-error-msg"
              >
                {loginError}
              </div>
            )}

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">
                Email or Username *
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
                <input
                  type="text"
                  placeholder="zaid@greenmart.ae"
                  value={loginEmail}
                  onChange={e => setLoginEmail(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 focus:border-emerald-500 rounded-md pl-9 pr-3 py-2 text-sm text-white placeholder-slate-500 focus:outline-none"
                  id="login-email-input"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">
                Password *
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
                <input
                  type="password"
                  placeholder="••••••••"
                  value={loginPassword}
                  onChange={e => setLoginPassword(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 focus:border-emerald-500 rounded-md pl-9 pr-3 py-2 text-sm text-white placeholder-slate-500 focus:outline-none"
                  id="login-password-input"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">
                Role (Select demo role)
              </label>
              <div className="relative">
                <ShieldCheck className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
                <select
                  value={loginRole}
                  onChange={e => setLoginRole(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 focus:border-emerald-500 rounded-md pl-9 pr-3 py-2 text-xs text-white focus:outline-none"
                  id="login-role-select"
                >
                  <option value="Admin">Admin (Full Dashboard)</option>
                  <option value="Manager">Store Manager</option>
                  <option value="Cashier">Cashier (Direct to POS Till)</option>
                </select>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold rounded-md text-sm transition mt-2"
              id="login-btn"
            >
              Sign In
            </button>

            <div className="text-center pt-2">
              <button
                type="button"
                onClick={() => {
                  setMode('signup');
                  setLoginError('');
                }}
                className="text-xs text-slate-400 hover:text-white transition"
                id="toggle-auth-mode-btn"
              >
                Don't have an account? <span className="text-emerald-400 font-semibold">Sign Up</span>
              </button>
            </div>
          </form>
        )}

        {/* SIGNUP FORM */}
        {mode === 'signup' && (
          <form onSubmit={handleSignupSubmit} className="space-y-4">
            {signupError && (
              <div
                className="p-3 bg-red-950/60 border border-red-800/80 rounded-md text-xs text-red-300 font-medium"
                id="signup-error-msg"
              >
                {signupError}
              </div>
            )}

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">
                Full Name *
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
                <input
                  type="text"
                  placeholder="e.g. Zaid Hassan"
                  value={signupName}
                  onChange={e => setSignupName(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 focus:border-emerald-500 rounded-md pl-9 pr-3 py-2 text-sm text-white placeholder-slate-500 focus:outline-none"
                  id="signup-name-input"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">
                Email Address *
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
                <input
                  type="email"
                  placeholder="zaid@greenmart.ae"
                  value={signupEmail}
                  onChange={e => setSignupEmail(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 focus:border-emerald-500 rounded-md pl-9 pr-3 py-2 text-sm text-white placeholder-slate-500 focus:outline-none"
                  id="signup-email-input"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">
                Password *
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
                <input
                  type="password"
                  placeholder="••••••••"
                  value={signupPassword}
                  onChange={e => setSignupPassword(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 focus:border-emerald-500 rounded-md pl-9 pr-3 py-2 text-sm text-white placeholder-slate-500 focus:outline-none"
                  id="signup-password-input"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">
                Confirm Password *
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
                <input
                  type="password"
                  placeholder="••••••••"
                  value={signupConfirmPassword}
                  onChange={e => setSignupConfirmPassword(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 focus:border-emerald-500 rounded-md pl-9 pr-3 py-2 text-sm text-white placeholder-slate-500 focus:outline-none"
                  id="signup-confirm-password-input"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold rounded-md text-sm transition mt-2"
              id="signup-btn"
            >
              Create Account
            </button>

            <div className="text-center pt-2">
              <button
                type="button"
                onClick={() => {
                  setMode('login');
                  setSignupError('');
                }}
                className="text-xs text-slate-400 hover:text-white transition"
                id="toggle-auth-mode-btn"
              >
                Already have an account? <span className="text-emerald-400 font-semibold">Sign In</span>
              </button>
            </div>
          </form>
        )}

      </div>
    </div>
  );
};
