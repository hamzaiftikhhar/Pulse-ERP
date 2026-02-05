"use client";

import Link from "next/link";
import {
    LayoutDashboard,
    CheckSquare,
    Users,
    Settings,
    CreditCard,
    LogOut,
    ChevronLeft,
    ChevronRight,
    PlusCircle,
    Search
} from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

const menuItems = [
    { icon: LayoutDashboard, label: "Dashboard", href: "/dashboard" },
    { icon: CheckSquare, label: "My Tasks", href: "/tasks" },
    { icon: Users, label: "Team", href: "/team" },
    { icon: CreditCard, label: "Billing", href: "/billing" },
    { icon: Settings, label: "Settings", href: "/settings" },
];

export default function Sidebar() {
    const [isCollapsed, setIsCollapsed] = useState(false);

    return (
        <div
            className={cn(
                "h-screen border-r bg-slate-50 transition-all duration-300 flex flex-col",
                isCollapsed ? "w-16" : "w-64"
            )}
        >
            <div className="p-4 flex items-center justify-between">
                {!isCollapsed && (
                    <span className="font-bold text-xl text-indigo-600">ERP Engine</span>
                )}
                <button
                    onClick={() => setIsCollapsed(!isCollapsed)}
                    className="p-1 hover:bg-slate-200 rounded-md transition-colors"
                >
                    {isCollapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
                </button>
            </div>

            <div className="px-3 mb-4">
                <div className={cn(
                    "flex items-center bg-white border rounded-lg px-3 py-1.5 text-slate-400 focus-within:ring-2 ring-indigo-500",
                    isCollapsed ? "justify-center px-0" : ""
                )}>
                    <Search size={18} />
                    {!isCollapsed && (
                        <input
                            type="text"
                            placeholder="Search..."
                            className="ml-2 bg-transparent outline-none text-sm w-full"
                        />
                    )}
                </div>
            </div>

            <nav className="flex-1 px-2 space-y-1">
                {menuItems.map((item) => (
                    <Link
                        key={item.label}
                        href={item.href}
                        className={cn(
                            "flex items-center p-2 rounded-lg hover:bg-slate-200 text-slate-600 transition-colors group",
                            isCollapsed ? "justify-center" : "space-x-3"
                        )}
                    >
                        <item.icon size={20} className="group-hover:text-indigo-600" />
                        {!isCollapsed && <span className="text-sm font-medium">{item.label}</span>}
                    </Link>
                ))}
            </nav>

            <div className="p-4 border-t px-2">
                <button className={cn(
                    "flex items-center w-full p-2 rounded-lg hover:bg-red-50 text-slate-600 hover:text-red-600 transition-colors",
                    isCollapsed ? "justify-center" : "space-x-3"
                )}>
                    <LogOut size={20} />
                    {!isCollapsed && <span className="text-sm font-medium">Logout</span>}
                </button>
            </div>
        </div>
    );
}
