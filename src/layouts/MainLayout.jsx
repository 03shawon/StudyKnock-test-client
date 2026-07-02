import { BookOpen, CalendarCheck, LibraryBig, LogOut, Menu, Moon, Plus, Sun, UserRound, X } from 'lucide-react';
import { useState } from 'react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { useTheme } from '../context/ThemeContext.jsx';

const publicLinks = [
  { to: '/', label: 'Home' },
  { to: '/rooms', label: 'Rooms' }
];

const privateLinks = [
  { to: '/add-room', label: 'Add Room', icon: Plus },
  { to: '/my-listings', label: 'My Listings', icon: LibraryBig },
  { to: '/my-bookings', label: 'My Bookings', icon: CalendarCheck }
];

export default function MainLayout() {
  const [open, setOpen] = useState(false);
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  async function handleLogout() {
    await logout();
    navigate('/');
  }

  const links = [...publicLinks, ...(user ? privateLinks : [])];

  return (
    <div className="app-shell">
      <header className="site-header">
        <nav className="nav container" aria-label="Main navigation">
          <Link className="brand" to="/" onClick={() => setOpen(false)}>
            <span className="brand__mark">
              <BookOpen size={22} aria-hidden="true" />
            </span>
            <span>StudyNook</span>
          </Link>

          <button className="icon-button nav__menu" type="button" onClick={() => setOpen(true)} aria-label="Open menu">
            <Menu size={22} />
          </button>

          <div className={`nav__links ${open ? 'is-open' : ''}`}>
            <button className="icon-button nav__close" type="button" onClick={() => setOpen(false)} aria-label="Close menu">
              <X size={22} />
            </button>
            {links.map(({ to, label, icon: Icon }) => (
              <NavLink key={to} to={to} onClick={() => setOpen(false)}>
                {Icon && <Icon size={16} aria-hidden="true" />} {label}
              </NavLink>
            ))}
          </div>

          <div className="nav__actions">
            <button className="icon-button" type="button" onClick={toggleTheme} aria-label="Toggle theme">
              {theme === 'light' ? <Moon size={19} /> : <Sun size={19} />}
            </button>

            {user ? (
              <div className="profile-menu">
                <img src={user.photoURL} alt={user.name} />
                <span>{user.name}</span>
                <button className="icon-button" type="button" onClick={handleLogout} aria-label="Logout">
                  <LogOut size={18} />
                </button>
              </div>
            ) : (
              <div className="auth-buttons">
                <Link className="button button--ghost" to="/login">
                  Login
                </Link>
                <Link className="button" to="/register">
                  Register
                </Link>
              </div>
            )}
          </div>
        </nav>
      </header>

      <main>
        <Outlet />
      </main>

      <footer className="footer">
        <div className="container footer__grid">
          <div>
            <Link className="brand" to="/">
              <span className="brand__mark">
                <BookOpen size={20} aria-hidden="true" />
              </span>
              <span>StudyNook</span>
            </Link>
            <p>Focused rooms, calmer schedules, and fewer booking collisions for busy campus libraries.</p>
          </div>
          <div>
            <h3>Useful Links</h3>
            <Link to="/">Home</Link>
            <Link to="/rooms">Rooms</Link>
            <a href="#about">About</a>
          </div>
          <div>
            <h3>Contact</h3>
            <p>hello@studynook.app</p>
            <p>+1 (555) 018-2049</p>
            <div className="socials" aria-label="Social links">
              <a href="https://facebook.com" aria-label="Facebook">f</a>
              <a href="https://x.com" aria-label="X">X</a>
              <a href="https://linkedin.com" aria-label="LinkedIn">in</a>
              <a href="https://instagram.com" aria-label="Instagram">ig</a>
            </div>
          </div>
        </div>
        <p className="footer__copy">Copyright {new Date().getFullYear()} StudyNook. All rights reserved.</p>
      </footer>
    </div>
  );
}
