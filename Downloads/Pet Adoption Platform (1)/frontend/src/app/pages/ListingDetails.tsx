import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router";
import { listingService, Listing } from "../services/listingService";
import { userService, User } from "../services/userService";
import { Heart, MessageCircle, Share2, MapPin, ArrowLeft, Edit, Trash2, X, Phone, Mail } from "lucide-react";
import clsx from "clsx";

function ContactModal({ seller, onClose }: { seller: { name: string; phone?: string; email: string }; onClose: () => void }) {
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl w-full max-w-md shadow-2xl">
        <div className="border-b border-[#F0EAE6] px-6 py-4 flex items-center justify-between">
          <h2 className="font-bold text-[#28211B] text-xl">Написать</h2>
          <button onClick={onClose} className="p-2 rounded-xl hover:bg-[#F9F7F5] transition-colors">
            <X size={20} />
          </button>
        </div>
        <div className="p-6">
          {sent ? (
            <div className="text-center py-8">
              <div className="text-5xl mb-4">✉️</div>
              <h3 className="font-bold text-[#28211B] text-xl mb-2">Сообщение отправлено!</h3>
              <p className="text-gray-500 mb-6">Продавец ответит вам в ближайшее время</p>
              <button
                onClick={onClose}
                className="px-6 py-3 bg-[#28211B] text-white rounded-xl hover:bg-[#3E332B] transition-colors"
              >
                Закрыть
              </button>
            </div>
          ) : (
            <>
              <div className="bg-[#F9F7F5] rounded-2xl p-4 mb-4">
                <p className="font-bold text-[#28211B] mb-1">{seller.name}</p>
                <div className="flex flex-col gap-1">
                  {seller.phone && (
                    <span className="text-sm text-gray-500 flex items-center gap-2">
                      <Phone size={14} /> {seller.phone}
                    </span>
                  )}
                  <span className="text-sm text-gray-500 flex items-center gap-2">
                    <Mail size={14} /> {seller.email}
                  </span>
                </div>
              </div>
              <form onSubmit={handleSend} className="space-y-4">
                <textarea
                  required
                  rows={4}
                  className="w-full px-4 py-3 bg-[#F9F7F5] border border-[#E5DCD6] rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#9B5E15] resize-none"
                  placeholder="Напишите сообщение продавцу..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
                <button
                  type="submit"
                  className="w-full py-3 bg-[#28211B] text-white rounded-xl font-medium hover:bg-[#3E332B] transition-colors"
                >
                  Отправить
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export function ListingDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [listing, setListing] = useState<Listing | null>(null);
  const [seller, setSeller] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showContact, setShowContact] = useState(false);
  const [isFavorite, setIsFavorite] = useState(() => {
    try {
      const favs: string[] = JSON.parse(localStorage.getItem("priuti_favorites") ?? "[]");
      return favs.includes(id ?? "");
    } catch {
      return false;
    }
  });
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const loadData = async () => {
      if (!id) {
        setError("ID не найден");
        setLoading(false);
        return;
      }
      try {
        const listing = await listingService.getListing(id);
        setListing(listing);
        const seller = await userService.getUser(listing.sellerId);
        setSeller(seller);
      } catch (err) {
        console.error("Error loading listing:", err);
        setError("Не удалось загрузить объявление");
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, [id]);

  const currentUser = (() => {
    try {
      const stored = localStorage.getItem("priuti_user");
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  })();

  const isOwner = currentUser && listing && currentUser.id === listing.sellerId;
  const isAdmin = currentUser?.role === "admin";

  if (loading) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4">
        <div className="text-6xl">⏳</div>
        <p className="text-gray-500">Загрузка...</p>
      </div>
    );
  }

  if (error || !listing) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4">
        <div className="text-6xl">🐾</div>
        <h2 className="text-2xl font-bold text-[#28211B]">Объявление не найдено</h2>
        <Link to="/" className="px-6 py-3 bg-[#28211B] text-white rounded-xl hover:bg-[#3E332B]">
          Вернуться в каталог
        </Link>
      </div>
    );
  }

  const toggleFavorite = () => {
    const favs: string[] = JSON.parse(localStorage.getItem("priuti_favorites") ?? "[]");
    const next = isFavorite ? favs.filter((f) => f !== id) : [...favs, id!];
    localStorage.setItem("priuti_favorites", JSON.stringify(next));
    setIsFavorite(!isFavorite);
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const statusMap: Record<string, { label: string; cls: string }> = {
    active: { label: "Активно", cls: "bg-green-100 text-green-700" },
    pending: { label: "Ожидает проверки", cls: "bg-yellow-100 text-yellow-700" },
    in_review: { label: "На проверке", cls: "bg-blue-100 text-blue-700" },
    rejected: { label: "Отклонено", cls: "bg-red-100 text-red-700" },
  };
  const statusInfo = statusMap[listing.status] ?? { label: listing.status, cls: "" };

  return (
    <div className="bg-[#FDFCFC]">
      {showContact && seller && (
        <ContactModal
          seller={{ name: seller.name, phone: (seller as any).phone, email: seller.email }}
          onClose={() => setShowContact(false)}
        />
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <div className="flex items-center justify-between mb-8">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-gray-500 hover:text-[#28211B] transition-colors"
          >
            <ArrowLeft size={18} />
            <span>Назад к каталогу</span>
          </Link>

          {(isOwner || isAdmin) && (
            <div className="flex gap-2">
              <button className="flex items-center gap-2 px-4 py-2 bg-[#F9F7F5] text-[#28211B] border border-[#E5DCD6] rounded-xl text-sm font-medium hover:bg-[#E5DCD6] transition-colors">
                <Edit size={16} />
                Редактировать
              </button>
              <button
                onClick={() => navigate("/")}
                className="flex items-center gap-2 px-4 py-2 bg-red-50 text-red-600 border border-red-200 rounded-xl text-sm font-medium hover:bg-red-100 transition-colors"
              >
                <Trash2 size={16} />
                Удалить
              </button>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Image */}
          <div>
            <div className="rounded-3xl overflow-hidden bg-gray-100 aspect-square shadow-sm relative">
              <img src={listing.image} alt={listing.name} className="w-full h-full object-cover" />
              <div
                className={clsx(
                  "absolute top-4 left-4 px-3 py-1.5 rounded-xl text-sm font-medium",
                  statusInfo.cls
                )}
              >
                {statusInfo.label}
              </div>
            </div>
          </div>

          {/* Info */}
          <div className="flex flex-col">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h1 className="text-4xl font-bold text-[#28211B] mb-2">{listing.name}</h1>
                <div className="flex items-center gap-2 text-gray-500">
                  <MapPin size={16} />
                  <span>{listing.location}</span>
                </div>
              </div>
              {/* price removed per new requirements */}
            </div>

            {/* Traits */}
            {listing.traits && listing.traits.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-6">
                {listing.traits.map((t) => (
                  <span
                    key={t}
                    className="px-3 py-1 bg-[#F9F7F5] border border-[#E5DCD6] text-[#28211B] text-sm rounded-full"
                  >
                    {t}
                  </span>
                ))}
              </div>
            )}

            {/* Stats */}
            <div className="grid grid-cols-3 gap-3 mb-6">
              <div className="bg-[#F9F7F5] rounded-2xl px-4 py-3 text-center">
                <div className="text-xs text-gray-400 uppercase tracking-wide mb-1">Возраст</div>
                <div className="font-bold text-[#28211B]">{listing.age} мес.</div>
              </div>
              <div className="bg-[#F9F7F5] rounded-2xl px-4 py-3 text-center">
                <div className="text-xs text-gray-400 uppercase tracking-wide mb-1">Пол</div>
                <div className="font-bold text-[#28211B]">
                  {listing.gender === "male" ? "Мальчик ♂" : "Девочка ♀"}
                </div>
              </div>
              <div className="bg-[#F9F7F5] rounded-2xl px-4 py-3 text-center">
                <div className="text-xs text-gray-400 uppercase tracking-wide mb-1">Порода</div>
                <div className="font-bold text-[#28211B] text-sm">{listing.breed}</div>
              </div>
            </div>

            {/* Description */}
            <div className="mb-6">
              <h3 className="font-bold text-[#28211B] text-lg mb-3">О питомце</h3>
              <p className="text-gray-600 leading-relaxed">{listing.description}</p>
            </div>

            {/* Color */}
            {listing.color && (
              <div className="mb-6">
                <span className="text-sm text-gray-500">
                  Окрас: <span className="text-[#28211B] font-medium">{listing.color}</span>
                </span>
              </div>
            )}

            {/* Seller Card */}
            {seller && (
              <div className="bg-white border border-[#F0EAE6] rounded-2xl p-5 mb-6 flex items-center gap-4 shadow-sm">
                <img
                  src={seller.avatar}
                  alt={seller.name}
                  className="size-14 rounded-xl object-cover"
                />
                <div className="flex-1">
                  <h4 className="font-bold text-[#28211B]">{seller.name}</h4>
                  <Link
                    to={`/seller/${seller.id}`}
                    className="text-sm text-[#9B5E15] hover:underline"
                  >
                    Страница продавца →
                  </Link>
                </div>
                <button
                  onClick={() => setShowContact(true)}
                  className="p-3 bg-[#F9F7F5] rounded-xl text-[#28211B] hover:bg-[#E5DCD6] transition-colors"
                  title="Написать"
                >
                  <MessageCircle size={20} />
                </button>
              </div>
            )}

            {/* Actions */}
            <div className="flex gap-3 mt-auto">
              <button
                onClick={() => setShowContact(true)}
                className="flex-1 bg-[#28211B] text-white py-4 rounded-2xl font-medium hover:bg-[#3E332B] transition-colors flex items-center justify-center gap-2 shadow-lg shadow-[#28211B]/10"
              >
                <MessageCircle size={20} />
                Написать продавцу
              </button>
              <button
                onClick={toggleFavorite}
                className={clsx(
                  "px-5 rounded-2xl transition-colors flex items-center justify-center",
                  isFavorite
                    ? "bg-red-500 text-white hover:bg-red-600"
                    : "border border-[#E5DCD6] text-gray-600 hover:bg-[#F9F7F5]"
                )}
                title={isFavorite ? "Убрать из избранного" : "В избранное"}
              >
                <Heart size={22} fill={isFavorite ? "currentColor" : "none"} />
              </button>
              <button
                onClick={handleShare}
                className="px-5 border border-[#E5DCD6] rounded-2xl text-gray-600 hover:bg-[#F9F7F5] transition-colors flex items-center justify-center relative"
                title="Поделиться"
              >
                <Share2 size={22} />
                {copied && (
                  <span className="absolute -top-10 left-1/2 -translate-x-1/2 bg-[#28211B] text-white text-xs px-3 py-1.5 rounded-lg whitespace-nowrap">
                    Ссылка скопирована!
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
