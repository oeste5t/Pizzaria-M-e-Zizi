import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Flame, Award, Star, Heart, Percent, ShoppingBag, ListFilter } from 'lucide-react';
import { Pizza } from '../types';
import { PIZZAS } from '../data';

interface MenuGridProps {
  onSelectPizza: (pizza: Pizza) => void;
}

export default function MenuGrid({ onSelectPizza }: MenuGridProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'promo' | 'tradicionais' | 'especiais' | 'premium' | 'doces' | 'all'>('promo');

  const categories = [
    { id: 'promo', label: 'Promo R$ 29,99', icon: Percent },
    { id: 'tradicionais', label: 'Tradicionais', icon: Flame },
    { id: 'especiais', label: 'Especiais', icon: Star },
    { id: 'premium', label: 'Premium', icon: Award },
    { id: 'doces', label: 'Doces 🍫', icon: Heart },
    { id: 'all', label: 'Tudo', icon: ListFilter }
  ] as const;

  const filteredPizzas = useMemo(() => {
    return PIZZAS.filter(pizza => {
      // 1. Filter by search query
      const matchesSearch = 
        pizza.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        pizza.ingredients.toLowerCase().includes(searchQuery.toLowerCase()) ||
        pizza.description.toLowerCase().includes(searchQuery.toLowerCase());

      if (!matchesSearch) return false;

      // 2. Filter by category
      if (selectedCategory === 'all') return true;
      if (selectedCategory === 'promo') {
        const isFlyerPromo = pizza.id.startsWith('f') || pizza.id === 'c1';
        return isFlyerPromo;
      }
      
      const numId = parseInt(pizza.id, 10);
      if (isNaN(numId)) return false;

      if (selectedCategory === 'tradicionais') {
        return numId >= 1 && numId <= 23 && !pizza.id.startsWith('f');
      }
      if (selectedCategory === 'especiais') {
        return numId >= 24 && numId <= 45 && !pizza.id.startsWith('f');
      }
      if (selectedCategory === 'premium') {
        return numId >= 46 && numId <= 63 && !pizza.id.startsWith('f');
      }
      if (selectedCategory === 'doces') {
        return numId >= 68 && numId <= 82 && !pizza.id.startsWith('f');
      }

      return true;
    });
  }, [searchQuery, selectedCategory]);

  return (
    <div id="interactive-menu-grid" className="space-y-4">
      {/* Dynamic Search Box */}
      <div className="relative">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-550" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Buscar sabor ou ingrediente... (Ex: bauru, milho, bacon)"
          className="w-full bg-zinc-900 border border-zinc-850 focus:border-amber-500/80 focus:ring-1 focus:ring-amber-500/30 rounded-xl py-2 px-10 text-xs font-medium placeholder-zinc-500 text-zinc-100 transition-all outline-none"
        />
        {searchQuery && (
          <button
            onClick={() => setSearchQuery('')}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-550 hover:text-white text-[10px] font-black uppercase px-1"
          >
            Limpar
          </button>
        )}
      </div>

      {/* Horizontal Category Selector */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none -mx-4 px-4 select-none">
        {categories.map((cat) => {
          const Icon = cat.icon;
          const isActive = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-[11px] font-black whitespace-nowrap transition-all flex-shrink-0 cursor-pointer ${
                isActive 
                  ? 'bg-amber-500 text-zinc-950 shadow-md font-black ring-1 ring-amber-400/40' 
                  : 'bg-zinc-900 text-zinc-400 hover:text-white border border-zinc-850 hover:border-zinc-805'
              }`}
            >
              <Icon className={`w-3.5 h-3.5 ${isActive ? 'stroke-[3]' : ''}`} />
              <span>{cat.label}</span>
            </button>
          );
        })}
      </div>

      {filteredPizzas.length === 0 ? (
        <div className="text-center py-10 space-y-2 border border-zinc-900 rounded-2xl bg-zinc-950/20">
          <p className="text-zinc-550 text-xs font-bold uppercase tracking-wider">Nenhum sabor encontrado</p>
          <p className="text-[10px] text-zinc-500 max-w-xs mx-auto">
            Tente buscar outro ingrediente ou mude o filtro de categoria acima.
          </p>
        </div>
      ) : (
        /* The Pizza Cards */
        <div className="grid grid-cols-1 gap-3.5">
          <AnimatePresence mode="popLayout">
            {filteredPizzas.map((pizza) => {
              const isPromo = pizza.id.startsWith('f') || pizza.id === 'c1' || pizza.price === 29.99;
              return (
                <motion.div
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  key={pizza.id}
                  onClick={() => onSelectPizza(pizza)}
                  className="group bg-zinc-900/40 hover:bg-zinc-900 border border-zinc-900 hover:border-zinc-800 p-3.5 rounded-2xl flex items-center justify-between gap-4 shadow-lg cursor-pointer transition-all relative overflow-hidden"
                >
                  {/* Subtle orange spark on active card hover */}
                  <div className="absolute top-0 left-0 w-1 h-full bg-transparent group-hover:bg-amber-500 transition-colors" />

                  {/* Pizza Image container */}
                  <div className="relative w-16 h-16 rounded-xl overflow-hidden bg-zinc-950 flex-shrink-0 border border-zinc-800">
                    <img
                      src={pizza.image}
                      alt={pizza.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-108"
                    />
                    {isPromo && (
                      <span className="absolute inset-0 bg-red-650/10 flex items-center justify-center">
                        <span className="bg-red-650 text-white text-[7px] font-black uppercase tracking-wider py-0.5 px-1.5 rounded-full shadow-md animate-pulse">
                          PROMO
                        </span>
                      </span>
                    )}
                  </div>

                  {/* Mid Description block */}
                  <div className="flex-1 min-w-0 pr-1">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="text-[10px] font-black font-mono text-zinc-500">
                        #{pizza.id.startsWith('f') ? pizza.id.substring(1).padStart(2, '0') : pizza.id === 'c1' ? 'COMB' : pizza.id}
                      </span>
                      <h3 className="font-extrabold text-white text-xs truncate group-hover:text-amber-400 transition-colors">
                        {pizza.name.replace(' (Promo)', '')}
                      </h3>
                    </div>
                    <p className="text-[9px] text-zinc-500 leading-normal line-clamp-2 mt-1 px-0.5 font-bold">
                      {pizza.ingredients}
                    </p>
                    {pizza.description && (
                      <p className="text-[9px] text-zinc-550 leading-normal line-clamp-1 italic mt-0.5 px-0.5">
                        {pizza.description}
                      </p>
                    )}
                  </div>

                  {/* Price & Action layout */}
                  <div className="flex flex-col items-end justify-center flex-shrink-0 gap-1.5">
                    <div className="text-right">
                      {pizza.id.startsWith('f') && (
                        <div className="text-[9px] text-zinc-550 line-through font-bold leading-none mb-0.5">R$ 49,99</div>
                      )}
                      <div className="text-sm font-black text-amber-400 font-serif leading-none">
                        R$ {pizza.price.toFixed(2).replace('.', ',')}
                      </div>
                    </div>
                    
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectPizza(pizza);
                      }}
                      className="bg-zinc-850 hover:bg-amber-500 text-zinc-300 hover:text-zinc-950 font-black text-[9px] uppercase tracking-wider py-1.5 px-2.5 rounded-xl cursor-pointer flex items-center gap-1 transition-all"
                    >
                      <ShoppingBag className="w-3 h-3 flex-shrink-0" />
                      <span>Pedir</span>
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
