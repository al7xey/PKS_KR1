import { useState } from "react";
import { Link } from "react-router";
import { Search, SlidersHorizontal } from "lucide-react";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1768849940844-8c33706de0d3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=900";

export function Home() {
  const [searchTerm, setSearchTerm] = useState("");
  const [showFilters, setShowFilters] = useState(false);

  const resetFilters = () => setSearchTerm("");
  const hasActiveFilters = !!searchTerm;

  return (
    <div className="bg-[#FDFCFC]">
      {/* Hero section */}
      <section className="relative bg-[#F6F4F2] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1 space-y-6 z-10">
            <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full border border-[#E5DCD6] shadow-sm">
              <span className="text-[#9B5E15] text-sm font-medium">🐾 Найди своего питомца</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-[#28211B] leading-tight">
              Приюти себе <br />
              <span className="text-[#9B5E15]">котёнка</span>
            </h1>
            <p className="text-lg text-[#5A4E44] max-w-md leading-relaxed">
              Тысячи пушистых друзей ждут своего человека. Найди идеального питомца и подари ему
              дом, полный любви.
            </p>
            <div className="flex gap-4 flex-wrap">
              <a
                href="#catalog"
                className="bg-[#28211B] text-white px-8 py-3.5 rounded-xl font-medium hover:bg-[#3E332B] transition-colors shadow-lg"
              >
                Смотреть каталог
              </a>
              <Link
                to="/register"
                className="bg-white text-[#28211B] border border-[#E5DCD6] px-8 py-3.5 rounded-xl font-medium hover:bg-[#FDFCFB] transition-colors"
              >
                Зарегистрироваться
              </Link>
            </div>
          </div>
          <div className="flex-1 relative w-full max-w-md">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl rotate-1 hover:rotate-0 transition-transform duration-500">
              <img src={HERO_IMAGE} alt="Котёнок" className="w-full h-[440px] object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
            </div>
          </div>
        </div>
      </section>

      {/* Catalog/search area (empty state) */}
      <div id="catalog" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col items-start">
          {/* search + filters bar */}
          <div className="w-full flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
            <div className="flex-1">
              <div className="relative">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Имя, порода, город..."
                  className="w-full pl-9 pr-4 h-10 bg-white border border-[#E5DCD6] rounded-xl text-sm focus:outline-none"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button
                className="flex items-center gap-2 px-4 h-10 bg-white border border-[#E5DCD6] rounded-xl text-sm text-[#28211B] font-medium focus:outline-none"
                onClick={() => setShowFilters(!showFilters)}
              >
                <SlidersHorizontal size={14} />
                Фильтры
              </button>
              {hasActiveFilters && (
                <button onClick={resetFilters} className="text-sm text-[#9B5E15] hover:underline">
                  Сбросить
                </button>
              )}
            </div>
          </div>
          {showFilters && (
            <div className="bg-white p-4 rounded-2xl border border-[#F0EAE6] mb-6 w-full">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {/* Filter categories here (age, color, personality) */}
                <div>
                  <h4 className="text-sm font-medium mb-2">Возраст</h4>
                  <div className="flex flex-col gap-2 text-sm">
                    <label className="flex items-center gap-2"><input type="checkbox" className="h-4 w-4 text-[#9B5E15] border-gray-300 rounded" /> Малыши/котята</label>
                    <label className="flex items-center gap-2"><input type="checkbox" className="h-4 w-4 text-[#9B5E15] border-gray-300 rounded" /> Подростки</label>
                    <label className="flex items-center gap-2"><input type="checkbox" className="h-4 w-4 text-[#9B5E15] border-gray-300 rounded" /> Взрослые</label>
                    <label className="flex items-center gap-2"><input type="checkbox" className="h-4 w-4 text-[#9B5E15] border-gray-300 rounded" /> Пожилые</label>
                  </div>
                </div>
                <div>
                  <h4 className="text-sm font-medium mb-2">Окрас</h4>
                  <div className="flex flex-col gap-2 text-sm">
                    <label className="flex items-center gap-2"><input type="checkbox" className="h-4 w-4 text-[#9B5E15] border-gray-300 rounded" /> Черные</label>
                    <label className="flex items-center gap-2"><input type="checkbox" className="h-4 w-4 text-[#9B5E15] border-gray-300 rounded" /> Белые</label>
                    <label className="flex items-center gap-2"><input type="checkbox" className="h-4 w-4 text-[#9B5E15] border-gray-300 rounded" /> Рыжие</label>
                    <label className="flex items-center gap-2"><input type="checkbox" className="h-4 w-4 text-[#9B5E15] border-gray-300 rounded" /> Серые</label>
                  </div>
                </div>
                <div>
                  <h4 className="text-sm font-medium mb-2">Характер</h4>
                  <div className="flex flex-col gap-2 text-sm">
                    <label className="flex items-center gap-2"><input type="checkbox" className="h-4 w-4 text-[#9B5E15] border-gray-300 rounded" /> Ручные</label>
                    <label className="flex items-center gap-2"><input type="checkbox" className="h-4 w-4 text-[#9B5E15] border-gray-300 rounded" /> С характером</label>
                    <label className="flex items-center gap-2"><input type="checkbox" className="h-4 w-4 text-[#9B5E15] border-gray-300 rounded" /> Игривые</label>
                    <label className="flex items-center gap-2"><input type="checkbox" className="h-4 w-4 text-[#9B5E15] border-gray-300 rounded" /> Болтуны</label>
                  </div>
                </div>
              </div>
              <div className="mt-4 flex justify-end">
                <button
                  onClick={() => setShowFilters(false)}
                  className="px-6 py-2 bg-[#28211B] text-white rounded-xl hover:bg-[#3E332B] transition-colors"
                >
                  Применить
                </button>
              </div>
            </div>
          )}
        </div>

        {/* empty state placeholder */}
        <div className="w-full flex justify-center">
          <div className="flex flex-col items-center justify-center h-60 text-center">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-bold text-[#28211B] mb-2">Ничего не найдено</h3>
            <p className="text-gray-500">Попробуйте изменить параметры фильтрации</p>
            <button
              onClick={resetFilters}
              className="mt-4 px-6 py-2.5 bg-[#28211B] text-white rounded-xl hover:bg-[#3E332B] transition-colors"
            >
              Сбросить фильтры
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
