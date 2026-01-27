import React, { useState } from "react";
import { Link } from "react-router-dom";
import 'boxicons/css/boxicons.min.css';

const Dashboard = () => {
    const [isSidebarOpen, setSidebarOpen] = useState(false);
    const fields = [
        {
            title: "Astronomy",
            link: "/astronomy",
            icon: "bx bx-moon",
            phrase: "Reach for the Stars!",
            description: "Explore the universe's wonders and expand your horizons with DreamFields' Astronomy module.",
        },
        {
            title: "Psychology",
            link: "/psychology",
            icon: "bx bx-brain",
            phrase: "Unlock the Secrets!",
            description: "Delve into the fascinating world of Psychology and gain insights into human behavior.",
        },
        {
            title: "Robotics",
            link: "/robotics",
            icon: "bx bx-cog",
            phrase: "Build the Future!",
            description: "Step into the exciting realm of Robotics! Learn how to design, build, and program robots.",
        },
        {
            title: "Environmental Science",
            link: "/environmental-science",
            icon: "bx bx-leaf",
            phrase: "Protect Our Planet!",
            description: "Join DreamFields' Environmental Science module and become an advocate for our planet.",
        },
        {
            title: "Creative Writing",
            link: "/creative-writing",
            icon: "bx bx-pencil",
            phrase: "Let Your Imagination Soar!",
            description: "Unleash your creativity with DreamFields' Creative Writing module! Explore various genres.",
        },
        {
            title: "AI & ML",
            link: "/artificial-intelligence",
            icon: "bx bx-chip",
            phrase: "Shape Tomorrow!",
            description: "Dive into the world of Artificial Intelligence with DreamFields! Understand AI principles.",
        },
    ];

    return (
        <div className="flex h-screen bg-background overflow-hidden relative font-sans">

            {/* Left Sidebar - Desktop */}
            <aside className={`hidden lg:flex flex-col w-64 m-4 rounded-3xl card-glass border-white/40 shadow-xl z-20 transition-all duration-300`}>
                <div className="p-6 flex items-center justify-center border-b border-gray-100/20">
                    <h1 className="font-heading text-3xl text-primary tracking-wider">DreamFields</h1>
                </div>

                <nav className="flex-1 overflow-y-auto py-6 px-4 space-y-2">
                    {[
                        { name: "Dashboard", icon: "bx-grid-alt", path: "/dashboard", active: true },
                        { name: "My Courses", icon: "bx-book-open", path: "/courses", active: false },
                        { name: "Quizzes", icon: "bx-brain", path: "/quiz", active: false },
                        { name: "Leaderboard", icon: "bx-trophy", path: "#", active: false },
                        { name: "Settings", icon: "bx-cog", path: "#", active: false }
                    ].map((item, index) => (
                        <Link key={index} to={item.path} className={`flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 group ${item.active ? 'bg-primary text-white shadow-lg shadow-primary/30' : 'text-gray-500 hover:bg-white/50 hover:text-primary'}`}>
                            <i className={`bx ${item.icon} text-xl ${item.active ? 'text-white' : 'text-gray-400 group-hover:text-primary'}`}></i>
                            <span className="font-bold">{item.name}</span>
                        </Link>
                    ))}
                </nav>

                <div className="p-6 border-t border-gray-100/20">
                    <div className="bg-gradient-to-br from-secondary to-orange-300 rounded-2xl p-4 text-center shadow-lg transform hover:scale-105 transition-transform cursor-pointer">
                        <i className="bx bxs-crown text-3xl text-white mb-2"></i>
                        <h6 className="text-white font-bold">Go Premium</h6>
                        <p className="text-white/80 text-xs">Unlock all adventures!</p>
                    </div>
                </div>
            </aside>

            {/* Mobile Sidebar Overlay */}
            {isSidebarOpen && (
                <div className="fixed inset-0 bg-black/50 z-50 lg:hidden" onClick={() => setSidebarOpen(false)}>
                    <div className="bg-white w-64 h-full p-4 flex flex-col" onClick={(e) => e.stopPropagation()}>
                        <div className="flex justify-between items-center mb-8">
                            <h2 className="font-heading text-2xl text-primary">DreamFields</h2>
                            <button onClick={() => setSidebarOpen(false)}><i className="bx bx-x text-2xl"></i></button>
                        </div>
                        <nav className="space-y-4">
                            {/* Mobile Nav Items */}
                            <Link to="/dashboard" className="block text-lg font-bold text-gray-700">Dashboard</Link>
                            <Link to="/courses" className="block text-lg font-bold text-gray-700">My Courses</Link>
                            <Link to="/quiz" className="block text-lg font-bold text-gray-700">Quizzes</Link>
                        </nav>
                    </div>
                </div>
            )}

            {/* Main Content (Middle Column) */}
            <main className="flex-1 flex flex-col h-full overflow-hidden relative">
                <div className="flex-1 overflow-y-auto p-4 lg:p-8 scroll-smooth no-scrollbar">

                    {/* Header */}
                    <header className="flex justify-between items-center mb-8">
                        <div className="lg:hidden">
                            <button onClick={() => setSidebarOpen(true)} className="text-2xl text-primary"><i className="bx bx-menu"></i></button>
                        </div>
                        <div className="flex flex-col">
                            <h2 className="font-heading text-3xl md:text-4xl text-gray-800">
                                Welcome back, <span className="text-primary">Arjun!</span>
                            </h2>
                            <p className="text-gray-500 font-sans text-sm md:text-base">Ready to explore new horizons today?</p>
                        </div>
                        {/* Desktop Notification Bell */}
                        <div className="hidden md:flex items-center space-x-4">
                            <div className="bg-white/60 p-2 rounded-xl border border-white hover:bg-white transition-colors cursor-pointer text-gray-400 hover:text-primary">
                                <i className="bx bx-bell text-2xl"></i>
                            </div>
                        </div>
                    </header>

                    {/* Quiz Hero Section - Replaces Search */}
                    <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-3xl p-8 md:p-10 mb-10 text-white shadow-xl shadow-indigo-500/30 relative overflow-hidden group hover:shadow-2xl transition-all duration-300">
                        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
                            <div className="text-left md:max-w-lg">
                                <div className="inline-block px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-xs font-bold mb-3 border border-white/30">
                                    ✨ Recommended for you
                                </div>
                                <h3 className="font-heading text-3xl md:text-5xl mb-4 leading-tight">Discover Your True Passion</h3>
                                <p className="opacity-90 text-lg mb-6 text-indigo-100">
                                    Not sure where to start? Take our interactive AI-powered quiz to find the perfect field for you.
                                </p>
                                <Link to="/quiz" className="inline-flex items-center space-x-2 bg-white text-indigo-600 font-bold py-3 px-8 rounded-xl hover:bg-indigo-50 transition-colors shadow-lg transform hover:-translate-y-1">
                                    <span>Take the Quiz</span>
                                    <i className="bx bx-right-arrow-alt text-xl"></i>
                                </Link>
                            </div>
                            {/* Visual Icon/Illustration */}
                            <div className="transform group-hover:scale-110 transition-transform duration-500">
                                <div className="w-32 h-32 md:w-48 md:h-48 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center border border-white/20 relative">
                                    <div className="absolute inset-0 bg-indigo-500/30 blur-xl rounded-full animate-pulse"></div>
                                    <i className="bx bx-brain text-6xl md:text-8xl text-white drop-shadow-lg relative z-10"></i>
                                </div>
                            </div>
                        </div>

                        {/* Decorative Background Elements */}
                        <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-purple-500/30 rounded-full blur-3xl group-hover:scale-125 transition-transform duration-700"></div>
                        <div className="absolute -left-20 -top-20 w-60 h-60 bg-blue-500/30 rounded-full blur-3xl"></div>
                        <div className="absolute inset-0 bg-pattern opacity-10"></div>
                    </div>

                    {/* Fields Grid */}
                    <div className="mb-10">
                        <h4 className="font-heading text-2xl text-gray-700 mb-6 flex items-center">
                            <i className="bx bxs-compass text-secondary mr-2"></i> Explore Fields
                        </h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                            {fields.map((field, index) => (
                                <Link key={index} to={field.link} className="card-glass p-0 group hover:-translate-y-2 transition-all duration-300 border border-white/40 shadow-sm hover:shadow-xl rounded-3xl overflow-hidden block h-full flex flex-col">
                                    <div className="p-6 flex-grow">
                                        <div className="flex justify-between items-start mb-4">
                                            <div className="p-3 bg-primary/5 rounded-2xl group-hover:bg-primary text-primary group-hover:text-white transition-colors duration-300">
                                                <i className={`${field.icon} text-3xl`}></i>
                                            </div>
                                            {(index === 0 || index === 2) && <span className="bg-green-100 text-green-600 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">New</span>}
                                        </div>
                                        <h5 className="font-heading text-xl text-gray-800 mb-2 group-hover:text-primary transition-colors">{field.title}</h5>
                                        <p className="text-gray-500 text-sm line-clamp-3 mb-4">{field.description}</p>
                                    </div>
                                    <div className="px-6 py-4 bg-gray-50/50 border-t border-gray-100 mt-auto flex items-center justify-between group-hover:bg-primary/5 transition-colors">
                                        <span className="text-sm font-bold text-gray-400 group-hover:text-primary">Start Journey</span>
                                        <i className="bx bx-right-arrow-alt text-xl text-gray-400 group-hover:translate-x-1 transition-transform group-hover:text-primary"></i>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>

                    {/* Daily Quests (Formerly Activities) */}
                    <div className="mb-8">
                        <h4 className="font-heading text-2xl text-gray-700 mb-6 flex items-center">
                            <i className="bx bxs-zap text-yellow-400 mr-2"></i> Daily Quests
                        </h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
                            {[
                                { title: "Quick Quiz", desc: "Test your space knowledge", icon: "bx-bulb", xp: "50 XP", color: "from-blue-400 to-blue-600" },
                                { title: "Read Article", desc: "The future of AI", icon: "bx-book-reader", xp: "30 XP", color: "from-purple-400 to-purple-600" },
                                { title: "Creative", desc: "Write a short story", icon: "bx-pencil", xp: "100 XP", color: "from-pink-400 to-pink-600" },
                                { title: "Reflection", desc: "Update your journal", icon: "bx-edit", xp: "20 XP", color: "from-green-400 to-green-600" },
                            ].map((quest, i) => (
                                <div key={i} className="rounded-3xl p-[2px] bg-gradient-to-br hover:scale-105 transition-transform cursor-pointer shadow-md hover:shadow-lg relative group"
                                    style={{ background: `linear-gradient(to bottom right, var(--tw-gradient-stops))` }} // Fallback if direct class fails, but using direct classes below
                                >
                                    {/* Tailwind limitations with dynamic class names often require safelisting or full mapping. 
                                For simplicity in this direct edit, I'll use inline styles or specific color classes if needed.
                                Using a fixed style for the border gradient wrapper for now. 
                            */}
                                    <div className={`absolute inset-0 bg-gradient-to-br ${quest.color} rounded-3xl opacity-100 z-0`}></div>
                                    <div className="bg-white rounded-[22px] p-5 h-full flex flex-col items-center text-center relative z-10 overflow-hidden">
                                        <div className={`absolute top-0 right-0 bg-gradient-to-bl ${quest.color} text-white text-[10px] font-bold px-3 py-1 rounded-bl-xl shadow-sm`}>
                                            +{quest.xp}
                                        </div>
                                        <div className={`w-12 h-12 rounded-full mb-3 flex items-center justify-center bg-gray-50 group-hover:bg-gray-100 transition-colors`}>
                                            <i className={`bx ${quest.icon} text-2xl bg-clip-text text-transparent bg-gradient-to-br ${quest.color}`}></i>
                                        </div>
                                        <h5 className="font-bold text-gray-800 mb-1">{quest.title}</h5>
                                        <p className="text-xs text-gray-500">{quest.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                </div>
            </main>

            {/* Right Sidebar - Gamification Stats */}
            <aside className="hidden 2xl:flex flex-col w-80 m-4 ml-0 rounded-3xl card-glass border-white/40 shadow-xl overflow-hidden">
                <div className="p-8 flex flex-col items-center bg-gradient-to-b from-primary/10 to-transparent">
                    {/* Avatar */}
                    <div className="w-24 h-24 rounded-full p-1 bg-gradient-to-tr from-secondary to-primary mb-4 shadow-lg relative">
                        <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Arjun" alt="Avatar" className="w-full h-full rounded-full bg-white" />
                        <div className="absolute bottom-0 right-0 bg-green-400 w-6 h-6 rounded-full border-4 border-white"></div>
                    </div>
                    <h3 className="font-heading text-2xl text-gray-800">Arjun Sharma</h3>
                    <p className="text-primary font-bold bg-primary/10 px-3 py-1 rounded-full text-sm mt-1">Level 5 Explorer</p>
                </div>

                <div className="px-6 py-4 flex-1 overflow-y-auto space-y-8">
                    {/* XP Progress */}
                    <div>
                        <div className="flex justify-between text-sm font-bold text-gray-600 mb-2">
                            <span>XP Progress</span>
                            <span className="text-secondary">850 / 1000</span>
                        </div>
                        <div className="w-full bg-gray-100 rounded-full h-3 overflow-hidden">
                            <div className="bg-gradient-to-r from-secondary to-orange-400 h-3 rounded-full w-[85%] shadow-sm relative">
                                <div className="absolute inset-0 bg-white/30 animate-pulse"></div>
                            </div>
                        </div>
                    </div>

                    {/* Achievements */}
                    <div>
                        <h4 className="font-bold text-gray-700 mb-4">Achievements</h4>
                        <div className="grid grid-cols-4 gap-2">
                            {[1, 2, 3, 4, 5, 6, 7, 8].map((_, i) => (
                                <div key={i} className={`aspect-square rounded-2xl bg-gray-50 border border-gray-100 flex items-center justify-center text-xl hover:scale-110 hover:shadow-md transition-all cursor-help ${i > 3 ? 'opacity-30 grayscale' : ''}`} title={i > 3 ? "Locked" : "Unlocked"}>
                                    {i === 0 ? '🚀' : i === 1 ? '⭐' : i === 2 ? '🎨' : i === 3 ? '🧠' : '🔒'}
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Recent Activity */}
                    <div>
                        <h4 className="font-bold text-gray-700 mb-4">Recent Activity</h4>
                        <div className="space-y-4">
                            {[
                                { text: "Completed Astronomy Quiz", time: "2h ago", icon: "bx-check-circle", color: "text-green-500" },
                                { text: "Started Robotics Course", time: "1d ago", icon: "bx-play-circle", color: "text-blue-500" },
                                { text: "Earned 'Star Gazer' Badge", time: "2d ago", icon: "bx-trophy", color: "text-yellow-500" },
                            ].map((act, i) => (
                                <div key={i} className="flex items-start p-3 hover:bg-white rounded-xl transition-colors">
                                    <div className="mt-1 mr-3 bg-white p-1 rounded-full shadow-sm">
                                        <i className={`bx ${act.icon} ${act.color} text-xl`}></i>
                                    </div>
                                    <div>
                                        <p className="text-sm font-bold text-gray-700 leading-tight">{act.text}</p>
                                        <p className="text-xs text-gray-400 mt-1">{act.time}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </aside>

        </div>
    );
};

export default Dashboard;