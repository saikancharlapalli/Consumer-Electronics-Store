import React, { useState, useEffect, useRef } from 'react';
import {
  Search,
  X,
  Heart,
  ShoppingBag,
  Sliders,
  Scale,
  Package,
  User,
  Sun,
  Sunset,
  Crown,
  MessageCircle,
  Mic,
  MicOff,
  LogIn,
  LogOut,
  ArrowRight
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { INTERFACE_THEMES } from '../styles/themes';

const THEME_ORDER = ['emerald', 'sunset', 'alabaster'];

export default function Navbar() {
  const {
    currentPath,
    navigate,
    isRegisteredUser,
    isAdmin,
    openAdminStudio,
    profileName,
    handleLogout,
    activeThemeId,
    setActiveThemeId,
    theme,
    searchQuery,
    setSearchQuery,
    handleSearchChange,
    searchResultsPreview,
    openQuickView,
    mobileSearchOpen,
    setMobileSearchOpen,
    isListeningVoice,
    handleVoiceSearch,
    setAiAssistantOpen,
    setCompareOpen,
    compareIds,
    setOrdersOpen,
    orders,
    adminOrders,
    setWishlistOpen,
    wishlist,
    setAccountOpen,
    setCartOpen,
    cartTotals,
    showToast
  } = useStore();

  const [searchDropdownOpen, setSearchDropdownOpen] = useState(false);
  const desktopSearchRef = useRef(null);

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (
        desktopSearchRef.current &&
        !desktopSearchRef.current.contains(event.target)
      ) {
        setSearchDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const handleSearchSubmit = (e) => {
    if (e) e.preventDefault();
    setSearchDropdownOpen(false);
    setMobileSearchOpen(false);
    if (currentPath !== '/' && currentPath !== '/catalog') {
      navigate('/#catalog');
    } else {
      const catalogEl = document.getElementById('catalog');
      if (catalogEl) {
        catalogEl.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const cycleTheme = () => {
    const idx = THEME_ORDER.indexOf(activeThemeId);
    const nextId = THEME_ORDER[(idx + 1) % THEME_ORDER.length];
    setActiveThemeId(nextId);
    showToast(`Theme switched to ${INTERFACE_THEMES[nextId].name}`, 'cyan');
  };

  return (
    <header className="sticky top-3 z-40 px-3 sm:px-6 lg:px-8 pt-1">
      <div
        className={`max-w-7xl mx-auto rounded-2xl ${theme.navSurface} px-3 sm:px-5 h-16 flex items-center justify-between gap-2 transition-all duration-300`}
      >
        <button
          type="button"
          onClick={() => navigate('/')}
          className="flex items-center gap-2.5 group shrink-0 text-left"
        >
          <img
            src="/images/krishna-logo.png"
            alt="Krishna ElectroHub Logo"
            className="w-10 h-10 rounded-xl object-contain shadow-md transition-transform duration-300 group-hover:scale-105 shrink-0"
          />
          <div className="leading-none">
            <span
              className={`font-display font-bold text-sm sm:text-[15px] tracking-tight ${theme.textPrimary} block leading-tight whitespace-nowrap`}
            >
              KRISHNA ELECTROHUB
            </span>
            <span
              className={`block text-[10px] font-mono font-semibold tracking-wide ${theme.accentText} leading-tight whitespace-nowrap`}
            >
              Consumer Electronics Store
            </span>
            <span
              className={`hidden sm:block text-[9px] ${theme.textMuted} leading-tight whitespace-nowrap`}
            >
              Powering Your Digital Lifestyle
            </span>
          </div>
        </button>

        <div
          className={`hidden xl:flex items-center p-1 rounded-xl ${theme.subSurface} gap-1 shrink-0`}
          title="Switch Color Theme"
        >
          <button
            type="button"
            onClick={() => {
              setActiveThemeId('emerald');
              showToast('Theme switched to Emerald Dark', 'emerald');
            }}
            className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              activeThemeId === 'emerald'
                ? 'bg-gradient-to-r from-[#059669] to-[#D4AF37] text-[#07110C] shadow-sm font-bold'
                : `${theme.textSecondary} hover:opacity-80`
            }`}
          >
            <Crown className="w-3.5 h-3.5 text-[#EAB308]" />
            <span>Emerald</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setActiveThemeId('sunset');
              showToast('Theme switched to Warm Cream', 'amber');
            }}
            className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              activeThemeId === 'sunset'
                ? 'bg-gradient-to-r from-[#F97316] to-[#7C3AED] text-white shadow-sm font-bold'
                : `${theme.textSecondary} hover:opacity-80`
            }`}
          >
            <Sunset className="w-3.5 h-3.5 text-[#F97316]" />
            <span>Sunset</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setActiveThemeId('alabaster');
              showToast('Theme switched to Light Studio', 'cyan');
            }}
            className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              activeThemeId === 'alabaster'
                ? 'bg-[#FF4D00] text-white shadow-sm font-bold'
                : `${theme.textSecondary} hover:opacity-80`
            }`}
          >
            <Sun className="w-3.5 h-3.5 text-[#FF4D00]" />
            <span>Alabaster</span>
          </button>
        </div>

        <div
          ref={desktopSearchRef}
          className="hidden lg:flex items-center flex-1 max-w-[240px] xl:max-w-xs mx-1 relative"
        >
          <form
            onSubmit={handleSearchSubmit}
            className="w-full relative flex items-center"
          >
            <Search
              className={`w-4 h-4 ${theme.textMuted} absolute left-3 pointer-events-none`}
            />
            <input
              type="text"
              value={searchQuery}
              onFocus={() => setSearchDropdownOpen(true)}
              onChange={(e) => {
                handleSearchChange(e.target.value);
                setSearchDropdownOpen(true);
              }}
              placeholder={
                isListeningVoice ? 'Listening...' : 'Search products...'
              }
              className={`w-full ${theme.inputSurface} rounded-xl pl-9 pr-14 py-2 text-xs outline-none transition-all`}
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSearchDropdownOpen(false);
                }}
                className={`absolute right-8 ${theme.textMuted} hover:opacity-80`}
                title="Clear search"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
            <button
              type="button"
              onClick={handleVoiceSearch}
              className={`absolute right-1.5 p-1.5 rounded-lg transition-all ${
                isListeningVoice
                  ? 'bg-red-500 text-white'
                  : `${theme.subSurface} ${theme.accentText} hover:scale-105`
              }`}
              title="Voice search"
            >
              {isListeningVoice ? (
                <MicOff className="w-3.5 h-3.5" />
              ) : (
                <Mic className="w-3.5 h-3.5" />
              )}
            </button>
          </form>

          {searchDropdownOpen && searchQuery.trim().length > 0 && (
            <div
              className={`absolute left-0 top-full mt-2 w-[340px] max-w-[90vw] rounded-2xl ${theme.panelSurface} overflow-hidden z-50`}
            >
              {searchResultsPreview.length > 0 ? (
                <>
                  <div className="max-h-72 overflow-y-auto divide-y divide-current/10">
                    {searchResultsPreview.slice(0, 5).map((item) => (
                      <button
                        key={item.id || item.sku}
                        type="button"
                        onClick={() => {
                          openQuickView(item);
                          setSearchDropdownOpen(false);
                        }}
                        className="w-full px-3.5 py-2.5 flex items-center gap-3 text-left hover:bg-black/10 transition"
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-10 h-10 rounded-lg object-cover shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <div
                            className={`text-xs font-bold ${theme.textPrimary} truncate`}
                          >
                            {item.name}
                          </div>
                          <div className={`text-[10px] ${theme.textMuted} truncate`}>
                            {item.categoryLabel} • {item.sku}
                          </div>
                        </div>
                        <span
                          className={`text-xs font-mono font-bold ${theme.accentText} shrink-0`}
                        >
                          ${Number(item.price).toLocaleString()}
                        </span>
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={handleSearchSubmit}
                    className={`w-full px-3.5 py-2.5 text-xs font-bold ${theme.subSurface} ${theme.accentText} flex items-center justify-between hover:opacity-90 transition`}
                  >
                    <span>
                      View all {searchResultsPreview.length} matching products
                    </span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </>
              ) : (
                <div className="p-4 text-center space-y-2">
                  <p className={`text-xs ${theme.textSecondary}`}>
                    No products matching &ldquo;{searchQuery}&rdquo;
                  </p>
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className={`text-[11px] font-bold ${theme.accentText} hover:underline`}
                  >
                    Clear search
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
          <button
            type="button"
            onClick={cycleTheme}
            className={`hidden sm:flex xl:hidden p-2 rounded-xl ${theme.subSurface} ${theme.accentText} hover:opacity-85 transition`}
            title={`Theme: ${theme.name}`}
          >
            {activeThemeId === 'emerald' ? (
              <Crown className="w-4 h-4" />
            ) : activeThemeId === 'sunset' ? (
              <Sunset className="w-4 h-4" />
            ) : (
              <Sun className="w-4 h-4" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setAiAssistantOpen(true)}
            className={`hidden sm:flex items-center gap-1.5 px-2.5 py-2 rounded-xl ${theme.ctaGradient} font-bold text-xs shadow-md transition hover:scale-[1.03]`}
            title="Product Assistant"
          >
            <MessageCircle className="w-4 h-4" />
            <span className="hidden xl:inline">Help</span>
          </button>

          {isAdmin && (
            <button
              type="button"
              onClick={openAdminStudio}
              className="hidden md:flex items-center gap-1 px-2.5 py-2 rounded-xl bg-[#D4AF37]/20 text-[#EAB308] border border-[#D4AF37]/40 text-xs font-bold transition"
              title="Open Inventory Manager"
            >
              <Sliders className="w-3.5 h-3.5" />
              <span className="hidden xl:inline">Inventory</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setCompareOpen(true)}
            className={`relative p-2 rounded-xl ${theme.subSurface} ${theme.textPrimary} hover:opacity-85 transition`}
            title="Compare products"
          >
            <Scale className="w-4 h-4" />
            {compareIds.length > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-blue-600 text-white text-[10px] font-bold flex items-center justify-center">
                {compareIds.length}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setOrdersOpen(true)}
            className={`hidden sm:flex relative p-2 rounded-xl ${theme.subSurface} ${theme.textPrimary} hover:opacity-85 transition`}
            title="Orders"
          >
            <Package className="w-4 h-4" />
            {(isAdmin ? adminOrders.length : orders.length) > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-emerald-500 text-white text-[10px] font-bold flex items-center justify-center">
                {isAdmin ? adminOrders.length : orders.length}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setWishlistOpen(true)}
            className={`hidden sm:flex relative p-2 rounded-xl ${theme.subSurface} ${theme.textPrimary} hover:opacity-85 transition`}
            title="Wishlist"
          >
            <Heart className="w-4 h-4" />
            {wishlist.length > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-pink-500 text-white text-[10px] font-bold flex items-center justify-center">
                {wishlist.length}
              </span>
            )}
          </button>

          {!isRegisteredUser ? (
            <button
              type="button"
              onClick={() => navigate('/login')}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition ${
                ['/auth', '/login', '/admin-login'].includes(currentPath)
                  ? theme.accentBg
                  : `${theme.accentSoft} hover:opacity-90`
              }`}
              title="Sign In"
            >
              <LogIn className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Sign In</span>
            </button>
          ) : (
            <>
              <button
                type="button"
                onClick={() => navigate('/profile')}
                className={`flex items-center gap-1.5 px-2.5 py-2 rounded-xl text-xs font-bold transition ${
                  currentPath === '/profile'
                    ? theme.accentBg
                    : isAdmin
                    ? 'bg-[#D4AF37]/20 text-[#EAB308] border border-[#D4AF37]/40'
                    : `${theme.subSurface} ${theme.textPrimary}`
                }`}
                title={isAdmin ? 'Admin Profile' : 'Account Profile'}
              >
                {isAdmin ? (
                  <Crown className="w-3.5 h-3.5" />
                ) : (
                  <User className="w-3.5 h-3.5" />
                )}
                <span className="hidden md:inline max-w-[90px] truncate">
                  {isAdmin ? 'Admin' : profileName}
                </span>
              </button>
              <button
                type="button"
                onClick={handleLogout}
                className={`hidden md:flex p-2 rounded-xl ${theme.subSurface} text-pink-500 hover:opacity-85 transition`}
                title="Sign Out"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </>
          )}

          <button
            type="button"
            onClick={() => setAccountOpen(true)}
            className={`hidden md:flex p-2 rounded-xl ${theme.subSurface} ${theme.textPrimary} hover:opacity-85 transition`}
            title="Account Drawer"
          >
            <User className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className={`relative flex items-center gap-1.5 px-3 py-2 rounded-xl ${theme.accentBg} font-semibold text-xs shadow-md transition-all hover:scale-[1.02]`}
          >
            <ShoppingBag className="w-4 h-4" />
            <span className="hidden sm:inline">Cart</span>
            <span className="px-1.5 py-0.5 rounded-md bg-black/20 text-[11px] font-mono font-bold">
              {cartTotals.totalItems}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileSearchOpen(!mobileSearchOpen)}
            className={`lg:hidden p-2 rounded-xl ${theme.subSurface} ${theme.textPrimary}`}
            title="Search"
          >
            <Search className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="sm:hidden mt-2 flex items-center justify-center gap-1.5">
        {THEME_ORDER.map((tid) => (
          <button
            key={tid}
            type="button"
            onClick={() => setActiveThemeId(tid)}
            className={`px-3 py-1 rounded-full text-[11px] font-mono uppercase font-bold border transition ${
              activeThemeId === tid
                ? `${theme.accentBg} border-transparent`
                : `${theme.navSurface} ${theme.textSecondary}`
            }`}
          >
            {INTERFACE_THEMES[tid].shortName}
          </button>
        ))}
      </div>

      {mobileSearchOpen && (
        <div className="lg:hidden mt-2 max-w-7xl mx-auto">
          <form onSubmit={handleSearchSubmit} className="relative">
            <Search
              className={`w-4 h-4 ${theme.textMuted} absolute left-3.5 top-3 pointer-events-none`}
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => handleSearchChange(e.target.value)}
              placeholder={
                isListeningVoice ? 'Listening...' : 'Search products...'
              }
              className={`w-full ${theme.inputSurface} rounded-xl pl-10 pr-20 py-2.5 text-sm outline-none shadow-lg`}
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className={`absolute right-11 top-2.5 p-1 ${theme.textMuted}`}
                title="Clear search"
              >
                <X className="w-4 h-4" />
              </button>
            )}
            <button
              type="button"
              onClick={handleVoiceSearch}
              className={`absolute right-2.5 top-2 p-1.5 rounded-lg transition ${
                isListeningVoice
                  ? 'bg-red-500 text-white'
                  : `${theme.subSurface} ${theme.accentText}`
              }`}
              title="Voice Search"
            >
              {isListeningVoice ? (
                <MicOff className="w-4 h-4" />
              ) : (
                <Mic className="w-4 h-4" />
              )}
            </button>
          </form>

          {searchQuery.trim().length > 0 && (
            <div
              className={`mt-2 rounded-2xl ${theme.panelSurface} overflow-hidden shadow-xl`}
            >
              {searchResultsPreview.length > 0 ? (
                <>
                  {searchResultsPreview.slice(0, 4).map((item) => (
                    <button
                      key={item.id || item.sku}
                      type="button"
                      onClick={() => {
                        openQuickView(item);
                        setMobileSearchOpen(false);
                      }}
                      className="w-full px-3.5 py-2.5 flex items-center gap-3 text-left border-b border-current/10"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-9 h-9 rounded-lg object-cover shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <div
                          className={`text-xs font-bold ${theme.textPrimary} truncate`}
                        >
                          {item.name}
                        </div>
                        <div className={`text-[10px] ${theme.textMuted}`}>
                          {item.categoryLabel}
                        </div>
                      </div>
                      <span
                        className={`text-xs font-mono font-bold ${theme.accentText}`}
                      >
                        ${Number(item.price).toLocaleString()}
                      </span>
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={handleSearchSubmit}
                    className={`w-full px-3.5 py-2 text-xs font-bold ${theme.subSurface} ${theme.accentText} flex items-center justify-center gap-1`}
                  >
                    <span>
                      See all {searchResultsPreview.length} results in Catalog
                    </span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </>
              ) : (
                <div className={`p-3 text-center text-xs ${theme.textSecondary}`}>
                  No products matching &ldquo;{searchQuery}&rdquo;
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </header>
  );
}
