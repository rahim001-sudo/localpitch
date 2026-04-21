'use client';

import Link from 'next/link';
import { MapPin, Plus, User, LogOut } from 'lucide-react';
import Button from '@/components/ui/Button';
import Avatar from '@/components/ui/Avatar';
import { CITIES } from '@/lib/constants';
import { useState } from 'react';
import { useAuth } from '@/context/AuthContext';

interface HeaderProps {
  currentCity: string;
  onCityChange: (city: string) => void;
}

export default function Header({ currentCity, onCityChange }: HeaderProps) {
  const [showCityMenu, setShowCityMenu] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const { user, profile, signOut } = useAuth();

  return (
    <header className="sticky top-0 z-50 bg-background border-b border-border">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <span className="text-2xl">🛒</span>
          <span className="text-xl font-bold text-primary">LocalPitch</span>
        </Link>

        {/* City Selector */}
        <div className="relative">
          <button
            onClick={() => setShowCityMenu(!showCityMenu)}
            className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-card transition-colors"
          >
            <MapPin className="w-4 h-4 text-primary" />
            <span className="text-text-primary font-medium">{currentCity}</span>
          </button>

          {showCityMenu && (
            <div className="absolute top-full mt-2 right-0 bg-card border border-border rounded-lg shadow-lg py-2 min-w-[150px] z-50">
              {CITIES.map((city) => (
                <button
                  key={city}
                  onClick={() => {
                    onCityChange(city);
                    setShowCityMenu(false);
                  }}
                  className={`w-full text-left px-4 py-2 hover:bg-elevated transition-colors ${
                    city === currentCity ? 'text-primary' : 'text-text-primary'
                  }`}
                >
                  {city}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <Link href="/post/new">
            <Button size="sm" className="gap-2">
              <Plus className="w-4 h-4" />
              <span className="hidden sm:inline">Post Requirement</span>
              <span className="sm:hidden">Post</span>
            </Button>
          </Link>

          {user && profile ? (
            <div className="relative">
              <button
                onClick={() => setShowUserMenu(!showUserMenu)}
                className="flex items-center gap-2 px-2 py-1 rounded-lg hover:bg-card transition-colors"
              >
                <Avatar avatarId={profile.avatar} size="sm" />
                <span className="hidden sm:inline text-sm text-text-primary font-medium">
                  {profile.username}
                </span>
              </button>

              {showUserMenu && (
                <div className="absolute top-full mt-2 right-0 bg-card border border-border rounded-lg shadow-lg py-2 min-w-[180px] z-50">
                  <div className="px-4 py-2 border-b border-border">
                    <p className="text-sm font-medium text-text-primary">{profile.username}</p>
                    <p className="text-xs text-text-muted truncate">{profile.email}</p>
                  </div>
                  <Link
                    href="/dashboard"
                    onClick={() => setShowUserMenu(false)}
                    className="flex items-center gap-2 px-4 py-2 text-text-primary hover:bg-elevated transition-colors"
                  >
                    <User className="w-4 h-4" />
                    Dashboard
                  </Link>
                  <button
                    onClick={() => {
                      signOut();
                      setShowUserMenu(false);
                    }}
                    className="flex items-center gap-2 w-full text-left px-4 py-2 text-urgent hover:bg-elevated transition-colors"
                  >
                    <LogOut className="w-4 h-4" />
                    Sign Out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link href="/login">
              <Button variant="ghost" size="sm" className="gap-2">
                <User className="w-4 h-4" />
                <span className="hidden sm:inline">Login</span>
              </Button>
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
