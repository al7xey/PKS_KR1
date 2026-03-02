import { useState } from "react";
import { MOCK_STATS, MOCK_LISTINGS, MOCK_USERS, MOCK_SELLER_REQUESTS, User, Listing } from "../data";
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar,
} from "recharts";
import {
  Search, CheckCircle, XCircle, BarChart2, ClipboardList, Store, Users, Shield,
  ChevronDown, Filter, MoreHorizontal, Eye, Ban, ArrowLeft,
} from "lucide-react";
import clsx from "clsx";
import { Link, useNavigate } from "react-router";

type AdminTab = "stats" | "listings" | "sellers" | "users";

type ListingStatus = "active" | "pending" | "in_review" | "rejected";
type SellerStatus = "pending" | "approved" | "rejected";
type UserStatus = "active" | "blocked";

const STATUS_LABELS_LISTING: Record<ListingStatus, { label: string; dot: string; cls: string }> = {
  active: { label: "Approved", dot: "bg-green-500", cls: "bg-green-50 text-green-700" },
  pending: { label: "Pending", dot: "bg-yellow-500", cls: "bg-yellow-50 text-yellow-700" },
  in_review: { label: "In Review", dot: "bg-blue-500", cls: "bg-blue-50 text-blue-700" },
  rejected: { label: "Rejected", dot: "bg-red-500", cls: "bg-red-50 text-red-700" },
};

const STATUS_LABELS_SELLER: Record<SellerStatus, { label: string; dot: string; cls: string }> = {
  pending: { label: "Pending", dot: "bg-yellow-500", cls: "bg-yellow-50 text-yellow-700" },
  approved: { label: "Approved", dot: "bg-green-500", cls: "bg-green-50 text-green-700" },
  rejected: { label: "Rejected", dot: "bg-red-500", cls: "bg-red-50 text-red-700" },
};

function StatusChip({ label, dot, cls }: { label: string; dot: string; cls: string }) {
  return (
    <span className={clsx("inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium", cls)}>
      <span className={clsx("size-1.5 rounded-full", dot)} />
      {label}
    </span>
  );
}

export function AdminPanel() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<AdminTab>("stats");

  // Check admin access
  const currentUser = (() => {
    try {
      const stored = localStorage.getItem("priuti_user");
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  })();

  if (!currentUser || currentUser.role !== "admin") {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4">
        <div className="text-6xl">🔒</div>
        <h2 className="text-2xl font-bold text-[#28211B]">Доступ запрещён</h2>
        <p className="text-gray-500">Эта страница доступна только администраторам</p>
        <Link to="/" className="px-6 py-3 bg-[#28211B] text-white rounded-xl hover:bg-[#3E332B]">
          На главную
        </Link>
      </div>
    );
  }

  // Listings state
  const [listings, setListings] = useState<Listing[]>(MOCK_LISTINGS);
  const [listingSearch, setListingSearch] = useState("");
  const [listingStatusFilter, setListingStatusFilter] = useState<string>("all");

  const filteredListings = listings.filter((l) => {
    const matchSearch =
      l.name.toLowerCase().includes(listingSearch.toLowerCase()) ||
      l.breed.toLowerCase().includes(listingSearch.toLowerCase());
    const matchStatus = listingStatusFilter === "all" || l.status === listingStatusFilter;
    return matchSearch && matchStatus;
  });

  const approveListng = (id: string) =>
    setListings((prev) => prev.map((l) => (l.id === id ? { ...l, status: "active" as ListingStatus } : l)));
  const rejectListing = (id: string) =>
    setListings((prev) => prev.map((l) => (l.id === id ? { ...l, status: "rejected" as ListingStatus } : l)));
  const reviewListing = (id: string) =>
    setListings((prev) => prev.map((l) => (l.id === id ? { ...l, status: "in_review" as ListingStatus } : l)));

  // Sellers state
  const [sellerRequests, setSellerRequests] = useState(MOCK_SELLER_REQUESTS);
  const [sellerSearch, setSellerSearch] = useState("");

  const filteredSellers = sellerRequests.filter((s) =>
    s.name.toLowerCase().includes(sellerSearch.toLowerCase())
  );

  const approveSeller = (id: string) =>
    setSellerRequests((prev) => prev.map((s) => (s.id === id ? { ...s, status: "approved" as SellerStatus } : s)));
  const rejectSeller = (id: string) =>
    setSellerRequests((prev) => prev.map((s) => (s.id === id ? { ...s, status: "rejected" as SellerStatus } : s)));

  // Users state
  const [users, setUsers] = useState<User[]>(MOCK_USERS);
  const [userSearch, setUserSearch] = useState("");

  const filteredUsers = users.filter((u) =>
    u.name.toLowerCase().includes(userSearch.toLowerCase()) ||
    u.email.toLowerCase().includes(userSearch.toLowerCase())
  );

  const toggleUserStatus = (id: string) =>
    setUsers((prev) =>
      prev.map((u) =>
        u.id === id ? { ...u, status: (u.status === "active" ? "blocked" : "active") as UserStatus } : u
      )
    );

  const changeUserRole = (id: string, role: User["role"]) =>
    setUsers((prev) => prev.map((u) => (u.id === id ? { ...u, role } : u)));

  const tabs: { id: AdminTab; label: string; icon: React.ReactNode; count?: number }[] = [
    { id: "stats", label: "Статистика", icon: <BarChart2 size={18} /> },
    { id: "listings", label: "Объявления", icon: <ClipboardList size={18} />, count: listings.filter((l) => l.status === "pending").length },
    { id: "sellers", label: "Продавцы", icon: <Store size={18} />, count: sellerRequests.filter((s) => s.status === "pending").length },
    { id: "users", label: "Пользователи", icon: <Users size={18} /> },
  ];

  return (
    <div className="bg-[#FDFCFC] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-10 gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Shield size={24} className="text-[#9B5E15]" />
              <h1 className="text-3xl font-bold text-[#28211B]">Панель администратора</h1>
            </div>
            <p className="text-gray-500 text-sm">
              Сегодня: {new Date().toLocaleDateString("ru-RU", { day: "numeric", month: "long", year: "numeric" })}
            </p>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <div className="size-2 rounded-full bg-green-500" />
            Система работает
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {[
            { label: "Пользователей", value: MOCK_USERS.length, sub: "+3 за месяц", color: "bg-blue-50 text-blue-700" },
            { label: "Объявлений", value: MOCK_LISTINGS.length, sub: `${listings.filter(l => l.status === 'pending').length} ожидают`, color: "bg-amber-50 text-amber-700" },
            { label: "Продавцов", value: MOCK_USERS.filter(u => u.role === 'seller').length, sub: `${sellerRequests.filter(s => s.status === 'pending').length} заявок`, color: "bg-green-50 text-green-700" },
            { label: "Активных", value: listings.filter(l => l.status === 'active').length, sub: "объявлений", color: "bg-purple-50 text-purple-700" },
          ].map((card) => (
            <div key={card.label} className="bg-white rounded-2xl border border-[#F0EAE6] p-5 shadow-sm">
              <p className="text-sm text-gray-500 mb-1">{card.label}</p>
              <p className="text-3xl font-bold text-[#28211B]">{card.value}</p>
              <span className={clsx("text-xs px-2 py-0.5 rounded-full font-medium mt-2 inline-block", card.color)}>
                {card.sub}
              </span>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-1 bg-[#F9F7F5] p-1 rounded-2xl mb-8 overflow-x-auto">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={clsx(
                "flex items-center gap-2 px-4 py-2.5 rounded-xl font-medium text-sm whitespace-nowrap transition-all",
                activeTab === tab.id
                  ? "bg-white text-[#28211B] shadow-sm"
                  : "text-gray-500 hover:text-[#28211B]"
              )}
            >
              {tab.icon}
              {tab.label}
              {tab.count !== undefined && tab.count > 0 && (
                <span className="bg-[#9B5E15] text-white text-xs px-1.5 py-0.5 rounded-full">
                  {tab.count}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* =================== STATS =================== */}
        {activeTab === "stats" && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Users Chart */}
              <div className="bg-white rounded-3xl border border-[#F0EAE6] shadow-sm p-6">
                <div className="mb-6">
                  <p className="text-sm text-gray-500 font-medium mb-1">Количество пользователей</p>
                  <p className="text-4xl font-bold text-[#28211B]">120</p>
                  <p className="text-sm text-green-600 mt-1">↑ +15% за последний месяц</p>
                </div>
                <div className="h-48">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={MOCK_STATS.users}>
                      <defs>
                        <linearGradient id="gradUsers" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#28211B" stopOpacity={0.12} />
                          <stop offset="95%" stopColor="#28211B" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F0EAE6" />
                      <XAxis
                        dataKey="name"
                        axisLine={false}
                        tickLine={false}
                        tick={{ fill: "#9CA3AF", fontSize: 12 }}
                        dy={8}
                      />
                      <YAxis axisLine={false} tickLine={false} tick={{ fill: "#9CA3AF", fontSize: 12 }} />
                      <Tooltip
                        contentStyle={{
                          borderRadius: "12px",
                          border: "none",
                          boxShadow: "0 4px 20px rgba(0,0,0,0.12)",
                          padding: "10px 14px",
                        }}
                        labelStyle={{ color: "#28211B", fontWeight: 600 }}
                      />
                      <Area
                        type="monotone"
                        dataKey="value"
                        name="Пользователей"
                        stroke="#28211B"
                        strokeWidth={2}
                        fillOpacity={1}
                        fill="url(#gradUsers)"
                        dot={{ r: 3, fill: "#28211B", strokeWidth: 0 }}
                        activeDot={{ r: 5 }}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Listings Chart */}
              <div className="bg-white rounded-3xl border border-[#F0EAE6] shadow-sm p-6">
                <div className="mb-6">
                  <p className="text-sm text-gray-500 font-medium mb-1">Количество объявлений</p>
                  <p className="text-4xl font-bold text-[#28211B]">65</p>
                  <p className="text-sm text-green-600 mt-1">↑ +30% за последний месяц</p>
                </div>
                <div className="h-48">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={MOCK_STATS.listings}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F0EAE6" />
                      <XAxis
                        dataKey="name"
                        axisLine={false}
                        tickLine={false}
                        tick={{ fill: "#9CA3AF", fontSize: 12 }}
                        dy={8}
                      />
                      <YAxis axisLine={false} tickLine={false} tick={{ fill: "#9CA3AF", fontSize: 12 }} />
                      <Tooltip
                        contentStyle={{
                          borderRadius: "12px",
                          border: "none",
                          boxShadow: "0 4px 20px rgba(0,0,0,0.12)",
                          padding: "10px 14px",
                        }}
                        labelStyle={{ color: "#28211B", fontWeight: 600 }}
                        cursor={{ fill: "rgba(155, 94, 21, 0.06)" }}
                      />
                      <Bar
                        dataKey="value"
                        name="Объявлений"
                        fill="#9B5E15"
                        radius={[6, 6, 0, 0]}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            {/* Quick stats */}
            <div className="bg-white rounded-3xl border border-[#F0EAE6] shadow-sm p-6">
              <h3 className="font-bold text-[#28211B] text-lg mb-4">Распределение по статусам</h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {(["active", "pending", "in_review", "rejected"] as ListingStatus[]).map((st) => {
                  const info = STATUS_LABELS_LISTING[st];
                  const count = listings.filter((l) => l.status === st).length;
                  const pct = Math.round((count / listings.length) * 100);
                  return (
                    <div key={st} className={clsx("p-4 rounded-2xl", info.cls.replace("text-", "bg-").replace("-700", "-50"))}>
                      <div className="flex items-center gap-2 mb-2">
                        <span className={clsx("size-2 rounded-full", info.dot)} />
                        <p className="text-sm font-medium text-gray-600">{info.label}</p>
                      </div>
                      <p className="text-2xl font-bold text-[#28211B]">{count}</p>
                      <p className="text-sm text-gray-400">{pct}%</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* =================== LISTINGS =================== */}
        {activeTab === "listings" && (
          <div>
            <div className="flex flex-col sm:flex-row gap-4 mb-6">
              <div className="relative flex-1">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Поиск по названию или породе..."
                  className="w-full pl-10 pr-4 py-3 bg-white border border-[#E5DCD6] rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#9B5E15]"
                  value={listingSearch}
                  onChange={(e) => setListingSearch(e.target.value)}
                />
              </div>
              <select
                className="bg-white border border-[#E5DCD6] px-4 py-3 rounded-xl text-sm focus:outline-none"
                value={listingStatusFilter}
                onChange={(e) => setListingStatusFilter(e.target.value)}
              >
                <option value="all">Все статусы</option>
                <option value="pending">Pending</option>
                <option value="in_review">In Review</option>
                <option value="active">Approved</option>
                <option value="rejected">Rejected</option>
              </select>
            </div>

            <div className="bg-white rounded-3xl border border-[#F0EAE6] overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-[#F9F7F5] border-b border-[#F0EAE6]">
                      <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wide">Питомец</th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wide">Продавец</th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wide">Дата</th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wide">Статус</th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wide">Действия</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F0EAE6]">
                    {filteredListings.map((item) => {
                      const sellerUser = MOCK_USERS.find((u) => u.id === item.sellerId);
                      const statusInfo = STATUS_LABELS_LISTING[item.status as ListingStatus];
                      return (
                        <tr key={item.id} className="hover:bg-[#FDFCFB] transition-colors">
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-3">
                              <img
                                src={item.image}
                                alt={item.name}
                                className="size-12 rounded-xl object-cover shrink-0"
                              />
                              <div>
                                <p className="font-bold text-[#28211B]">{item.name}</p>
                                <p className="text-xs text-gray-500">{item.breed}</p>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <p className="text-sm text-[#28211B]">{sellerUser?.name ?? "—"}</p>
                            <p className="text-xs text-gray-400">{sellerUser?.email ?? ""}</p>
                          </td>
                          <td className="px-6 py-4">
                            <p className="text-sm text-gray-600">
                              {new Date(item.createdAt).toLocaleDateString("ru-RU")}
                            </p>
                          </td>
                          <td className="px-6 py-4">
                            {statusInfo && (
                              <StatusChip label={statusInfo.label} dot={statusInfo.dot} cls={statusInfo.cls} />
                            )}
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex gap-1">
                              <button
                                onClick={() => approveListng(item.id)}
                                disabled={item.status === "active"}
                                className="p-2 hover:bg-green-50 text-green-600 rounded-lg transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                                title="Одобрить"
                              >
                                <CheckCircle size={18} />
                              </button>
                              <button
                                onClick={() => reviewListing(item.id)}
                                disabled={item.status === "in_review"}
                                className="p-2 hover:bg-blue-50 text-blue-600 rounded-lg transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                                title="На проверку"
                              >
                                <Eye size={18} />
                              </button>
                              <button
                                onClick={() => rejectListing(item.id)}
                                disabled={item.status === "rejected"}
                                className="p-2 hover:bg-red-50 text-red-600 rounded-lg transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                                title="Отклонить"
                              >
                                <XCircle size={18} />
                              </button>
                              <Link
                                to={`/listing/${item.id}`}
                                className="p-2 hover:bg-gray-100 text-gray-500 rounded-lg transition-colors"
                                title="Просмотр"
                              >
                                <MoreHorizontal size={18} />
                              </Link>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                    {filteredListings.length === 0 && (
                      <tr>
                        <td colSpan={5} className="px-6 py-12 text-center text-gray-400">
                          Объявления не найдены
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* =================== SELLERS =================== */}
        {activeTab === "sellers" && (
          <div>
            <div className="flex gap-4 mb-6">
              <div className="relative flex-1">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Поиск по имени..."
                  className="w-full pl-10 pr-4 py-3 bg-white border border-[#E5DCD6] rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#9B5E15]"
                  value={sellerSearch}
                  onChange={(e) => setSellerSearch(e.target.value)}
                />
              </div>
            </div>

            <div className="bg-white rounded-3xl border border-[#F0EAE6] overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-[#F9F7F5] border-b border-[#F0EAE6]">
                      <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wide">Имя</th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wide">Телефон</th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wide">Дата регистрации</th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wide">Статус</th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wide">Действия</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F0EAE6]">
                    {filteredSellers.map((seller) => {
                      const statusInfo = STATUS_LABELS_SELLER[seller.status as SellerStatus];
                      return (
                        <tr key={seller.id} className="hover:bg-[#FDFCFB] transition-colors">
                          <td className="px-6 py-4">
                            <p className="font-bold text-[#28211B]">{seller.name}</p>
                          </td>
                          <td className="px-6 py-4">
                            <p className="text-sm text-gray-600">{seller.phone}</p>
                          </td>
                          <td className="px-6 py-4">
                            <p className="text-sm text-gray-600">
                              {new Date(seller.registeredAt).toLocaleDateString("ru-RU")}
                            </p>
                          </td>
                          <td className="px-6 py-4">
                            {statusInfo && (
                              <StatusChip label={statusInfo.label} dot={statusInfo.dot} cls={statusInfo.cls} />
                            )}
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex gap-1">
                              <button
                                onClick={() => approveSeller(seller.id)}
                                disabled={seller.status === "approved"}
                                className="p-2 hover:bg-green-50 text-green-600 rounded-lg transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                                title="Одобрить"
                              >
                                <CheckCircle size={18} />
                              </button>
                              <button
                                onClick={() => rejectSeller(seller.id)}
                                disabled={seller.status === "rejected"}
                                className="p-2 hover:bg-red-50 text-red-600 rounded-lg transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                                title="Отклонить"
                              >
                                <XCircle size={18} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                    {filteredSellers.length === 0 && (
                      <tr>
                        <td colSpan={5} className="px-6 py-12 text-center text-gray-400">
                          Заявки не найдены
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* =================== USERS =================== */}
        {activeTab === "users" && (
          <div>
            <div className="flex gap-4 mb-6">
              <div className="relative flex-1">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Поиск по имени или email..."
                  className="w-full pl-10 pr-4 py-3 bg-white border border-[#E5DCD6] rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#9B5E15]"
                  value={userSearch}
                  onChange={(e) => setUserSearch(e.target.value)}
                />
              </div>
            </div>

            <div className="bg-white rounded-3xl border border-[#F0EAE6] overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="bg-[#F9F7F5] border-b border-[#F0EAE6]">
                      <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wide">Пользователь</th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wide">Роль</th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wide">Дата регистрации</th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wide">Статус</th>
                      <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wide">Действия</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F0EAE6]">
                    {filteredUsers.map((u) => (
                      <tr key={u.id} className={clsx("hover:bg-[#FDFCFB] transition-colors", u.status === "blocked" && "opacity-60")}>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <img
                              src={u.avatar}
                              alt={u.name}
                              className="size-10 rounded-xl object-cover shrink-0"
                            />
                            <div>
                              <p className="font-bold text-[#28211B]">{u.name}</p>
                              <p className="text-xs text-gray-400">{u.email}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <select
                            value={u.role}
                            onChange={(e) => changeUserRole(u.id, e.target.value as User["role"])}
                            className="bg-[#F9F7F5] border border-[#E5DCD6] px-3 py-1.5 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-[#9B5E15]"
                            disabled={u.id === currentUser.id}
                          >
                            <option value="user">Пользователь</option>
                            <option value="seller">Продавец</option>
                            <option value="admin">Администратор</option>
                          </select>
                        </td>
                        <td className="px-6 py-4">
                          <p className="text-sm text-gray-600">
                            {new Date(u.registeredAt).toLocaleDateString("ru-RU")}
                          </p>
                        </td>
                        <td className="px-6 py-4">
                          <StatusChip
                            label={u.status === "active" ? "Активен" : "Заблокирован"}
                            dot={u.status === "active" ? "bg-green-500" : "bg-red-500"}
                            cls={u.status === "active" ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700"}
                          />
                        </td>
                        <td className="px-6 py-4">
                          <button
                            onClick={() => toggleUserStatus(u.id)}
                            disabled={u.id === currentUser.id}
                            className={clsx(
                              "flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors disabled:opacity-30 disabled:cursor-not-allowed",
                              u.status === "active"
                                ? "hover:bg-red-50 text-red-600"
                                : "hover:bg-green-50 text-green-600"
                            )}
                          >
                            <Ban size={16} />
                            {u.status === "active" ? "Заблокировать" : "Разблокировать"}
                          </button>
                        </td>
                      </tr>
                    ))}
                    {filteredUsers.length === 0 && (
                      <tr>
                        <td colSpan={5} className="px-6 py-12 text-center text-gray-400">
                          Пользователи не найдены
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
