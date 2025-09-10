import React from 'react';
import { Link } from 'react-router';
import { ArrowRight, Star, Zap, Shield, Truck } from 'lucide-react';
import { mockProducts } from '../../shared/data/mockData';
import ProductCard from '../../shared/ui/ProductCard/ProductCard';
import Button from '../../shared/ui/Button/Button';
import { cn } from '../../shared/utils/cn';

const HomePage: React.FC = () => {
  const topProducts = mockProducts.slice(0, 5);
  
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary/10 via-secondary/5 to-accent/10 overflow-hidden">
        <div className="absolute inset-0 opacity-50"></div>
        
        <div className="container mx-auto px-4 py-20 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 animate-bounce-in">
              <div className="space-y-4">
                <h1 className="text-5xl lg:text-6xl font-bold text-base-content leading-tight">
                  Стикеры для
                  <span className="text-primary block animate-pulse"> твоего стиля</span>
                </h1>
                <p className="text-xl text-base-content/70 max-w-lg">
                  Уникальные дизайны, качественные материалы и быстрая доставка. 
                  Создай свой неповторимый образ!
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/catalog">
                  <Button 
                    variant="primary" 
                    size="lg" 
                    bounce
                    className="group"
                  >
                    Смотреть каталог
                    <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
                <Link to="/catalog?sort=popular">
                  <Button variant="outline" size="lg" bounce>
                    Популярные стикеры
                  </Button>
                </Link>
              </div>
              
              <div className="flex items-center space-x-6 text-sm text-base-content/60">
                <div className="flex items-center space-x-2">
                  <Star className="w-5 h-5 text-yellow-500 fill-current" />
                  <span>4.9 из 5 звезд</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="font-semibold text-primary">1000+</span>
                  <span>довольных клиентов</span>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <div className="grid grid-cols-2 gap-4 animate-bounce-in-delayed">
                {topProducts.slice(0, 4).map((product, index) => (
                  <div 
                    key={product.id}
                    className={cn(
                      "transform transition-all duration-500 hover:scale-105",
                      index % 2 === 0 ? "translate-y-4" : "-translate-y-4"
                    )}
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <div className="aspect-square bg-white rounded-2xl shadow-lg p-4 border border-base-300">
                      <img 
                        src={product.images[0]} 
                        alt={product.name}
                        className="w-full h-full object-cover rounded-xl"
                      />
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="absolute -top-4 -right-4 w-20 h-20 bg-primary/20 rounded-full animate-pulse"></div>
              <div className="absolute -bottom-6 -left-6 w-16 h-16 bg-secondary/20 rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Features Section */}
      <section className="py-16 bg-base-100">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center space-y-4 group">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto group-hover:bg-primary/20 transition-colors">
                <Zap className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold">Быстрая доставка</h3>
              <p className="text-base-content/70">Доставим ваш заказ в течение 1-3 дней по всей России</p>
            </div>
            
            <div className="text-center space-y-4 group">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto group-hover:bg-primary/20 transition-colors">
                <Shield className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold">Качество гарантировано</h3>
              <p className="text-base-content/70">Используем только премиальные материалы и технологии печати</p>
            </div>
            
            <div className="text-center space-y-4 group">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto group-hover:bg-primary/20 transition-colors">
                <Truck className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold">Бесплатная доставка</h3>
              <p className="text-base-content/70">При заказе от 1500 рублей доставка абсолютно бесплатна</p>
            </div>
          </div>
        </div>
      </section>
      
      {/* Top Products Section */}
      <section className="py-16 bg-base-200">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-base-content">
              Топ-5 стикеров
            </h2>
            <p className="text-lg text-base-content/70 max-w-2xl mx-auto">
              Самые популярные стикеры, которые выбирают наши клиенты
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            {topProducts.map((product, index) => (
              <div 
                key={product.id}
                className="animate-bounce-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <ProductCard product={product} />
              </div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link to="/catalog">
              <Button variant="primary" size="lg" bounce>
                Посмотреть все товары
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-primary to-secondary text-primary-content">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto space-y-6">
            <h2 className="text-3xl lg:text-4xl font-bold">
              Готов создать свой уникальный стиль?
            </h2>
            <p className="text-xl opacity-90">
              Присоединяйся к тысячам довольных клиентов и найди идеальные стикеры для себя
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/catalog">
                <Button variant="secondary" size="lg" bounce>
                  Начать покупки
                </Button>
              </Link>
              <Link to="/profile">
                <Button variant="outline" size="lg" bounce className="border-white text-white hover:bg-white hover:text-primary">
                  Создать профиль
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;