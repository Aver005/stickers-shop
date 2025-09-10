import React from 'react';
import { Heart, ShoppingCart, BarChart3 } from 'lucide-react';
import { Link } from 'react-router';
import type { Product } from '#/types';
import { cn } from '#/utils/cn';
import Button from '../Button/Button';
import useAppStore from '@/app/stores/useAppStore';

interface ProductCardProps {
  product: Product;
  className?: string;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, className }) => {
  const {
    addToCart,
    toggleFavorite,
    addToComparison,
    isFavorite,
    isInComparison
  } = useAppStore();
  
  const isLiked = isFavorite(product.id);
  const inComparison = isInComparison(product.id);
  
  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
  };
  
  const handleToggleFavorite = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleFavorite(product.id);
  };
  
  const handleAddToComparison = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToComparison(product);
  };
  
  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <span
        key={i}
        className={cn(
          'text-sm',
          i < Math.floor(rating) ? 'text-warning' : 'text-base-300'
        )}
      >
        ★
      </span>
    ));
  };
  
  return (
    <div className={cn(
      'card bg-base-100 shadow-lg hover:shadow-xl transition-all duration-300',
      'bounce-hover group cursor-pointer',
      className
    )}>
      <Link to={`/product/${product.id}`} className="block">
        <figure className="relative overflow-hidden">
          <img
            src={product.images[0]}
            alt={product.name}
            className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
            loading="lazy"
          />
          
          {product.isPopular && (
            <div className="badge badge-accent absolute top-2 left-2">
              Популярный
            </div>
          )}
          
          {product.stock < 10 && (
            <div className="badge badge-warning absolute top-2 right-2">
              Мало в наличии
            </div>
          )}
          
          <div className="absolute top-2 right-2 flex flex-col gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <button
              onClick={handleToggleFavorite}
              className={cn(
                'btn btn-circle btn-sm',
                isLiked ? 'btn-error text-white' : 'btn-ghost bg-white/80'
              )}
              title={isLiked ? 'Убрать из избранного' : 'Добавить в избранное'}
            >
              <Heart className={cn('w-4 h-4', isLiked && 'fill-current')} />
            </button>
            
            <button
              onClick={handleAddToComparison}
              className={cn(
                'btn btn-circle btn-sm',
                inComparison ? 'btn-info text-white' : 'btn-ghost bg-white/80'
              )}
              title={inComparison ? 'В сравнении' : 'Добавить к сравнению'}
              disabled={inComparison}
            >
              <BarChart3 className="w-4 h-4" />
            </button>
          </div>
        </figure>
        
        <div className="card-body p-4">
          <h3 className="card-title text-lg font-semibold line-clamp-2">
            {product.name}
          </h3>
          
          <p className="text-sm text-base-content/70 line-clamp-2 mb-2">
            {product.description}
          </p>
          
          <div className="flex items-center gap-2 mb-2">
            <div className="flex items-center">
              {renderStars(product.rating)}
            </div>
            <span className="text-sm text-base-content/60">
              ({product.reviewCount})
            </span>
          </div>
          
          <div className="flex items-center justify-between mb-3">
            <div className="text-sm text-base-content/60">
              Размер: {product.size.width}×{product.size.height} {product.size.unit}
            </div>
            <div className="badge badge-outline">
              {product.category}
            </div>
          </div>
          
          <div className="flex items-center justify-between">
            <div className="text-2xl font-bold text-primary">
              {product.price} ₽
            </div>
            
            <div className="text-sm text-base-content/60">
              В наличии: {product.stock}
            </div>
          </div>
        </div>
      </Link>
      
      <div className="card-actions p-4 pt-0">
        <Button
          onClick={handleAddToCart}
          className="w-full"
          disabled={product.stock === 0}
        >
          <ShoppingCart className="w-4 h-4 mr-2" />
          {product.stock === 0 ? 'Нет в наличии' : 'В корзину'}
        </Button>
      </div>
    </div>
  );
};

export default ProductCard;