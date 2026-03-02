
import { Link, useLocation } from 'react-router';
import { useAuth } from '../context/AuthContext';
import { User, LogIn, Heart, LogOut } from 'lucide-react';
import clsx from 'clsx';

export function Header() {
  const { user, logout } = useAuth();
  const location = useLocation();

  return (
    <header className="bg-[#fdfcfb] border-b border-[#e5e7eb] sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="flex items-center gap-2">
               <span className="text-3xl">🐾</span>
               <span className="font-bold text-xl text-[#28211b]">Приюти</span>
            </Link>
          </div>

          {/* Navigation (only admin link if needed) */}
          <nav className="flex space-x-8">
            {user?.role === 'admin' && (
              <Link to="/admin" className="text-gray-900 hover:text-gray-700 px-3 py-2 rounded-md text-sm font-medium">
                Админ панель
              </Link>
            )}
          </nav>

          {/* User Actions */}
          <div className="flex items-center space-x-4">
            {user ? (
              <>
                <Link to="/profile" className="flex items-center gap-2 text-gray-700 hover:text-gray-900">
                  <User size={20} />
                  <span className="hidden sm:inline">{user.name}</span>
                </Link>
                <button onClick={logout} className="text-gray-500 hover:text-gray-700">
                  <LogOut size={20} />
                </button>
              </>
            ) : (
              <div className="flex items-center gap-4">
                 <Link to="/login" className="text-gray-900 font-medium hover:text-gray-700">
                    Вход
                 </Link>
                 <Link to="/register" className="bg-[#28211b] text-white px-4 py-2 rounded-lg hover:bg-opacity-90 transition-colors">
                    Регистрация
                 </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
