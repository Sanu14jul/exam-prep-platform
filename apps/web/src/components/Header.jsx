import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { useAuth } from '@/contexts/AuthContext.jsx';
import { useLanguage } from '@/contexts/LanguageContext.jsx';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const { isAuthenticated, logout } = useAuth();
  const { language, toggleLanguage, t } = useLanguage();
  
  const isActive = (path) => location.pathname === path;
  
  const navLinks = [
    { path: '/', label: t('home') },
    { path: '/features', label: t('features') },
    { path: '/pricing', label: t('pricing') },
    { path: '/about', label: t('about') },
    { path: '/contact', label: t('contact') },
  ];
  
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container-custom">
        <div className="flex h-16 items-center justify-between">
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">E</span>
            </div>
            <span className="font-bold text-xl">ExamEase India</span>
          </Link>
          
          <nav className="hidden md:flex items-center space-x-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  isActive(link.path)
                    ? 'text-primary bg-accent'
                    : 'text-foreground hover:text-primary hover:bg-accent/50'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          
          <div className="hidden md:flex items-center space-x-3">
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleLanguage}
              className="gap-2"
            >
              <Globe className="w-4 h-4" />
              {language === 'en' ? 'EN' : 'हिं'}
            </Button>
            
            {!isAuthenticated ? (
              <>
                <Button variant="ghost" size="sm" asChild>
                  <Link to="/login">{t('login')}</Link>
                </Button>
                <Button size="sm" asChild>
                  <Link to="/signup">{t('signup')}</Link>
                </Button>
              </>
            ) : (
              <>
                <Button variant="ghost" size="sm" asChild>
                  <Link to="/dashboard">{t('dashboard')}</Link>
                </Button>
                <Button variant="ghost" size="sm" asChild>
                  <Link to="/profile">{t('profile')}</Link>
                </Button>
                <Button variant="outline" size="sm" onClick={logout}>
                  {t('logout')}
                </Button>
              </>
            )}
          </div>
          
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="sm">
                <Menu className="w-5 h-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px]">
              <div className="flex flex-col space-y-4 mt-8">
                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setIsOpen(false)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                      isActive(link.path)
                        ? 'text-primary bg-accent'
                        : 'text-foreground hover:text-primary hover:bg-accent/50'
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}
                
                <div className="border-t pt-4">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={toggleLanguage}
                    className="w-full justify-start gap-2"
                  >
                    <Globe className="w-4 h-4" />
                    {language === 'en' ? 'English' : 'हिंदी'}
                  </Button>
                </div>
                
                {!isAuthenticated ? (
                  <div className="space-y-2 pt-4">
                    <Button variant="outline" size="sm" className="w-full" asChild>
                      <Link to="/login" onClick={() => setIsOpen(false)}>{t('login')}</Link>
                    </Button>
                    <Button size="sm" className="w-full" asChild>
                      <Link to="/signup" onClick={() => setIsOpen(false)}>{t('signup')}</Link>
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-2 pt-4">
                    <Button variant="outline" size="sm" className="w-full" asChild>
                      <Link to="/dashboard" onClick={() => setIsOpen(false)}>{t('dashboard')}</Link>
                    </Button>
                    <Button variant="outline" size="sm" className="w-full" asChild>
                      <Link to="/profile" onClick={() => setIsOpen(false)}>{t('profile')}</Link>
                    </Button>
                    <Button variant="outline" size="sm" className="w-full" onClick={() => { logout(); setIsOpen(false); }}>
                      {t('logout')}
                    </Button>
                  </div>
                )}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
};

export default Header;