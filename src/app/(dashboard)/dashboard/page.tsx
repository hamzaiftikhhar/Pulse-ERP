"use client";

import {
    Plus,
    Search,
    Filter,
    MoreHorizontal,
    Calendar,
    User as UserIcon,
    Circle
} from "lucide-react";

const tasks = [
    { id: 1, title: "Setup Project Foundation", status: "Done", priority: "High", team: "Engineering" },
    { id: 2, title: "Design Database Schema", status: "In Progress", priority: "Medium", team: "Engineering" },
    { id: 3, title: "Integrate Google OAuth", status: "Todo", priority: "High", team: "Security" },
    { id: 4, title: "Configure Stripe Webhooks", status: "Backlog", priority: "Low", team: "Payments" },
];

export default function DashboardPage() {
    return (
        <div className="space-y-8">
            <header className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Project Overview</h1>
                    <p className="text-slate-500 mt-1">Welcome back! Here is what's happening today.</p>
                </div>
                <button className="flex items-center space-x-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg transition-colors font-medium shadow-sm">
                    <Plus size={20} />
                    <span>Add Task</span>
                </button>
            </header>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                    { label: "Active Projects", value: "12", color: "blue" },
                    { label: "Tasks Completed", value: "128", color: "green" },
                    { label: "Team Members", value: "8", color: "purple" },
                    { label: "Pending Invoices", value: "3", color: "orange" },
                ].map((stat) => (
                    <div key={stat.label} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                        <p className="text-sm font-medium text-slate-500">{stat.label}</p>
                        <p className="text-2xl font-bold mt-2 text-slate-900">{stat.value}</p>
                    </div>
                ))}
            </div>

            {/* Task List (Notion Style) */}
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="p-4 border-b flex justify-between items-center bg-slate-50/50">
                    <div className="flex items-center space-x-4">
                        <span className="text-sm font-semibold text-slate-700">Team Board</span>
                        <div className="flex items-center text-xs text-slate-400 bg-white border px-2 py-0.5 rounded">
                            <Filter size={14} className="mr-1" />
                            Filter
                        </div>
                        <div className="flex items-center text-xs text-slate-400 bg-white border px-2 py-0.5 rounded">
                            <Search size={14} className="mr-1" />
                            Search
                        </div>
                    </div>
                    <button className="text-slate-400 hover:text-slate-600">
                        <MoreHorizontal size={20} />
                    </button>
                </div>
                <div className="divide-y divide-slate-100">
                    {tasks.map((task) => (
                        <div key={task.id} className="p-4 hover:bg-slate-50 transition-colors flex items-center group">
                            <div className="mr-4">
                                <Circle size={18} className="text-slate-300 group-hover:text-indigo-500 transition-colors cursor-pointer" />
                            </div>
                            <div className="flex-1">
                                <h3 className="text-sm font-medium text-slate-800">{task.title}</h3>
                                <div className="flex items-center space-x-3 mt-1">
                                    <span className="flex items-center text-xs text-slate-400">
                                        <Calendar size={12} className="mr-1" />
                                        Today
                                    </span>
                                    <span className="flex items-center text-xs text-slate-400">
                                        <UserIcon size={12} className="mr-1" />
                                        {task.team}
                                    </span>
                                    <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-semibold uppercase tracking-wider
                    ${task.status === 'Done' ? 'bg-green-100 text-green-700' :
                                            task.status === 'In Progress' ? 'bg-blue-100 text-blue-700' :
                                                'bg-slate-100 text-slate-600'}
                  `}>
                                        {task.status}
                                    </span>
                                </div>
                            </div>
                            <div className="flex items-center space-x-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                <button className="p-1 hover:bg-slate-200 rounded text-slate-400">
                                    <MoreHorizontal size={16} />
                                </button>
                            </div>
                        </div>
                    ))}
                    <button className="w-full p-4 text-sm text-slate-400 hover:text-indigo-600 flex items-center space-x-2 transition-colors">
                        <Plus size={16} />
                        <span>New Task</span>
                    </button>
                </div>
            </div>
        </div>
    );
}
