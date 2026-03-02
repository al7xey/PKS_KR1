import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { Eye, EyeOff, UserPlus, User, Store } from "lucide-react";
import { postJSON } from "../api";

const HERO_CAT =
  "https://images.unsplash.com/photo-1723492435282-e7bae9eb4000?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800";

export function Register() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [role, setRole] = useState<"user" | "seller">("user");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (password !== confirmPassword) {
      setError("Пароли не совпадают");
      return;
    }
    if (password.length < 6) {
      setError("Пароль должен быть не менее 6 символов");
      return;
    }

    setLoading(true);
    try {
      const res = await postJSON('/register', { name, password });
      if (res.status === 201) {
        navigate('/login');
      } else {
        const txt = await res.text();
        setError('Ошибка регистрации: ' + (txt || res.statusText));
      }
    } catch (err) {
      setError('Сеть недоступна. Проверьте бэкенд.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[90vh] flex">
      {/* Left — Form */}
      <div className="flex-1 flex items-center justify-center px-4 py-16 bg-[#FDFCFC] overflow-y-auto">
        <div className="w-full max-w-md">
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-[#28211B] mb-2">Регистрация</h1>
            <p className="text-gray-500">Создайте аккаунт, чтобы начать</p>
          </div>

          {/* Step 1 — Role selection */}
          {step === 1 && (
            <div className="space-y-4">
              <p className="text-sm font-medium text-[#28211B] mb-4">Выберите тип аккаунта:</p>
              <button
                onClick={() => {
                  setRole("user");
                  setStep(2);
                }}
                className={`w-full flex items-center gap-4 p-5 rounded-2xl border-2 transition-all text-left focus:outline-none focus:ring-0 ${
                  role === "user"
                    ? "border-[#E5DCD6] bg-[#F9F7F5] hover:border-[#9B5E15]"
                    : "border-[#E5DCD6] hover:border-[#9B5E15]"
                }`}
              >
                <div className="size-12 bg-[#F9F7F5] rounded-xl flex items-center justify-center text-[#28211B]">
                  <User size={24} />
                </div>
                <div>
                  <p className="font-bold text-[#28211B]">Обычный пользователь</p>
                  <p className="text-sm text-gray-500">Просматривайте объявления, добавляйте в избранное</p>
                </div>
              </button>

              <button
                onClick={() => {
                  setRole("seller");
                  setStep(2);
                }}
                className={`w-full flex items-center gap-4 p-5 rounded-2xl border-2 transition-all text-left focus:outline-none focus:ring-0 ${
                  role === "seller"
                    ? "border-[#E5DCD6] bg-[#F9F7F5] hover:border-[#9B5E15]"
                    : "border-[#E5DCD6] hover:border-[#9B5E15]"
                }`}
              >
                <div className="size-12 bg-[#FFF3E4] rounded-xl flex items-center justify-center text-[#9B5E15]">
                  <Store size={24} />
                </div>
                <div>
                  <p className="font-bold text-[#28211B]">Продавец / Приют</p>
                  <p className="text-sm text-gray-500">Размещайте объявления о котятах</p>
                </div>
              </button>

              <div className="mt-6 text-center text-gray-500 text-sm">
                Уже есть аккаунт?{" "}
                <Link to="/login" className="text-[#9B5E15] font-medium hover:underline">
                  Войти
                </Link>
              </div>
            </div>
          )}

          {/* Step 2 — Fill form */}
          {step === 2 && (
            <form onSubmit={handleRegister} className="space-y-4">
              <div className="flex items-center gap-2 mb-4">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="text-sm text-gray-500 hover:text-[#28211B] flex items-center gap-1"
                >
                  ← Назад
                </button>
                <span className="text-sm text-gray-400">
                  · {role === "user" ? "Пользователь" : "Продавец / Приют"}
                </span>
              </div>

              <div>
                <label className="block text-sm font-medium text-[#28211B] mb-1.5">
                  {role === "seller" ? "Название приюта / Имя" : "Имя"}
                </label>
                <input
                  type="text"
                  required
                  className="w-full px-4 py-3 bg-[#F9F7F5] border border-[#E5DCD6] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#9B5E15] transition-all"
                  placeholder={role === "seller" ? "Приют «Пушистик»" : "Иван Иванов"}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#28211B] mb-1.5">Email</label>
                <input
                  type="email"
                  required
                  autoComplete="email"
                  className="w-full px-4 py-3 bg-[#F9F7F5] border border-[#E5DCD6] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#9B5E15] transition-all"
                  placeholder="example@mail.ru"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              {role === "seller" && (
                <div>
                  <label className="block text-sm font-medium text-[#28211B] mb-1.5">Телефон</label>
                  <input
                    type="tel"
                    required
                    className="w-full px-4 py-3 bg-[#F9F7F5] border border-[#E5DCD6] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#9B5E15] transition-all"
                    placeholder="+7 900 000 00 00"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-[#28211B] mb-1.5">Пароль</label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    className="w-full px-4 py-3 pr-12 bg-[#F9F7F5] border border-[#E5DCD6] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#9B5E15] transition-all"
                    placeholder="Минимум 6 символов"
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

              <div>
                <label className="block text-sm font-medium text-[#28211B] mb-1.5">Подтвердите пароль</label>
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  className="w-full px-4 py-3 bg-[#F9F7F5] border border-[#E5DCD6] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#9B5E15] transition-all"
                  placeholder="Повторите пароль"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                />
              </div>

              {error && (
                <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-xl text-sm">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#28211B] text-white py-3.5 rounded-xl font-medium hover:bg-[#3E332B] transition-all active:scale-95 disabled:opacity-70 flex items-center justify-center gap-2 mt-2"
              >
                {loading ? (
                  <span className="inline-block size-5 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    <UserPlus size={18} />
                    Зарегистрироваться
                  </>
                )}
              </button>

              <div className="text-center text-gray-500 text-sm mt-4">
                Уже есть аккаунт?{" "}
                <Link to="/login" className="text-[#9B5E15] font-medium hover:underline">
                  Войти
                </Link>
              </div>
            </form>
          )}
        </div>
      </div>

      {/* Right — Image */}
      <div className="hidden lg:flex flex-1 relative overflow-hidden">
        <img src={HERO_CAT} alt="Котёнок" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#28211B]/60 to-transparent" />
        <div className="absolute inset-0 flex items-end p-12">
          <div className="text-white">
            <h2 className="text-3xl font-bold mb-3">Присоединяйся к нам!</h2>
            <p className="text-white/80 max-w-sm">
              Создай аккаунт и помоги найти дом пушистым питомцам. Это просто и бесплатно.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
