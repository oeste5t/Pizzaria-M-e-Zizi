import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Phone, Instagram, MapPin, Flame, CheckCircle2, ShieldCheck, Clock } from 'lucide-react';
// @ts-ignore
import logoImg from '../assets/images/maezizi_logo_1779403964312.png';

export default function Header() {
  const whatsappNumber = "5583993415033";
  const whatsappLink = `https://api.whatsapp.com/send?phone=${whatsappNumber}&text=${encodeURIComponent("Olá pessoal da Mãe Zizi! Gostaria de fazer um pedido.")}`;

  // Operational status logic: 18:00 to 23:00 (Brazil/Brasilia Standard Time)
  const [isOpen, setIsOpen] = useState(true);

  useEffect(() => {
    const checkOpenStatus = () => {
      try {
        const now = new Date();
        // Convert to America/Fortaleza time (same as Brasilia GMT-3)
        const brTimeString = now.toLocaleString('pt-BR', {
          timeZone: 'America/Fortaleza',
          hour: 'numeric',
          hour12: false
        });
        const currentBrHour = parseInt(brTimeString, 10);
        
        // Open from 18:00 (6:00 PM) up to 23:00 (11:00 PM)
        setIsOpen(currentBrHour >= 18 && currentBrHour < 23);
      } catch (e) {
        // Fallback to local system clock hours
        const hour = new Date().getHours();
        setIsOpen(hour >= 18 && hour < 23);
      }
    };

    checkOpenStatus();
    const interval = setInterval(checkOpenStatus, 30000); // Re-run status check every 30s
    return () => clearInterval(interval);
  }, []);

  return (
    <div id="pizzaria-header-container" className="relative bg-zinc-950 overflow-hidden border-b border-zinc-900 pb-4">
      {/* Immersive background effects */}
      <div className="absolute top-0 inset-x-0 h-44 bg-gradient-to-b from-red-950/40 via-orange-950/15 to-transparent pointer-events-none" />
      
      {/* Decorative pizza slices & sparks background patterns */}
      <div className="absolute -top-10 -right-10 w-40 h-40 bg-orange-650/10 rounded-full blur-2xl pointer-events-none" />
      <div className="absolute top-12 -left-10 w-28 h-28 bg-red-650/10 rounded-full blur-2xl pointer-events-none" />

      {/* Main Branding Block */}
      <div className="px-4 pt-6 pb-2 text-center relative z-10 flex flex-col items-center">
        {/* Rounded Badge with logo image wrapper */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="w-24 h-24 bg-[#EADCC9] rounded-full flex items-center justify-center shadow-lg border-2 border-amber-400 select-none cursor-pointer overflow-hidden mb-3"
        >
          <img 
            src={logoImg} 
            alt="Pizzaria Mãe Zizi" 
            className="w-full h-full object-cover scale-[1.08] rounded-full"
            referrerPolicy="no-referrer"
          />
        </motion.div>

        {/* Brand Slogan or Headline tag */}
        <div className="inline-flex items-center gap-1.5 bg-amber-500/15 text-amber-400 px-3 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase mb-2 select-none">
          <Flame className="w-3 h-3 text-orange-500 animate-pulse" />
          <span>Mais de 20 anos de tradição</span>
        </div>

        {/* Title & Description */}
        <h1 className="text-2xl font-black font-sans text-white tracking-tight uppercase">
          Pizzaria Mãe Zizi
        </h1>
        
        {/* Location & Slogan text from business profile */}
        <p className="text-zinc-400 text-[11px] leading-relaxed max-w-xs mt-1.5 font-bold font-sans">
          "Já estamos no ramo há mais de 20 anos, viemos para João Pessoa com a melhor pizza e a máxima qualidade!"
        </p>

        {/* Quick Contact & Social Handles bar */}
        <div className="flex items-center gap-3 mt-4 text-[11px] font-bold">
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-emerald-400 hover:text-emerald-300 transition-colors"
          >
            <Phone className="w-3.5 h-3.5 text-emerald-400" />
            <span>(83) 99341-5033</span>
          </a>
          <span className="text-zinc-700">|</span>
          <a
            href="https://instagram.com/pizzariamaezizi"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 text-pink-400 hover:text-pink-300 transition-colors"
          >
            <Instagram className="w-3.5 h-3.5 text-pink-400" />
            <span>@pizzariamaezizi</span>
          </a>
        </div>

        {/* Operational Status from Flyer business page */}
        <div className="mt-3 flex items-center justify-center gap-2 w-full flex-wrap">
          {isOpen ? (
            <span className="inline-flex items-center gap-1 border border-emerald-500/30 bg-emerald-950/40 text-emerald-400 px-2.5 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider select-none">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Aberta Agora
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 border border-red-500/30 bg-red-950/40 text-red-400 px-2.5 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider select-none">
              <span className="h-1.5 w-1.5 rounded-full bg-red-500" />
              Fechada no Momento
            </span>
          )}
          <span className="text-zinc-500 text-[11px] font-bold">18:00 às 23:00</span>
          <span className="text-zinc-700">•</span>
          <span className="inline-flex items-center gap-1 text-amber-500 text-[10px] font-black uppercase">
            <CheckCircle2 className="w-3 h-3 text-amber-500" />
            Aceitamos Pix
          </span>
        </div>
      </div>

      {/* FLYER PROMOTIONAL CARD CAROUSEL / HIGHLIGHT (R$ 29,99 & COMBO) */}
      <div className="mx-4 mt-2 bg-gradient-to-r from-red-950/70 via-red-900/60 to-orange-950/70 border border-red-750 p-4 rounded-2xl relative shadow-lg overflow-hidden flex flex-col justify-between">
        {/* Ribbon decoration */}
        <div className="absolute top-0 right-0 bg-amber-500 text-zinc-950 text-[9px] font-black tracking-widest px-3 py-1 uppercase rounded-bl-xl select-none shadow-md">
          IMPERDÍVEL!
        </div>

        <div className="pr-16">
          <span className="text-amber-400 text-[10px] font-black tracking-wider uppercase flex items-center gap-1 mb-1">
            🔥 Super Promoção Especial
          </span>
          <h2 className="text-lg font-black text-white tracking-tight leading-tight uppercase font-sans">
            10 SABORES DE PIZZA
          </h2>
          <p className="text-[11px] text-zinc-200 mt-0.5 leading-snug">
            Peça agora os sabores selecionados do panfleto clássico por preço reduzido!
          </p>
        </div>

        <div className="flex items-baseline justify-between mt-3.5 pt-2 border-t border-red-800/40">
          <div className="flex items-baseline gap-1">
            <span className="text-[10px] font-bold text-zinc-400">Por apenas</span>
            <span className="text-2xl font-black text-amber-400 font-serif leading-none">R$ 29,99</span>
            <span className="text-[10px] font-bold text-amber-300">cada</span>
          </div>
          <p className="text-[10px] font-bold text-zinc-300 flex items-center gap-1 bg-red-950/40 px-2 py-0.5 rounded-lg border border-red-800/20">
            <MapPin className="w-3 h-3 text-red-500" /> João Pessoa - PB
          </p>
        </div>
      </div>
    </div>
  );
}
