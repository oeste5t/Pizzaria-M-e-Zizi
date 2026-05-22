import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Plus, Minus, CheckCircle, Flame, Star, ShoppingBag, HelpCircle } from 'lucide-react';
import { Pizza, CartItem, PizzaSize, PizzaCrust } from '../types';
import { EXTRA_TOPPINGS } from '../data';

interface PizzaDetailModalProps {
  pizza: Pizza | null;
  isOpen: boolean;
  onClose: () => void;
  onAddToCart: (item: CartItem) => void;
}

export default function PizzaDetailModal({ pizza, isOpen, onClose, onAddToCart }: PizzaDetailModalProps) {
  const [selectedSize, setSelectedSize] = useState<PizzaSize>('grande');
  const [selectedCrust, setSelectedCrust] = useState<PizzaCrust>('tradicional');
  const [selectedExtras, setSelectedExtras] = useState<string[]>([]);
  const [quantity, setQuantity] = useState(1);
  const [notes, setNotes] = useState('');

  // Reset modifiers when dialog opens
  useEffect(() => {
    if (pizza) {
      setSelectedSize('grande');
      setSelectedCrust('tradicional');
      setSelectedExtras([]);
      setQuantity(1);
      setNotes('');
    }
  }, [pizza, isOpen]);

  // Size details & modifiers
  const sizes: { id: PizzaSize; name: string; desc: string; priceDiff: number }[] = [
    { id: 'broto', name: 'Broto (4 fatias)', desc: 'Individual', priceDiff: -10.00 },
    { id: 'media', name: 'Média (6 fatias)', desc: 'Ideal para 2', priceDiff: -5.00 },
    { id: 'grande', name: 'Grande (8 fatias)', desc: 'Tamanho Família', priceDiff: 0.00 }
  ];

  // Crust options in full agreement with types.ts
  const crusts: { id: PizzaCrust; name: string; price: number }[] = [
    { id: 'tradicional', name: 'Sem Borda Recheada (Massa Fina)', price: 0.00 },
    { id: 'recheada_catupiry', name: 'Borda Recheada de Catupiry', price: 15.00 },
    { id: 'recheada_cheddar', name: 'Borda Recheada de Cheddar', price: 15.00 }
  ];

  // Special sweet borders (novidades) mapped as extra toppings or custom items to preserve types.ts schema
  const specialBorders = [
    { name: 'Borda Chocolate (+ R$ 29,99) 🍫', price: 29.99 },
    { name: 'Borda Nutella (+ R$ 39,99) 🍫', price: 39.99 },
  ];

  // Calculate final unit price
  const finalUnitPrice = useMemo(() => {
    if (!pizza) return 0;
    
    let total = pizza.price;
    
    // Size modifier
    const sizeObj = sizes.find(s => s.id === selectedSize);
    if (sizeObj) {
      total += sizeObj.priceDiff;
    }
    
    // Crust modifier
    const crustObj = crusts.find(c => c.id === selectedCrust);
    if (crustObj) {
      total += crustObj.price;
    }

    // Selected extra toppings
    selectedExtras.forEach(extraName => {
      // Check standard toppings
      const topObj = EXTRA_TOPPINGS.find(t => t.name === extraName);
      if (topObj) {
        total += topObj.price;
      }
      
      // Check special borders
      const borderObj = specialBorders.find(b => b.name === extraName);
      if (borderObj) {
        total += borderObj.price;
      }
    });

    return Math.max(9.90, total); // Ensure at least a realistic floor
  }, [pizza, selectedSize, selectedCrust, selectedExtras]);

  const totalCalculated = finalUnitPrice * quantity;

  if (!pizza) return null;

  const toggleExtra = (name: string) => {
    if (selectedExtras.includes(name)) {
      setSelectedExtras(selectedExtras.filter(item => item !== name));
    } else {
      setSelectedExtras([...selectedExtras, name]);
    }
  };

  const incrementQty = () => setQuantity(q => q + 1);
  const decrementQty = () => setQuantity(q => q > 1 ? q - 1 : 1);

  const handleConfirmAddToCart = () => {
    const cartItem: CartItem = {
      id: `${pizza.id}_${selectedSize}_${selectedCrust}_${Date.now()}`,
      pizza: {
        ...pizza,
        // Override price represent modified single item price structure in Cart Drawer
        price: finalUnitPrice 
      },
      size: selectedSize,
      crust: selectedCrust,
      quantity,
      notes,
      extraToppings: selectedExtras
    };

    onAddToCart(cartItem);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div id="pizza-detail-modal-portal" className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 select-none">
          {/* Backdrop with elegant blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ y: "100%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: "100%", opacity: 0 }}
            transition={{ type: "spring", damping: 25, stiffness: 220 }}
            className="bg-zinc-950 w-full sm:max-w-md rounded-t-3xl sm:rounded-3xl border border-zinc-850 shadow-2xl relative z-10 flex flex-col max-h-[92vh] sm:max-h-[820px] overflow-hidden"
          >
            {/* Top header with close icon */}
            <div className="p-4 border-b border-zinc-900 flex items-center justify-between sticky top-0 bg-zinc-950/90 backdrop-blur-md z-15">
              <span className="text-[10px] font-black uppercase text-amber-500 bg-amber-500/10 px-2.5 py-1 rounded-full flex items-center gap-1">
                <Flame className="w-3.5 h-3.5 fill-amber-500 text-amber-500 animate-pulse" /> Personalizar Pizza
              </span>
              <button
                onClick={onClose}
                className="w-8 h-8 rounded-full bg-zinc-900 flex items-center justify-center text-zinc-400 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Scrollable contents */}
            <div className="flex-1 overflow-y-auto p-4 space-y-5 scrollbar-thin scrollbar-thumb-orange-500/20">
              {/* Product Info Block */}
              <div className="flex gap-4 items-center">
                <img
                  src={pizza.image}
                  alt={pizza.name}
                  referrerPolicy="no-referrer"
                  className="w-20 h-20 rounded-2xl object-cover bg-zinc-900 border border-zinc-800 shadow"
                />
                <div className="min-w-0">
                  <h3 className="text-base font-black text-white leading-tight uppercase font-sans">
                    {pizza.name.replace(' (Promo)', '')}
                  </h3>
                  <p className="text-[10px] text-zinc-400 mt-1 font-bold">
                    Ingredientes: <span className="text-zinc-300 font-medium">{pizza.ingredients}</span>
                  </p>
                  <p className="text-[11px] text-zinc-550 italic leading-snug mt-1">
                    {pizza.description}
                  </p>
                </div>
              </div>

              {/* 1. Size selections */}
              <div className="space-y-2">
                <label className="text-[11px] font-black text-amber-500 uppercase tracking-wider block">
                  1. Escolha o Tamanho
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {sizes.map((s) => {
                    const isSelected = selectedSize === s.id;
                    const diffLabel = s.priceDiff > 0 
                      ? `+ R$ ${s.priceDiff.toFixed(2)}` 
                      : s.priceDiff < 0 
                        ? `- R$ ${Math.abs(s.priceDiff).toFixed(2)}` 
                        : 'Preço base';
                    return (
                      <button
                        key={s.id}
                        onClick={() => setSelectedSize(s.id)}
                        className={`p-2.5 rounded-xl border flex flex-col items-center justify-center text-center cursor-pointer transition-all uppercase ${
                          isSelected 
                            ? 'bg-amber-500/10 border-amber-500 text-amber-400' 
                            : 'bg-zinc-900/40 border-zinc-900 text-zinc-400 hover:text-zinc-300'
                        }`}
                      >
                        <span className="text-[10px] font-black">{s.name}</span>
                        <span className="text-[8px] text-zinc-500 font-bold mt-0.5">{s.desc}</span>
                        <span className="text-[9px] font-black font-mono text-amber-500 mt-1">{diffLabel}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 2. Crust selection according to user types.ts */}
              <div className="space-y-2">
                <label className="text-[11px] font-black text-amber-500 uppercase tracking-wider block">
                  2. Escolha a Borda Salgada
                </label>
                <div className="space-y-1.5">
                  {crusts.map((c) => {
                    const isSelected = selectedCrust === c.id;
                    return (
                      <div
                        key={c.id}
                        onClick={() => setSelectedCrust(c.id)}
                        className={`p-2.5 rounded-xl border flex items-center justify-between cursor-pointer transition-colors ${
                          isSelected 
                            ? 'bg-amber-500/10 border-amber-500/50 text-amber-400' 
                            : 'bg-zinc-900/40 border-zinc-900 text-zinc-400 hover:text-zinc-300'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${isSelected ? 'border-amber-400' : 'border-zinc-700'}`}>
                            {isSelected && <div className="w-2.5 h-2.5 bg-amber-400 rounded-full" />}
                          </div>
                          <span className="text-[11px] font-black uppercase text-left">{c.name}</span>
                        </div>
                        <span className="text-[11px] font-black font-mono text-zinc-400">
                          {c.price > 0 ? `+ R$ ${c.price.toFixed(2).replace('.', ',')}` : 'Grátis'}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* 3. New Sweet Borders additions (as novidades do flyer) */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-[11px] font-black text-amber-500 uppercase tracking-wider block">
                    3. Novidade: Borda Doce?
                  </label>
                  <span className="text-[9px] text-zinc-500 font-black uppercase">OPCIONAL</span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {specialBorders.map((b) => {
                    const isSelected = selectedExtras.includes(b.name);
                    return (
                      <button
                        key={b.name}
                        onClick={() => toggleExtra(b.name)}
                        className={`p-2.5 rounded-xl border text-center transition-all cursor-pointer uppercase ${
                          isSelected 
                            ? 'bg-orange-500/10 border-orange-500 text-orange-400' 
                            : 'bg-zinc-900/20 border-zinc-900 text-zinc-500 hover:text-zinc-300'
                        }`}
                      >
                        <span className="text-[10px] font-black block">{b.name.split(' (')[0]}</span>
                        <span className="text-[9px] font-mono font-black text-orange-500 block mt-1">
                          + R$ {b.price.toFixed(2).replace('.', ',')}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 4. Extra standard toppings */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-[11px] font-black text-amber-500 uppercase tracking-wider block">
                    4. Ingredientes Adicionais
                  </label>
                  <span className="text-[9px] text-zinc-550 font-black">OPCIONAL</span>
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                  {EXTRA_TOPPINGS.map((top) => {
                    const isSelected = selectedExtras.includes(top.name);
                    return (
                      <div
                        key={top.name}
                        onClick={() => toggleExtra(top.name)}
                        className={`p-2 px-3 rounded-lg border flex items-center justify-between cursor-pointer transition-colors ${
                          isSelected 
                            ? 'bg-amber-400/5 border-amber-400/40 text-amber-400' 
                            : 'bg-zinc-900/10 border-zinc-900/80 text-zinc-400 hover:text-zinc-300'
                        }`}
                      >
                        <span className="text-[10px] uppercase font-bold truncate leading-none">{top.name}</span>
                        <span className="text-[9px] font-mono text-zinc-550 font-black ml-1 flex-shrink-0">
                          +R${top.price.toFixed(0)}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* 5. Observations / Notes */}
              <div className="space-y-1.5">
                <label className="text-[11px] font-black text-zinc-400 uppercase tracking-wider block">
                  Alguma observação especial?
                </label>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Ex: sem cebola, bem assada, cortar em xadrez..."
                  maxLength={180}
                  rows={2}
                  className="w-full bg-zinc-900 border border-zinc-850 rounded-xl p-2.5 text-xs text-zinc-100 placeholder-zinc-650 outline-none focus:border-amber-500/60"
                />
              </div>
            </div>

            {/* Bottom Actions footer Sticky - Price / Quantity */}
            <div className="p-4 border-t border-zinc-900 bg-zinc-950/95 flex flex-col gap-3">
              <div className="flex items-center justify-between">
                {/* Quantity Toggle */}
                <div className="flex items-center bg-zinc-900 px-3 py-1.5 rounded-xl border border-zinc-850">
                  <button
                    onClick={decrementQty}
                    className="w-5 h-5 flex items-center justify-center text-zinc-400 hover:text-white cursor-pointer"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="text-xs font-black min-w-8 text-center text-white">{quantity}</span>
                  <button
                    onClick={incrementQty}
                    className="w-5 h-5 flex items-center justify-center text-zinc-400 hover:text-white cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Sub-total price */}
                <div className="text-right">
                  <span className="text-[10px] text-zinc-500 block leading-none font-bold uppercase mb-0.5">Subtotal do item</span>
                  <span className="text-lg font-black text-amber-500 font-serif leading-none">
                    R$ {totalCalculated.toFixed(2).replace('.', ',')}
                  </span>
                </div>
              </div>

              <button
                onClick={handleConfirmAddToCart}
                className="w-full bg-amber-500 hover:bg-amber-400 text-zinc-950 font-black uppercase text-xs py-3.5 rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer shadow-lg select-none"
              >
                <ShoppingBag className="w-4 h-4 text-zinc-950 stroke-[2.5]" />
                Adicionar ao Carrinho
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
