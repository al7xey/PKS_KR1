import { Link, Outlet, useLocation, useNavigate } from "react-router";
import { useState, useEffect } from "react";
import { LogIn, User, Heart, Menu, X, PlusCircle, Settings, LogOut, ChevronDown } from "lucide-react";
import clsx from "clsx";
import { User as UserType } from "./data";

// logo using paw emoji
function LogoIcon() {
  return <span className="text-3xl">🐾</span>;
}

export function Layout() {
  const location = useLocation();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [user, setUser] = useState<UserType | null>(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  useEffect(() => {
    const storedUser = localStorage.getItem("priuti_user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, [location.pathname]);

  const handleLogout = () => {
    localStorage.removeItem("priuti_user");
    setUser(null);
    setDropdownOpen(false);
    navigate("/");
  };

  const isActive = (path: string) =>
    location.pathname === path ? "text-[#9B5E15]" : "text-[#28211B] hover:text-[#9B5E15]";

  return (
    <div className="min-h-screen flex flex-col bg-[#FDFCFC]">
      {/* Header */}
      <header className="bg-[#FDFCFB] border-b border-[rgba(110,90,74,0.15)] sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-[72px]">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 group">
              <LogoIcon />
              <span
                className="text-[28px] font-bold text-[#28211B] tracking-tight"
                style={{ fontFamily: "Sen, sans-serif" }}
              >
                Приюти
              </span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-8">
              {!location.pathname.includes("/profile") && !location.pathname.includes("/seller") && (
                <Link to="/" className={clsx("transition-colors font-medium", isActive("/"))}>
                  Каталог
                </Link>
              )}
              {user?.role === "admin" && (
                <Link to="/admin" className={clsx("transition-colors font-medium", isActive("/admin"))}>
                  Панель Admin
                </Link>
              )}
            </nav>

            {/* User Actions */}
            <div className="hidden md:flex items-center gap-3">
              {user ? (
                <div className="relative">
                  <button
                    onClick={() => setDropdownOpen(!dropdownOpen)}
                    className="flex items-center gap-2 px-4 py-2 rounded-xl hover:bg-[#F9F7F5] transition-colors"
                  >
                    <img
                      src={user.avatar}
                      alt={user.name}
                      className="size-8 rounded-full object-cover"
                    />
                    <span className="font-medium text-[#28211B]">{user.name.split(" ")[0]}</span>
                    <ChevronDown size={16} className={clsx("text-gray-400 transition-transform", dropdownOpen && "rotate-180")} />
                  </button>

                  {dropdownOpen && (
                    <div className="absolute right-0 top-12 w-52 bg-white rounded-2xl shadow-xl border border-[#F0EAE6] py-2 z-50">
                      <Link
                        to="/profile"
                        className="flex items-center gap-3 px-4 py-2.5 hover:bg-[#F9F7F5] transition-colors text-[#28211B]"
                        onClick={() => setDropdownOpen(false)}
                      >
                        <User size={18} />
                        <span>Мой профиль</span>
                      </Link>
                      {user.role === "seller" && (
                        <Link
                          to="/profile"
                          className="flex items-center gap-3 px-4 py-2.5 hover:bg-[#F9F7F5] transition-colors text-[#28211B]"
                          onClick={() => setDropdownOpen(false)}
                        >
                          <PlusCircle size={18} />
                          <span>Добавить объявление</span>
                        </Link>
                      )}
                      {user.role === "admin" && (
                        <Link
                          to="/admin"
                          className="flex items-center gap-3 px-4 py-2.5 hover:bg-[#F9F7F5] transition-colors text-[#28211B]"
                          onClick={() => setDropdownOpen(false)}
                        >
                          <Settings size={18} />
                          <span>Панель Admin</span>
                        </Link>
                      )}
                      <hr className="my-2 border-[#F0EAE6]" />
                      <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-red-50 transition-colors text-red-600 text-left"
                      >
                        <LogOut size={18} />
                        <span>Выйти</span>
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <>
                  <Link
                    to="/login"
                    className="px-5 py-2.5 rounded-xl font-medium text-[#28211B] hover:bg-[#F9F7F5] transition-colors"
                  >
                    Вход
                  </Link>
                  <Link
                    to="/register"
                    className="px-5 py-2.5 rounded-xl font-medium bg-[#28211B] text-white hover:bg-[#3E332B] transition-colors"
                  >
                    Регистрация
                  </Link>
                </>
              )}
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden text-[#28211B] p-2"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-[#F0EAE6] py-4 px-4 flex flex-col gap-3">
            {!location.pathname.includes("/profile") && !location.pathname.includes("/seller") && (
              <Link
                to="/"
                onClick={() => setIsMenuOpen(false)}
                className="py-2 px-3 rounded-lg text-[#28211B] hover:bg-[#F9F7F5]"
              >
                Каталог
              </Link>
            )}
            {user?.role === "admin" && (
              <Link
                to="/admin"
                onClick={() => setIsMenuOpen(false)}
                className="py-2 px-3 rounded-lg text-[#28211B] hover:bg-[#F9F7F5]"
              >
                Панель Admin
              </Link>
            )}
            <hr className="border-[#F0EAE6]" />
            {user ? (
              <>
                <Link
                  to="/profile"
                  onClick={() => setIsMenuOpen(false)}
                  className="flex items-center gap-2 py-2 px-3 rounded-lg text-[#28211B] hover:bg-[#F9F7F5]"
                >
                  <User size={18} />
                  Мой профиль
                </Link>
                <button
                  onClick={() => {
                    handleLogout();
                    setIsMenuOpen(false);
                  }}
                  className="flex items-center gap-2 py-2 px-3 rounded-lg text-red-600 hover:bg-red-50 text-left"
                >
                  <LogOut size={18} />
                  Выйти
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  onClick={() => setIsMenuOpen(false)}
                  className="py-2 px-3 rounded-lg text-[#28211B] hover:bg-[#F9F7F5]"
                >
                  Вход
                </Link>
                <Link
                  to="/register"
                  onClick={() => setIsMenuOpen(false)}
                  className="py-2 px-3 rounded-lg bg-[#28211B] text-white hover:bg-[#3E332B] text-center"
                >
                  Регистрация
                </Link>
              </>
            )}
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-grow" onClick={() => setDropdownOpen(false)}>
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-[#28211B] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <div className="size-8  bg-white/30 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm font-bold">🐾</span>
                </div>
                <span className="text-xl font-bold" style={{ fontFamily: "Sen, sans-serif" }}>
                  Приюти
                </span>
              </div>
              <p className="text-gray-400 max-w-sm leading-relaxed">
                Помогаем найти дом для пушистых друзей. Присоединяйтесь к нашему сообществу и
                подарите любовь тем, кто в ней нуждается.
              </p>
            </div>
            <div>
              <h3 className="font-bold mb-4">Навигация</h3>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <Link to="/" className="hover:text-white transition-colors">
                    Каталог
                  </Link>
                </li>
                <li>
                  <Link to="/login" className="hover:text-white transition-colors">
                    Войти
                  </Link>
                </li>
                <li>
                  <Link to="/register" className="hover:text-white transition-colors">
                    Регистрация
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-4">Контакты</h3>
              <ul className="space-y-2 text-gray-400">
                <li>support@priuti.ru</li>
                <li>+7 (999) 123-45-67</li>
                <li>Москва, Россия</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-white/10 mt-10 pt-8 text-center text-gray-500 text-sm">
            © 2026 Приюти. Все права защищены.
          </div>
        </div>
      </footer>
    </div>
  );
}
