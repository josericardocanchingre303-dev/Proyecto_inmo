'use client'

import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Building2, Users, MessageSquare, TrendingUp, CheckCircle, Clock, XCircle } from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    totalProperties: 0,
    activeProperties: 0,
    pendingProperties: 0,
    totalUsers: 0,
    totalMessages: 0,
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchStats()
  }, [])

  const fetchStats = async () => {
    setLoading(true)
    
    const [
      { count: totalProperties },
      { count: activeProperties },
      { count: pendingProperties },
      { count: totalUsers },
      { count: totalMessages }
    ] = await Promise.all([
      supabase.from('properties').select('*', { count: 'exact', head: true }),
      supabase.from('properties').select('*', { count: 'exact', head: true }).eq('status', 'active'),
      supabase.from('properties').select('*', { count: 'exact', head: true }).eq('status', 'pending'),
      supabase.from('profiles').select('*', { count: 'exact', head: true }),
      supabase.from('messages').select('*', { count: 'exact', head: true })
    ])

    setStats({
      totalProperties: totalProperties || 0,
      activeProperties: activeProperties || 0,
      pendingProperties: pendingProperties || 0,
      totalUsers: totalUsers || 0,
      totalMessages: totalMessages || 0,
    })
    setLoading(false)
  }

  const chartData = [
    { name: 'Activas', value: stats.activeProperties },
    { name: 'Pendientes', value: stats.pendingProperties },
    { name: 'Rechazadas', value: stats.totalProperties - stats.activeProperties - stats.pendingProperties },
  ]

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-display font-bold mb-8">Panel de Administración</h1>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card className="border-none shadow-md rounded-2xl">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500 font-medium">Propiedades Totales</p>
                <h3 className="text-3xl font-bold">{stats.totalProperties}</h3>
              </div>
              <div className="bg-primary/10 p-3 rounded-xl text-primary">
                <Building2 size={24} />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-md rounded-2xl">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500 font-medium">Usuarios</p>
                <h3 className="text-3xl font-bold">{stats.totalUsers}</h3>
              </div>
              <div className="bg-blue-100 p-3 rounded-xl text-blue-600">
                <Users size={24} />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-md rounded-2xl">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500 font-medium">Mensajes</p>
                <h3 className="text-3xl font-bold">{stats.totalMessages}</h3>
              </div>
              <div className="bg-green-100 p-3 rounded-xl text-green-600">
                <MessageSquare size={24} />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-md rounded-2xl">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500 font-medium">Pendientes</p>
                <h3 className="text-3xl font-bold">{stats.pendingProperties}</h3>
              </div>
              <div className="bg-orange-100 p-3 rounded-xl text-orange-600">
                <Clock size={24} />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Chart */}
        <Card className="border-none shadow-md rounded-2xl">
          <CardHeader>
            <CardTitle className="text-xl">Estado de Propiedades</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip 
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                  />
                  <Bar dataKey="value" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions or Recent Activity */}
        <Card className="border-none shadow-md rounded-2xl">
          <CardHeader>
            <CardTitle className="text-xl">Acciones Rápidas</CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-1 gap-4">
            <button className="flex items-center justify-between p-4 rounded-xl bg-gray-50 hover:bg-gray-100 transition">
              <div className="flex items-center gap-3">
                <div className="bg-primary/10 p-2 rounded-lg text-primary">
                  <Building2 size={20} />
                </div>
                <span className="font-medium">Gestionar Propiedades</span>
              </div>
              <TrendingUp size={16} className="text-gray-400" />
            </button>
            <button className="flex items-center justify-between p-4 rounded-xl bg-gray-50 hover:bg-gray-100 transition">
              <div className="flex items-center gap-3">
                <div className="bg-blue-100 p-2 rounded-lg text-blue-600">
                  <Users size={20} />
                </div>
                <span className="font-medium">Gestionar Usuarios</span>
              </div>
              <TrendingUp size={16} className="text-gray-400" />
            </button>
            <button className="flex items-center justify-between p-4 rounded-xl bg-gray-50 hover:bg-gray-100 transition">
              <div className="flex items-center gap-3">
                <div className="bg-green-100 p-2 rounded-lg text-green-600">
                  <MessageSquare size={20} />
                </div>
                <span className="font-medium">Ver Mensajes</span>
              </div>
              <TrendingUp size={16} className="text-gray-400" />
            </button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
