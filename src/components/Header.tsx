"use client";

import { Search, Bell, Settings, FileText, Users, Briefcase, Calendar } from "lucide-react";

export default function Header() {
    return (
        <header className="bg-white border-b border-[#E2E8F0] px-6 py-3.5 shadow-sm">
            <div className="flex items-center justify-between max-w-[1600px] mx-auto">
                {/* Logo & Brand */}
                <div className="flex items-center space-x-8">
                    <div className="flex items-center space-x-2.5">
                        <div className="w-7 h-7 bg-gradient-to-br from-[#6366F1] to-[#8B5CF6] rounded-lg flex items-center justify-center shadow-sm">
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-white">
                                <path d="M8 2L3 6L8 10L13 6L8 2Z" fill="currentColor" opacity="0.9" />
                                <path d="M3 10L8 14L13 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                            </svg>
                        </div>
                        <span className="font-bold text-[17px] text-[#0F172A] tracking-tight">elixirfactory</span>
                    </div>

                    {/* Navigation */}
                    <nav className="flex items-center space-x-1.5">
                        <button className="flex items-center space-x-2 px-4 py-1.5 bg-[#6366F1] text-white rounded-full hover:bg-[#5558E3] transition-all shadow-sm hover:shadow-md text-sm font-medium">
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-white">
                                <path d="M2 8L8 2L14 8M3 7V14H6V11H10V14H13V7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                            </svg>
                            <span>Home</span>
                        </button>
                        {[
                            { icon: FileText, size: 18 },
                            { icon: Settings, size: 18 },
                            { icon: Briefcase, size: 18 },
                            { icon: Users, size: 18 },
                            { icon: Calendar, size: 18 },
                        ].map((item, index) => (
                            <button key={index} className="p-2 text-[#64748B] hover:text-[#0F172A] hover:bg-[#F1F5F9] rounded-lg transition-colors">
                                <item.icon size={item.size} strokeWidth={1.8} />
                            </button>
                        ))}
                    </nav>
                </div>

                {/* Right Section */}
                <div className="flex items-center space-x-3">
                    {/* Search */}
                    <button className="p-2 text-[#64748B] hover:text-[#0F172A] hover:bg-[#F1F5F9] rounded-lg transition-colors">
                        <Search size={18} strokeWidth={1.8} />
                    </button>

                    {/* Notifications */}
                    <button className="p-2 text-[#64748B] hover:text-[#0F172A] hover:bg-[#F1F5F9] rounded-lg transition-colors relative">
                        <Bell size={18} strokeWidth={1.8} />
                        <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-[#EF4444] rounded-full ring-2 ring-white"></span>
                    </button>

                    {/* User Profile */}
                    <div className="flex items-center space-x-2.5 ml-2 pl-3 border-l border-[#E2E8F0]">
                        <div className="w-8 h-8 bg-gradient-to-br from-[#A78BFA] to-[#EC4899] rounded-full flex items-center justify-center shadow-sm">
                            <span className="text-white font-semibold text-xs">AW</span>
                        </div>
                        <div>
                            <p className="text-sm font-semibold text-[#0F172A] leading-tight">Alex Williamson</p>
                            <p className="text-[10px] text-[#64748B] leading-tight">alexw@email.com</p>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
}
