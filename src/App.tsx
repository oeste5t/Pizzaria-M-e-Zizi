import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Home, BookOpen, Clock, User, ShoppingCart, MessageCircle, Flame, Star, StarHalf
} from 'lucide-react';

import Header from './components/Header';
import MenuGrid from './components/MenuGrid';
import PizzaDetailModal from './components/PizzaDetailModal';
import CartDrawer from './components/CartDrawer';
import OrderTracker from './components/OrderTracker';
import AccountView from './components/AccountView';

import { Pizza, CartItem, Order, OrderStatus } from './types';
import { PIZZAS } from './data';

export default function App() {
  const [activeTab, setActiveTab] = useState<'inicio' | 'cardapio' | 'pedidos' | 'minha-conta'>('inicio');
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  
  // Navigation active components toggles
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedPizza, setSelectedPizza] = useState<Pizza | null>(null);

  // Load cart and orders from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem('maezizi_cart');
    const savedOrders = localStorage.getItem('maezizi_orders');
    
    if (savedCart) {
      try { setCartItems(JSON.parse(savedCart)); } catch (e) { console.error(e); }
    }
    if (savedOrders) {
      try { setOrders(JSON.parse(savedOrders)); } catch (e) { console.error(e); }
    }
  }, []);

  // Save cart modifications
  const saveCart = (newCart: CartItem[]) => {
    setCartItems(newCart);
    localStorage.setItem('maezizi_cart', JSON.stringify(newCart));
  };

  // State managers
  const handleAddToCart = (item: CartItem) => {
    const existingIndex = cartItems.findIndex(c => 
      c.pizza.id === item.pizza.id && 
      c.size === item.size && 
      c.crust === item.crust && 
      JSON.stringify(c.extraToppings) === JSON.stringify(item.extraToppings)
    );

    if (existingIndex > -1) {
      const updated = [...cartItems];
      updated[existingIndex].quantity += item.quantity;
      if (item.notes) {
        updated[existingIndex].notes = updated[existingIndex].notes 
          ? `${updated[existingIndex].notes} | ${item.notes}` 
          : item.notes;
      }
      saveCart(updated);
    } else {
      saveCart([...cartItems, item]);
    }
    // Automatically display the cart when something is added so they see checkout option immediately
    setIsCartOpen(true);
  };

  const handleUpdateCartItemQuantity = (id: string, qty: number) => {
    const updated = cartItems.map(item => item.id === id ? { ...item, quantity: qty } : item);
    saveCart(updated);
  };

  const handleRemoveFromCart = (id: string) => {
    const updated = cartItems.filter(item => item.id !== id);
    saveCart(updated);
  };

  const handleClearCart = () => {
    saveCart([]);
  };

  const handlePlaceOrder = (order: Order) => {
    const updatedOrders = [order, ...orders];
    setOrders(updatedOrders);
    localStorage.setItem('maezizi_orders', JSON.stringify(updatedOrders));
    
    // Jump instantly to tracker status tab so they see progress
    setActiveTab('pedidos');
  };

  const handleUpdateOrderStatus = (orderId: string, status: OrderStatus) => {
    const updated = orders.map(order => order.id === orderId ? { ...order, status } : order);
    setOrders(updated);
    localStorage.setItem('maezizi_orders', JSON.stringify(updated));
  };

  const handleSetWhatsAppSent = (orderId: string) => {
    const updated = orders.map(order => order.id === orderId ? { ...order, whatsappSent: true } : order);
    setOrders(updated);
    localStorage.setItem('maezizi_orders', JSON.stringify(updated));
  };

  // Get active baking items amount
  const activeOrdersCount = orders.filter(o => o.status !== 'entregue').length;

  // We filter some premium/featured items for the "Destaque" list (4 select ones)
  const featuredPizzas = PIZZAS.filter(p => p.popular === true).slice(0, 4);
  const otherPizzas = PIZZAS.filter(p => !p.popular).slice(0, 8);

  const correctPhoneWithAreaCode = "5583993415033";

  return (
    <div id="app-root-backdrop" className="min-h-screen bg-neutral-950 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,30,10,0.18),rgba(255,255,255,0))] text-zinc-100 flex items-center justify-center py-0 sm:py-8 font-sans antialiased selection:bg-amber-500 selection:text-zinc-950">
      
      {/* Decorative Warm Flame Background Blur */}
      <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-red-650/5 rounded-full filter blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/4 w-[500px] h-[500px] bg-amber-600/5 rounded-full filter blur-[150px] pointer-events-none" />

      {/* Main Interactive Phone Layout frame on wide screens, responsive viewport on mobiles */}
      <div 
        id="applet-smartphone-frame"
        className="w-full sm:max-w-md bg-zinc-950 sm:rounded-[3rem] sm:border-[10px] sm:border-zinc-850/80 shadow-2xl relative flex flex-col h-screen sm:h-[860px] overflow-hidden"
      >
        {/* Smartphone Camera Notch */}
        <div className="hidden sm:block absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-zinc-850/80 rounded-b-xl z-50">
          <div className="w-12 h-1 bg-black mx-auto rounded-full mt-1" />
          <div className="w-2.5 h-2.5 bg-zinc-900 rounded-full absolute right-8 top-1 border border-zinc-800" />
        </div>

        {/* Viewport Contents */}
        <div className="flex-1 overflow-y-auto pb-24 relative">
          
          {/* Tab 1: Início */}
          {activeTab === 'inicio' && (
            <div id="inicio-view-container" className="space-y-6">
              {/* Promotional flyer look */}
              <Header />

              {/* Promo elements list view */}
              <div className="px-4 space-y-4">
                <div className="flex items-center justify-between border-b border-zinc-900 pb-1.5 header-sub select-none">
                  <h3 className="text-xs font-black uppercase text-amber-500 tracking-widest flex items-center gap-1">
                    <Flame className="w-4 h-4 text-orange-500 animate-pulse" /> Sabores em Destaque
                  </h3>
                  <span className="text-[10px] text-zinc-500 font-extrabold uppercase">Massa Artesanal</span>
                </div>

                {/* Grid of the 4 featured promos */}
                <div className="grid grid-cols-2 gap-3 pb-2">
                  {featuredPizzas.map((pizza) => (
                    <motion.div
                      key={pizza.id}
                      onClick={() => setSelectedPizza(pizza)}
                      whileTap={{ scale: 0.98 }}
                      className="bg-zinc-900/50 hover:bg-zinc-900 border border-zinc-850 rounded-2xl p-2.5 flex flex-col justify-between shadow-lg relative cursor-pointer"
                    >
                      {/* Pizza Top Down thumbnail */}
                      <div className="relative aspect-square rounded-xl overflow-hidden bg-zinc-950 mb-2">
                        <img
                          src={pizza.image}
                          alt={pizza.name}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover rounded-xl"
                        />
                        <span className="absolute top-2 right-2 text-[9px] font-black bg-orange-500 font-extrabold text-zinc-950 uppercase tracking-wider py-0.5 px-2 rounded-full leading-none shadow">
                          R$ {pizza.price.toFixed(0)}
                        </span>
                      </div>

                      {/* Info text */}
                      <div className="flex-1 text-center min-w-0">
                        <h4 className="font-extrabold text-white text-xs truncate uppercase leading-tight">{pizza.name.replace(' (Promo)', '')}</h4>
                        <p className="text-[9px] text-zinc-550 leading-normal line-clamp-2 mt-0.5 px-0.5 font-bold">
                          {pizza.ingredients}
                        </p>
                      </div>

                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedPizza(pizza);
                        }}
                        className="w-full bg-amber-500 text-zinc-950 text-[10px] font-black uppercase py-1.5 rounded-xl mt-3 tracking-wider transition-all cursor-pointer select-none leading-none hover:bg-amber-400"
                      >
                        Pedir Agora
                      </button>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Sub list "OUTRAS DELÍCIAS" directly in Home for flyer high fidelity */}
              <div className="px-4 space-y-3 pt-2">
                <div className="flex items-center justify-between border-b border-zinc-900 pb-1.5 select-none">
                  <h3 className="text-xs font-black uppercase text-white tracking-widest">
                    OUTRAS DELÍCIAS
                  </h3>
                  <span className="text-[10px] text-zinc-500 font-mono font-bold">A partir de R$ 49,99</span>
                </div>

                <div className="space-y-2">
                  {otherPizzas.map((pizza) => (
                    <div
                      key={pizza.id}
                      onClick={() => setSelectedPizza(pizza)}
                      className="bg-zinc-900/30 hover:bg-zinc-900 p-2.5 rounded-xl border border-zinc-850/60 flex items-center justify-between gap-3 shadow-md relative cursor-pointer transition-colors"
                    >
                      <img
                        src={pizza.image}
                        alt={pizza.name}
                        referrerPolicy="no-referrer"
                        className="w-11 h-11 rounded-full object-cover bg-zinc-900 border border-zinc-800"
                      />
                      <div className="min-w-0 flex-1">
                        <h4 className="font-extrabold text-amber-500 text-xs uppercase leading-tight">{pizza.name.replace(' (Promo)', '')}</h4>
                        <p className="text-[9px] text-zinc-500 truncate font-semibold mt-0.5">{pizza.ingredients}</p>
                      </div>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedPizza(pizza);
                        }}
                        className="bg-zinc-850 text-zinc-300 font-black text-[9px] uppercase py-1 px-2.5 rounded-xl flex-shrink-0 cursor-pointer hover:bg-amber-500 hover:text-zinc-950 transition-all select-none"
                      >
                        Ver Sabor
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Slogan and Instagram Footer */}
              <div className="pt-6 pb-2 px-6 text-center space-y-2.5 select-none">
                <a 
                  href="https://instagram.com/pizzariamaezizi" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-zinc-500 hover:text-white transition-colors text-xs font-bold font-sans"
                >
                  <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                  <span>Siga no Instagram: @pizzariamaezizi</span>
                </a>
                <p className="text-zinc-[600] text-[11px] font-bold italic font-serif leading-relaxed text-zinc-500">
                  "Já estamos no ramo a mais de 20 anos, viemos para João Pessoa com a melhor pizza e máxima qualidade! 🍕"
                </p>
              </div>
            </div>
          )}

          {/* Tab 2: Full Menu (Cardápio) */}
          {activeTab === 'cardapio' && (
            <div id="cardapio-view-container" className="p-4 space-y-4">
              <div className="border-b border-zinc-900 pb-2 select-none">
                <h2 className="text-lg font-black text-white uppercase tracking-wider">Cardápio do Chef</h2>
                <p className="text-zinc-500 text-[10px] font-bold">Consulte sabores tradicionais, especiais, diferenciados e massas doces</p>
              </div>
              <MenuGrid onSelectPizza={setSelectedPizza} />
            </div>
          )}

          {/* Tab 3: Order Tracker (Pedidos) */}
          {activeTab === 'pedidos' && (
            <div id="pedidos-view-container" className="p-4 space-y-4">
              <div className="border-b border-zinc-900 pb-2 flex justify-between items-center select-none">
                <div>
                  <h2 className="text-lg font-black text-white uppercase tracking-wider">Acompanhar Pedido</h2>
                  <p className="text-zinc-500 text-[10px] font-bold">Do forno a lenha direto para o seu lar</p>
                </div>
              </div>
              <OrderTracker 
                orders={orders} 
                onUpdateOrderStatus={handleUpdateOrderStatus}
                onSetWhatsAppSent={handleSetWhatsAppSent}
              />
            </div>
          )}

          {/* Tab 4: Account Loyalty panel */}
          {activeTab === 'minha-conta' && (
            <div id="conta-view-container" className="p-4 space-y-4">
              <div className="border-b border-zinc-900 pb-2 select-none">
                <h2 className="text-lg font-black text-white uppercase tracking-wider">Perfil & Fidelidade</h2>
                <p className="text-zinc-500 text-[10px] font-bold">Configure seu cadastro de entrega e resgate pontos</p>
              </div>
              <AccountView orderCount={orders.filter(o => o.status === 'entregue').length} />
            </div>
          )}
        </div>

        {/* FLOATING GREEN WHATSAPP LIVE SUPPORT CHAT BUTTON MATCHING THE PHOTO RIGHT CORNER */}
        <a 
          href={`https://api.whatsapp.com/send?phone=${correctPhoneWithAreaCode}&text=${encodeURIComponent("Olá Pizzaria Mãe Zizi! Tive uma dúvida.")}`}
          target="_blank"
          style={{ bottom: '78px' }}
          rel="noopener noreferrer"
          className="absolute right-4 bg-[#25D366] hover:bg-[#20ba59] hover:scale-105 active:scale-95 text-white font-bold py-2 px-3.5 rounded-full flex items-center gap-1.5 shadow-xl transition-all z-35 text-[11px] cursor-pointer border border-[#23c35f]/60 select-none"
        >
          <MessageCircle className="w-4 h-4 fill-white text-[#25D366]" />
          <span>Falar Conosco</span>
        </a>

        {/* FLOATING ACTION CART BUTTON */}
        {cartItems.length > 0 && (
          <button
            onClick={() => setIsCartOpen(true)}
            style={{ bottom: '128px' }}
            className="absolute right-4 bg-amber-500 hover:bg-amber-400 hover:scale-105 active:scale-95 text-zinc-950 font-black py-2.5 px-3.5 rounded-full flex items-center gap-1.5 shadow-2xl transition-all z-35 border border-amber-400/25 select-none cursor-pointer animate-bounce"
          >
            <ShoppingCart className="w-4 h-4 text-zinc-950 stroke-[2.5]" />
            <span className="text-[10px] font-black bg-zinc-950 text-amber-500 rounded-full w-5 h-5 flex items-center justify-center border border-amber-500">
              {cartItems.reduce((acc, curr) => acc + curr.quantity, 0)}
            </span>
          </button>
        )}

        {/* BOTTOM NAVIGATION TAB BAR */}
        <nav 
          id="tab-bar-navigation"
          className="absolute bottom-0 inset-x-0 h-16 bg-zinc-950 border-t border-zinc-900 grid grid-cols-4 items-center justify-center text-center px-1 z-40"
        >
          {[
            { id: 'inicio', label: 'Início', icon: Home },
            { id: 'cardapio', label: 'Cardápio', icon: BookOpen },
            { id: 'pedidos', label: 'Pedidos', icon: Clock, badge: activeOrdersCount },
            { id: 'minha-conta', label: 'Cadastro', icon: User }
          ].map((tab) => {
            const Icon = tab.icon;
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex flex-col items-center justify-center gap-1 py-1 text-[10px] font-black transition-colors select-none cursor-pointer relative ${
                  isSelected ? 'text-amber-500' : 'text-zinc-550 hover:text-zinc-400'
                }`}
              >
                <div className="relative">
                  <Icon className="w-4.5 h-4.5" />
                  {tab.badge && tab.badge > 0 ? (
                    <span className="absolute -top-1.5 -right-2 text-[8px] bg-red-650 font-black px-1.5 py-0.5 rounded-full text-white font-mono bg-red-600 animate-pulse border border-zinc-950">
                      {tab.badge}
                    </span>
                  ) : null}
                </div>
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* PIZZA INGREDIENT DETAIL OPTIONS MODAL */}
      <PizzaDetailModal
        pizza={selectedPizza}
        isOpen={selectedPizza !== null}
        onClose={() => setSelectedPizza(null)}
        onAddToCart={handleAddToCart}
      />

      {/* SLIDING SHOPPING CART & ADDRESS CHECKOUT DRAWER */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateCartItemQuantity={handleUpdateCartItemQuantity}
        onRemoveFromCart={handleRemoveFromCart}
        onClearCart={handleClearCart}
        onPlaceOrder={handlePlaceOrder}
      />
    </div>
  );
}
