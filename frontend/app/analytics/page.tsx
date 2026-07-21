"use client";
import React, { useEffect, useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend } from 'recharts';
import { Activity, ShieldAlert, Navigation } from 'lucide-react';
import Link from 'next/link';

export default function AnalyticsDashboard() {
  const [data, setData] = useState<{ top_rangers: any[], top_weapons: any[] }>({ top_rangers: [], top_weapons: [] });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/meta/pvp')
      .then(res => res.json())
      .then(result => {
        setData(result);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  const formatRangerData = data.top_rangers.map(item => ({
    name: item.ranger.name,
    usage: item.usage_count
  }));

  const formatWeaponData = data.top_weapons.map(item => ({
    name: item.gear.name,
    usage: item.usage_count
  }));

  return (
    <div className="min-h-screen p-6 flex flex-col gap-6">
      <div className="glass-panel p-6 rounded-xl flex justify-between items-center">
        <h1 className="text-3xl font-bold text-cyber-blue flex items-center tracking-widest">
          <Activity className="mr-3" size={32} /> META ANALYTICS
        </h1>
        <Link href="/" className="glass-button px-4 py-2 rounded flex items-center text-sm font-semibold text-white">
          <Navigation className="mr-2" size={16} /> TEAM BUILDER
        </Link>
      </div>

      {loading ? (
        <div className="flex-1 flex items-center justify-center">
          <div className="text-cyber-blue animate-pulse font-mono tracking-widest">GATHERING INTEL...</div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 flex-1">
          {/* Top Rangers Chart */}
          <div className="glass-panel p-6 rounded-xl flex flex-col">
            <h2 className="text-xl font-semibold mb-6 flex items-center text-gray-200">
              <ShieldAlert className="mr-2 text-alert-red" /> TOP 20 RANGERS (PvP)
            </h2>
            <div className="flex-1 min-h-[400px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={formatRangerData} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" horizontal={false} />
                  <XAxis type="number" stroke="#475569" />
                  <YAxis dataKey="name" type="category" width={120} stroke="#cbd5e1" fontSize={12} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: 'rgba(15, 23, 42, 0.9)', borderColor: '#38bdf8' }}
                    itemStyle={{ color: '#38bdf8' }}
                  />
                  <Bar dataKey="usage" fill="#38bdf8" radius={[0, 4, 4, 0]} barSize={20} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Top Weapons Chart */}
          <div className="glass-panel p-6 rounded-xl flex flex-col">
            <h2 className="text-xl font-semibold mb-6 flex items-center text-gray-200">
              <ShieldAlert className="mr-2 text-yellow-500" /> TOP 20 WEAPONS (PvP)
            </h2>
            <div className="flex-1 min-h-[400px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={formatWeaponData} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" horizontal={false} />
                  <XAxis type="number" stroke="#475569" />
                  <YAxis dataKey="name" type="category" width={120} stroke="#cbd5e1" fontSize={12} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: 'rgba(15, 23, 42, 0.9)', borderColor: '#f59e0b' }}
                    itemStyle={{ color: '#f59e0b' }}
                  />
                  <Bar dataKey="usage" fill="#f59e0b" radius={[0, 4, 4, 0]} barSize={20} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
