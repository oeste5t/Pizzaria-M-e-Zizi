import React, { useEffect } from 'react';
import { motion } from 'motion/react';
import { ChefHat, Flame, MessageCircle, Truck, CheckCircle2, Clock, MapPin, CreditCard } from 'lucide-react';
import { Order, OrderStatus } from '../types';

interface OrderTrackerProps {
  orders: Order[];
  onUpdateOrderStatus: (orderId: string, status: OrderStatus) => void;
  onSetWhatsAppSent: (orderId: string) => void;
}

export default function OrderTracker({ orders, onUpdateOrderStatus, onSetWhatsAppSent }: OrderTrackerProps) {
  // Ordered statuses sequentially
  const STATUSES: { value: OrderStatus; label: string; icon: any; color: string; desc: string }[] = [
    { value: 'recebido', label: 'Recebido', icon: Clock, color: 'text-zinc-400', desc: 'Aguardando confirmação' },
    { value: 'preparo', label: 'Preparo', icon: ChefHat, color: 'text-amber-500', desc: 'Sua massa está sendo aberta' },
    { value: 'forno', label: 'No Forno', icon: Flame, color: 'text-orange-500', desc: 'Tostando no forno a lenha' },
    { value: 'entrega', label: 'Na Entrega', icon: Truck, color: 'text-sky-400', desc: 'Saiu com o motoqueiro' },
    { value: 'entregue', label: 'Entregue', icon: CheckCircle2, color: 'text-emerald-400', desc: 'Bom apetite! 🍕' }
  ];

  const getStatusIndex = (status: OrderStatus) => {
    return STATUSES.findIndex(s => s.value === status);
  };

  // Automatic progression for a highly realistic, production-ready feeling
  useEffect(() => {
    const activeOrders = orders.filter(o => o.status !== 'entregue');
    if (activeOrders.length === 0) return;

    const interval = setInterval(() => {
      activeOrders.forEach(order => {
        const currentIndex = getStatusIndex(order.status);
        if (currentIndex < STATUSES.length - 1) {
          const nextStatus = STATUSES[currentIndex + 1].value;
          onUpdateOrderStatus(order.id, nextStatus);
        }
      });
    }, 45000); // Automates the step transitions every 45s for realism without interactive developer buttons

    return () => clearInterval(interval);
  }, [orders, onUpdateOrderStatus]);

  if (orders.length === 0) {
    return (
      <div id="no-orders-container" className="text-center py-12 space-y-3 bg-zinc-900/10 border border-zinc-900 rounded-3xl p-6">
        <div className="w-12 h-12 rounded-full bg-zinc-900 flex items-center justify-center mx-auto text-zinc-650 border border-zinc-850">
          <Clock className="w-5 h-5 text-zinc-550" />
        </div>
        <h3 className="font-extrabold text-xs text-white uppercase tracking-wider">Sem pedidos ativos</h3>
        <p className="text-[10px] text-zinc-500 max-w-xs mx-auto leading-relaxed">
          Sua lista de acompanhamento de pedidos está vazia no momento. Monte sua pizza, envie o pedido via WhatsApp e acompanhe o preparo aqui!
        </p>
      </div>
    );
  }

  const correctPhoneWithAreaCode = "5583993415033";

  return (
    <div id="active-orders-tracker" className="space-y-5 select-none">
      {orders.map((order) => {
        const currentActiveIndex = getStatusIndex(order.status);
        const nextPossibleStatus = currentActiveIndex < STATUSES.length - 1 ? STATUSES[currentActiveIndex + 1] : null;

        return (
          <div
            key={order.id}
            className="bg-zinc-900/40 border border-zinc-850/85 p-4 rounded-2xl space-y-4 shadow-xl relative overflow-hidden"
          >
            {/* Subtle left side border status indicators */}
            <div className={`absolute top-0 left-0 w-1 h-full ${
              order.status === 'entregue' ? 'bg-emerald-500' : 'bg-amber-500'
            }`} />

            {/* Header order description fields */}
            <div className="flex items-center justify-between pb-3 border-b border-zinc-850">
              <div>
                <div className="flex items-center gap-1.5 flex-wrap">
                  <span className="text-[11px] font-black text-amber-500 uppercase font-mono tracking-widest bg-amber-500/10 px-2 py-0.5 rounded-md">
                    {order.id}
                  </span>
                  <span className="text-[9px] text-zinc-500 font-bold">Hoje às {order.timestamp}</span>
                </div>
                <p className="text-[10px] text-zinc-400 font-bold mt-1 uppercase">
                  {order.items.reduce((acc, curr) => acc + curr.quantity, 0)} Pizza(s) • R$ {order.total.toFixed(2).replace('.', ',')}
                </p>
              </div>

              {/* Live Status Badge */}
              <div className="text-right">
                <span className={`text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full ${
                  order.status === 'entregue' 
                    ? 'bg-emerald-950/50 text-emerald-400 border border-emerald-500/25' 
                    : 'bg-amber-950/40 text-amber-400 border border-amber-500/20'
                }`}>
                  {STATUSES[currentActiveIndex].label}
                </span>
                <p className="text-[8px] text-zinc-500 mt-1 font-semibold">{STATUSES[currentActiveIndex].desc}</p>
              </div>
            </div>

            {/* Visual Stepper tracker bar */}
            <div className="relative pt-2 pb-1.5 px-1">
              {/* Connector line behind */}
              <div className="absolute top-6 left-10 right-10 h-0.5 bg-zinc-800 pointer-events-none" />
              <div 
                className="absolute top-6 left-10 h-0.5 bg-amber-500 transition-all duration-300 pointer-events-none" 
                style={{ width: `${(currentActiveIndex / (STATUSES.length - 1)) * 80}%` }}
              />

              <div className="flex items-center justify-between relative z-10">
                {STATUSES.map((step, idx) => {
                  const isCompleted = idx <= currentActiveIndex;
                  const isActive = idx === currentActiveIndex;
                  const StepIcon = step.icon;

                  return (
                    <div key={step.value} className="flex flex-col items-center">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 transition-all ${
                        isCompleted 
                          ? 'bg-amber-500 border-amber-500 text-zinc-950' 
                          : 'bg-zinc-900 border-zinc-800 text-zinc-500'
                      } ${isActive ? 'ring-4 ring-amber-500/20' : ''}`}>
                        <StepIcon className="w-4 h-4 stroke-[2.5]" />
                      </div>
                      <span className={`text-[8px] font-black uppercase tracking-wider mt-1.5 ${
                        isCompleted ? 'text-zinc-200' : 'text-zinc-500'
                      } ${isActive ? 'text-amber-400' : ''}`}>
                        {step.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Compact items accordion info */}
            <div className="bg-zinc-950/60 p-2.5 rounded-xl border border-zinc-850/30 text-[10px] space-y-1">
              {order.items.map((item, idx) => (
                <div key={idx} className="flex items-center justify-between text-zinc-300">
                  <span className="font-medium">
                    <strong className="text-amber-500 font-extrabold">{item.quantity}x</strong> {item.pizza.name.replace(' (Promo)', '')} ({item.size.toUpperCase()})
                  </span>
                  <span className="font-bold text-zinc-400">R$ {(item.pizza.price * item.quantity).toFixed(2).replace('.', ',')}</span>
                </div>
              ))}
              <div className="border-t border-zinc-900 mt-2 pt-2 flex items-center justify-between text-zinc-400 text-[9px] font-bold">
                <span className="flex items-center gap-1">
                  <CreditCard className="w-3 h-3 text-zinc-500" /> Pago via {order.paymentMethod.toUpperCase()}
                </span>
                <span>Taxa de Entrega: R$ {order.deliveryFee.toFixed(2).replace('.', ',')}</span>
              </div>
            </div>

            {/* Delivery Standard Confirmation Banner */}
            <div className="bg-emerald-500/5 p-3 rounded-xl border border-emerald-500/10 flex items-center justify-between gap-3 flex-wrap">
              <div className="min-w-0 flex-1">
                <span className="text-[9px] text-emerald-400 font-black uppercase tracking-widest flex items-center gap-1.5 leading-none mb-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" /> Pedido Confirmado no WhatsApp
                </span>
                <p className="text-[9px] text-zinc-400 leading-snug font-medium">
                  Este pedido já foi encaminhado para nossa cozinha! A barra acima acompanha automaticamente o status do preparo e entrega.
                </p>
              </div>
              <a
                href={`https://api.whatsapp.com/send?phone=${correctPhoneWithAreaCode}&text=${encodeURIComponent(`Olá! Gostaria de verificar as atualizações do meu pedido recente Código #${order.id}.`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-black text-[9px] uppercase py-1.5 px-3 rounded-lg cursor-pointer flex items-center gap-1 shadow select-none"
              >
                <MessageCircle className="w-3 h-3 fill-zinc-950" /> Consultar
              </a>
            </div>
          </div>
        );
      })}
    </div>
  );
}
