import React from 'react';
import { Link } from 'react-router';
import { X, Star, ShoppingCart, Heart, ArrowLeft, RotateCcw } from 'lucide-react';
import useAppStore from '../../app/stores/useAppStore';
import Button from '../../shared/ui/Button/Button';
import { cn } from '../../shared/utils/cn';

const ComparisonPage: React.FC = () => {
  const { 
    comparison, 
    removeFromComparison, 
    clearComparison, 
    addToCart, 
    toggleFavorite, 
    favorites 
  } = useAppStore();
  
  if (comparison.length === 0) {
    return (
      <div className="min-h-screen bg-base-100">
        <div className="container mx-auto px-4 py-16">
          <div className="text-center space-y-6">
            <div className="text-8xl mb-6">⚖️</div>
            <h1 className="text-3xl font-bold text-base-content">
              Список сравнения пуст
            </h1>
            <p className="text-lg text-base-content/70 max-w-md mx-auto">
              Добавьте товары в сравнение, чтобы выбрать лучший вариант
            </p>
            <Link to="/catalog">
              <Button variant="primary" size="lg" bounce>
                <ArrowLeft className="w-5 h-5 mr-2" />
                Перейти в каталог
              </Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }
  
  const comparisonFeatures = [
    { key: 'price', label: 'Цена', format: (value: number) => `${value} ₽` },
    { key: 'rating', label: 'Рейтинг', format: (value: number) => (
      <div className="flex items-center space-x-1">
        <Star className="w-4 h-4 text-yellow-500 fill-current" />
        <span>{value}</span>
      </div>
    )},
    { key: 'reviewCount', label: 'Отзывы', format: (value: number) => `${value} отзывов` },
    { key: 'size', label: 'Размер', format: (value: string) => value },
    { key: 'category', label: 'Категория', format: (value: string) => value },
    { key: 'inStock', label: 'Наличие', format: (value: boolean) => (
      <span className={cn(
        'badge',
        value ? 'badge-success' : 'badge-error'
      )}>
        {value ? 'В наличии' : 'Нет в наличии'}
      </span>
    )},
    { key: 'isPopular', label: 'Популярность', format: (value: boolean) => (
      value ? <span className="badge badge-primary">Популярный</span> : '—'
    )},
    { key: 'createdAt', label: 'Дата добавления', format: (value: string) => 
      new Date(value).toLocaleDateString('ru-RU')
    }
  ];
  
  return (
    <div className="min-h-screen bg-base-100">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl lg:text-4xl font-bold text-base-content mb-2">
              Сравнение товаров
            </h1>
            <p className="text-lg text-base-content/70">
              Сравниваем {comparison.length} товаров
            </p>
          </div>
          
          <div className="flex gap-2">
            <Link to="/catalog">
              <Button variant="outline">
                <ArrowLeft className="w-4 h-4 mr-2" />
                В каталог
              </Button>
            </Link>
            <Button 
              variant="error" 
              onClick={clearComparison}
              className="text-white"
            >
              <RotateCcw className="w-4 h-4 mr-2" />
              Очистить все
            </Button>
          </div>
        </div>
        
        {/* Comparison Table */}
        <div className="bg-base-200 rounded-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="table table-zebra w-full">
              <thead>
                <tr>
                  <th className="bg-base-300 text-base-content font-semibold sticky left-0 z-10">
                    Характеристики
                  </th>
                  {comparison.map((item) => (
                    <th key={item.product.id} className="bg-base-300 text-center min-w-64">
                      <div className="space-y-4 p-4">
                        {/* Product Image */}
                        <div className="relative">
                          <img 
                            src={item.product.images[0]} 
                            alt={item.product.name}
                            className="w-32 h-32 object-cover rounded-lg mx-auto"
                          />
                          <button
                            onClick={() => removeFromComparison(item.product.id)}
                            className="absolute -top-2 -right-2 btn btn-circle btn-sm btn-error text-white"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                        
                        {/* Product Name */}
                        <div>
                          <Link 
                            to={`/product/${item.product.id}`}
                            className="font-semibold text-base-content hover:text-primary transition-colors"
                          >
                            {item.product.name}
                          </Link>
                        </div>
                        
                        {/* Action Buttons */}
                        <div className="flex flex-col gap-2">
                          <Button
                            variant="primary"
                            size="sm"
                            bounce
                            onClick={() => addToCart(item.product, 1)}
                            disabled={!item.product.stock}
                            className="w-full"
                          >
                            <ShoppingCart className="w-4 h-4 mr-2" />
                            В корзину
                          </Button>
                          
                          <Button
                            variant={favorites.some(f => f === item.product.id) ? 'error' : 'outline'}
                            size="sm"
                            bounce
                            onClick={() => toggleFavorite(item.product.id)}
                            className="w-full"
                          >
                            <Heart className={cn(
                              'w-4 h-4 mr-2',
                              favorites.some(f => f === item.product.id) && 'fill-current'
                            )} />
                            {favorites.some(f => f === item.product.id) ? 'Убрать' : 'В избранное'}
                          </Button>
                        </div>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              
              <tbody>
                {comparisonFeatures.map((feature) => (
                  <tr key={feature.key}>
                    <td className="bg-base-300 font-medium sticky left-0 z-10">
                      {feature.label}
                    </td>
                    {comparison.map((item) => {
                      const value = item.product[feature.key as keyof typeof item.product];
                      return (
                        <td key={item.product.id} className="text-center">
                          {value?.toString()}
                        </td>
                      );
                    })}
                  </tr>
                ))}
                
                {/* Description Row */}
                <tr>
                  <td className="bg-base-300 font-medium sticky left-0 z-10">
                    Описание
                  </td>
                  {comparison.map((item) => (
                    <td key={item.product.id} className="text-center max-w-xs">
                      <p className="text-sm text-base-content/70 line-clamp-3">
                        {item.product.description}
                      </p>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </div>
        
        {/* Mobile View */}
        <div className="lg:hidden mt-8 space-y-6">
          {comparison.map((item) => (
            <div key={item.product.id} className="bg-base-200 rounded-lg p-6">
              <div className="flex justify-between items-start mb-4">
                <div className="flex space-x-4">
                  <img 
                    src={item.product.images[0]} 
                    alt={item.product.name}
                    className="w-20 h-20 object-cover rounded-lg"
                  />
                  <div>
                    <Link 
                      to={`/product/${item.product.id}`}
                      className="font-semibold text-base-content hover:text-primary transition-colors"
                    >
                      {item.product.name}
                    </Link>
                    <p className="text-sm text-base-content/70 mt-1">
                      {item.product.category}
                    </p>
                  </div>
                </div>
                
                <button
                  onClick={() => removeFromComparison(item.product.id)}
                  className="btn btn-circle btn-sm btn-ghost"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              
              <div className="grid grid-cols-2 gap-4 mb-4">
                {comparisonFeatures.map((feature) => {
                  const value = item.product[feature.key as keyof typeof item.product];
                  return (
                    <div key={feature.key} className="space-y-1">
                      <span className="text-sm font-medium text-base-content/70">
                        {value?.toString()}
                      </span>
                      <div className="text-sm">
                        {feature.label}
                      </div>
                    </div>
                  );
                })}
              </div>
              
              <div className="flex gap-2">
                <Button
                  variant="primary"
                  size="sm"
                  bounce
                  onClick={() => addToCart(item.product, 1)}
                  disabled={!item.product.stock}
                  className="flex-1"
                >
                  <ShoppingCart className="w-4 h-4 mr-2" />
                  В корзину
                </Button>
                
                <Button
                  variant={favorites.some(f => f === item.product.id) ? 'error' : 'outline'}
                  size="sm"
                  bounce
                  onClick={() => toggleFavorite(item.product.id)}
                >
                  <Heart className={cn(
                    'w-4 h-4',
                    favorites.some(f => f === item.product.id) && 'fill-current'
                  )} />
                </Button>
              </div>
            </div>
          ))}
        </div>
        
        {/* Tips */}
        <div className="mt-12 bg-info/10 border border-info/20 rounded-lg p-6">
          <h3 className="font-semibold text-info mb-2">💡 Советы по сравнению</h3>
          <ul className="text-sm text-base-content/70 space-y-1">
            <li>• Обратите внимание на рейтинг и количество отзывов</li>
            <li>• Сравните размеры стикеров для ваших нужд</li>
            <li>• Проверьте наличие товара перед заказом</li>
            <li>• Популярные товары обычно имеют лучшее качество</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default ComparisonPage;