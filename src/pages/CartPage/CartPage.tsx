import React, { useState } from 'react';
import { Link } from 'react-router';
import { 
  ShoppingCart, Trash2, Plus, Minus, ArrowLeft, 
  CreditCard, Truck, Gift, Tag, AlertCircle 
} from 'lucide-react';
import useAppStore from '../../app/stores/useAppStore';
import Button from '../../shared/ui/Button/Button';
import type { PaymentData } from '../../shared/types';

const CartPage: React.FC = () => {
  const { 
    cart, 
    removeFromCart, 
    clearCart,
  } = useAppStore();
  
  const [promoCode, setPromoCode] = useState('');
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);
  const [showCheckout, setShowCheckout] = useState(false);
  const [paymentData, setPaymentData] = useState<PaymentData>({
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardholderName: ''
  });
  const [isProcessing, setIsProcessing] = useState(false);
  
  const subtotal = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  const promoDiscount = appliedPromo ? subtotal * 0.1 : 0; // 10% скидка
  const deliveryFee = subtotal >= 1500 ? 0 : 300;
  const total = subtotal - promoDiscount + deliveryFee;
  
  const validPromoCodes = ['SAVE10', 'WELCOME', 'STICKER2024'];
  
  const applyPromoCode = () => {
    if (validPromoCodes.includes(promoCode.toUpperCase())) {
      setAppliedPromo(promoCode.toUpperCase());
      setPromoCode('');
    } else {
      // В реальном приложении здесь бы показалось уведомление об ошибке
      alert('Неверный промокод');
    }
  };
  
  const removePromoCode = () => {
    setAppliedPromo(null);
  };
  
  const handlePayment = async () => {
    setIsProcessing(true);
    
    // Простая валидация
    const isValidCard = paymentData.cardNumber.replace(/\s/g, '').length === 16;
    const isValidExpiry = /^(0[1-9]|1[0-2])\/([0-9]{2})$/.test(paymentData.expiryDate);
    const isValidCvv = paymentData.cvv.length === 3;
    const isValidName = paymentData.cardholderName.trim().length > 0;
    
    // Симуляция обработки платежа
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    if (isValidCard && isValidExpiry && isValidCvv && isValidName) {
      // Успешная оплата
      clearCart();
      setShowCheckout(false);
      alert('Оплата прошла успешно! Спасибо за покупку!');
    } else {
      alert('Проверьте правильность введенных данных карты');
    }
    
    setIsProcessing(false);
  };
  
  const formatCardNumber = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const matches = v.match(/\d{4,16}/g);
    const match = matches && matches[0] || '';
    const parts = [];
    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }
    if (parts.length) {
      return parts.join(' ');
    } else {
      return v;
    }
  };
  
  const formatExpiryDate = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    if (v.length >= 2) {
      return v.substring(0, 2) + '/' + v.substring(2, 4);
    }
    return v;
  };
  
  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-base-100">
        <div className="container mx-auto px-4 py-16">
          <div className="text-center space-y-6">
            <div className="text-8xl mb-6">🛒</div>
            <h1 className="text-3xl font-bold text-base-content">
              Корзина пуста
            </h1>
            <p className="text-lg text-base-content/70 max-w-md mx-auto">
              Добавьте товары в корзину, чтобы оформить заказ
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
  
  if (showCheckout) {
    return (
      <div className="min-h-screen bg-base-100">
        <div className="container mx-auto px-4 py-8">
          <div className="max-w-2xl mx-auto">
            <div className="flex items-center justify-between mb-8">
              <h1 className="text-3xl font-bold">Оформление заказа</h1>
              <Button 
                variant="outline" 
                onClick={() => setShowCheckout(false)}
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Назад
              </Button>
            </div>
            
            <div className="space-y-8">
              {/* Order Summary */}
              <div className="bg-base-200 rounded-lg p-6">
                <h2 className="text-xl font-semibold mb-4">Ваш заказ</h2>
                <div className="space-y-3">
                  {cart.map((item) => (
                    <div key={item.product.id} className="flex justify-between items-center">
                      <div className="flex items-center space-x-3">
                        <img 
                          src={item.product.images[0]} 
                          alt={item.product.name}
                          className="w-12 h-12 object-cover rounded"
                        />
                        <div>
                          <p className="font-medium">{item.product.name}</p>
                          <p className="text-sm text-base-content/70">x{item.quantity}</p>
                        </div>
                      </div>
                      <span className="font-semibold">
                        {(item.product.price * item.quantity).toLocaleString()} ₽
                      </span>
                    </div>
                  ))}
                </div>
                
                <div className="divider"></div>
                
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Подытог:</span>
                    <span>{subtotal.toLocaleString()} ₽</span>
                  </div>
                  {appliedPromo && (
                    <div className="flex justify-between text-success">
                      <span>Скидка ({appliedPromo}):</span>
                      <span>-{promoDiscount.toLocaleString()} ₽</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span>Доставка:</span>
                    <span>{deliveryFee === 0 ? 'Бесплатно' : `${deliveryFee} ₽`}</span>
                  </div>
                  <div className="flex justify-between text-lg font-bold">
                    <span>Итого:</span>
                    <span>{total.toLocaleString()} ₽</span>
                  </div>
                </div>
              </div>
              
              {/* Payment Form */}
              <div className="bg-base-200 rounded-lg p-6">
                <h2 className="text-xl font-semibold mb-4 flex items-center">
                  <CreditCard className="w-5 h-5 mr-2" />
                  Данные карты
                </h2>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Номер карты</label>
                    <input
                      type="text"
                      placeholder="1234 5678 9012 3456"
                      value={paymentData.cardNumber}
                      onChange={(e) => setPaymentData({
                        ...paymentData,
                        cardNumber: formatCardNumber(e.target.value)
                      })}
                      maxLength={19}
                      className="input input-bordered w-full"
                    />
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">Срок действия</label>
                      <input
                        type="text"
                        placeholder="MM/YY"
                        value={paymentData.expiryDate}
                        onChange={(e) => setPaymentData({
                          ...paymentData,
                          expiryDate: formatExpiryDate(e.target.value)
                        })}
                        maxLength={5}
                        className="input input-bordered w-full"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">CVV</label>
                      <input
                        type="text"
                        placeholder="123"
                        value={paymentData.cvv}
                        onChange={(e) => setPaymentData({
                          ...paymentData,
                          cvv: e.target.value.replace(/\D/g, '').substring(0, 3)
                        })}
                        maxLength={3}
                        className="input input-bordered w-full"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-2">Имя владельца карты</label>
                    <input
                      type="text"
                      placeholder="IVAN PETROV"
                      value={paymentData.cardholderName}
                      onChange={(e) => setPaymentData({
                        ...paymentData,
                        cardholderName: e.target.value.toUpperCase()
                      })}
                      className="input input-bordered w-full"
                    />
                  </div>
                </div>
                
                <div className="mt-6">
                  <Button
                    variant="primary"
                    size="lg"
                    bounce
                    onClick={handlePayment}
                    loading={isProcessing}
                    className="w-full"
                  >
                    {isProcessing ? 'Обработка...' : `Оплатить ${total.toLocaleString()} ₽`}
                  </Button>
                </div>
                
                <div className="mt-4 p-3 bg-info/10 border border-info/20 rounded-lg">
                  <div className="flex items-start space-x-2">
                    <AlertCircle className="w-5 h-5 text-info mt-0.5" />
                    <div className="text-sm text-info">
                      <p className="font-medium mb-1">Тестовые данные для успешной оплаты:</p>
                      <p>Номер карты: 1234 5678 9012 3456</p>
                      <p>Срок: 12/25, CVV: 123</p>
                      <p>Имя: TEST USER</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }
  
  return (
    <div className="min-h-screen bg-base-100">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Cart Items */}
          <div className="flex-1">
            <div className="flex items-center justify-between mb-6">
              <h1 className="text-3xl font-bold flex items-center">
                <ShoppingCart className="w-8 h-8 mr-3" />
                Корзина ({cart.length})
              </h1>
              <Button 
                variant="error" 
                onClick={clearCart}
                className="text-white"
              >
                <Trash2 className="w-4 h-4 mr-2" />
                Очистить корзину
              </Button>
            </div>
            
            <div className="space-y-4">
              {cart.map((item) => (
                <div key={item.product.id} className="bg-base-200 rounded-lg p-6">
                  <div className="flex flex-col sm:flex-row gap-4">
                    <Link to={`/product/${item.product.id}`}>
                      <img 
                        src={item.product.images[0]} 
                        alt={item.product.name}
                        className="w-24 h-24 object-cover rounded-lg hover:opacity-80 transition-opacity"
                      />
                    </Link>
                    
                    <div className="flex-1 space-y-3">
                      <div className="flex justify-between items-start">
                        <div>
                          <Link 
                            to={`/product/${item.product.id}`}
                            className="text-lg font-semibold hover:text-primary transition-colors"
                          >
                            {item.product.name}
                          </Link>
                          <p className="text-sm text-base-content/70">
                            {item.product.category} • {item.product.size}
                          </p>
                        </div>
                        <button
                          onClick={() => removeFromCart(item.product.id)}
                          className="btn btn-circle btn-sm btn-ghost text-error hover:bg-error/10"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      
                      <div className="flex justify-between items-center">
                        <div className="flex items-center space-x-3">
                          <span className="text-sm font-medium">Количество:</span>
                          <div className="flex items-center border border-base-300 rounded-lg">
                            <button
                              onClick={() => updateCartItemQuantity(item.product.id, item.quantity - 1)}
                              className="p-2 hover:bg-base-300 transition-colors"
                              disabled={item.quantity <= 1}
                            >
                              <Minus className="w-4 h-4" />
                            </button>
                            <span className="px-4 py-2 font-semibold">{item.quantity}</span>
                            <button
                              onClick={() => updateCartItemQuantity(item.product.id, item.quantity + 1)}
                              className="p-2 hover:bg-base-300 transition-colors"
                            >
                              <Plus className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                        
                        <div className="text-right">
                          <p className="text-lg font-bold text-primary">
                            {(item.product.price * item.quantity).toLocaleString()} ₽
                          </p>
                          <p className="text-sm text-base-content/70">
                            {item.product.price} ₽ за шт.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          {/* Order Summary */}
          <div className="lg:w-96">
            <div className="bg-base-200 rounded-lg p-6 sticky top-8">
              <h2 className="text-xl font-semibold mb-4">Итого по заказу</h2>
              
              {/* Promo Code */}
              <div className="mb-6">
                <label className="block text-sm font-medium mb-2">Промокод</label>
                <div className="flex space-x-2">
                  <input
                    type="text"
                    placeholder="Введите промокод"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value.toUpperCase())}
                    className="input input-bordered flex-1"
                  />
                  <Button 
                    variant="outline" 
                    onClick={applyPromoCode}
                    disabled={!promoCode.trim()}
                  >
                    <Tag className="w-4 h-4" />
                  </Button>
                </div>
                
                {appliedPromo && (
                  <div className="mt-2 flex items-center justify-between text-success">
                    <span className="text-sm">Промокод {appliedPromo} применен</span>
                    <button 
                      onClick={removePromoCode}
                      className="text-xs hover:underline"
                    >
                      Убрать
                    </button>
                  </div>
                )}
                
                <div className="mt-2 text-xs text-base-content/70">
                  Доступные промокоды: SAVE10, WELCOME, STICKER2024
                </div>
              </div>
              
              {/* Price Breakdown */}
              <div className="space-y-3 mb-6">
                <div className="flex justify-between">
                  <span>Подытог ({cart.length} товаров):</span>
                  <span>{subtotal.toLocaleString()} ₽</span>
                </div>
                
                {appliedPromo && (
                  <div className="flex justify-between text-success">
                    <span>Скидка ({appliedPromo}):</span>
                    <span>-{promoDiscount.toLocaleString()} ₽</span>
                  </div>
                )}
                
                <div className="flex justify-between">
                  <span className="flex items-center">
                    <Truck className="w-4 h-4 mr-1" />
                    Доставка:
                  </span>
                  <span>
                    {deliveryFee === 0 ? (
                      <span className="text-success">Бесплатно</span>
                    ) : (
                      `${deliveryFee} ₽`
                    )}
                  </span>
                </div>
                
                {subtotal < 1500 && (
                  <div className="text-xs text-base-content/70">
                    Добавьте товаров на {(1500 - subtotal).toLocaleString()} ₽ для бесплатной доставки
                  </div>
                )}
                
                <div className="divider my-4"></div>
                
                <div className="flex justify-between text-lg font-bold">
                  <span>Итого:</span>
                  <span className="text-primary">{total.toLocaleString()} ₽</span>
                </div>
              </div>
              
              {/* Checkout Button */}
              <Button
                variant="primary"
                size="lg"
                bounce
                onClick={() => setShowCheckout(true)}
                className="w-full mb-4"
              >
                <CreditCard className="w-5 h-5 mr-2" />
                Оформить заказ
              </Button>
              
              <Link to="/catalog">
                <Button variant="outline" className="w-full">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Продолжить покупки
                </Button>
              </Link>
              
              {/* Benefits */}
              <div className="mt-6 space-y-2 text-sm text-base-content/70">
                <div className="flex items-center space-x-2">
                  <Truck className="w-4 h-4 text-primary" />
                  <span>Быстрая доставка 1-3 дня</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Gift className="w-4 h-4 text-primary" />
                  <span>Бесплатная доставка от 1500 ₽</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CreditCard className="w-4 h-4 text-primary" />
                  <span>Безопасная оплата</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;