import React, { useState } from 'react';
import { useParams, Link } from 'react-router';
import { 
  ArrowLeft, Star, ShoppingCart, Heart, BarChart3, 
  Truck, Shield, RotateCcw, Plus, Minus, Share2,
  ChevronLeft, ChevronRight
} from 'lucide-react';
import useAppStore from '../../app/stores/useAppStore';
import { mockProducts } from '../../shared/data/mockData';
import ProductCard from '../../shared/ui/ProductCard/ProductCard';
import Button from '../../shared/ui/Button/Button';
import { cn } from '../../shared/utils/cn';

const ProductPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { 
    addToCart, 
    toggleFavorite, 
    addToComparison, 
    favorites, 
    comparison 
  } = useAppStore();
  
  const [quantity, setQuantity] = useState(1);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [activeTab, setActiveTab] = useState<'description' | 'reviews' | 'delivery'>('description');
  
  const product = mockProducts.find(p => p.id === id);
  const relatedProducts = mockProducts
    .filter(p => p.id !== id && p.category === product?.category)
    .slice(0, 4);
  
  if (!product) {
    return (
      <div className="min-h-screen bg-base-100 flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="text-6xl mb-4">😕</div>
          <h1 className="text-2xl font-bold">Товар не найден</h1>
          <Link to="/catalog">
            <Button variant="primary">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Вернуться в каталог
            </Button>
          </Link>
        </div>
      </div>
    );
  }
  
  const isFavorite = favorites.some(f => f.id === product.id);
  const isInComparison = comparison.some(c => c.product.id === product.id);
  
  const handleAddToCart = () => {
    addToCart(product, quantity);
    setQuantity(1);
  };
  
  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: product.name,
          text: product.description,
          url: window.location.href,
        });
      } catch (err) {
        console.log('Error sharing:', err);
      }
    } else {
      navigator.clipboard.writeText(window.location.href);
      // В реальном приложении здесь бы показалось уведомление
    }
  };
  
  const nextImage = () => {
    setSelectedImageIndex((prev) => 
      prev === product.images.length - 1 ? 0 : prev + 1
    );
  };
  
  const prevImage = () => {
    setSelectedImageIndex((prev) => 
      prev === 0 ? product.images.length - 1 : prev - 1
    );
  };
  
  return (
    <div className="min-h-screen bg-base-100">
      <div className="container mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <div className="breadcrumbs text-sm mb-6">
          <ul>
            <li><Link to="/" className="hover:text-primary">Главная</Link></li>
            <li><Link to="/catalog" className="hover:text-primary">Каталог</Link></li>
            <li><Link to={`/catalog?category=${product.category}`} className="hover:text-primary">{product.category}</Link></li>
            <li className="text-base-content/70">{product.name}</li>
          </ul>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-12 mb-12">
          {/* Product Images */}
          <div className="space-y-4">
            <div className="relative bg-base-200 rounded-lg overflow-hidden aspect-square">
              <img 
                src={product.images[selectedImageIndex]} 
                alt={product.name}
                className="w-full h-full object-cover"
              />
              
              {product.images.length > 1 && (
                <>
                  <button
                    onClick={prevImage}
                    className="absolute left-4 top-1/2 transform -translate-y-1/2 btn btn-circle btn-sm bg-black/50 text-white border-none hover:bg-black/70"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    onClick={nextImage}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 btn btn-circle btn-sm bg-black/50 text-white border-none hover:bg-black/70"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </>
              )}
              
              {/* Image indicators */}
              {product.images.length > 1 && (
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
                  {product.images.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedImageIndex(index)}
                      className={cn(
                        'w-2 h-2 rounded-full transition-colors',
                        index === selectedImageIndex ? 'bg-white' : 'bg-white/50'
                      )}
                    />
                  ))}
                </div>
              )}
            </div>
            
            {/* Thumbnail images */}
            {product.images.length > 1 && (
              <div className="grid grid-cols-4 gap-2">
                {product.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImageIndex(index)}
                    className={cn(
                      'aspect-square rounded-lg overflow-hidden border-2 transition-colors',
                      index === selectedImageIndex ? 'border-primary' : 'border-transparent'
                    )}
                  >
                    <img 
                      src={image} 
                      alt={`${product.name} ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>
          
          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <div className="flex items-center space-x-2 mb-2">
                <span className="badge badge-primary">{product.category}</span>
                {product.isPopular && (
                  <span className="badge badge-secondary">Популярный</span>
                )}
                {!product.inStock && (
                  <span className="badge badge-error">Нет в наличии</span>
                )}
              </div>
              
              <h1 className="text-3xl lg:text-4xl font-bold text-base-content mb-4">
                {product.name}
              </h1>
              
              <div className="flex items-center space-x-4 mb-4">
                <div className="flex items-center space-x-1">
                  <Star className="w-5 h-5 text-yellow-500 fill-current" />
                  <span className="font-semibold">{product.rating}</span>
                  <span className="text-base-content/70">({product.reviewCount} отзывов)</span>
                </div>
                <span className="text-base-content/70">•</span>
                <span className="text-base-content/70">Размер: {product.size}</span>
              </div>
              
              <div className="flex items-baseline space-x-2">
                <span className="text-3xl font-bold text-primary">{product.price} ₽</span>
                {product.originalPrice && (
                  <span className="text-lg text-base-content/50 line-through">
                    {product.originalPrice} ₽
                  </span>
                )}
              </div>
            </div>
            
            {/* Quantity and Actions */}
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <span className="font-medium">Количество:</span>
                <div className="flex items-center border border-base-300 rounded-lg">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-2 hover:bg-base-200 transition-colors"
                    disabled={quantity <= 1}
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="px-4 py-2 font-semibold">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-2 hover:bg-base-200 transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-3">
                <Button
                  variant="primary"
                  size="lg"
                  bounce
                  onClick={handleAddToCart}
                  disabled={!product.inStock}
                  className="flex-1"
                >
                  <ShoppingCart className="w-5 h-5 mr-2" />
                  {product.inStock ? 'Добавить в корзину' : 'Нет в наличии'}
                </Button>
                
                <Button
                  variant={isFavorite ? 'error' : 'outline'}
                  size="lg"
                  bounce
                  onClick={() => toggleFavorite(product)}
                >
                  <Heart className={cn(
                    'w-5 h-5',
                    isFavorite && 'fill-current'
                  )} />
                </Button>
                
                <Button
                  variant={isInComparison ? 'secondary' : 'outline'}
                  size="lg"
                  bounce
                  onClick={() => addToComparison(product)}
                >
                  <BarChart3 className="w-5 h-5" />
                </Button>
                
                <Button
                  variant="outline"
                  size="lg"
                  onClick={handleShare}
                >
                  <Share2 className="w-5 h-5" />
                </Button>
              </div>
            </div>
            
            {/* Features */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 bg-base-200 rounded-lg">
              <div className="flex items-center space-x-2">
                <Truck className="w-5 h-5 text-primary" />
                <span className="text-sm">Быстрая доставка</span>
              </div>
              <div className="flex items-center space-x-2">
                <Shield className="w-5 h-5 text-primary" />
                <span className="text-sm">Гарантия качества</span>
              </div>
              <div className="flex items-center space-x-2">
                <RotateCcw className="w-5 h-5 text-primary" />
                <span className="text-sm">Легкий возврат</span>
              </div>
            </div>
          </div>
        </div>
        
        {/* Product Details Tabs */}
        <div className="bg-base-200 rounded-lg mb-12">
          <div className="flex border-b border-base-300">
            {[
              { id: 'description', label: 'Описание' },
              { id: 'reviews', label: 'Отзывы' },
              { id: 'delivery', label: 'Доставка' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={cn(
                  'px-6 py-4 font-medium transition-colors',
                  activeTab === tab.id
                    ? 'text-primary border-b-2 border-primary bg-base-100'
                    : 'text-base-content/70 hover:text-base-content hover:bg-base-300/50'
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>
          
          <div className="p-6">
            {activeTab === 'description' && (
              <div className="prose max-w-none">
                <p className="text-lg mb-4">{product.description}</p>
                <h3 className="text-xl font-semibold mb-3">Характеристики:</h3>
                <ul className="space-y-2">
                  <li><strong>Размер:</strong> {product.size}</li>
                  <li><strong>Категория:</strong> {product.category}</li>
                  <li><strong>Материал:</strong> Виниловая пленка премиум качества</li>
                  <li><strong>Водостойкость:</strong> Да</li>
                  <li><strong>UV-защита:</strong> Да</li>
                  <li><strong>Срок службы:</strong> До 5 лет</li>
                </ul>
              </div>
            )}
            
            {activeTab === 'reviews' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-semibold">Отзывы покупателей</h3>
                  <div className="flex items-center space-x-2">
                    <Star className="w-5 h-5 text-yellow-500 fill-current" />
                    <span className="font-semibold">{product.rating}</span>
                    <span className="text-base-content/70">({product.reviewCount} отзывов)</span>
                  </div>
                </div>
                
                <div className="space-y-4">
                  {/* Mock reviews */}
                  {Array.from({ length: 3 }, (_, i) => (
                    <div key={i} className="bg-base-100 rounded-lg p-4 border border-base-300">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center space-x-2">
                          <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center">
                            <span className="text-sm font-semibold">А</span>
                          </div>
                          <span className="font-medium">Анонимный покупатель</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          {Array.from({ length: 5 }, (_, j) => (
                            <Star 
                              key={j} 
                              className={cn(
                                'w-4 h-4',
                                j < 4 ? 'text-yellow-500 fill-current' : 'text-base-300'
                              )} 
                            />
                          ))}
                        </div>
                      </div>
                      <p className="text-base-content/70">
                        Отличное качество стикера! Легко клеится и выглядит очень стильно.
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
            
            {activeTab === 'delivery' && (
              <div className="space-y-6">
                <h3 className="text-xl font-semibold">Информация о доставке</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h4 className="font-semibold">Способы доставки:</h4>
                    <ul className="space-y-2">
                      <li className="flex items-center space-x-2">
                        <span className="w-2 h-2 bg-primary rounded-full"></span>
                        <span>Курьерская доставка (1-2 дня) — 300 ₽</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <span className="w-2 h-2 bg-primary rounded-full"></span>
                        <span>Почта России (3-7 дней) — 200 ₽</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <span className="w-2 h-2 bg-primary rounded-full"></span>
                        <span>Самовывоз — бесплатно</span>
                      </li>
                    </ul>
                  </div>
                  <div className="space-y-4">
                    <h4 className="font-semibold">Условия:</h4>
                    <ul className="space-y-2">
                      <li className="flex items-center space-x-2">
                        <span className="w-2 h-2 bg-secondary rounded-full"></span>
                        <span>Бесплатная доставка от 1500 ₽</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <span className="w-2 h-2 bg-secondary rounded-full"></span>
                        <span>Возврат в течение 14 дней</span>
                      </li>
                      <li className="flex items-center space-x-2">
                        <span className="w-2 h-2 bg-secondary rounded-full"></span>
                        <span>Гарантия качества</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
        
        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold mb-6">Похожие товары</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((relatedProduct, index) => (
                <div 
                  key={relatedProduct.id}
                  className="animate-bounce-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <ProductCard product={relatedProduct} />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductPage;