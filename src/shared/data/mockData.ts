import type { Product, User } from '#/types';

export const mockProducts: Product[] = [
  {
    id: '1',
    name: 'Космический кот',
    description: 'Милый стикер с котом в космическом шлеме. Идеально подходит для ноутбука или телефона.',
    price: 150,
    images: [
      'https://images.unsplash.com/photo-1574158622682-e40e69881006?w=400',
      'https://images.unsplash.com/photo-1574158622682-e40e69881006?w=400&h=400&fit=crop'
    ],
    category: 'Животные',
    size: { width: 8, height: 8, unit: 'cm' },
    stock: 25,
    rating: 4.8,
    reviewCount: 124,
    dateAdded: '2024-01-15',
    tags: ['кот', 'космос', 'милый', 'популярный'],
    isPopular: true
  },
  {
    id: '2',
    name: 'Радужный единорог',
    description: 'Яркий стикер с единорогом и радугой. Добавит магии в ваш день!',
    price: 180,
    images: [
      'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400',
      'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=400&fit=crop'
    ],
    category: 'Фантазия',
    size: { width: 10, height: 8, unit: 'cm' },
    stock: 18,
    rating: 4.9,
    reviewCount: 89,
    dateAdded: '2024-01-20',
    tags: ['единорог', 'радуга', 'магия', 'яркий'],
    isPopular: true
  },
  {
    id: '3',
    name: 'Пиксельное сердце',
    description: 'Ретро стикер в пиксельном стиле. Для любителей олдскульных игр.',
    price: 120,
    images: [
      'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=400',
      'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=400&h=400&fit=crop'
    ],
    category: 'Ретро',
    size: { width: 6, height: 6, unit: 'cm' },
    stock: 32,
    rating: 4.6,
    reviewCount: 67,
    dateAdded: '2024-01-10',
    tags: ['пиксель', 'сердце', 'ретро', 'игры'],
    isPopular: true
  },
  {
    id: '4',
    name: 'Суши-панда',
    description: 'Забавная панда в виде суши. Идеально для любителей японской культуры.',
    price: 160,
    images: [
      'https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=400',
      'https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=400&h=400&fit=crop'
    ],
    category: 'Еда',
    size: { width: 7, height: 9, unit: 'cm' },
    stock: 21,
    rating: 4.7,
    reviewCount: 156,
    dateAdded: '2024-01-25',
    tags: ['панда', 'суши', 'япония', 'еда'],
    isPopular: true
  },
  {
    id: '5',
    name: 'Неоновый череп',
    description: 'Стильный череп в неоновых цветах. Для тех, кто любит яркие акценты.',
    price: 200,
    images: [
      'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400',
      'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=400&fit=crop'
    ],
    category: 'Готика',
    size: { width: 9, height: 10, unit: 'cm' },
    stock: 15,
    rating: 4.5,
    reviewCount: 43,
    dateAdded: '2024-01-30',
    tags: ['череп', 'неон', 'готика', 'стиль'],
    isPopular: true
  },
  {
    id: '6',
    name: 'Кактус в горшке',
    description: 'Милый зеленый кактус с улыбкой. Добавит уюта вашему рабочему месту.',
    price: 140,
    images: [
      'https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=400',
      'https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=400&h=400&fit=crop'
    ],
    category: 'Растения',
    size: { width: 6, height: 8, unit: 'cm' },
    stock: 28,
    rating: 4.4,
    reviewCount: 92,
    dateAdded: '2024-02-01',
    tags: ['кактус', 'растение', 'милый', 'зеленый']
  },
  {
    id: '7',
    name: 'Галактический волк',
    description: 'Мистический волк на фоне звездного неба. Для любителей космоса и природы.',
    price: 220,
    images: [
      'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=400',
      'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=400&h=400&fit=crop'
    ],
    category: 'Животные',
    size: { width: 12, height: 10, unit: 'cm' },
    stock: 12,
    rating: 4.9,
    reviewCount: 78,
    dateAdded: '2024-02-05',
    tags: ['волк', 'галактика', 'космос', 'мистика']
  },
  {
    id: '8',
    name: 'Пончик с глазками',
    description: 'Веселый пончик с большими глазами. Поднимет настроение в любой день!',
    price: 130,
    images: [
      'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=400',
      'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=400&h=400&fit=crop'
    ],
    category: 'Еда',
    size: { width: 7, height: 7, unit: 'cm' },
    stock: 35,
    rating: 4.3,
    reviewCount: 134,
    dateAdded: '2024-02-08',
    tags: ['пончик', 'еда', 'веселый', 'сладкий']
  },
  {
    id: '9',
    name: 'Ретро кассета',
    description: 'Винтажная аудиокассета в стиле 80-х. Для ценителей ретро музыки.',
    price: 170,
    images: [
      'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400',
      'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=400&fit=crop'
    ],
    category: 'Ретро',
    size: { width: 10, height: 6, unit: 'cm' },
    stock: 19,
    rating: 4.6,
    reviewCount: 56,
    dateAdded: '2024-02-10',
    tags: ['кассета', 'ретро', '80-е', 'музыка']
  },
  {
    id: '10',
    name: 'Дракон-малыш',
    description: 'Маленький дружелюбный дракончик. Идеальный спутник для приключений!',
    price: 190,
    images: [
      'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400',
      'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=400&fit=crop'
    ],
    category: 'Фантазия',
    size: { width: 8, height: 10, unit: 'cm' },
    stock: 16,
    rating: 4.8,
    reviewCount: 87,
    dateAdded: '2024-02-12',
    tags: ['дракон', 'фантазия', 'малыш', 'приключения']
  },
  {
    id: '11',
    name: 'Космический корабль',
    description: 'Футуристический космический корабль. Для мечтателей о далеких мирах.',
    price: 210,
    images: [
      'https://images.unsplash.com/photo-1446776877081-d282a0f896e2?w=400',
      'https://images.unsplash.com/photo-1446776877081-d282a0f896e2?w=400&h=400&fit=crop'
    ],
    category: 'Космос',
    size: { width: 11, height: 7, unit: 'cm' },
    stock: 14,
    rating: 4.7,
    reviewCount: 65,
    dateAdded: '2024-02-15',
    tags: ['корабль', 'космос', 'будущее', 'мечты']
  },
  {
    id: '12',
    name: 'Радужная молния',
    description: 'Яркая молния в радужных цветах. Добавит энергии вашему стилю!',
    price: 155,
    images: [
      'https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=400',
      'https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=400&h=400&fit=crop'
    ],
    category: 'Абстракция',
    size: { width: 5, height: 12, unit: 'cm' },
    stock: 23,
    rating: 4.5,
    reviewCount: 71,
    dateAdded: '2024-02-18',
    tags: ['молния', 'радуга', 'энергия', 'яркий']
  }
];

export const mockUser: User = {
  id: 'user-1',
  name: 'Анна Петрова',
  email: 'anna.petrova@example.com',
  avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
  balance: 2500,
  createdAt: '2024-01-01'
};

export const categories = [
  'Все категории',
  'Животные',
  'Фантазия',
  'Ретро',
  'Еда',
  'Готика',
  'Растения',
  'Космос',
  'Абстракция'
];

export const getPopularProducts = () => mockProducts.filter(p => p.isPopular).slice(0, 5);

export const getProductById = (id: string) => mockProducts.find(p => p.id === id);

export const getProductsByCategory = (category: string) => {
  if (category === 'Все категории') return mockProducts;
  return mockProducts.filter(p => p.category === category);
};

export const searchProducts = (query: string) => {
  const lowercaseQuery = query.toLowerCase();
  return mockProducts.filter(p => 
    p.name.toLowerCase().includes(lowercaseQuery) ||
    p.description.toLowerCase().includes(lowercaseQuery) ||
    p.tags.some(tag => tag.toLowerCase().includes(lowercaseQuery))
  );
};