import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { Eye, EyeOff, LogIn } from "lucide-react";
import { postJSON } from "../api";

const HERO_CAT = "https://images.unsplash.com/photo-1582197342347-88d49d0d818c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800";

export function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await postJSON('/login', { name: email, password });
      if (res.ok) {
        const data = await res.json();
        const token = data?.TokenField || data?.token || null;
        if (token) localStorage.setItem('priuti_token', token);
        const user = {
          id: String(Date.now()),
          name: email,
          email,
          role: 'user' as const,
          avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80',
          status: 'active',
          registeredAt: new Date().toISOString().split('T')[0],
        };
        localStorage.setItem('priuti_user', JSON.stringify(user));
        navigate('/profile');
      } else if (res.status === 404) {
        setError('Неверный логин или пароль.');
      } else {
        const txt = await res.text();
        setError('Ошибка входа: ' + (txt || res.statusText));
      }
    } catch (err) {
      setError('Сеть недоступна. Проверьте бэкенд.');
    } finally {
      setLoading(false);
    }
  };

  const fillDemo = (role: "user" | "seller" | "admin") => {
    const demoEmails: Record<string, string> = {
      user: "ivan@example.com",
      seller: "maria@example.com",
      admin: "admin@example.com",
    };
    setEmail(demoEmails[role]);
    setPassword("demo123");
    setError("");
  };

  return (
    <div className="min-h-[90vh] flex">
      {/* Left — Form */}
      <div className="flex-1 flex items-center justify-center px-4 py-16 bg-[#FDFCFC]">
        <div className="w-full max-w-md">
          <div className="mb-10">
            <h1 className="text-4xl font-bold text-[#28211B] mb-2">Вход</h1>
            <p className="text-gray-500">Пожалуйста, введите свои данные для входа</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-[#28211B] mb-1.5">Email</label>
              <input
                type="email"
                required
                autoComplete="email"
                className="w-full px-4 py-3 bg-[#F9F7F5] border border-[#E5DCD6] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#9B5E15] transition-all placeholder:text-gray-400"
                placeholder="example@mail.ru"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div>
              <div className="flex justify-between mb-1.5">
                <label className="text-sm font-medium text-[#28211B]">Пароль</label>
                <button type="button" className="text-sm text-[#9B5E15] hover:underline">
                  Забыли пароль?
                </button>
              </div>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  autoComplete="current-password"
                  className="w-full px-4 py-3 pr-12 bg-[#F9F7F5] border border-[#E5DCD6] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#9B5E15] transition-all placeholder:text-gray-400"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-xl text-sm">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#28211B] text-white py-3.5 rounded-xl font-medium hover:bg-[#3E332B] transition-all active:scale-95 disabled:opacity-70 flex items-center justify-center gap-2"
            >
              {loading ? (
                <span className="inline-block size-5 border-2 border-white/40 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <LogIn size={18} />
                  Войти
                </>
              )}
            </button>
          </form>

          <div className="mt-6 text-center text-gray-500">
            Нет аккаунта?{" "}
            <Link to="/register" className="text-[#9B5E15] font-medium hover:underline">
              Создать аккаунт
            </Link>
          </div>

          {/* Demo credentials */}
          <div className="mt-8 p-4 bg-[#F9F7F5] rounded-2xl border border-[#E5DCD6]">
            <p className="text-xs font-medium text-gray-600 mb-3">Демо-аккаунты (нажмите для заполнения):</p>
            <div className="flex flex-wrap gap-2">
              {[
                { role: "user" as const, label: "Пользователь" },
                { role: "seller" as const, label: "Продавец" },
                { role: "admin" as const, label: "Администратор" },
              ].map(({ role, label }) => (
                <button
                  key={role}
                  type="button"
                  onClick={() => fillDemo(role)}
                  className="px-3 py-1.5 bg-white border border-[#E5DCD6] rounded-lg text-xs text-[#28211B] hover:border-[#9B5E15] transition-colors"
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Right — Image */}
      <div className="hidden lg:flex flex-1 relative overflow-hidden">
        <img src={HERO_CAT} alt="Котёнок" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#28211B]/60 to-transparent" />
        <div className="absolute inset-0 flex items-end p-12">
          <div className="text-white">
            <h2 className="text-3xl font-bold mb-3">Подари дом котёнку</h2>
            <p className="text-white/80 max-w-sm">
              Тысячи пушистых друзей ищут своего человека. Присоединяйся к нашему сообществу!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
