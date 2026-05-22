import { Link } from 'react-router-dom';
import { Button } from '../ui/button';
import { Moon, Sun, Menu, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useState } from 'react';

export function PublicHeader() {
  const { darkMode, toggleDarkMode, user, logout } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Explore Recipes', href: '/explore' },
  { label: 'Chefs', href: '/chefs' },
  { label: 'Categories', href: '/categories' },

  ];
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="rounded-xl bg-primary p-2">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                className="text-primary-foreground"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round">
                
                <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" />
                <path d="M7 2v20" />
                <path d="M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7" />
              </svg>
            </div>
            <span className="text-xl font-semibold">RecipeNest</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            {navLinks.map((link) =>
            <Link
              key={`${link.label}-${link.href}`}
              to={link.href}
              className="text-sm transition-colors hover:text-primary">
              
                {link.label}
              </Link>
            )}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center space-x-3">
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={toggleDarkMode}
              className="rounded-xl">
              
              {darkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </Button>

            <div className="hidden md:flex items-center space-x-2">
              {user ? (
                <>
                  <span className="text-sm font-medium mr-2">
                    {user.fullName || user.name || user.username || "User"} ({user.role})
                  </span>
                  <Link to={`/${user.role?.toLowerCase()}/dashboard`}>
                    <Button variant="outline" className="rounded-xl">
                      Dashboard
                    </Button>
                  </Link>
                  <Button type="button" variant="ghost" className="rounded-xl" onClick={logout}>
                    Logout
                  </Button>
                </>
              ) : (
                <>
                  <Link to="/login">
                    <Button type="button" variant="ghost" className="rounded-xl">
                      Login
                    </Button>
                  </Link>
                  <Link to="/signup">
                    <Button type="button" className="rounded-xl">Sign Up</Button>
                  </Link>
                </>
              )}
            </div>

            {/* Mobile Menu Button */}
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="md:hidden rounded-xl"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen &&
        <div className="md:hidden border-t border-border py-4">
            <nav className="flex flex-col space-y-3">
              {navLinks.map((link) =>
            <Link
              key={`${link.label}-${link.href}`}
              to={link.href}
              className="text-sm transition-colors hover:text-primary px-2 py-1"
              onClick={() => setMobileMenuOpen(false)}>
              
                  {link.label}
                </Link>
            )}
              <div className="flex flex-col space-y-2 pt-3 border-t border-border">
                {user ? (
                  <>
                    <div className="px-2 py-1 mb-2 text-sm font-medium">
                      {user.fullName || user.name} ({user.role})
                    </div>
                    <Link to={`/${user.role?.toLowerCase()}/dashboard`} onClick={() => setMobileMenuOpen(false)}>
                      <Button variant="outline" className="w-full rounded-xl">
                        Dashboard
                      </Button>
                    </Link>
                    <Button
                      variant="ghost"
                      className="w-full rounded-xl text-destructive"
                      onClick={() => {
                        logout();
                        setMobileMenuOpen(false);
                      }}>
                      Logout
                    </Button>
                  </>
                ) : (
                  <>
                    <Link to="/login" onClick={() => setMobileMenuOpen(false)}>
                      <Button type="button" variant="ghost" className="w-full rounded-xl">
                        Login
                      </Button>
                    </Link>
                    <Link to="/signup" onClick={() => setMobileMenuOpen(false)}>
                      <Button type="button" className="w-full rounded-xl">Sign Up</Button>
                    </Link>
                  </>
                )}
              </div>
            </nav>
          </div>
        }
      </div>
    </header>);

}