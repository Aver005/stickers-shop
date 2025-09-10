import React from 'react';
import { Link, useLocation } from 'react-router';
import { ShoppingCart, Heart, User, Search } from 'lucide-react';
import useAppStore from '@/app/stores/useAppStore';
import { cn } from '#/utils/cn';

const Header: React.FC = () => {
  const location = useLocation();
  const { getCartItemsCount, favorites, comparison, user } = useAppStore();
  
  const cartItemsCount = getCartItemsCount();
  const favoritesCount = favorites.length;
  const comparisonCount = comparison.length;
  
  const navItems = [
    { path: '/', label: 'Главная' },
    { path: '/catalog', label: 'Каталог' },
    { path: '/comparison', label: 'Сравнение' },
  ];
  
  const isActivePath = (path: string) => {
    if (path === '/') {
      return location.pathname === '/';
    }
    return location.pathname.startsWith(path);
  };
  
  return (
    <header className="navbar bg-base-100 shadow-lg sticky top-0 z-50 px-4 lg:px-8">
      <div className="navbar-start">
        <div className="dropdown lg:hidden">
          <div tabIndex={0} role="button" className="btn btn-ghost">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h8m-8 6h16" />
            </svg>
          </div>
          <ul tabIndex={0} className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-52">
            {navItems.map((item) => (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className={cn(
                    'font-medium',
                    isActivePath(item.path) && 'active'
                  )}
                >
                  {item.label}
                  {item.path === '/comparison' && comparisonCount > 0 && (
                    <span className="badge badge-sm badge-primary">{comparisonCount}</span>
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        
        <Link to="/" className="btn btn-ghost text-xl font-bold text-primary">
          🎨 StickerShop
        </Link>
      </div>
      
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">
          {navItems.map((item) => (
            <li key={item.path}>
              <Link
                to={item.path}
                className={cn(
                  'font-medium transition-colors duration-200',
                  isActivePath(item.path)
                    ? 'text-primary bg-primary/10'
                    : 'hover:text-primary hover:bg-primary/5'
                )}
              >
                {item.label}
                {item.path === '/comparison' && comparisonCount > 0 && (
                  <span className="badge badge-sm badge-primary ml-1">{comparisonCount}</span>
                )}
              </Link>
            </li>
          ))}
        </ul>
      </div>
      
      <div className="navbar-end gap-2">
        <div className="form-control hidden md:block">
          <div className="input-group">
            <input
              type="text"
              placeholder="Поиск стикеров..."
              className="input input-bordered input-sm w-full max-w-xs"
            />
            <button className="btn btn-square btn-sm">
              <Search className="w-4 h-4" />
            </button>
          </div>
        </div>
        
        <div className="flex items-center gap-1">
          <Link to="/favorites" className="btn btn-ghost btn-circle relative">
            <Heart className="w-5 h-5" />
            {favoritesCount > 0 && (
              <span className="badge badge-sm badge-error absolute -top-1 -right-1">
                {favoritesCount}
              </span>
            )}
          </Link>
          
          <Link to="/cart" className="btn btn-ghost btn-circle relative">
            <ShoppingCart className="w-5 h-5" />
            {cartItemsCount > 0 && (
              <span className="badge badge-sm badge-primary absolute -top-1 -right-1">
                {cartItemsCount}
              </span>
            )}
          </Link>
          
          <div className="dropdown dropdown-end">
            <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar">
              {user?.avatar ? (
                <div className="w-8 rounded-full">
                  <img src={user.avatar} alt={user.name} />
                </div>
              ) : (
                <User className="w-5 h-5" />
              )}
            </div>
            <ul tabIndex={0} className="mt-3 z-[1] p-2 shadow menu menu-sm dropdown-content bg-base-100 rounded-box w-52">
              <li>
                <Link to="/profile" className="justify-between">
                  Профиль
                  {user && (
                    <span className="badge badge-sm">{user.balance} ₽</span>
                  )}
                </Link>
              </li>
              <li><Link to="/orders">Мои заказы</Link></li>
              <li><Link to="/settings">Настройки</Link></li>
              <li><hr /></li>
              <li><a>Выйти</a></li>
            </ul>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;