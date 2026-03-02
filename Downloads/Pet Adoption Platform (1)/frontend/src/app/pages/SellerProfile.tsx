import { useState } from "react";
import { useParams, Link } from "react-router";
import { MOCK_LISTINGS, MOCK_USERS } from "../data";
import { MessageCircle, Phone, Mail, MapPin, ArrowLeft, X } from "lucide-react";

function ContactModal({ seller, onClose }: { seller: { name: string; phone?: string; email: string }; onClose: () => void }) {
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl w-full max-w-md shadow-2xl">
        <div className="border-b border-[#F0EAE6] px-6 py-4 flex items-center justify-between">
          <h2 className="font-bold text-[#28211B] text-xl">Написать продавцу</h2>
          <button onClick={onClose} className="p-2 rounded-xl hover:bg-[#F9F7F5] transition-colors">
            <X size={20} />
          </button>
        </div>
        <div className="p-6">
          {sent ? (
            <div className="text-center py-8">
              <div className="text-5xl mb-4">✉️</div>
              <h3 className="font-bold text-[#28211B] text-xl mb-2">Сообщение отправлено!</h3>
              <p className="text-gray-500 mb-6">Продавец скоро ответит вам</p>
              <button
                onClick={onClose}
                className="px-6 py-3 bg-[#28211B] text-white rounded-xl hover:bg-[#3E332B] transition-colors"
              >
                Закрыть
              </button>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
              className="space-y-4"
            >
              <div className="bg-[#F9F7F5] rounded-2xl p-4 flex gap-3 items-center">
                <div className="text-2xl">🏠</div>
                <div>
                  <p className="font-bold text-[#28211B]">{seller.name}</p>
                  {seller.phone && (
                    <p className="text-sm text-gray-500 flex items-center gap-1">
                      <Phone size={12} /> {seller.phone}
                    </p>
                  )}
                  <p className="text-sm text-gray-500 flex items-center gap-1">
                    <Mail size={12} /> {seller.email}
                  </p>
                </div>
              </div>
              <textarea
                required
                rows={4}
                className="w-full px-4 py-3 bg-[#F9F7F5] border border-[#E5DCD6] rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#9B5E15] resize-none"
                placeholder="Ваше сообщение..."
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
          )}
        </div>
      </div>
    </div>
  );
}

export function SellerProfile() {
  const { id } = useParams();
  const [showContact, setShowContact] = useState(false);
  const seller = MOCK_USERS.find((u) => u.id === id);
  const listings = MOCK_LISTINGS.filter((item) => item.sellerId === id && item.status !== "rejected");

  if (!seller) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4">
        <div className="text-6xl">🐾</div>
        <h2 className="text-2xl font-bold text-[#28211B]">Продавец не найден</h2>
        <Link to="/" className="px-6 py-3 bg-[#28211B] text-white rounded-xl">
          Вернуться в каталог
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-[#FDFCFC]">
      {showContact && (
        <ContactModal
          seller={{ name: seller.name, phone: (seller as any).phone, email: seller.email }}
          onClose={() => setShowContact(false)}
        />
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-gray-500 hover:text-[#28211B] mb-8 transition-colors"
        >
          <ArrowLeft size={18} />
          Назад к каталогу
        </Link>

        {/* Seller Card */}
        <div className="bg-white rounded-3xl p-8 shadow-sm border border-[#F0EAE6] mb-10">
          <div className="flex flex-col md:flex-row gap-8">
            <div className="shrink-0">
              <img
                src={seller.avatar}
                alt={seller.name}
                className="size-36 rounded-2xl object-cover border-4 border-[#F9F7F5]"
              />
            </div>

            <div className="flex-1">
              <div className="flex flex-col md:flex-row justify-between items-start gap-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h1 className="text-3xl font-bold text-[#28211B]">{seller.name}</h1>
                    <span className="px-2 py-0.5 bg-amber-100 text-amber-700 text-xs font-medium rounded-full">
                      Продавец
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-4 text-sm text-gray-500 mt-2">
                    <span className="flex items-center gap-1.5">
                      <MapPin size={14} />
                      Москва, Россия
                    </span>
                    {(seller as any).phone && (
                      <span className="flex items-center gap-1.5">
                        <Phone size={14} />
                        {(seller as any).phone}
                      </span>
                    )}
                    <span className="flex items-center gap-1.5">
                      <Mail size={14} />
                      {seller.email}
                    </span>
                  </div>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => setShowContact(true)}
                    className="flex items-center gap-2 bg-[#28211B] text-white px-6 py-3 rounded-xl font-medium hover:bg-[#3E332B] transition-colors"
                  >
                    <MessageCircle size={18} />
                    Написать
                  </button>
                  {(seller as any).phone && (
                    <a
                      href={`tel:${(seller as any).phone}`}
                      className="flex items-center gap-2 bg-white border border-[#E5DCD6] text-[#28211B] px-6 py-3 rounded-xl font-medium hover:bg-[#F9F7F5] transition-colors"
                    >
                      <Phone size={18} />
                      Позвонить
                    </a>
                  )}
                </div>
              </div>

              {(seller as any).description && (
                <p className="text-gray-600 mt-4 max-w-2xl leading-relaxed">{(seller as any).description}</p>
              )}

              <div className="flex gap-6 mt-6 pt-6 border-t border-[#F0EAE6]">
                <div>
                  <p className="text-2xl font-bold text-[#28211B]">{listings.length}</p>
                  <p className="text-sm text-gray-500">Объявлений</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-[#28211B]">{listings.filter((l) => l.status === "active").length}</p>
                  <p className="text-sm text-gray-500">Активных</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-[#28211B]">
                    {new Date(seller.registeredAt).getFullYear()}
                  </p>
                  <p className="text-sm text-gray-500">Год регистрации</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Listings */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-[#28211B]">Объявления продавца ({listings.length})</h2>
        </div>

        {listings.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="text-5xl mb-4">📋</div>
            <p className="text-gray-500">У продавца пока нет объявлений</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {listings.map((item) => (
              <Link
                to={`/listing/${item.id}`}
                key={item.id}
                className="group bg-white rounded-3xl overflow-hidden border border-[#F0EAE6] hover:shadow-lg transition-all"
              >
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  
                </div>
                <div className="p-4">
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="font-bold text-[#28211B]">{item.name}</h3>
                    <span className="font-bold text-[#9B5E15] text-sm">&nbsp;</span>
                  </div>
                  <p className="text-sm text-gray-500">
                    {item.breed} · {item.age} мес.
                  </p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
