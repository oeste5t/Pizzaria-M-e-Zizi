import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { User, Gift, MapPin, Save, Edit3, Trash2, CheckCircle2, Star } from 'lucide-react';
import { UserProfile } from '../types';

interface AccountViewProps {
  orderCount: number;
}

export default function AccountView({ orderCount }: AccountViewProps) {
  const [profile, setProfile] = useState<UserProfile>({
    name: '',
    phone: '',
    street: '',
    number: '',
    neighborhood: '',
    reference: ''
  });

  const [isEditing, setIsEditing] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('maezizi_profile');
    if (saved) {
      try {
        setProfile(JSON.parse(saved));
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.setItem('maezizi_profile', JSON.stringify(profile));
    setIsEditing(false);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  const handleClear = () => {
    const cleared = {
      name: '',
      phone: '',
      street: '',
      number: '',
      neighborhood: '',
      reference: ''
    };
    setProfile(cleared);
    localStorage.setItem('maezizi_profile', JSON.stringify(cleared));
  };

  const stampsCount = (orderCount * 2) % 10; // Simple fun algorithm: 2 stamps per historic order
  const stampsNeeded = 10;

  return (
    <div id="fidelity-and-account-container" className="space-y-5 select-none">
      
      {/* 1. Theme-specific Fidelity Stamp Card */}
      <div className="bg-gradient-to-br from-red-950/60 to-purple-950/40 border border-red-900/40 p-4 rounded-2xl relative overflow-hidden shadow-lg space-y-3.5">
        <div className="absolute -right-6 -bottom-6 w-24 h-24 bg-red-650/10 rounded-full blur-xl pointer-events-none" />
        
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <Gift className="w-4 h-4 text-amber-500 animate-pulse" />
            <h3 className="text-[11px] font-black uppercase text-amber-400 tracking-wider">Cartão Fidelidade Mãe Zizi</h3>
          </div>
          <span className="text-[9px] font-black uppercase bg-amber-500/10 text-amber-300 px-2 py-0.5 rounded-full">
            {stampsCount} / {stampsNeeded} Selos
          </span>
        </div>

        <p className="text-[10px] text-zinc-300 leading-normal max-w-sm">
          A cada pizza comprada no delivery, você ganha 1 selo. Junte 10 selos e ganhe uma deliciosa <strong>Pizza Broto Doce de Nutella com Morango 🍓!</strong>
        </p>

        {/* The 10 stamps interactive dots */}
        <div className="grid grid-cols-5 gap-2.5 pt-1.5">
          {Array.from({ length: stampsNeeded }).map((_, i) => {
            const isFilled = i < stampsCount;
            return (
              <div
                key={i}
                className={`aspect-square rounded-xl flex items-center justify-center border transition-all text-xs font-black select-none ${
                  isFilled 
                    ? 'bg-amber-500 border-amber-400 text-zinc-950 scale-105 shadow shadow-amber-500/20' 
                    : 'bg-zinc-950 border-zinc-800 text-zinc-650'
                }`}
              >
                {isFilled ? '🍕' : i + 1}
              </div>
            );
          })}
        </div>

        {stampsCount >= 10 ? (
          <div className="bg-emerald-500/10 p-2 rounded-xl border border-emerald-500/25 flex items-center gap-2 text-emerald-400 text-[10px] font-black uppercase">
            <CheckCircle2 className="w-4 h-4" /> Resgate liberado! Fale conosco no WhatsApp do checkout!
          </div>
        ) : (
          <p className="text-[9px] text-zinc-550 text-center font-bold uppercase tracking-wider">
            Falta apenas {stampsNeeded - stampsCount} selo(s) para seu próximo resgate 🥳
          </p>
        )}
      </div>

      {/* 2. Customer Profile Address display & edit */}
      <div className="bg-zinc-900/40 border border-zinc-850 p-4 rounded-2xl shadow-xl space-y-4">
        <div className="flex items-center justify-between pb-2 border-b border-zinc-850">
          <span className="text-[10px] font-black uppercase tracking-wider text-zinc-400 flex items-center gap-1.5 text-zinc-400">
            <User className="w-4 h-4 text-amber-500" /> Seus Dados de Entrega
          </span>
          {!isEditing && (
            <button
              onClick={() => setIsEditing(true)}
              className="text-[9px] font-black text-amber-400 hover:text-amber-300 uppercase tracking-widest flex items-center gap-1 cursor-pointer"
            >
              <Edit3 className="w-3.5 h-3.5" /> Alterar
            </button>
          )}
        </div>

        {savedSuccess && (
          <div className="bg-emerald-950/30 p-2.5 rounded-xl border border-emerald-500/20 text-emerald-400 text-[10px] font-bold uppercase text-center animate-fade-in">
            Endereço salvo com sucesso! 🏠
          </div>
        )}

        {isEditing ? (
          <form onSubmit={handleSave} className="space-y-3">
            <div className="space-y-2">
              <div>
                <label className="text-[9px] text-zinc-500 uppercase font-bold block mb-1">Seu Nome completo</label>
                <input
                  type="text"
                  required
                  value={profile.name}
                  onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                  placeholder="Ex: Clara de Souza"
                  className="w-full bg-zinc-950 border border-zinc-850 rounded-xl p-2.5 text-xs text-zinc-100 outline-none focus:border-amber-500/50"
                />
              </div>

              <div>
                <label className="text-[9px] text-zinc-500 uppercase font-bold block mb-1">Seu Telefone / WhatsApp</label>
                <input
                  type="tel"
                  required
                  value={profile.phone}
                  onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                  placeholder="Ex: (83) 99341-5033"
                  className="w-full bg-zinc-950 border border-zinc-850 rounded-xl p-2.5 text-xs text-zinc-100 outline-none focus:border-amber-500/50"
                />
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div className="col-span-2">
                  <label className="text-[9px] text-zinc-500 uppercase font-bold block mb-1">Rua / Logradouro</label>
                  <input
                    type="text"
                    required
                    value={profile.street}
                    onChange={(e) => setProfile({ ...profile, street: e.target.value })}
                    placeholder="Ex: Av. Cabo Branco"
                    className="w-full bg-zinc-950 border border-zinc-850 rounded-xl p-2.5 text-xs text-zinc-100 outline-none focus:border-amber-500/50"
                  />
                </div>
                <div>
                  <label className="text-[9px] text-zinc-500 uppercase font-bold block mb-1">Nº</label>
                  <input
                    type="text"
                    required
                    value={profile.number}
                    onChange={(e) => setProfile({ ...profile, number: e.target.value })}
                    placeholder="245"
                    className="w-full bg-zinc-950 border border-zinc-850 rounded-xl p-2.5 text-xs text-zinc-100 outline-none focus:border-amber-500/50"
                  />
                </div>
              </div>

              <div>
                <label className="text-[9px] text-zinc-500 uppercase font-bold block mb-1">Bairro (João Pessoa - PB)</label>
                <input
                  type="text"
                  required
                  value={profile.neighborhood}
                  onChange={(e) => setProfile({ ...profile, neighborhood: e.target.value })}
                  placeholder="Ex: Tambaú, Cabo Branco, Manaíra..."
                  className="w-full bg-zinc-950 border border-zinc-850 rounded-xl p-2.5 text-xs text-zinc-100 outline-none focus:border-amber-500/50"
                />
              </div>

              <div>
                <label className="text-[9px] text-zinc-500 uppercase font-bold block mb-1">Ponto de Referência</label>
                <input
                  type="text"
                  value={profile.reference}
                  onChange={(e) => setProfile({ ...profile, reference: e.target.value })}
                  placeholder="Ex: Vizinho à padaria"
                  className="w-full bg-zinc-950 border border-zinc-850 rounded-xl p-2.5 text-xs text-zinc-100 outline-none focus:border-amber-500/50"
                />
              </div>
            </div>

            <div className="flex gap-2 pt-2">
              <button
                type="submit"
                className="flex-1 bg-amber-500 hover:bg-amber-400 text-zinc-950 font-black text-[10px] uppercase py-2 rounded-xl flex items-center justify-center gap-1.5 cursor-pointer select-none shadow"
              >
                <Save className="w-3.5 h-3.5 stroke-[2.5]" /> Salvar Detalhes
              </button>
              <button
                type="button"
                onClick={() => setIsEditing(false)}
                className="bg-zinc-950 border border-zinc-850 text-zinc-400 hover:text-white px-4 py-2 rounded-xl text-[10px] uppercase font-bold cursor-pointer select-none"
              >
                Cancelar
              </button>
            </div>
          </form>
        ) : (
          /* Profile static display */
          <div className="space-y-3.5">
            {profile.name ? (
              <div className="space-y-3 text-[11px] font-bold text-zinc-300">
                <div className="flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-amber-500" />
                  <span className="text-zinc-500 uppercase text-[9px] font-black">Cliente:</span>
                  <span className="text-white text-xs">{profile.name}</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-amber-500" />
                  <span className="text-zinc-500 uppercase text-[9px] font-black">Telefone:</span>
                  <span className="text-zinc-200 font-mono">{profile.phone}</span>
                </div>
                <div className="flex items-start gap-2">
                  <MapPin className="w-3.5 h-3.5 text-amber-500 mt-0.5 flex-shrink-0" />
                  <div className="space-y-0.5">
                    <span className="text-zinc-500 uppercase text-[9px] font-black block">Endereço de Entrega:</span>
                    <span className="text-zinc-100 leading-relaxed block text-xs">
                      {profile.street}, Nº {profile.number} - {profile.neighborhood}
                    </span>
                    {profile.reference && (
                      <span className="text-zinc-450 italic font-medium block">
                        Ref: {profile.reference}
                      </span>
                    )}
                    <span className="text-zinc-500 uppercase text-[8px] block font-black mt-0.5">João Pessoa - PB</span>
                  </div>
                </div>

                <div className="border-t border-zinc-850 pt-3 flex gap-2">
                  <button
                    onClick={handleClear}
                    className="text-[9px] font-black text-red-500 hover:text-red-400 uppercase tracking-widest flex items-center gap-1 cursor-pointer select-none"
                  >
                    <Trash2 className="w-3 h-3" /> Limpar Cadastro
                  </button>
                </div>
              </div>
            ) : (
              <div className="text-center py-4 space-y-2.5">
                <p className="text-zinc-500 text-[10px] leading-relaxed max-w-sm">
                  Salvar o endereço agiliza seus futuros envios de pizza. Clique abaixo para configurar seu perfil!
                </p>
                <button
                  onClick={() => setIsEditing(true)}
                  className="bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 text-amber-400 font-black text-[10px] uppercase py-2 px-5 rounded-xl cursor-pointer select-none"
                >
                  Cadastrar Endereço de Entrega
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
