'use client';

import { motion } from 'motion/react';
import { 
  LayoutDashboard, 
  ShoppingBag, 
  Calendar, 
  Users, 
  TrendingUp, 
  DollarSign,
  ArrowUpRight,
  MoreVertical,
  Search
} from 'lucide-react';
import { useState } from 'react';

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('Overview');

  const stats = [
    { label: 'Total Revenue', value: '$42,500', change: '+12.5%', icon: DollarSign },
    { label: 'Active Bookings', value: '18', change: '+4', icon: Calendar },
    { label: 'New Customers', value: '124', change: '+22%', icon: Users },
    { label: 'Avg Order Value', value: '$145', change: '+5.2%', icon: TrendingUp },
  ];

  const recentOrders = [
    { id: '#8821', customer: 'James Winston', items: 3, total: '$245.00', status: 'Preparing', time: '4 mins ago' },
    { id: '#8820', customer: 'Elena Gilbert', items: 1, total: '$85.00', status: 'Ready', time: '12 mins ago' },
    { id: '#8819', customer: 'Damon Salvatore', items: 5, total: '$412.50', status: 'Delivered', time: '28 mins ago' },
  ];

  return (
    <div className="min-h-screen bg-[#050505] text-white flex">
      {/* Sidebar */}
      <aside className="w-64 border-r border-white/5 p-8 flex flex-col">
        <div className="mb-16">
          <span className="font-serif text-xl tracking-widest text-brand-gold uppercase block">Grand Atrium</span>
          <span className="text-[10px] tracking-[0.4em] text-white/30 uppercase font-bold">Admin OS 2026</span>
        </div>

        <nav className="space-y-2 flex-1">
          {[
            { name: 'Overview', icon: LayoutDashboard },
            { name: 'Orders', icon: ShoppingBag },
            { name: 'Reservations', icon: Calendar },
            { name: 'Customers', icon: Users },
          ].map((item) => (
            <button
              key={item.name}
              onClick={() => setActiveTab(item.name)}
              className={`w-full flex items-center space-x-4 px-4 py-3 rounded-xl text-sm font-medium tracking-wide transition-all ${
                activeTab === item.name ? 'bg-brand-gold text-white' : 'text-white/40 hover:text-white hover:bg-white/5'
              }`}
            >
              <item.icon className="w-4 h-4" />
              <span>{item.name}</span>
            </button>
          ))}
        </nav>

        <div className="pt-8 border-t border-white/5">
          <button className="flex items-center space-x-3 text-white/60 hover:text-white transition-colors">
            <div className="w-8 h-8 rounded-full bg-brand-gold/20 flex items-center justify-center">
              <span className="text-xs font-bold text-brand-gold">JD</span>
            </div>
            <span className="text-xs font-bold tracking-widest uppercase">Admin Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-12 overflow-y-auto">
        <header className="flex justify-between items-center mb-12">
          <div>
            <h1 className="text-3xl font-serif text-white mb-2">Systems Overview</h1>
            <p className="text-white/40 text-sm">Real-time logistics and analytics for The Grand Atrium.</p>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20" />
              <input 
                type="text" 
                placeholder="Search analytics..."
                className="bg-white/5 border border-white/10 rounded-xl px-12 py-3 text-xs text-white focus:outline-none focus:border-brand-gold/50"
              />
            </div>
            <button className="bg-white text-black px-6 py-3 rounded-xl text-xs font-bold tracking-widest uppercase">Export Report</button>
          </div>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="glass p-8 rounded-3xl border-white/5"
            >
              <div className="flex justify-between items-start mb-6">
                <div className="p-3 bg-brand-gold/10 rounded-xl">
                  <stat.icon className="w-5 h-5 text-brand-gold" />
                </div>
                <span className="text-green-400 text-xs font-bold">{stat.change}</span>
              </div>
              <p className="text-[10px] text-white/30 uppercase tracking-[0.2em] font-bold mb-1">{stat.label}</p>
              <h3 className="text-3xl font-serif text-white">{stat.value}</h3>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main List */}
          <div className="lg:col-span-2 glass rounded-[2.5rem] p-10 border-white/5">
            <div className="flex justify-between items-center mb-10">
              <h4 className="text-sm font-bold tracking-widest uppercase text-white">Live Orders</h4>
              <button className="text-brand-gold text-[10px] font-bold tracking-[0.2em] uppercase hover:underline">View All</button>
            </div>

            <div className="space-y-4">
              {recentOrders.map((order, i) => (
                <div key={i} className="flex items-center justify-between p-6 bg-white/5 rounded-2xl border border-white/5 hover:border-brand-gold/20 transition-all group">
                  <div className="flex items-center space-x-6">
                    <div className="w-12 h-12 rounded-xl bg-black flex items-center justify-center font-serif text-brand-gold">
                      {order.id}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-white">{order.customer}</p>
                      <p className="text-[10px] text-white/30 uppercase tracking-widest">{order.items} Items • {order.time}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-12 px-10 border-x border-white/5">
                    <div>
                      <p className="text-[10px] text-white/30 uppercase tracking-widest font-bold mb-1">Total</p>
                      <p className="text-sm text-white font-medium">{order.total}</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-white/30 uppercase tracking-widest font-bold mb-1">Status</p>
                      <div className="flex items-center space-x-2">
                        <div className={`w-1.5 h-1.5 rounded-full ${
                          order.status === 'Preparing' ? 'bg-blue-400' : order.status === 'Ready' ? 'bg-green-400' : 'bg-white/20'
                        }`} />
                        <span className="text-xs text-white/80">{order.status}</span>
                      </div>
                    </div>
                  </div>
                  <button className="p-3 bg-white/5 rounded-xl group-hover:bg-brand-gold transition-colors">
                    <ArrowUpRight className="w-4 h-4 text-white" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Right Panel */}
          <div className="glass rounded-[2.5rem] p-10 border-white/5">
            <h4 className="text-sm font-bold tracking-widest uppercase text-white mb-10">Trending Dishes</h4>
            <div className="space-y-8">
              {[
                { name: 'Wagyu Ribeye', orders: 42, rev: '$3,570', img: '/src/assets/images/signature_dish_steak_1779119668435.png' },
                { name: 'Glacier Scallops', orders: 28, rev: '$1,176', img: 'https://picsum.photos/seed/scallops/100/100' },
                { name: 'Amber Sunset', orders: 56, rev: '$1,344', img: '/src/assets/images/signature_cocktail_1779119683624.png' }
              ].map((item, i) => (
                <div key={i} className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 rounded-xl overflow-hidden bg-black border border-white/10">
                      <img src={item.img} className="w-full h-full object-cover" alt={item.name} referrerPolicy="no-referrer" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-white mb-1">{item.name}</p>
                      <p className="text-[10px] text-white/30 uppercase tracking-widest">{item.orders} Orders This Week</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xs font-bold text-white">{item.rev}</p>
                  </div>
                </div>
              ))}
            </div>
            
            <motion.button 
              whileHover={{ scale: 1.02 }}
              className="w-full mt-12 py-4 bg-white/5 border border-white/10 rounded-2xl text-[10px] font-bold tracking-widest uppercase text-white/60 hover:text-white transition-all"
            >
              Update Menu Pricing
            </motion.button>
          </div>
        </div>
      </main>
    </div>
  );
}
