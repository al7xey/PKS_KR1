import { useState, useEffect } from "react";
import { MOCK_LISTINGS, MOCK_USERS, Listing, User } from "../data";
import { Link, useNavigate } from "react-router";
import { Heart, Edit, Trash2, Plus, X, Camera, Phone, Mail, MapPin, Store } from "lucide-react";
import clsx from "clsx";

type Tab = "favorites" | "my_ads";

function AddListingModal({ onClose, onAdd }: { onClose: () => void; onAdd: (l: Listing) => void }) {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState<"male" | "female">("male");
  const [breed, setBreed] = useState("");
  const [color, setColor] = useState("");
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState(
    "https://images.unsplash.com/photo-1768849940844-8c33706de0d3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800"
  );
  const storedUser = localStorage.getItem("priuti_user");
  const userId = storedUser ? JSON.parse(storedUser).id : "2";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newListing: Listing = {
      id: String(Date.now()),
      name,
      age: Number(age),
      gender,
      // price removed
      description,
      breed,
      color,
      sellerId: userId,
      image,
      status: "pending",
      location,
      createdAt: new Date().toISOString().split("T")[0],
    };
    onAdd(newListing);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl w-full max-w-lg max-h-[90vh] overflow-y-auto shadow-2xl">
        <div className="sticky top-0 bg-white border-b border-[#F0EAE6] px-6 py-4 flex items-center justify-between rounded-t-3xl z-10">
          <h2 className="font-bold text-[#28211B] text-xl">Новое объявление</h2>
          <button
            onClick={onClose}
            className="p-2 rounded-xl hover:bg-[#F9F7F5] text-gray-500 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2">
              <label className="text-sm font-medium text-[#28211B] mb-1.5 block">Кличка *</label>
              <input
                required
                type="text"
                className="w-full px-4 py-3 bg-[#F9F7F5] border border-[#E5DCD6] rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#9B5E15]"
                placeholder="Например, Луна"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div>
              <label className="text-sm font-medium text-[#28211B] mb-1.5 block">Возраст (мес.) *</label>
              <input
                required
                type="number"
                min={0}
                className="w-full px-4 py-3 bg-[#F9F7F5] border border-[#E5DCD6] rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#9B5E15]"
                placeholder="3"
                value={age}
                onChange={(e) => setAge(e.target.value)}
              />
            </div>

            <div>
              <label className="text-sm font-medium text-[#28211B] mb-1.5 block">Пол *</label>
              <select
                className="w-full px-4 py-3 bg-[#F9F7F5] border border-[#E5DCD6] rounded-xl text-sm focus:outline-none"
                value={gender}
                onChange={(e) => setGender(e.target.value as "male" | "female")}
              >
                <option value="male">Мальчик</option>
                <option value="female">Девочка</option>
              </select>
            </div>

            <div>
              <label className="text-sm font-medium text-[#28211B] mb-1.5 block">Порода</label>
              <input
                type="text"
                className="w-full px-4 py-3 bg-[#F9F7F5] border border-[#E5DCD6] rounded-xl text-sm focus:outline-none"
                placeholder="Британская"
                value={breed}
                onChange={(e) => setBreed(e.target.value)}
              />
            </div>

            <div>
              <label className="text-sm font-medium text-[#28211B] mb-1.5 block">Окрас</label>
              <input
                type="text"
                className="w-full px-4 py-3 bg-[#F9F7F5] border border-[#E5DCD6] rounded-xl text-sm focus:outline-none"
                placeholder="Серый"
                value={color}
                onChange={(e) => setColor(e.target.value)}
              />
            </div>

            {/* price field removed */}

            <div>
              <label className="text-sm font-medium text-[#28211B] mb-1.5 block">Город</label>
              <input
                type="text"
                className="w-full px-4 py-3 bg-[#F9F7F5] border border-[#E5DCD6] rounded-xl text-sm focus:outline-none"
                placeholder="Москва"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
              />
            </div>

            <div className="col-span-2">
              <label className="text-sm font-medium text-[#28211B] mb-1.5 block">Ссылка на фото</label>
              <input
                type="url"
                className="w-full px-4 py-3 bg-[#F9F7F5] border border-[#E5DCD6] rounded-xl text-sm focus:outline-none"
                placeholder="https://..."
                value={image}
                onChange={(e) => setImage(e.target.value)}
              />
              {image && (
                <img
                  src={image}
                  alt="preview"
                  className="mt-2 h-32 w-full object-cover rounded-xl"
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = "none";
                  }}
                />
              )}
            </div>

            <div className="col-span-2">
              <label className="text-sm font-medium text-[#28211B] mb-1.5 block">Описание *</label>
              <textarea
                required
                rows={4}
                className="w-full px-4 py-3 bg-[#F9F7F5] border border-[#E5DCD6] rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#9B5E15] resize-none"
                placeholder="Расскажите о характере и особенностях питомца..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>
          </div>

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-3 bg-[#F9F7F5] text-[#28211B] rounded-xl font-medium hover:bg-[#E5DCD6] transition-colors"
            >
              Отмена
            </button>
            <button
              type="submit"
              className="flex-1 py-3 bg-[#28211B] text-white rounded-xl font-medium hover:bg-[#3E332B] transition-colors"
            >
              Опубликовать
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export function Profile() {
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);
  const [activeTab, setActiveTab] = useState<Tab>("favorites");
  const [showAddModal, setShowAddModal] = useState(false);
  const [extraListings, setExtraListings] = useState<Listing[]>([]);
  const [favorites, setFavorites] = useState<Set<string>>(() => {
    try {
      return new Set(JSON.parse(localStorage.getItem("priuti_favorites") ?? "[]"));
    } catch {
      return new Set();
    }
  });

  useEffect(() => {
    const storedUser = localStorage.getItem("priuti_user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    } else {
      navigate("/login");
    }
  }, []);

  if (!user) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-500 mb-4">Для доступа к профилю необходимо войти</p>
          <Link to="/login" className="bg-[#28211B] text-white px-6 py-3 rounded-xl hover:bg-[#3E332B]">
            Войти
          </Link>
        </div>
      </div>
    );
  }

  const allListings = [...MOCK_LISTINGS, ...extraListings];
  const myAds = allListings.filter((item) => item.sellerId === user.id);
  const favoriteListings = allListings.filter((item) => favorites.has(item.id));

  const handleDeleteAd = (id: string) => {
    setExtraListings((prev) => prev.filter((l) => l.id !== id));
  };

  const toggleFavorite = (id: string) => {
    setFavorites((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      localStorage.setItem("priuti_favorites", JSON.stringify([...next]));
      return next;
    });
  };

  const statusLabel: Record<string, { label: string; cls: string }> = {
    active: { label: "Активно", cls: "bg-green-100 text-green-700" },
    pending: { label: "На модерации", cls: "bg-yellow-100 text-yellow-700" },
    in_review: { label: "На проверке", cls: "bg-blue-100 text-blue-700" },
    rejected: { label: "Отклонено", cls: "bg-red-100 text-red-700" },
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {showAddModal && (
        <AddListingModal
          onClose={() => setShowAddModal(false)}
          onAdd={(l) => setExtraListings((prev) => [...prev, l])}
        />
      )}

      {/* Profile Header */}
      <div className="bg-white rounded-3xl p-8 shadow-sm border border-[#F0EAE6] mb-8">
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
          <div className="relative">
            <img
              src={user.avatar}
              alt={user.name}
              className="size-28 rounded-2xl object-cover border-4 border-[#F9F7F5]"
            />
            <button className="absolute -bottom-2 -right-2 size-8 bg-[#28211B] rounded-full flex items-center justify-center text-white shadow-lg">
              <Camera size={14} />
            </button>
          </div>

          <div className="flex-1 text-center sm:text-left">
            <div className="flex flex-col sm:flex-row sm:items-center gap-2 mb-1">
              <h1 className="text-2xl font-bold text-[#28211B]">{user.name}</h1>
              <span
                className={clsx(
                  "inline-flex items-center gap-1 px-3 py-0.5 rounded-full text-xs font-medium",
                  user.role === "admin"
                    ? "bg-purple-100 text-purple-700"
                    : user.role === "seller"
                    ? "bg-amber-100 text-amber-700"
                    : "bg-green-100 text-green-700"
                )}
              >
                {user.role === "admin" ? "Администратор" : user.role === "seller" ? "Продавец" : "Пользователь"}
              </span>
            </div>

            <div className="flex flex-wrap justify-center sm:justify-start gap-4 text-sm text-gray-500 mt-2">
              <span className="flex items-center gap-1.5">
                <Mail size={14} />
                {user.email}
              </span>
              {user.phone && (
                <span className="flex items-center gap-1.5">
                  <Phone size={14} />
                  {user.phone}
                </span>
              )}
            </div>

            <div className="flex flex-wrap justify-center sm:justify-start gap-3 mt-4">
              <button className="px-4 py-2 bg-[#F9F7F5] text-[#28211B] rounded-xl text-sm font-medium hover:bg-[#E5DCD6] transition-colors flex items-center gap-2">
                <Edit size={14} />
                Редактировать
              </button>
              {user.role === "seller" && (
                <button
                  onClick={() => setShowAddModal(true)}
                  className="px-4 py-2 bg-[#28211B] text-white rounded-xl text-sm font-medium hover:bg-[#3E332B] transition-colors flex items-center gap-2"
                >
                  <Plus size={14} />
                  Добавить объявление
                </button>
              )}
              {user.role === "admin" && (
                <Link
                  to="/admin"
                  className="px-4 py-2 bg-[#28211B] text-white rounded-xl text-sm font-medium hover:bg-[#3E332B] transition-colors flex items-center gap-2"
                >
                  <Store size={14} />
                  Панель Admin
                </Link>
              )}
            </div>
          </div>

          {user.role === "seller" && (
            <div className="flex gap-6 text-center">
              <div>
                <p className="text-2xl font-bold text-[#28211B]">{myAds.length}</p>
                <p className="text-xs text-gray-500">Объявлений</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-[#28211B]">{myAds.filter(a => a.status === 'active').length}</p>
                <p className="text-xs text-gray-500">Активных</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-[#F9F7F5] p-1 rounded-2xl mb-8 w-fit">
        <button
          onClick={() => setActiveTab("favorites")}
          className={clsx(
            "px-5 py-2.5 rounded-xl font-medium text-sm transition-all flex items-center gap-2",
            activeTab === "favorites"
              ? "bg-white text-[#28211B] shadow-sm"
              : "text-gray-500 hover:text-[#28211B]"
          )}
        >
          <Heart size={16} />
          Избранное
          {favoriteListings.length > 0 && (
            <span className="bg-[#9B5E15] text-white text-xs px-2 py-0.5 rounded-full">
              {favoriteListings.length}
            </span>
          )}
        </button>
        {user.role === "seller" && (
          <button
            onClick={() => setActiveTab("my_ads")}
            className={clsx(
              "px-5 py-2.5 rounded-xl font-medium text-sm transition-all flex items-center gap-2",
              activeTab === "my_ads"
                ? "bg-white text-[#28211B] shadow-sm"
                : "text-gray-500 hover:text-[#28211B]"
            )}
          >
            <Store size={16} />
            Мои объявления
            {myAds.length > 0 && (
              <span className="bg-[#28211B] text-white text-xs px-2 py-0.5 rounded-full">
                {myAds.length}
              </span>
            )}
          </button>
        )}
      </div>

      {/* Content */}
      {activeTab === "favorites" && (
        <>
          {favoriteListings.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <div className="size-20 bg-[#F9F7F5] rounded-full flex items-center justify-center mb-4 text-3xl">
                🐾
              </div>
              <h3 className="font-bold text-[#28211B] text-xl mb-2">Избранное пусто</h3>
              <p className="text-gray-500 mb-6">Добавьте понравившихся котят, нажав на сердечко</p>
              <Link
                to="/"
                className="px-6 py-3 bg-[#28211B] text-white rounded-xl hover:bg-[#3E332B] transition-colors"
              >
                Смотреть каталог
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {favoriteListings.map((item) => (
                <div key={item.id} className="bg-white rounded-3xl overflow-hidden border border-[#F0EAE6] group">
                  <Link to={`/listing/${item.id}`} className="block relative h-56 overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <button
                      onClick={(e) => {
                        e.preventDefault();
                        toggleFavorite(item.id);
                      }}
                      className="absolute top-3 right-3 p-2.5 bg-red-500 text-white rounded-full shadow hover:bg-red-600 transition-colors"
                    >
                      <Heart size={15} fill="currentColor" />
                    </button>
                  </Link>
                  <div className="p-4">
                    <h3 className="font-bold text-[#28211B] mb-0.5">{item.name}</h3>
                    <p className="text-sm text-gray-500">
                      {item.breed} · {item.age} мес.
                    </p>
                    {/* price removed */}
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}

      {activeTab === "my_ads" && user.role === "seller" && (
        <>
          <div className="flex justify-between items-center mb-6">
            <h2 className="font-bold text-[#28211B] text-xl">Мои объявления ({myAds.length})</h2>
            <button
              onClick={() => setShowAddModal(true)}
              className="flex items-center gap-2 px-4 py-2.5 bg-[#28211B] text-white rounded-xl font-medium hover:bg-[#3E332B] transition-colors text-sm"
            >
              <Plus size={16} />
              Добавить
            </button>
          </div>

          {myAds.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <div className="size-20 bg-[#F9F7F5] rounded-full flex items-center justify-center mb-4 text-3xl">
                📋
              </div>
              <h3 className="font-bold text-[#28211B] text-xl mb-2">Объявлений пока нет</h3>
              <p className="text-gray-500 mb-6">Создайте первое объявление о котёнке</p>
              <button
                onClick={() => setShowAddModal(true)}
                className="px-6 py-3 bg-[#28211B] text-white rounded-xl hover:bg-[#3E332B] transition-colors"
              >
                Создать объявление
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {myAds.map((item) => {
                const status = statusLabel[item.status] ?? { label: item.status, cls: "" };
                return (
                  <div key={item.id} className="bg-white rounded-3xl overflow-hidden border border-[#F0EAE6]">
                    <div className="relative h-56 overflow-hidden">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                      <div
                        className={clsx(
                          "absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-medium",
                          status.cls
                        )}
                      >
                        {status.label}
                      </div>
                    </div>
                    <div className="p-5">
                      <div className="flex justify-between items-start mb-1">
                        <h3 className="font-bold text-[#28211B]">{item.name}</h3>
                        <span className="font-bold text-[#9B5E15] text-sm">
                          ""
                        </span>
                      </div>
                      <p className="text-sm text-gray-500 mb-4">
                        {item.breed} · {item.age} мес.
                      </p>
                      <div className="flex gap-2">
                        <Link
                          to={`/listing/${item.id}`}
                          className="flex-1 py-2 bg-[#F9F7F5] text-[#28211B] rounded-xl text-sm font-medium hover:bg-[#E5DCD6] flex items-center justify-center gap-2 transition-colors"
                        >
                          <Edit size={15} />
                          Изменить
                        </Link>
                        <button
                          onClick={() => handleDeleteAd(item.id)}
                          className="py-2 px-3 bg-red-50 text-red-600 rounded-xl hover:bg-red-100 transition-colors"
                        >
                          <Trash2 size={17} />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </>
      )}
    </div>
  );
}
