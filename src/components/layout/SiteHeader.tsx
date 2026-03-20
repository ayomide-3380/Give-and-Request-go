import { Link, NavLink } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import { LogOut, Menu, X, User as UserIcon, Shield } from "lucide-react";
import { useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  `px-3 py-2 rounded-md text-sm font-medium transition-colors ${
    isActive ? "bg-accent text-accent-foreground" : "hover:bg-accent hover:text-accent-foreground"
  }`;

const SiteHeader = () => {
  const { user, signOut } = useAuth();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center gap-6">
          <Link to="/" className="font-semibold text-lg tracking-tight">
            <span className="text-gradient-primary">Give & Request Go</span>
          </Link>
          <nav className="hidden md:flex items-center gap-1" aria-label="Main">
            <NavLink to="/donate" className={navLinkClass} aria-label="Donate items">
              Donate
            </NavLink>
            <NavLink to="/request" className={navLinkClass} aria-label="Request items">
              Request
            </NavLink>
            <NavLink to="/listings" className={navLinkClass} aria-label="Browse listings">
              Listings
            </NavLink>
            <NavLink to="/profile" className={navLinkClass} aria-label="Your profile">
              Profile
            </NavLink>
          </nav>
        </div>
        <div className="flex items-center gap-2">
          <Button asChild variant="outline" className="hidden sm:inline-flex">
            <Link to="/listings">Browse</Link>
          </Button>
          <div className="hidden md:flex items-center gap-2">
            {user ? (
              <>
                <Link to="/profile" className="flex items-center gap-2 mr-2">
                  <Avatar className="h-8 w-8 border border-primary/10 hover:border-primary/30 transition-colors">
                    <AvatarImage src={user.profilePicture} className="object-cover" />
                    <AvatarFallback className="text-xs bg-primary/5 text-primary">
                      {user.fullName?.split(' ').map(n => n[0]).join('').toUpperCase() || 'U'}
                    </AvatarFallback>
                  </Avatar>
                </Link>
                {user.role === 'admin' && (
                  <Button asChild variant="outline" className="gap-2 mr-2 border-primary/20 text-primary">
                    <Link to="/admin">
                      <Shield className="h-4 w-4" />
                      Admin
                    </Link>
                  </Button>
                )}
                <Button asChild variant="hero">
                  <Link to="/donate">Donate now</Link>
                </Button>
                <Button variant="ghost" size="sm" onClick={signOut} className="gap-2">
                  <LogOut className="h-4 w-4" />
                  Sign out
                </Button>
              </>
            ) : (
              <>
                <Button asChild variant="outline">
                  <Link to="/auth">Sign in</Link>
                </Button>
                <Button asChild variant="hero">
                  <Link to="/auth">Get started</Link>
                </Button>
              </>
            )}
          </div>
          
          {/* Mobile menu button */}
          <Button
            variant="ghost"
            size="sm"
            className="md:hidden"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      {/* Mobile menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden border-t bg-background">
          <nav className="container py-4 space-y-2">
            <NavLink 
              to="/donate" 
              className={navLinkClass} 
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Donate
            </NavLink>
            <NavLink 
              to="/request" 
              className={navLinkClass}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Request
            </NavLink>
            <NavLink 
              to="/listings" 
              className={navLinkClass}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Listings
            </NavLink>
            <NavLink 
              to="/profile" 
              className={navLinkClass}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Profile
            </NavLink>
            
            <div className="pt-4 space-y-2">
              {user ? (
                <>
                  <div className="flex items-center gap-3 px-3 py-2 mb-2">
                    <Avatar className="h-10 w-10 border border-primary/10">
                      <AvatarImage src={user.profilePicture} className="object-cover" />
                      <AvatarFallback className="text-sm bg-primary/5 text-primary">
                        {user.fullName?.split(' ').map(n => n[0]).join('').toUpperCase() || 'U'}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex flex-col">
                      <span className="text-sm font-medium">{user.fullName}</span>
                      <span className="text-xs text-muted-foreground">{user.email}</span>
                    </div>
                  </div>
                  {user.role === 'admin' && (
                    <Button asChild variant="outline" className="w-full gap-2 mb-2 border-primary/20 text-primary">
                      <Link to="/admin" onClick={() => setIsMobileMenuOpen(false)}>
                        <Shield className="h-4 w-4" />
                        Admin Dashboard
                      </Link>
                    </Button>
                  )}
                  <Button asChild variant="hero" className="w-full">
                    <Link to="/donate" onClick={() => setIsMobileMenuOpen(false)}>
                      Donate now
                    </Link>
                  </Button>
                  <Button 
                    variant="ghost" 
                    onClick={() => {
                      signOut();
                      setIsMobileMenuOpen(false);
                    }}
                    className="w-full gap-2"
                  >
                    <LogOut className="h-4 w-4" />
                    Sign out
                  </Button>
                </>
              ) : (
                <>
                  <Button asChild variant="outline" className="w-full">
                    <Link to="/auth" onClick={() => setIsMobileMenuOpen(false)}>
                      Sign in
                    </Link>
                  </Button>
                  <Button asChild variant="hero" className="w-full">
                    <Link to="/auth" onClick={() => setIsMobileMenuOpen(false)}>
                      Get started
                    </Link>
                  </Button>
                </>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default SiteHeader;
