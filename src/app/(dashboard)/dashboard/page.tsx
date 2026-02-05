"use client";

import {
    FileText,
    Wallet,
    TrendingUp,
    DollarSign,
    Clock
} from "lucide-react";

export default function DashboardPage() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-purple-50/30 to-blue-50 p-8">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-4xl font-bold text-slate-800 mb-2">Dashboard</h1>
                    <p className="text-slate-500">Personal</p>
                </div>

                {/* Grid Layout */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 perspective-1000">

                    {/* Bills Card */}
                    <div className="group hover:-translate-y-2 transition-all duration-500 transform hover:rotate-y-3">
                        <div className="bg-white/80 backdrop-blur-xl rounded-3xl p-6 shadow-xl border border-white/60 hover:shadow-2xl transition-shadow">
                            <div className="flex items-start justify-between mb-4">
                                <h3 className="text-lg font-semibold text-slate-700">Bills</h3>
                                <div className="w-12 h-12 bg-slate-100 rounded-2xl flex items-center justify-center transform -rotate-12 group-hover:rotate-0 transition-transform">
                                    <FileText size={24} className="text-slate-600" />
                                </div>
                            </div>
                            <div className="mb-2">
                                <p className="text-sm text-slate-500 mb-1">Resolve to design</p>
                                <p className="text-4xl font-bold text-slate-900">200 <span className="text-2xl text-slate-400">- 42</span></p>
                            </div>
                            <p className="text-xs text-slate-400 mt-4">Last payment 23 Jan 2026</p>
                        </div>
                    </div>

                    {/* Pending Offer Card */}
                    <div className="group hover:-translate-y-2 transition-all duration-500">
                        <div className="bg-white/80 backdrop-blur-xl rounded-3xl p-6 shadow-xl border border-white/60 hover:shadow-2xl transition-shadow">
                            <div className="flex items-start justify-between mb-4">
                                <h3 className="text-lg font-semibold text-slate-700">Pending Offer</h3>
                                <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center transform rotate-12 group-hover:rotate-0 transition-transform">
                                    <Clock size={24} className="text-blue-600" />
                                </div>
                            </div>
                            <div className="mb-2">
                                <p className="text-4xl font-bold text-slate-900">69 <span className="text-2xl text-slate-400">- 17</span></p>
                            </div>
                            <p className="text-xs text-slate-400 mt-4">Updated today at 09:24</p>
                        </div>
                    </div>

                    {/* Total Revenue Card */}
                    <div className="group hover:-translate-y-2 transition-all duration-500">
                        <div className="bg-white/80 backdrop-blur-xl rounded-3xl p-6 shadow-xl border border-white/60 hover:shadow-2xl transition-shadow">
                            <div className="flex items-start justify-between mb-4">
                                <h3 className="text-lg font-semibold text-slate-700">Total Revenue</h3>
                                <div className="w-12 h-12 bg-green-100 rounded-2xl flex items-center justify-center transform -rotate-6 group-hover:rotate-0 transition-transform">
                                    <TrendingUp size={24} className="text-green-600" />
                                </div>
                            </div>
                            <div className="mb-2">
                                <p className="text-4xl font-bold text-slate-900">$9,034<span className="text-2xl text-slate-400">.49</span></p>
                            </div>
                            <div className="flex items-center mt-4">
                                <div className="w-full bg-slate-100 rounded-full h-2">
                                    <div className="bg-gradient-to-r from-green-400 to-emerald-500 h-2 rounded-full" style={{ width: '68%' }}></div>
                                </div>
                                <span className="ml-3 text-xs text-slate-500">68%</span>
                            </div>
                        </div>
                    </div>

                    {/* Invoices Card - Large Featured */}
                    <div className="lg:row-span-2 group hover:-translate-y-2 transition-all duration-500">
                        <div className="bg-gradient-to-br from-violet-600 via-purple-600 to-indigo-700 rounded-3xl p-8 shadow-2xl border border-white/20 h-full relative overflow-hidden">
                            {/* Decorative circles */}
                            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32" />
                            <div className="absolute bottom-0 left-0 w-48 h-48 bg-black/10 rounded-full -ml-24 -mb-24" />

                            <div className="relative z-10">
                                <div className="flex items-start justify-between mb-8">
                                    <h3 className="text-2xl font-semibold text-white">Invoices</h3>
                                    <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center border border-white/30">
                                        <Wallet size={28} className="text-white" />
                                    </div>
                                </div>

                                {/* Circular Progress */}
                                <div className="flex items-center justify-center my-12">
                                    <div className="relative w-48 h-48">
                                        <svg className="transform -rotate-90 w-48 h-48">
                                            <circle
                                                cx="96"
                                                cy="96"
                                                r="88"
                                                stroke="rgba(255,255,255,0.2)"
                                                strokeWidth="12"
                                                fill="none"
                                            />
                                            <circle
                                                cx="96"
                                                cy="96"
                                                r="88"
                                                stroke="url(#gradient)"
                                                strokeWidth="12"
                                                fill="none"
                                                strokeDasharray={`${45 * 5.5} ${100 * 5.5}`}
                                                strokeLinecap="round"
                                                className="transition-all duration-1000"
                                            />
                                            <defs>
                                                <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                                                    <stop offset="0%" stopColor="#a3e635" />
                                                    <stop offset="100%" stopColor="#65a30d" />
                                                </linearGradient>
                                            </defs>
                                        </svg>
                                        <div className="absolute inset-0 flex items-center justify-center">
                                            <span className="text-5xl font-bold text-white">45%</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="text-center mb-4">
                                    <p className="text-white/80 text-sm mb-2">Amount Collected</p>
                                    <p className="text-4xl font-bold text-white">$933,873<span className="text-2xl text-white/70">.45</span></p>
                                </div>
                                <p className="text-white/60 text-xs text-center">As of Feb 06, 2026</p>
                            </div>
                        </div>
                    </div>

                    {/* Total Sales Card */}
                    <div className="group hover:-translate-y-2 transition-all duration-500">
                        <div className="bg-white/80 backdrop-blur-xl rounded-3xl p-6 shadow-xl border border-white/60 hover:shadow-2xl transition-shadow">
                            <div className="flex items-start justify-between mb-4">
                                <h3 className="text-lg font-semibold text-slate-700">Total Sales</h3>
                                <div className="w-12 h-12 bg-purple-100 rounded-2xl flex items-center justify-center transform rotate-6 group-hover:rotate-0 transition-transform">
                                    <DollarSign size={24} className="text-purple-600" />
                                </div>
                            </div>
                            <div className="mb-2">
                                <p className="text-4xl font-bold text-slate-900">$237,832</p>
                            </div>
                            <div className="flex items-center gap-2 mt-4">
                                <div className="px-2 py-1 bg-green-100 rounded-lg">
                                    <p className="text-xs font-semibold text-green-700">↑ 12.5%</p>
                                </div>
                                <p className="text-xs text-slate-400">vs last month</p>
                            </div>
                        </div>
                    </div>

                    {/* History Card */}
                    <div className="lg:col-span-2 group hover:-translate-y-2 transition-all duration-500">
                        <div className="bg-white/80 backdrop-blur-xl rounded-3xl p-6 shadow-xl border border-white/60 hover:shadow-2xl transition-shadow">
                            <div className="flex items-center justify-between mb-6">
                                <h3 className="text-xl font-semibold text-slate-700">History</h3>
                                <button className="text-sm text-purple-600 hover:text-purple-700 font-medium">View All</button>
                            </div>
                            <div className="space-y-4">
                                {[
                                    { name: "Payment from Acme Corp", amount: "+$12,500", time: "2 hours ago", avatar: "🏢" },
                                    { name: "Invoice #1024 paid", amount: "+$8,420", time: "5 hours ago", avatar: "📄" },
                                    { name: "Subscription renewal", amount: "-$99", time: "1 day ago", avatar: "🔄" },
                                ].map((item, index) => (
                                    <div key={index} className="flex items-center justify-between p-3 rounded-2xl hover:bg-slate-50 transition-colors">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center text-lg">
                                                {item.avatar}
                                            </div>
                                            <div>
                                                <p className="font-medium text-slate-700 text-sm">{item.name}</p>
                                                <p className="text-xs text-slate-400">{item.time}</p>
                                            </div>
                                        </div>
                                        <p className={`font-semibold ${item.amount.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
                                            {item.amount}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}
