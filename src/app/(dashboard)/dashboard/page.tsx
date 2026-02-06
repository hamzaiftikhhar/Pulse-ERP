"use client";

import { useState } from "react";

export default function DashboardPage() {
    const [activeTab, setActiveTab] = useState("total");

    return (
        <div className="min-h-screen bg-[#F7F8FC]">
            <div className="max-w-[1600px] mx-auto p-5 space-y-4">

                {/* Top Row - 3 Main Cards */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">

                    {/* Requests Card */}
                    <div className="bg-white rounded-2xl shadow-[0_1px_3px_rgba(0,0,0,0.05)] border border-[#E2E8F0] p-5">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-[15px] font-semibold text-[#0F172A]">Requests</h3>
                            <div className="flex items-center space-x-1.5">
                                <select className="text-xs text-[#64748B] border border-[#E2E8F0] rounded-lg px-2.5 py-1.5 focus:outline-none focus:ring-2 focus:ring-[#6366F1] focus:border-transparent bg-white cursor-pointer">
                                    <option>Last 30 Days</option>
                                    <option>Last 7 Days</option>
                                </select>
                                <button className="p-1.5 text-[#94A3B8] hover:text-[#6366F1] hover:bg-[#F1F5F9] rounded-lg transition-colors">
                                    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M1 8C1 8 3 3 8 3C13 3 15 8 15 8C15 8 13 13 8 13C3 13 1 8 1 8Z" />
                                        <circle cx="8" cy="8" r="2" />
                                    </svg>
                                </button>
                            </div>
                        </div>

                        {/* Activity Percentage */}
                        <div className="mb-4">
                            <div className="flex items-baseline space-x-2 mb-2">
                                <span className="text-3xl font-bold text-[#0F172A]">64%</span>
                                <span className="text-xs text-[#64748B] font-medium">Total Activity</span>
                            </div>

                            {/* Progress Bars */}
                            <div className="flex items-center space-x-1.5 mb-2">
                                <div className="flex-[32] h-2 bg-[#6366F1] rounded-full"></div>
                                <div className="flex-[41] h-2 bg-[#84CC16] rounded-full"></div>
                                <div className="flex-[24] h-2 bg-[#FB923C] rounded-full"></div>
                            </div>

                            <div className="flex justify-between text-[11px] text-[#94A3B8] font-medium">
                                <span>32%</span>
                                <span>41%</span>
                                <span>24%</span>
                            </div>
                        </div>

                        {/* Status Counts */}
                        <div className="grid grid-cols-3 gap-3 mt-5">
                            <div className="text-center">
                                <div className="w-10 h-10 bg-[#EEF2FF] rounded-full flex items-center justify-center mx-auto mb-2">
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#6366F1" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                        <circle cx="12" cy="12" r="10" />
                                        <path d="M12 8v4M12 16h.01" />
                                    </svg>
                                </div>
                                <p className="text-2xl font-bold text-[#0F172A] mb-0.5">24</p>
                                <p className="text-[11px] text-[#64748B] font-medium">New</p>
                            </div>
                            <div className="text-center">
                                <div className="w-10 h-10 bg-[#F0FDF4] rounded-full flex items-center justify-center mx-auto mb-2">
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#84CC16" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                                        <polyline points="22 4 12 14.01 9 11.01" />
                                    </svg>
                                </div>
                                <p className="text-2xl font-bold text-[#0F172A] mb-0.5">15</p>
                                <p className="text-[11px] text-[#64748B] font-medium">Completed</p>
                            </div>
                            <div className="text-center">
                                <div className="w-10 h-10 bg-[#FFF7ED] rounded-full flex items-center justify-center mx-auto mb-2">
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FB923C" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                        <circle cx="12" cy="12" r="10" />
                                        <polyline points="12 6 12 12 16 14" />
                                    </svg>
                                </div>
                                <p className="text-2xl font-bold text-[#0F172A] mb-0.5">5</p>
                                <p className="text-[11px] text-[#64748B] font-medium">Overdue</p>
                            </div>
                        </div>
                    </div>

                    {/* Quotes Card */}
                    <div className="bg-white rounded-2xl shadow-[0_1px_3px_rgba(0,0,0,0.05)] border border-[#E2E8F0] p-5">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-[15px] font-semibold text-[#0F172A]">Quotes</h3>
                            <div className="flex items-center space-x-1.5">
                                <select className="text-xs text-[#64748B] border border-[#E2E8F0] rounded-lg px-2.5 py-1.5 focus:outline-none focus:ring-2 focus:ring-[#6366F1] focus:border-transparent bg-white cursor-pointer">
                                    <option>Last 7 Days</option>
                                </select>
                                <button className="p-1.5 text-[#94A3B8] hover:text-[#6366F1] hover:bg-[#F1F5F9] rounded-lg transition-colors">
                                    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M1 8C1 8 3 3 8 3C13 3 15 8 15 8C15 8 13 13 8 13C3 13 1 8 1 8Z" />
                                        <circle cx="8" cy="8" r="2" />
                                    </svg>
                                </button>
                            </div>
                        </div>

                        {/* Quote Pipeline - Vertical Flow */}
                        <div className="mb-5">
                            <div className="relative h-44 flex flex-col justify-between py-3">
                                {/* Orange - Top */}
                                <div className="flex items-center relative">
                                    <div className="absolute -left-2 w-1 h-1 bg-[#FB923C] rounded-full"></div>
                                    <div className="w-16 h-1 bg-gradient-to-r from-[#FB923C] to-[#FDBA74] rounded-full"></div>
                                    <span className="ml-3 px-2.5 py-1 bg-[#FB923C] text-white text-[11px] font-bold rounded-full shadow-sm">$17k</span>
                                </div>

                                {/* Green - Middle */}
                                <div className="flex items-center ml-6 relative">
                                    <div className="absolute -left-2 w-1 h-1 bg-[#84CC16] rounded-full"></div>
                                    <div className="w-24 h-1 bg-gradient-to-r from-[#84CC16] to-[#BEF264] rounded-full"></div>
                                    <span className="ml-3 px-2.5 py-1 bg-[#84CC16] text-white text-[11px] font-bold rounded-full shadow-sm">$19k</span>
                                </div>

                                {/* Purple - Bottom */}
                                <div className="flex items-center ml-12 relative">
                                    <div className="absolute -left-2 w-1 h-1 bg-[#6366F1] rounded-full"></div>
                                    <div className="w-28 h-1 bg-gradient-to-r from-[#6366F1] to-[#818CF8] rounded-full"></div>
                                    <span className="ml-3 px-2.5 py-1 bg-[#6366F1] text-white text-[11px] font-bold rounded-full shadow-sm">$29k</span>
                                </div>

                                {/* Add Button */}
                                <button className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 border-2 border-dashed border-[#C7D2FE] rounded-full flex items-center justify-center text-[#6366F1] hover:bg-[#EEF2FF] hover:border-[#6366F1] transition-all">
                                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                                        <path d="M8 3v10M3 8h10" />
                                    </svg>
                                </button>

                                {/* Connecting Lines */}
                                <svg className="absolute left-0 top-0 w-full h-full pointer-events-none" style={{ zIndex: -1 }}>
                                    <line x1="8" y1="25%" x2="32" y2="50%" stroke="#E2E8F0" strokeWidth="1" strokeDasharray="2,2" />
                                    <line x1="32" y1="50%" x2="56" y2="75%" stroke="#E2E8F0" strokeWidth="1" strokeDasharray="2,2" />
                                </svg>
                            </div>

                            <div className="text-center mb-3">
                                <p className="text-2xl font-bold text-[#0F172A]">63</p>
                                <p className="text-xs text-[#64748B] font-medium">Total Quotes Generated</p>
                            </div>

                            <div className="flex items-center justify-center flex-wrap gap-x-3 gap-y-1.5">
                                <div className="flex items-center space-x-1.5">
                                    <div className="w-2 h-2 bg-[#6366F1] rounded-full"></div>
                                    <span className="text-[11px] text-[#64748B] font-medium">Approved: <span className="text-[#0F172A] font-semibold">(16)</span></span>
                                </div>
                                <div className="flex items-center space-x-1.5">
                                    <div className="w-2 h-2 bg-[#84CC16] rounded-full"></div>
                                    <span className="text-[11px] text-[#64748B] font-medium">Requested: <span className="text-[#0F172A] font-semibold">(9)</span></span>
                                </div>
                                <div className="flex items-center space-x-1.5">
                                    <div className="w-2 h-2 bg-[#FB923C] rounded-full"></div>
                                    <span className="text-[11px] text-[#64748B] font-medium">Draft: <span className="text-[#0F172A] font-semibold">(11)</span></span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Jobs Card */}
                    <div className="bg-white rounded-2xl shadow-[0_1px_3px_rgba(0,0,0,0.05)] border border-[#E2E8F0] p-5">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-[15px] font-semibold text-[#0F172A]">Jobs</h3>
                            <div className="flex items-center space-x-1.5">
                                <select className="text-xs text-[#64748B] border border-[#E2E8F0] rounded-lg px-2.5 py-1.5 focus:outline-none focus:ring-2 focus:ring-[#6366F1] focus:border-transparent bg-white cursor-pointer">
                                    <option>Last 7 Days</option>
                                </select>
                                <button className="p-1.5 text-[#94A3B8] hover:text-[#6366F1] hover:bg-[#F1F5F9] rounded-lg transition-colors">
                                    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M1 8C1 8 3 3 8 3C13 3 15 8 15 8C15 8 13 13 8 13C3 13 1 8 1 8Z" />
                                        <circle cx="8" cy="8" r="2" />
                                    </svg>
                                </button>
                            </div>
                        </div>

                        {/* Mini Stats */}
                        <div className="grid grid-cols-3 gap-3 mb-4">
                            <div className="text-center">
                                <p className="text-[11px] text-[#94A3B8] mb-1 font-medium">57</p>
                                <p className="text-base font-bold text-[#0F172A]">$76k</p>
                                <p className="text-[10px] text-[#64748B] mt-0.5">Action required</p>
                            </div>
                            <div className="text-center">
                                <p className="text-[11px] text-[#94A3B8] mb-1 font-medium">128</p>
                                <p className="text-base font-bold text-[#0F172A]">$257k</p>
                                <p className="text-[10px] text-[#64748B] mt-0.5">Requires invoicing</p>
                            </div>
                            <div className="text-center">
                                <p className="text-[11px] text-[#94A3B8] mb-1 font-medium">25</p>
                                <p className="text-base font-bold text-[#0F172A]">$34k</p>
                                <p className="text-[10px] text-[#64748B] mt-0.5">Active</p>
                            </div>
                        </div>

                        {/* Heatmap Grid */}
                        <div className="grid grid-cols-12 gap-1 mb-4">
                            {/* Green squares - 57 */}
                            {[...Array(57)].map((_, i) => (
                                <div key={`green-${i}`} className="aspect-square bg-[#BEF264] rounded-sm hover:scale-110 transition-transform cursor-pointer"></div>
                            ))}
                            {/* Purple squares - 71 (128-57) */}
                            {[...Array(71)].map((_, i) => (
                                <div key={`purple-${i}`} className="aspect-square bg-[#6366F1] rounded-sm hover:scale-110 transition-transform cursor-pointer"></div>
                            ))}
                            {/* Orange squares - 25 */}
                            {[...Array(25)].map((_, i) => (
                                <div key={`orange-${i}`} className="aspect-square bg-[#FED7AA] rounded-sm hover:scale-110 transition-transform cursor-pointer"></div>
                            ))}
                        </div>

                        {/* Total Summary */}
                        <div className="flex items-center justify-between bg-gradient-to-r from-[#FFF7ED] to-[#FFEDD5] rounded-xl px-3 py-2.5 border border-[#FED7AA]/30">
                            <div className="flex items-center space-x-2">
                                <div className="w-7 h-7 bg-[#FB923C] rounded-full flex items-center justify-center shadow-sm">
                                    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
                                        <polyline points="16 7 22 7 22 13" />
                                    </svg>
                                </div>
                                <span className="text-xs font-semibold text-[#0F172A]">Total:</span>
                                <span className="text-lg font-bold text-[#0F172A]">$367k</span>
                            </div>
                            <span className="text-[10px] text-[#64748B] font-medium">Track jobs in real-time.</span>
                        </div>
                    </div>
                </div>

                {/* Bottom Row */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">

                    {/* Today's Appointment - Spans 2 columns */}
                    <div className="lg:col-span-2 bg-white rounded-2xl shadow-[0_1px_3px_rgba(0,0,0,0.05)] border border-[#E2E8F0] p-5">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-[15px] font-semibold text-[#0F172A]">Todays Appointment</h3>
                            <div className="flex items-center space-x-1.5">
                                <button className="p-1.5 text-[#94A3B8] hover:text-[#6366F1] hover:bg-[#F1F5F9] rounded-lg transition-colors">
                                    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                                        <circle cx="8" cy="8" r="6" />
                                        <path d="M8 4v4l2 2" />
                                    </svg>
                                </button>
                                <button className="p-1.5 text-[#94A3B8] hover:text-[#6366F1] hover:bg-[#F1F5F9] rounded-lg transition-colors">
                                    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                                        <line x1="3" y1="5" x2="13" y2="5" />
                                        <line x1="3" y1="8" x2="13" y2="8" />
                                        <line x1="3" y1="11" x2="9" y2="11" />
                                    </svg>
                                </button>
                            </div>
                        </div>

                        {/* Enhanced Tabs */}
                        <div className="flex items-center space-x-2 mb-4 overflow-x-auto pb-1">
                            <button
                                onClick={() => setActiveTab("total")}
                                className={`px-3 py-2 rounded-lg text-xs font-semibold transition-all whitespace-nowrap ${activeTab === "total"
                                        ? "bg-[#EEF2FF] text-[#6366F1] ring-1 ring-[#6366F1]/20 shadow-sm"
                                        : "text-[#64748B] hover:bg-[#F1F5F9] hover:text-[#0F172A]"
                                    }`}
                            >
                                Total: <span className="text-[11px] opacity-70">(30)</span> <span className="ml-1.5 font-bold">${34}k</span>
                            </button>
                            <button
                                onClick={() => setActiveTab("toDo")}
                                className={`px-3 py-2 rounded-lg text-xs font-semibold transition-all whitespace-nowrap ${activeTab === "toDo"
                                        ? "bg-[#EEF2FF] text-[#6366F1] ring-1 ring-[#6366F1]/20 shadow-sm"
                                        : "text-[#64748B] hover:bg-[#F1F5F9] hover:text-[#0F172A]"
                                    }`}
                            >
                                To Do: <span className="text-[11px] opacity-70">(13)</span> <span className="ml-1.5 font-bold">${16}k</span>
                            </button>
                            <button className="px-3 py-2 rounded-lg text-xs font-semibold text-[#64748B] hover:bg-[#F1F5F9] hover:text-[#0F172A] transition-all whitespace-nowrap">
                                Active: <span className="text-[11px] opacity-70">(5)</span> <span className="ml-1.5 font-bold">$4k</span>
                            </button>
                            <button className="px-3 py-2 rounded-lg text-xs font-semibold text-[#64748B] hover:bg-[#F1F5F9] hover:text-[#0F172A] transition-all whitespace-nowrap">
                                Complete: <span className="text-[11px] opacity-70">(12)</span> <span className="ml-1.5 font-bold">${13}k</span>
                            </button>
                        </div>

                        {/* Professional Table */}
                        <div className="overflow-x-auto -mx-5 px-5">
                            <table className="w-full">
                                <thead>
                                    <tr className="border-b border-[#F1F5F9]">
                                        <th className="text-left py-3 px-3 text-[11px] font-bold text-[#94A3B8] uppercase tracking-wide">Client Name & ID</th>
                                        <th className="text-left py-3 px-3 text-[11px] font-bold text-[#94A3B8] uppercase tracking-wide">Date & Time</th>
                                        <th className="text-left py-3 px-3 text-[11px] font-bold text-[#94A3B8] uppercase tracking-wide">Location</th>
                                        <th className="text-left py-3 px-3 text-[11px] font-bold text-[#94A3B8] uppercase tracking-wide">Status</th>
                                        <th className="text-left py-3 px-3 text-[11px] font-bold text-[#94A3B8] uppercase tracking-wide">Action</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {[
                                        { name: "Mike Johnson", id: "C-001", date: "18 Jan 2025", time: "9:00 AM", location: "Online Meeting", status: "confirmed" },
                                        { name: "Eleanor Pena", id: "C-002", date: "18 Jan 2025", time: "9:00 AM", location: "Online Meeting", status: "pending" },
                                        { name: "Sarah Lee", id: "C-003", date: "18 Jan 2025", time: "9:00 AM", location: "Online Meeting", status: "closed" },
                                    ].map((appointment, index) => (
                                        <tr key={index} className="border-b border-[#F8FAFC] hover:bg-[#F8FAFC] transition-colors group">
                                            <td className="py-3.5 px-3">
                                                <div className="flex items-center space-x-2.5">
                                                    <div className="w-9 h-9 bg-gradient-to-br from-[#A78BFA] to-[#EC4899] rounded-full flex items-center justify-center flex-shrink-0 shadow-sm">
                                                        <span className="text-white font-bold text-xs">{appointment.name.split(' ').map(n => n[0]).join('')}</span>
                                                    </div>
                                                    <div>
                                                        <p className="font-semibold text-[#0F172A] text-[13px]">{appointment.name}</p>
                                                        <p className="text-[11px] text-[#94A3B8] font-medium">{appointment.id}</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="py-3.5 px-3">
                                                <p className="text-[13px] text-[#0F172A] font-medium">{appointment.date}</p>
                                                <p className="text-[11px] text-[#64748B]">{appointment.time}</p>
                                            </td>
                                            <td className="py-3.5 px-3">
                                                <p className="text-[13px] text-[#64748B]">{appointment.location}</p>
                                            </td>
                                            <td className="py-3.5 px-3">
                                                <span className={`inline-flex items-center space-x-1 px-2.5 py-1 rounded-full text-[11px] font-bold shadow-sm ${appointment.status === 'confirmed' ? 'bg-[#84CC16] text-white' :
                                                        appointment.status === 'pending' ? 'bg-[#FB923C] text-white' :
                                                            'bg-[#EF4444] text-white'
                                                    }`}>
                                                    {appointment.status === 'confirmed' && (
                                                        <svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                                            <path d="M13 4L6 11L3 8" />
                                                        </svg>
                                                    )}
                                                    {appointment.status === 'pending' && (
                                                        <svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                                            <circle cx="8" cy="8" r="6" />
                                                            <path d="M8 4v4l2 2" />
                                                        </svg>
                                                    )}
                                                    {appointment.status === 'closed' && (
                                                        <svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                                            <circle cx="8" cy="8" r="6" />
                                                            <line x1="10" y1="6" x2="6" y2="10" />
                                                            <line x1="6" y1="6" x2="10" y2="10" />
                                                        </svg>
                                                    )}
                                                    <span className="capitalize">{appointment.status}</span>
                                                </span>
                                            </td>
                                            <td className="py-3.5 px-3">
                                                <button className="p-1.5 text-[#94A3B8] hover:text-[#0F172A] hover:bg-[#F1F5F9] rounded-lg transition-colors opacity-0 group-hover:opacity-100">
                                                    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                                                        <circle cx="8" cy="3" r="1.5" />
                                                        <circle cx="8" cy="8" r="1.5" />
                                                        <circle cx="8" cy="13" r="1.5" />
                                                    </svg>
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* Payments Card */}
                    <div className="bg-white rounded-2xl shadow-[0_1px_3px_rgba(0,0,0,0.05)] border border-[#E2E8F0] p-5">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-[15px] font-semibold text-[#0F172A]">Payments</h3>
                            <div className="flex items-center space-x-1.5">
                                <button className="p-1.5 text-[#94A3B8] hover:text-[#6366F1] hover:bg-[#F1F5F9] rounded-lg transition-colors">
                                    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M1 8C1 8 3 3 8 3C13 3 15 8 15 8C15 8 13 13 8 13C3 13 1 8 1 8Z" />
                                        <circle cx="8" cy="8" r="2" />
                                    </svg>
                                </button>
                            </div>
                        </div>

                        {/* Bank Indicator */}
                        <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center space-x-2">
                                <div className="w-2 h-2 bg-[#84CC16] rounded-full shadow-sm"></div>
                                <span className="text-xs font-semibold text-[#0F172A]">Bank</span>
                            </div>
                            <span className="text-[10px] text-[#94A3B8] font-medium">Updated 4 days ago</span>
                        </div>

                        {/* Payment Cards */}
                        <div className="space-y-3 mb-4">
                            <div className="bg-gradient-to-br from-[#EEF2FF] to-[#E0E7FF] rounded-xl p-4 border border-[#C7D2FE]/30">
                                <div className="flex items-center space-x-3">
                                    <div className="w-10 h-10 bg-[#6366F1] rounded-xl flex items-center justify-center flex-shrink-0 shadow-md">
                                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                            <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                                            <polyline points="9 22 9 12 15 12 15 22" />
                                        </svg>
                                    </div>
                                    <div>
                                        <p className="text-[10px] text-[#64748B] font-medium mb-0.5">Heading to your bank</p>
                                        <p className="text-xl font-bold text-[#0F172A]">$4,291.56</p>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-gradient-to-br from-[#FFF7ED] to-[#FFEDD5] rounded-xl p-4 border border-[#FED7AA]/30">
                                <div className="flex items-center space-x-3">
                                    <div className="w-10 h-10 bg-[#FB923C] rounded-xl flex items-center justify-center flex-shrink-0 shadow-md">
                                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                            <rect x="1" y="4" width="22" height="16" rx="2" ry="2" />
                                            <line x1="1" y1="10" x2="23" y2="10" />
                                        </svg>
                                    </div>
                                    <div>
                                        <p className="text-[10px] text-[#64748B] font-medium mb-0.5">Instant payout available</p>
                                        <p className="text-xl font-bold text-[#0F172A]">$1,992.12</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Progress Metrics */}
                        <div className="space-y-3">
                            <div className="relative bg-gradient-to-br from-[#EEF2FF] to-[#E0E7FF] rounded-xl p-3.5 border border-[#C7D2FE]/30 overflow-hidden">
                                <div className="relative z-10">
                                    <div className="flex justify-between items-center mb-2">
                                        <span className="text-xs font-semibold text-[#0F172A]">Processing</span>
                                        <span className="text-sm font-bold text-[#6366F1]">60%</span>
                                    </div>
                                    <div className="w-full bg-white/60 rounded-full h-2 overflow-hidden">
                                        <div className="bg-gradient-to-r from-[#6366F1] to-[#818CF8] h-2 rounded-full shadow-sm" style={{ width: '60%' }}></div>
                                    </div>
                                </div>
                                <span className="absolute bottom-2.5 right-3 bg-[#6366F1] text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-sm">+2.8%</span>
                            </div>

                            <div className="relative bg-gradient-to-br from-[#FFF7ED] to-[#FFEDD5] rounded-xl p-3.5 border border-[#FED7AA]/30 overflow-hidden">
                                <div className="relative z-10">
                                    <div className="flex justify-between items-center mb-2">
                                        <span className="text-xs font-semibold text-[#0F172A]">Pending</span>
                                        <span className="text-sm font-bold text-[#FB923C]">40%</span>
                                    </div>
                                    <div className="w-full bg-white/60 rounded-full h-2 overflow-hidden">
                                        <div className="bg-gradient-to-r from-[#FB923C] to-[#FDBA74] h-2 rounded-full shadow-sm" style={{ width: '40%' }}></div>
                                    </div>
                                </div>
                                <span className="absolute bottom-2.5 right-3 bg-[#FB923C] text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-sm">+1.2%</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
