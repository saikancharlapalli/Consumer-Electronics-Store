import React from 'react';
import { User, X, LogIn, LogOut, ArrowUpRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function AccountDrawer() {
  const {
    theme,
    navigate,
    accountOpen,
    setAccountOpen,
    user,
    isRegisteredUser,
    isAdmin,
    userRole,
    isFirebaseConfigured,
    profileName,
    setProfileName,
    profileEmail,
    setProfileEmail,
    handleSaveProfile,
    handleLogout
  } = useStore();

  if (!accountOpen) return null;

  return (
    <div className="fixed inset-0 z-50">
      <div
        onClick={() => setAccountOpen(false)}
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
      />
      <div
        className={`absolute right-0 top-0 bottom-0 w-full max-w-md ${theme.drawerSurface} shadow-2xl flex flex-col justify-between p-6 overflow-y-auto`}
      >
        <div className="space-y-5">
          <div
            className={`flex items-center justify-between pb-4 border-b ${
              theme.isDark ? 'border-white/10' : 'border-slate-900/10'
            }`}
          >
            <div className="flex items-center gap-2.5">
              <User className={`w-5 h-5 ${theme.accentText}`} />
              <h3
                className={`font-display text-lg font-bold ${theme.textPrimary}`}
              >
                Account Profile
              </h3>
            </div>
            <button
              type="button"
              onClick={() => setAccountOpen(false)}
              className={`p-2 rounded-xl ${theme.subSurface} ${theme.textPrimary}`}
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className={`${theme.subSurface} p-4 rounded-2xl space-y-2`}>
            <div
              className={`text-[11px] font-mono ${theme.textMuted} uppercase`}
            >
              Account Session ID (
              {isFirebaseConfigured ? 'Firebase' : 'Local Storage'})
            </div>
            <div
              className={`font-mono text-xs ${theme.accentText} break-all ${theme.cardSurface} p-2.5 rounded-xl`}
            >
              {user?.uid || 'Initializing...'}
            </div>
            <div className="flex items-center justify-between pt-1 text-xs">
              <span className={theme.textMuted}>Account Role</span>
              <span
                className={`font-bold ${
                  isAdmin ? 'text-[#EAB308]' : theme.textPrimary
                }`}
              >
                {isAdmin
                  ? 'Administrator'
                  : userRole === 'user'
                  ? 'Customer'
                  : 'Guest'}
              </span>
            </div>
          </div>

          {!isRegisteredUser ? (
            <button
              type="button"
              onClick={() => navigate('/login')}
              className={`w-full py-2.5 px-3 rounded-xl ${theme.accentBg} text-xs font-bold flex items-center justify-center gap-1.5 shadow-md`}
            >
              <LogIn className="w-3.5 h-3.5" />
              <span>Sign In</span>
            </button>
          ) : (
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => navigate('/profile')}
                className={`py-2.5 px-3 rounded-xl ${theme.subSurface} ${theme.textPrimary} text-xs font-bold flex items-center justify-center gap-1.5`}
              >
                <ArrowUpRight className="w-3.5 h-3.5" />
                <span>Full Profile</span>
              </button>
              <button
                type="button"
                onClick={handleLogout}
                className={`py-2.5 px-3 rounded-xl ${theme.subSurface} text-pink-500 text-xs font-bold flex items-center justify-center gap-1.5`}
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Sign Out</span>
              </button>
            </div>
          )}

          <form onSubmit={handleSaveProfile} className="space-y-4">
            <div>
              <label className={`block text-xs ${theme.textMuted} mb-1`}>
                Full Name
              </label>
              <input
                type="text"
                required
                value={profileName}
                onChange={(e) => setProfileName(e.target.value)}
                className={`w-full ${theme.inputSurface} rounded-xl px-3.5 py-2.5 text-sm outline-none`}
              />
            </div>
            <div>
              <label className={`block text-xs ${theme.textMuted} mb-1`}>
                Email Address
              </label>
              <input
                type="email"
                required
                value={profileEmail}
                onChange={(e) => setProfileEmail(e.target.value)}
                className={`w-full ${theme.inputSurface} rounded-xl px-3.5 py-2.5 text-sm outline-none`}
              />
            </div>
            <button
              type="submit"
              className={`w-full ${theme.ctaGradient} font-bold py-3 rounded-xl shadow-lg`}
            >
              Save Profile
            </button>
          </form>
        </div>

        <div className={`text-[11px] ${theme.textMuted} text-center pt-4`}>
          Your cart items, wishlist, reviews, and orders are saved
          automatically.
        </div>
      </div>
    </div>
  );
}
