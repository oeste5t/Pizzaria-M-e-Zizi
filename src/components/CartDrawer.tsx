import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Trash2, Plus, Minus, Send, MapPin, CreditCard, DollarSign, Building, ShoppingCart, Zap, Tag, Percent } from 'lucide-react';
import { CartItem, Order, UserProfile, PaymentMethod } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateCartItemQuantity: (id: string, qty: number) => void;
  onRemoveFromCart: (id: string) => void;
  onClearCart: () => void;
  onPlaceOrder: (order: Order) => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateCartItemQuantity,
  onRemoveFromCart,
  onClearCart,
  onPlaceOrder
}: CartDrawerProps) {
  // Address Profile States
  const [address, setAddress] = useState<UserProfile>({
    name: '',
    phone: '',
    street: '',
    number: '',
    neighborhood: '',
    reference: ''
  });

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('pix');
  const [changeFor, setChangeFor] = useState('');
  const [errors, setErrors] = useState<Partial<Record<keyof UserProfile, string>>>({});

  // Coupon States
  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<{
    code: string;
    discountType: 'percentage' | 'fixed_value' | 'free_delivery';
    discountAmount: number;
  } | null>(null);
  const [couponError, setCouponError] = useState('');
  const [couponSuccess, setCouponSuccess] = useState('');

  // Loading profile from local storage on mount
  useEffect(() => {
    const savedProfile = localStorage.getItem('maezizi_profile');
    if (savedProfile) {
      try {
        setAddress(JSON.parse(savedProfile));
      } catch (e) {
        console.error(e);
      }
    }
  }, [isOpen]);

  const deliveryFee = 5.00; // Flat delivery fee for João Pessoa PB area

  // Cart Subtotal
  const subtotal = useMemo(() => {
    return cartItems.reduce((acc, curr) => acc + (curr.pizza.price * curr.quantity), 0);
  }, [cartItems]);

  const handleApplyCoupon = () => {
    setCouponError('');
    setCouponSuccess('');
    const code = couponCode.trim().toUpperCase();
    if (!code) return;

    // Check if user has previous orders in history
    const savedOrdersStr = localStorage.getItem('maezizi_orders');
    let hasPreviousOrders = false;
    if (savedOrdersStr) {
      try {
        const savedOrders = JSON.parse(savedOrdersStr);
        if (Array.isArray(savedOrders) && savedOrders.length > 0) {
          hasPreviousOrders = true;
        }
      } catch (e) {
        console.error(e);
      }
    }

    if (code === 'PRIMEIRO10' || code === 'ZIZI10') {
      if (hasPreviousOrders) {
        setCouponError('Este cupom é exclusivo para o primeiro pedido!');
        return;
      }
      const discount = subtotal * 0.10;
      setAppliedCoupon({
        code: code,
        discountType: 'percentage',
        discountAmount: discount
      });
      setCouponSuccess(`Cupom ${code} (10% de desconto) aplicado!`);
      setCouponCode('');
    } else {
      setCouponError('Cupom inválido ou expirado');
    }
  };

  const handleRemoveCoupon = () => {
    setAppliedCoupon(null);
    setCouponError('');
    setCouponSuccess('');
    setCouponCode('');
  };

  const couponDiscount = useMemo(() => {
    if (!appliedCoupon) return 0;
    if (appliedCoupon.discountType === 'percentage') {
      return subtotal * 0.10;
    }
    if (appliedCoupon.discountType === 'free_delivery') {
      return deliveryFee;
    }
    return appliedCoupon.discountAmount;
  }, [appliedCoupon, subtotal, deliveryFee]);

  const currentDeliveryFee = appliedCoupon?.discountType === 'free_delivery' ? 0 : deliveryFee;
  const total = Math.max(0, subtotal - (appliedCoupon?.discountType !== 'free_delivery' ? couponDiscount : 0) + currentDeliveryFee);

  const validate = () => {
    const tempErrors: Partial<Record<keyof UserProfile, string>> = {};
    if (!address.name.trim()) tempErrors.name = 'Nome é obrigatório';
    if (!address.phone.trim()) tempErrors.phone = 'Telefone é obrigatório';
    if (!address.street.trim()) tempErrors.street = 'Rua é obrigatória';
    if (!address.number.trim()) tempErrors.number = 'Número é obrigatório';
    if (!address.neighborhood.trim()) tempErrors.neighborhood = 'Bairro é obrigatório';
    
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleFieldChange = (field: keyof UserProfile, value: string) => {
    setAddress(prev => {
      const updated = { ...prev, [field]: value };
      localStorage.setItem('maezizi_profile', JSON.stringify(updated));
      return updated;
    });

    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const handleCheckout = () => {
    if (!validate()) return;

    // Create unique order ID
    const orderId = `MZ-${Math.floor(1000 + Math.random() * 9000)}`;

    const newOrder: Order = {
      id: orderId,
      items: cartItems,
      total: total,
      deliveryFee: currentDeliveryFee,
      status: 'recebido',
      timestamp: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
      paymentMethod: paymentMethod,
      address: address,
      changeFor: paymentMethod === 'money' && changeFor ? `Troco para R$ ${changeFor}` : undefined,
      whatsappSent: false
    };

    // Construct highly refined WhatsApp Message for high fidelity ordering
    let textMessage = `*Novo Pedido - Pizzaria Mãe Zizi 🍕*\n`;
    textMessage += `_Código do Pedido: ${orderId}_\n\n`;
    textMessage += `*🧑 CADASTRO:*\n`;
    textMessage += `*Nome:* ${address.name}\n`;
    textMessage += `*Telefone:* ${address.phone}\n\n`;
    textMessage += `*📍 ENDEREÇO DE ENTREGA:*\n`;
    textMessage += `${address.street}, Nº ${address.number}\n`;
    textMessage += `Bairro: ${address.neighborhood}\n`;
    if (address.reference) textMessage += `Ref: ${address.reference}\n`;
    textMessage += `Cidade: João Pessoa - PB\n\n`;
    
    textMessage += `*🍕 ITENS NO CARRINHO:*\n`;
    cartItems.forEach((item, index) => {
      const pId = item.pizza.id.startsWith('f') ? item.pizza.id.substring(1).padStart(2, '0') : item.pizza.id;
      textMessage += `${index + 1}. *${item.quantity}x* Pizza #${pId} - ${item.pizza.name.replace(' (Promo)', '')} (${item.size.toUpperCase()})\n`;
      
      const crustLabel = item.crust === 'recheada_catupiry' ? 'Borda Catupiry' : item.crust === 'recheada_cheddar' ? 'Borda Cheddar' : 'Massa Tradicional';
      textMessage += `   • *Borda:* ${crustLabel}\n`;
      
      if (item.extraToppings.length > 0) {
        textMessage += `   • *Adicionais:* ${item.extraToppings.join(', ')}\n`;
      }
      if (item.notes) {
        textMessage += `   • *Obs:* "${item.notes}"\n`;
      }
      textMessage += `   • *Subtotal:* R$ ${(item.pizza.price * item.quantity).toFixed(2).replace('.', ',')}\n\n`;
    });

    if (appliedCoupon) {
      textMessage += `*🎟️ CUPOM APLICADO:*\n`;
      textMessage += `*Código:* ${appliedCoupon.code}\n`;
      textMessage += `*Desconto:* - R$ ${couponDiscount.toFixed(2).replace('.', ',')}\n\n`;
    }

    textMessage += `*💳 FORMA DE PAGAMENTO:*\n`;
    textMessage += `*Método:* ${paymentMethod.toUpperCase()}\n`;
    if (paymentMethod === 'money' && changeFor) {
      textMessage += `*Troco informado para:* R$ ${changeFor}\n`;
    }
    textMessage += `\n`;
    textMessage += `*🪙 RESUMO DE VALORES:*\n`;
    textMessage += `*Subtotal:* R$ ${subtotal.toFixed(2).replace('.', ',')}\n`;
    if (appliedCoupon && appliedCoupon.discountType !== 'free_delivery') {
      textMessage += `*Desconto:* - R$ ${couponDiscount.toFixed(2).replace('.', ',')}\n`;
    }
    textMessage += `*Taxa de entrega:* R$ ${currentDeliveryFee.toFixed(2).replace('.', ',')}\n`;
    textMessage += `*TOTAL GERAL:* R$ ${total.toFixed(2).replace('.', ',')}\n\n`;
    textMessage += `_Por favor, confirme nosso pedido na cozinha de vocês! Obrigado! ❤️_`;

    // Send order to application parent state
    onPlaceOrder(newOrder);

    // Open WhatsApp URL Link
    const whatsappUrl = `https://api.whatsapp.com/send?phone=5583993415033&text=${encodeURIComponent(textMessage)}`;
    window.open(whatsappUrl, '_blank');

    // Reset fields and close Cart Drawer
    setAppliedCoupon(null);
    setCouponCode('');
    setCouponSuccess('');
    setCouponError('');
    onClearCart();
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div id="cart-drawer-backdrop-parent" className="fixed inset-0 z-50 flex justify-end select-none">
          {/* Transparent Backdrop Layer */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          />

          {/* Cart sliding drawer content */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="bg-zinc-950 w-full sm:max-w-md h-full relative z-10 flex flex-col shadow-2xl border-l border-zinc-900"
          >
            {/* Header static section */}
            <div className="p-4 border-b border-zinc-900 flex items-center justify-between sticky top-0 bg-zinc-950/90 backdrop-blur-md z-15">
              <div className="flex items-center gap-2">
                <ShoppingCart className="w-4 h-4 text-amber-500" />
                <h2 className="text-sm font-black uppercase text-white tracking-widest">Seu Carrinho</h2>
                <span className="text-[10px] font-black bg-zinc-900 text-amber-500 border border-amber-500/20 px-2 py-0.5 rounded-full font-mono">
                  {cartItems.reduce((acc, curr) => acc + curr.quantity, 0)} itens
                </span>
              </div>
              <button
                onClick={onClose}
                className="w-8 h-8 rounded-full bg-zinc-900 flex items-center justify-center text-zinc-400 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {cartItems.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center p-8 text-center space-y-3">
                <div className="w-16 h-16 rounded-full bg-zinc-90 w-16 h-16 bg-zinc-900 flex items-center justify-center text-zinc-650 border border-zinc-800">
                  <ShoppingCart className="w-6 h-6 text-zinc-600" />
                </div>
                <h3 className="font-extrabold text-xs text-white uppercase tracking-wider">Carrinho Vazio</h3>
                <p className="text-[10px] text-zinc-550 max-w-[220px] leading-relaxed">
                  Adicione pizzas deliciosas clicando em "Pedir" na nossa lista de sabores!
                </p>
                <button
                  onClick={onClose}
                  className="bg-zinc-900 hover:bg-zinc-800 border border-zinc-850 px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-wider text-amber-400 cursor-pointer"
                >
                  Voltar ao Cardápio
                </button>
              </div>
            ) : (
              /* Content is scrollable list + address form */
              <div className="flex-1 overflow-y-auto p-4 space-y-6 scrollbar-thin scrollbar-thumb-orange-500/20">
                
                {/* 1. Items inside Cart */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between border-b border-zinc-900 pb-1">
                    <span className="text-[10px] font-black uppercase tracking-wider text-zinc-400">1. Sabores Escolhidos</span>
                    <button
                      onClick={onClearCart}
                      className="text-[9px] font-black text-red-500 hover:text-red-400 uppercase tracking-widest flex items-center gap-1 cursor-pointer"
                    >
                      <Trash2 className="w-3 h-3" /> Limpar Carrinho
                    </button>
                  </div>

                  <div className="space-y-2.5">
                    {cartItems.map((item) => (
                      <div
                        key={item.id}
                        className="bg-zinc-900/50 p-3 rounded-xl border border-zinc-850/60 relative flex gap-3 items-center"
                      >
                        {/* Thumbnail image and delete */}
                        <img
                          src={item.pizza.image}
                          alt={item.pizza.name}
                          className="w-12 h-12 rounded-lg object-cover bg-zinc-900 border border-zinc-800"
                        />

                        {/* Middle textual configuration */}
                        <div className="flex-1 min-w-0">
                          <h4 className="font-black text-zinc-100 text-xs truncate uppercase leading-tight">
                            {item.pizza.name.replace(' (Promo)', '')}
                          </h4>
                          <p className="text-[9px] text-amber-500 font-extrabold uppercase mt-0.5">
                            {item.size} • {item.crust === 'recheada_catupiry' ? 'Borda Catupiry' : item.crust === 'recheada_cheddar' ? 'Borda Cheddar' : 'Massa Trad.'}
                          </p>
                          {item.extraToppings.length > 0 && (
                            <p className="text-[8px] text-zinc-500 truncate font-semibold">
                              Extras: {item.extraToppings.join(', ')}
                            </p>
                          )}
                          {item.notes && (
                            <p className="text-[8px] text-zinc-550 truncate font-light italic">
                              Obs: "{item.notes}"
                            </p>
                          )}
                        </div>

                        {/* Modifier quantity layout */}
                        <div className="flex flex-col items-end gap-1.5 flex-shrink-0">
                          <span className="text-[11px] font-black text-zinc-100 font-mono">
                            R${(item.pizza.price * item.quantity).toFixed(2).replace('.', ',')}
                          </span>
                          <div className="flex items-center bg-zinc-950 rounded-lg border border-zinc-850 py-0.5 px-1.5">
                            <button
                              onClick={() => {
                                if (item.quantity > 1) {
                                  onUpdateCartItemQuantity(item.id, item.quantity - 1);
                                } else {
                                  onRemoveFromCart(item.id);
                                }
                              }}
                              className="w-4 h-4 flex items-center justify-center text-zinc-500 hover:text-white cursor-pointer"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="text-[10px] font-black min-w-5 text-center text-white">{item.quantity}</span>
                            <button
                              onClick={() => onUpdateCartItemQuantity(item.id, item.quantity + 1)}
                              className="w-4 h-4 flex items-center justify-center text-zinc-500 hover:text-white cursor-pointer"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 2. Delivery Address Form with Local Store saving */}
                <div className="space-y-4">
                  <div className="border-b border-zinc-900 pb-1.5 flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-amber-500" />
                    <span className="text-[10px] font-black uppercase tracking-wider text-zinc-400">2. Informações de Entrega</span>
                  </div>

                  <div className="space-y-2.5">
                    {/* Customer Name */}
                    <div>
                      <label className="text-[9px] text-zinc-500 uppercase font-black block mb-1">Seu Nome *</label>
                      <input
                        type="text"
                        value={address.name}
                        onChange={(e) => handleFieldChange('name', e.target.value)}
                        placeholder="Ex: João da Silva"
                        className={`w-full bg-zinc-900 border ${errors.name ? 'border-red-500 focus:border-red-500' : 'border-zinc-850 focus:border-amber-500/60'} rounded-xl p-2.5 text-xs text-zinc-100 outline-none`}
                      />
                      {errors.name && <p className="text-[8px] text-red-500 font-bold mt-1 uppercase tracking-wide">{errors.name}</p>}
                    </div>

                    {/* Customer WhatsApp Phone */}
                    <div>
                      <label className="text-[9px] text-zinc-500 uppercase font-black block mb-1">Seu WhatsApp / Telefone *</label>
                      <input
                        type="tel"
                        value={address.phone}
                        onChange={(e) => handleFieldChange('phone', e.target.value)}
                        placeholder="Ex: (83) 99341-5033"
                        className={`w-full bg-zinc-900 border ${errors.phone ? 'border-red-500 focus:border-red-500' : 'border-zinc-850 focus:border-amber-500/60'} rounded-xl p-2.5 text-xs text-zinc-100 outline-none`}
                      />
                      {errors.phone && <p className="text-[8px] text-red-500 font-bold mt-1 uppercase tracking-wide">{errors.phone}</p>}
                    </div>

                    {/* Delivery Street & Number */}
                    <div className="grid grid-cols-3 gap-2">
                      <div className="col-span-2">
                        <label className="text-[9px] text-zinc-500 uppercase font-black block mb-1">Rua / Logradouro *</label>
                        <input
                          type="text"
                          value={address.street}
                          onChange={(e) => handleFieldChange('street', e.target.value)}
                          placeholder="Ex: Av. Cabo Branco"
                          className={`w-full bg-zinc-900 border ${errors.street ? 'border-red-500 focus:border-red-500' : 'border-zinc-850 focus:border-amber-500/60'} rounded-xl p-2.5 text-xs text-zinc-100 outline-none`}
                        />
                        {errors.street && <p className="text-[8px] text-red-500 font-bold mt-1 uppercase tracking-wide">{errors.street}</p>}
                      </div>
                      <div>
                        <label className="text-[9px] text-zinc-500 uppercase font-black block mb-1">Nº *</label>
                        <input
                          type="text"
                          value={address.number}
                          onChange={(e) => handleFieldChange('number', e.target.value)}
                          placeholder="120"
                          className={`w-full bg-zinc-900 border ${errors.number ? 'border-red-500 focus:border-red-500' : 'border-zinc-850 focus:border-amber-500/60'} rounded-xl p-2.5 text-xs text-zinc-100 outline-none`}
                        />
                        {errors.number && <p className="text-[8px] text-red-500 font-bold mt-1 uppercase tracking-wide">{errors.number}</p>}
                      </div>
                    </div>

                    {/* Neighborhood (João Pessoa) */}
                    <div>
                      <label className="text-[9px] text-zinc-500 uppercase font-black block mb-1">Bairro (João Pessoa - PB) *</label>
                      <input
                        type="text"
                        value={address.neighborhood}
                        onChange={(e) => handleFieldChange('neighborhood', e.target.value)}
                        placeholder="Ex: Cabo Branco, Torre, Tambaú..."
                        className={`w-full bg-zinc-900 border ${errors.neighborhood ? 'border-red-500 focus:border-red-500' : 'border-zinc-850 focus:border-amber-500/60'} rounded-xl p-2.5 text-xs text-zinc-100 outline-none`}
                      />
                      {errors.neighborhood && <p className="text-[8px] text-red-500 font-bold mt-1 uppercase tracking-wide">{errors.neighborhood}</p>}
                    </div>

                    {/* Reference Point of delivery */}
                    <div>
                      <label className="text-[9px] text-zinc-500 uppercase font-black block mb-1">Ponto de Referência (Opcional)</label>
                      <input
                        type="text"
                        value={address.reference}
                        onChange={(e) => handleFieldChange('reference', e.target.value)}
                        placeholder="Ex: Atrás do shopping, vizinho ao mercadinho..."
                        className="w-full bg-zinc-900 border border-zinc-850 focus:border-amber-500/60 rounded-xl p-2.5 text-xs text-zinc-100 outline-none"
                      />
                    </div>
                  </div>
                </div>

                {/* 3. Payment Method with support for change */}
                <div className="space-y-4 pt-1">
                  <div className="border-b border-zinc-900 pb-1.5 flex items-center gap-1.5">
                    <CreditCard className="w-4 h-4 text-amber-500" />
                    <span className="text-[10px] font-black uppercase tracking-wider text-zinc-400">3. Forma de Pagamento</span>
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { id: 'pix', label: 'Pix ⚡', icon: Zap },
                      { id: 'credit', label: 'Cartão 💳', icon: Building },
                      { id: 'money', label: 'Dinheiro 💵', icon: DollarSign }
                    ].map((p) => {
                      const isSelected = paymentMethod === p.id;
                      return (
                        <button
                          key={p.id}
                          onClick={() => setPaymentMethod(p.id as PaymentMethod)}
                          className={`p-2.5 rounded-xl border flex flex-col items-center justify-center text-center cursor-pointer transition-all uppercase ${
                            isSelected 
                              ? 'bg-amber-500/15 border-amber-500 text-amber-400' 
                              : 'bg-zinc-900/40 border-zinc-900 text-zinc-400 hover:text-zinc-300'
                          }`}
                        >
                          <p.icon className="w-4 h-4 mb-1" />
                          <span className="text-[9px] font-black tracking-wide">{p.label}</span>
                        </button>
                      );
                    })}
                  </div>

                  {paymentMethod === 'money' && (
                    <div className="bg-zinc-900/30 p-3 rounded-xl border border-zinc-850 animate-fade-in">
                      <label className="text-[9px] text-zinc-400 uppercase font-black block mb-1">Precisa de troco para quanto?</label>
                      <input
                        type="text"
                        value={changeFor}
                        onChange={(e) => setChangeFor(e.target.value)}
                        placeholder="Ex: R$ 100,00"
                        className="w-full bg-zinc-950 border border-zinc-800 rounded-lg p-2 text-xs text-zinc-100 outline-none focus:border-amber-500/50"
                      />
                    </div>
                  )}
                </div>

                {/* 4. Discount Coupons code input */}
                <div className="space-y-4 pt-1">
                  <div className="border-b border-zinc-900 pb-1.5 flex items-center gap-1.5">
                    <Tag className="w-4 h-4 text-amber-500" />
                    <span className="text-[10px] font-black uppercase tracking-wider text-zinc-400">4. Cupom de Desconto</span>
                  </div>

                  {appliedCoupon ? (
                    <div className="bg-emerald-950/20 border border-emerald-500/25 p-3 rounded-xl flex items-center justify-between">
                      <div>
                        <p className="text-[10px] font-black uppercase text-emerald-400 tracking-wider flex items-center gap-1">
                          <Percent className="w-3.5 h-3.5" /> Cupom {appliedCoupon.code} Ativo
                        </p>
                        <p className="text-[9px] mt-0.5 text-zinc-400 font-bold">
                          Desconto de R$ {couponDiscount.toFixed(2).replace('.', ',')} aplicado!
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={handleRemoveCoupon}
                        className="text-[9px] font-black text-red-500 hover:text-red-400 uppercase tracking-widest cursor-pointer select-none"
                      >
                        Remover
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={couponCode}
                          onChange={(e) => setCouponCode(e.target.value)}
                          placeholder="Ex: PRIMEIRO10..."
                          className="flex-1 bg-zinc-900 border border-zinc-850 rounded-xl p-2.5 text-xs text-zinc-100 outline-none uppercase font-mono tracking-wide placeholder:font-sans placeholder:tracking-normal placeholder:lowercase focus:border-amber-500/50"
                        />
                        <button
                          type="button"
                          onClick={handleApplyCoupon}
                          className="bg-amber-500 hover:bg-amber-400 text-zinc-950 font-black text-[10px] uppercase px-4 rounded-xl select-none cursor-pointer"
                        >
                          Aplicar
                        </button>
                      </div>
                      {couponError && (
                        <p className="text-[8px] text-red-500 font-black uppercase tracking-wider">{couponError}</p>
                      )}
                      {couponSuccess && (
                        <p className="text-[8px] text-emerald-400 font-black uppercase tracking-wider">{couponSuccess}</p>
                      )}
                      
                      {/* Interactive tips for quick coupons */}
                      <p className="text-[8px] text-zinc-500 leading-normal font-medium">
                        Dica: Use <strong className="text-amber-400">PRIMEIRO10</strong> para obter 10% de desconto (válido apenas no primeiro pedido!).
                      </p>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Bottom calculation action bar */}
            {cartItems.length > 0 && (
              <div className="p-4 border-t border-zinc-900 bg-zinc-950/95 space-y-3 flex-shrink-0">
                <div className="space-y-1.5 text-xs font-medium text-zinc-400">
                  <div className="flex items-center justify-between">
                    <span>Subtotal do sacola</span>
                    <span className="font-mono text-zinc-300">R$ {subtotal.toFixed(2).replace('.', ',')}</span>
                  </div>
                  {appliedCoupon && appliedCoupon.discountType !== 'free_delivery' && (
                    <div className="flex items-center justify-between text-emerald-400 font-bold">
                      <span>Desconto ({appliedCoupon.code})</span>
                      <span className="font-mono">- R$ {couponDiscount.toFixed(2).replace('.', ',')}</span>
                    </div>
                  )}
                  <div className="flex items-center justify-between">
                    <span>Taxa de Entrega (J. Pessoa)</span>
                    <span className="font-mono text-emerald-400">
                      {appliedCoupon?.discountType === 'free_delivery' ? (
                        <span className="line-through text-zinc-550 mr-1.5">R$ {deliveryFee.toFixed(2).replace('.', ',')}</span>
                      ) : null}
                      R$ {currentDeliveryFee.toFixed(2).replace('.', ',')}
                    </span>
                  </div>
                  <div className="flex items-center justify-between border-t border-zinc-900 pt-2 text-sm font-black text-white">
                    <span className="uppercase">Total Geral</span>
                    <span className="font-serif text-amber-500 text-base">R$ {total.toFixed(2).replace('.', ',')}</span>
                  </div>
                </div>

                <div className="pt-1.5">
                  <button
                    onClick={handleCheckout}
                    className="w-full bg-emerald-500 hover:bg-emerald-400 text-white font-black uppercase text-xs py-3.5 rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer shadow-lg select-none hover:scale-[1.01]"
                  >
                    <Send className="w-4 h-4 fill-white text-emerald-500" />
                    Enviar Pedido via WhatsApp
                  </button>
                  <p className="text-[8px] text-zinc-550 text-center font-bold mt-2 uppercase tracking-wider">
                    * Você será redirecionado para o WhatsApp para confirmar
                  </p>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
