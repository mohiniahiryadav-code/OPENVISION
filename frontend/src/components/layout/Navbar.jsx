import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  Glasses, Menu, X, Sun, Moon, Cpu, Radio, Sparkles, BookOpen,
  Code2, GraduationCap, Users, Settings, User, LogOut, ChevronDown
} from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';

const primaryLinks = [
  { to: '/projects', label: 'Explore' },
  { to: '/hardware', label: 'Hardware Lab', icon: Cpu },
  { to: '/dashboard', label: 'Live Dashboard', icon: Radio },
  { to: '/ai-lab', label: 'AI Vision Lab', icon: Sparkles },
  { to: '/docs', label: 'Docs', icon: BookOpen },
  { to: '/playground', label: 'Playground', icon: Code2 },
  { to: '/learn', label: 'Learn', icon: GraduationCap },
  { to: '/community', label: 'Community', icon: Users },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-40 border-b border-ov-border bg-ov-bg/85 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-2.5 shrink-0 group">
          <div className="w-9 h-9 rounded-lg bg-[#83E1B1]/15 border border-[#83E1B1]/40 flex items-center justify-center group-hover:bg-[#83E1B1]/25 transition-colors">
            <Glasses className="w-5 h-5 text-[#83E1B1]" />
          </div>
          <div className="leading-tight">
            <span className="font-display font-bold text-lg tracking-tight text-ov-text">OpenVision</span>
            <span className="hidden sm:block text-[10px] font-mono text-ov-muted uppercase tracking-widest">
              Open Smart Glasses
            </span>
          </div>
        </Link>

        <nav className="hidden xl:flex items-center gap-1">
          {primaryLinks.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-[#83E1B1]/15 text-[#83E1B1]'
                    : 'text-ov-muted hover:text-ov-text hover:bg-ov-surface'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="p-2 rounded-lg border border-ov-border bg-ov-surface text-ov-muted hover:text-ov-text hover:border-ov-accent/50 transition-colors"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          {user ? (
            <div className="relative">
              <button
                onClick={() => setUserMenuOpen((o) => !o)}
                className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-ov-border bg-ov-surface hover:border-ov-accent/50 text-sm"
              >
                <div className="w-6 h-6 rounded-full bg-[#83E1B1]/20 text-[#83E1B1] flex items-center justify-center font-mono text-xs font-bold">
                  {user.name?.[0]?.toUpperCase() || 'U'}
                </div>
                <span className="hidden sm:inline font-medium text-ov-text">{user.username}</span>
                <ChevronDown className="w-3.5 h-3.5 text-ov-muted" />
              </button>
              {userMenuOpen && (
                <div
                  onMouseLeave={() => setUserMenuOpen(false)}
                  className="absolute right-0 mt-2 w-48 rounded-xl border border-ov-border bg-ov-card shadow-2xl py-1.5 z-50"
                >
                  <Link
                    to="/profile"
                    onClick={() => setUserMenuOpen(false)}
                    className="flex items-center gap-2 px-4 py-2 text-sm text-ov-text hover:bg-ov-surface"
                  >
                    <User className="w-4 h-4 text-[#83E1B1]" /> Profile
                  </Link>
                  <Link
                    to="/settings"
                    onClick={() => setUserMenuOpen(false)}
                    className="flex items-center gap-2 px-4 py-2 text-sm text-ov-text hover:bg-ov-surface"
                  >
                    <Settings className="w-4 h-4 text-[#83E1B1]" /> Settings
                  </Link>
                  <button
                    onClick={() => {
                      logout();
                      setUserMenuOpen(false);
                      navigate('/');
                    }}
                    className="w-full flex items-center gap-2 px-4 py-2 text-sm text-red-400 hover:bg-ov-surface"
                  >
                    <LogOut className="w-4 h-4" /> Sign Out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link to="/auth" className="ov-btn-primary !py-2 !px-4 text-xs sm:text-sm">
              Sign In
            </Link>
          )}

          <button
            onClick={() => setMobileOpen((o) => !o)}
            className="xl:hidden p-2 rounded-lg border border-ov-border bg-ov-surface text-ov-text"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="xl:hidden border-t border-ov-border bg-ov-surface px-4 py-3 space-y-1">
          {primaryLinks.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `block px-3 py-2 rounded-lg text-sm font-medium ${
                  isActive ? 'bg-[#83E1B1]/15 text-[#83E1B1]' : 'text-ov-muted hover:text-ov-text'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
          <div className="pt-2 border-t border-ov-border flex gap-2">
            <Link to="/esp32-setup" onClick={() => setMobileOpen(false)} className="text-xs text-ov-muted hover:text-ov-accent px-3 py-1.5">
              ESP32 Setup
            </Link>
            <Link to="/contribute" onClick={() => setMobileOpen(false)} className="text-xs text-ov-muted hover:text-ov-accent px-3 py-1.5">
              Contribute
            </Link>
            <Link to="/about" onClick={() => setMobileOpen(false)} className="text-xs text-ov-muted hover:text-ov-accent px-3 py-1.5">
              About
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
