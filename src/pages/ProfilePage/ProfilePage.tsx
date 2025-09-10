import React, { useState } from 'react';
import { User, Edit3, Save, X, ShoppingBag, Heart, BarChart3, Settings } from 'lucide-react';
import useAppStore from '../../app/stores/useAppStore';
import Button from '../../shared/ui/Button/Button';
import { cn } from '../../shared/utils/cn';
import type { User as UserType } from '../../shared/types';

const ProfilePage: React.FC = () => {
  const { user, updateUser, cart, favorites, orders } = useAppStore();
  const [isEditing, setIsEditing] = useState(false);
  const [editedUser, setEditedUser] = useState<UserType>(user);
  const [activeTab, setActiveTab] = useState<'profile' | 'orders' | 'favorites' | 'settings'>('profile');
  
  const handleSave = () => {
    updateUser(editedUser);
    setIsEditing(false);
  };
  
  const handleCancel = () => {
    setEditedUser(user);
    setIsEditing(false);
  };
  
  const tabs = [
    { id: 'profile', label: 'Профиль', icon: User },
    { id: 'orders', label: 'Заказы', icon: ShoppingBag },
    { id: 'favorites', label: 'Избранное', icon: Heart },
    { id: 'settings', label: 'Настройки', icon: Settings }
  ] as const;
  
  const totalSpent = orders.reduce((sum, order) => sum + order.total, 0);
  const averageOrderValue = orders.length > 0 ? totalSpent / orders.length : 0;
  
  return (
    <div className="min-h-screen bg-base-100">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="bg-gradient-to-r from-primary to-secondary text-primary-content rounded-lg p-8 mb-8">
          <div className="flex flex-col md:flex-row items-center space-y-4 md:space-y-0 md:space-x-6">
            <div className="w-24 h-24 bg-white/20 rounded-full flex items-center justify-center">
              <User className="w-12 h-12" />
            </div>
            <div className="text-center md:text-left">
              <h1 className="text-3xl font-bold">{user.name}</h1>
              <p className="text-lg opacity-90">{user.email}</p>
              <div className="flex flex-wrap gap-4 mt-2 text-sm">
                <span>Заказов: {orders.length}</span>
                <span>В избранном: {favorites.length}</span>
                <span>В корзине: {cart.length}</span>
              </div>
            </div>
          </div>
        </div>
        
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-base-200 rounded-lg p-6">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                <ShoppingBag className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="text-sm text-base-content/70">Всего потрачено</p>
                <p className="text-2xl font-bold">{totalSpent.toLocaleString()} ₽</p>
              </div>
            </div>
          </div>
          
          <div className="bg-base-200 rounded-lg p-6">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center">
                <BarChart3 className="w-6 h-6 text-secondary" />
              </div>
              <div>
                <p className="text-sm text-base-content/70">Средний чек</p>
                <p className="text-2xl font-bold">{averageOrderValue.toLocaleString()} ₽</p>
              </div>
            </div>
          </div>
          
          <div className="bg-base-200 rounded-lg p-6">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
                <Heart className="w-6 h-6 text-accent" />
              </div>
              <div>
                <p className="text-sm text-base-content/70">Статус</p>
                <p className="text-lg font-semibold">
                  {totalSpent > 10000 ? 'VIP клиент' : 
                   totalSpent > 5000 ? 'Постоянный клиент' : 'Новый клиент'}
                </p>
              </div>
            </div>
          </div>
        </div>
        
        {/* Tabs */}
        <div className="bg-base-200 rounded-lg">
          <div className="flex border-b border-base-300">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    'flex items-center space-x-2 px-6 py-4 font-medium transition-colors',
                    activeTab === tab.id
                      ? 'text-primary border-b-2 border-primary bg-base-100'
                      : 'text-base-content/70 hover:text-base-content hover:bg-base-300/50'
                  )}
                >
                  <Icon className="w-5 h-5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
          
          <div className="p-6">
            {/* Profile Tab */}
            {activeTab === 'profile' && (
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <h2 className="text-2xl font-bold">Личная информация</h2>
                  {!isEditing ? (
                    <Button variant="outline" onClick={() => setIsEditing(true)}>
                      <Edit3 className="w-4 h-4 mr-2" />
                      Редактировать
                    </Button>
                  ) : (
                    <div className="flex space-x-2">
                      <Button variant="primary" onClick={handleSave}>
                        <Save className="w-4 h-4 mr-2" />
                        Сохранить
                      </Button>
                      <Button variant="outline" onClick={handleCancel}>
                        <X className="w-4 h-4 mr-2" />
                        Отмена
                      </Button>
                    </div>
                  )}
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">Имя</label>
                      {isEditing ? (
                        <input
                          type="text"
                          value={editedUser.name}
                          onChange={(e) => setEditedUser({ ...editedUser, name: e.target.value })}
                          className="input input-bordered w-full"
                        />
                      ) : (
                        <p className="text-lg">{user.name}</p>
                      )}
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium mb-2">Email</label>
                      {isEditing ? (
                        <input
                          type="email"
                          value={editedUser.email}
                          onChange={(e) => setEditedUser({ ...editedUser, email: e.target.value })}
                          className="input input-bordered w-full"
                        />
                      ) : (
                        <p className="text-lg">{user.email}</p>
                      )}
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium mb-2">Телефон</label>
                      {isEditing ? (
                        <input
                          type="tel"
                          value={editedUser.phone || ''}
                          onChange={(e) => setEditedUser({ ...editedUser, phone: e.target.value })}
                          className="input input-bordered w-full"
                          placeholder="+7 (999) 123-45-67"
                        />
                      ) : (
                        <p className="text-lg">{user.phone || 'Не указан'}</p>
                      )}
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">Адрес</label>
                      {isEditing ? (
                        <textarea
                          value={editedUser.address || ''}
                          onChange={(e) => setEditedUser({ ...editedUser, address: e.target.value })}
                          className="textarea textarea-bordered w-full h-24"
                          placeholder="Введите ваш адрес"
                        />
                      ) : (
                        <p className="text-lg">{user.address || 'Не указан'}</p>
                      )}
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium mb-2">Дата рождения</label>
                      {isEditing ? (
                        <input
                          type="date"
                          value={editedUser.birthDate || ''}
                          onChange={(e) => setEditedUser({ ...editedUser, birthDate: e.target.value })}
                          className="input input-bordered w-full"
                        />
                      ) : (
                        <p className="text-lg">
                          {user.birthDate ? new Date(user.birthDate).toLocaleDateString('ru-RU') : 'Не указана'}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )}
            
            {/* Orders Tab */}
            {activeTab === 'orders' && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold">История заказов</h2>
                {orders.length > 0 ? (
                  <div className="space-y-4">
                    {orders.map((order) => (
                      <div key={order.id} className="bg-base-100 rounded-lg p-6 border border-base-300">
                        <div className="flex justify-between items-start mb-4">
                          <div>
                            <h3 className="font-semibold">Заказ #{order.id}</h3>
                            <p className="text-sm text-base-content/70">
                              {new Date(order.createdAt).toLocaleDateString('ru-RU')}
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="font-semibold text-lg">{order.total.toLocaleString()} ₽</p>
                            <span className={cn(
                              'badge',
                              order.status === 'delivered' ? 'badge-success' :
                              order.status === 'processing' ? 'badge-warning' :
                              order.status === 'shipped' ? 'badge-info' : 'badge-error'
                            )}>
                              {order.status === 'delivered' ? 'Доставлен' :
                               order.status === 'processing' ? 'Обрабатывается' :
                               order.status === 'shipped' ? 'Отправлен' : 'Отменен'}
                            </span>
                          </div>
                        </div>
                        <div className="text-sm text-base-content/70">
                          Товаров: {order.items.length}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <ShoppingBag className="w-16 h-16 text-base-content/30 mx-auto mb-4" />
                    <p className="text-lg text-base-content/70">У вас пока нет заказов</p>
                  </div>
                )}
              </div>
            )}
            
            {/* Favorites Tab */}
            {activeTab === 'favorites' && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold">Избранные товары</h2>
                {favorites.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {favorites.map((product) => (
                      <div key={product.id} className="bg-base-100 rounded-lg p-4 border border-base-300">
                        <img 
                          src={product.images[0]} 
                          alt={product.name}
                          className="w-full h-32 object-cover rounded-lg mb-3"
                        />
                        <h3 className="font-semibold mb-2">{product.name}</h3>
                        <p className="text-lg font-bold text-primary">{product.price} ₽</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <Heart className="w-16 h-16 text-base-content/30 mx-auto mb-4" />
                    <p className="text-lg text-base-content/70">У вас пока нет избранных товаров</p>
                  </div>
                )}
              </div>
            )}
            
            {/* Settings Tab */}
            {activeTab === 'settings' && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold">Настройки</h2>
                <div className="space-y-4">
                  <div className="bg-base-100 rounded-lg p-6 border border-base-300">
                    <h3 className="font-semibold mb-4">Уведомления</h3>
                    <div className="space-y-3">
                      <label className="flex items-center space-x-3 cursor-pointer">
                        <input type="checkbox" className="checkbox checkbox-primary" defaultChecked />
                        <span>Email уведомления о заказах</span>
                      </label>
                      <label className="flex items-center space-x-3 cursor-pointer">
                        <input type="checkbox" className="checkbox checkbox-primary" defaultChecked />
                        <span>Уведомления о новых товарах</span>
                      </label>
                      <label className="flex items-center space-x-3 cursor-pointer">
                        <input type="checkbox" className="checkbox checkbox-primary" />
                        <span>SMS уведомления</span>
                      </label>
                    </div>
                  </div>
                  
                  <div className="bg-base-100 rounded-lg p-6 border border-base-300">
                    <h3 className="font-semibold mb-4">Приватность</h3>
                    <div className="space-y-3">
                      <label className="flex items-center space-x-3 cursor-pointer">
                        <input type="checkbox" className="checkbox checkbox-primary" defaultChecked />
                        <span>Показывать профиль в поиске</span>
                      </label>
                      <label className="flex items-center space-x-3 cursor-pointer">
                        <input type="checkbox" className="checkbox checkbox-primary" defaultChecked />
                        <span>Разрешить персонализированную рекламу</span>
                      </label>
                    </div>
                  </div>
                  
                  <div className="bg-base-100 rounded-lg p-6 border border-base-300">
                    <h3 className="font-semibold mb-4 text-error">Опасная зона</h3>
                    <Button variant="error" className="text-white">
                      Удалить аккаунт
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;