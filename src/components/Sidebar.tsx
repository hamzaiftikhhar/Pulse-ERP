"use client";

import Link from "next/link";
import {
    LayoutDashboard,
    FileText,
    Bell,
    Wallet,
    Settings,
    User
} from "lucide-react";

const menuItems = [
    { icon: LayoutDashboard, href: "/dashboard" },
    { icon: Wallet, href: "/billing" },
    { icon: FileText, href: "/invoices" },
    { icon: Bell, href: "/notifications" },
    { icon: User, href: "/profile" },
    { icon: Settings, href: "/settings" },
];

export default function Sidebar() {
    return (
        <div className="w-20 h-screen bg-gradient-to-br from-violet-600 via-purple-600 to-indigo-700 flex flex-col items-center py-8 relative overflow-hidden">
            {/* Decorative gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-white/10 to-transparent pointer-events-none" />

            {/* Logo */}
            <div className="mb-12 relative z-10">
                <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center border border-white/30 shadow-lg">
                    <div className="w-6 h-6 bg-gradient-to-br from-white to-purple-100 rounded-lg" />
                </div>
            </div>

            {/* Navigation Icons */}
            <nav className="flex-1 flex flex-col space-y-6 relative z-10">
                {menuItems.map((item, index) => (
                    <Link
                        key={index}
                        href={item.href}
                        className="group relative"
                    >
                        <div className="w-12 h-12 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center transition-all duration-300 hover:bg-white/25 hover:scale-110 hover:shadow-xl">
                            <item.icon size={20} className="text-white" />
                        </div>
                        {/* Active indicator */}
                        {index === 0 && (
                            <div className="absolute -right-6 top-1/2 -translate-y-1/2 w-1 h-8 bg-white rounded-full shadow-lg" />
                        )}
                    </Link>
                ))}
            </nav>

            {/* Bottom decorative element */}
            <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
        </div>
    );
}
