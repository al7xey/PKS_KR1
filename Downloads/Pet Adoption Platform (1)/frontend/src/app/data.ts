export type UserRole = 'user' | 'seller' | 'admin';
export type ListingStatus = 'active' | 'pending' | 'rejected' | 'in_review';
export type SellerStatus = 'pending' | 'approved' | 'rejected';
export type UserStatus = 'active' | 'blocked';

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  role: UserRole;
  avatar: string;
  status: UserStatus;
  registeredAt: string;
  description?: string;
}

export interface Listing {
  id: string;
  name: string;
  age: number; // months
  gender: 'male' | 'female';
  description: string;
  breed: string;
  color: string;
  sellerId: string;
  image: string;
  status: ListingStatus;
  location: string;
  createdAt: string;
  traits?: string[];
}

export const MOCK_USERS: User[] = [
  {
    id: '1',
    name: 'Иван Иванов',
    email: 'ivan@example.com',
    role: 'user',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80',
    status: 'active',
    registeredAt: '2024-01-15',
  },
  {
    id: '2',
    name: 'Мария Петрова',
    email: 'maria@example.com',
    phone: '+7 900 123 45 67',
    role: 'seller',
    avatar: 'https://images.unsplash.com/photo-1703798463252-d401f553b41f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=100',
    status: 'active',
    registeredAt: '2023-11-20',
    description: 'Мы — небольшой домашний приют. Заботимся о каждом котенке, лечим, кормим и ищем самые добрые руки. Все наши питомцы привиты и приучены к лотку.',
  },
  {
    id: '3',
    name: 'Администратор',
    email: 'admin@example.com',
    role: 'admin',
    avatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80',
    status: 'active',
    registeredAt: '2023-01-01',
  },
  {
    id: '4',
    name: 'Алексей Смирнов',
    email: 'alex@example.com',
    phone: '+7 911 234 56 78',
    role: 'seller',
    avatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80',
    status: 'active',
    registeredAt: '2024-02-10',
    description: 'Профессиональный заводчик британских кошек с опытом более 10 лет.',
  },
  {
    id: '5',
    name: 'Светлана Козлова',
    email: 'svetlana@example.com',
    role: 'user',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80',
    status: 'blocked',
    registeredAt: '2024-03-05',
  },
];

export const MOCK_LISTINGS: Listing[] = [
  {
    id: '1',
    name: 'Луна',
    age: 3,
    gender: 'female',
    description: 'Очаровательная кошечка с серебристой шёрсткой, очень ласковая и игривая. Приучена к лотку. Обожает ласку и умеет просить еду. Ладит с детьми и другими животными.',
    breed: 'Британская',
    color: 'серый',
    sellerId: '2',
    image: 'https://images.unsplash.com/photo-1582197342347-88d49d0d818c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
    status: 'active',
    location: 'Москва',
    createdAt: '2024-05-10',
    traits: ['Ласковая', 'Игривая', 'Дружелюбная'],
  },
  {
    id: '2',
    name: 'Оливер',
    age: 5,
    gender: 'male',
    description: 'Добрый рыжий кот. Найден на улице, отмыт и вылечен. Ищет любящий дом. Стерилизован, привит, приучен к лотку. Очень привязчивый и спокойный.',
    breed: 'Беспородный',
    color: 'рыжий',
    sellerId: '2',
    image: 'https://images.unsplash.com/photo-1739968578180-6cc466b42804?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
    status: 'active',
    location: 'Санкт-Петербург',
    createdAt: '2024-05-08',
    traits: ['Спокойный', 'Ласковый', 'Привязчивый'],
  },
  {
    id: '3',
    name: 'Симба',
    age: 2,
    gender: 'male',
    description: 'Красавец мейн-кун с роскошной шерстью. Умный и общительный. Отличается спокойным характером. Документы, родословная, прививки — всё в порядке.',
    breed: 'Мейн-кун',
    color: 'коричневый',
    sellerId: '4',
    image: 'https://images.unsplash.com/photo-1768849940844-8c33706de0d3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
    status: 'pending',
    location: 'Казань',
    createdAt: '2024-05-12',
    traits: ['Умный', 'Общительный', 'Спокойный'],
  },
  {
    id: '4',
    name: 'Белла',
    age: 4,
    gender: 'female',
    description: 'Спокойная кошка для уютного дома. Любит тепло и тихую обстановку. Не царапается, не шумит. Идеальна для пожилых людей или семей без маленьких детей.',
    breed: 'Шотландская',
    color: 'чёрно-белый',
    sellerId: '2',
    image: 'https://images.unsplash.com/photo-1723492435282-e7bae9eb4000?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
    status: 'active',
    location: 'Екатеринбург',
    createdAt: '2024-05-01',
    traits: ['Спокойная', 'Тихая', 'Нежная'],
  },
  {
    id: '5',
    name: 'Макс',
    age: 6,
    gender: 'male',
    description: 'Активный и жизнерадостный сиамский котёнок. Любит играть и бегать. Очень умный, быстро учится командам. Хорошо ладит с детьми.',
    breed: 'Сиамская',
    color: 'светло-бежевый',
    sellerId: '4',
    image: 'https://images.unsplash.com/photo-1608574592641-d8b220d05e49?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
    status: 'active',
    location: 'Новосибирск',
    createdAt: '2024-04-28',
    traits: ['Активный', 'Умный', 'Игривый'],
  },
  {
    id: '6',
    name: 'Снежок',
    age: 1,
    gender: 'male',
    description: 'Пушистый белоснежный котёнок-персиянин. Мягкий, как облако. Очень дружелюбный и совсем не агрессивный. Будет отличным компаньоном.',
    breed: 'Персидская',
    color: 'белый',
    sellerId: '4',
    image: 'https://images.unsplash.com/photo-1713592733394-6d5970187ccb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
    status: 'in_review',
    location: 'Москва',
    createdAt: '2024-05-14',
    traits: ['Пушистый', 'Дружелюбный', 'Мягкий'],
  },
];

export const MOCK_SELLER_REQUESTS = [
  { id: 's1', name: 'Анна Николаева', phone: '+7 916 555 11 22', registeredAt: '2024-05-13', status: 'pending' as SellerStatus },
  { id: 's2', name: 'ООО Пушистик', phone: '+7 495 333 44 55', registeredAt: '2024-05-11', status: 'approved' as SellerStatus },
  { id: 's3', name: 'Дмитрий Волков', phone: '+7 903 777 88 99', registeredAt: '2024-05-09', status: 'rejected' as SellerStatus },
  { id: 's4', name: 'Котоцарство', phone: '+7 812 111 22 33', registeredAt: '2024-05-07', status: 'pending' as SellerStatus },
];

export const MOCK_STATS = {
  users: [
    { name: 'Янв', value: 30 },
    { name: 'Фев', value: 45 },
    { name: 'Мар', value: 60 },
    { name: 'Апр', value: 80 },
    { name: 'Май', value: 95 },
    { name: 'Июн', value: 120 },
  ],
  listings: [
    { name: 'Янв', value: 10 },
    { name: 'Фев', value: 25 },
    { name: 'Мар', value: 30 },
    { name: 'Апр', value: 45 },
    { name: 'Май', value: 50 },
    { name: 'Июн', value: 65 },
  ],
};
