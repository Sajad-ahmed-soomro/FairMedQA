"use client"
import React, { useState } from 'react';
import { MessageSquare, BarChart3, Settings, Menu, X } from 'lucide-react';
import ChatPage from "./ChatPage/page";
import SettingPage from './SettingPage/page';
import AdminPage from './AdminPage/page';

export default function App() {
  const [currentPage, setCurrentPage] = useState('chat');
  const [stats, setStats] = useState({ total: 24, avgLatency: 842 });
  const [chatMessages, setChatMessages] = useState([]);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'chat', label: 'Chat', icon: MessageSquare },
    { id: 'admin', label: 'Dashboard', icon: BarChart3 },
    { id: 'settings', label: 'Settings', icon: Settings }
  ];

  function handleNavClick(id) {
    setCurrentPage(id);
    setMobileMenuOpen(false); // close mobile menu on selection
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col md:flex-row">
      {/* Mobile Menu Button */}
      <div className="md:hidden flex justify-between items-center p-4 bg-white border-b border-gray-200">
        <h1 className="text-xl font-bold text-blue-600">FairMedQA</h1>
        <button onClick={() => setMobileMenuOpen(prev => !prev)}>
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Sidebar */}
      <aside className={`bg-white border-r border-gray-200 flex flex-col w-64 transition-transform duration-300
  md:translate-x-0 fixed md:static top-0 left-0 h-full z-20
  ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="p-6 border-b border-gray-200 hidden md:block">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            FairMedQA
          </h1>
          <p className="text-xs text-gray-500 mt-1">Evidence-Based Medicine</p>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          {navItems.map(item => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNavClick(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                currentPage === item.id
                  ? 'bg-blue-50 text-blue-700 font-medium shadow-sm'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <item.icon className="w-5 h-5" />
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-gray-200 hidden md:block">
          <div className="bg-gradient-to-br from-blue-50 to-purple-50 p-4 rounded-xl border border-blue-100">
            <h4 className="text-sm font-semibold text-gray-900 mb-1">Need Help?</h4>
            <p className="text-xs text-gray-600 mb-2">
              Check our documentation for guidance on using FairMedQA effectively.
            </p>
            <button className="text-xs text-blue-600 font-medium hover:text-blue-700">
              View Docs →
            </button>
          </div>
        </div>
      </aside>

      {/* Overlay for mobile menu */}
      {mobileMenuOpen && <div className="fixed inset-0 bg-black bg-opacity-20 z-10 md:hidden" onClick={() => setMobileMenuOpen(false)}></div>}

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden relative">
        <div className="flex-1 overflow-auto relative">
          <div className={`${currentPage === 'chat' ? 'block' : 'hidden'} absolute inset-0`}>
            <ChatPage
              messages={chatMessages}
              setMessages={setChatMessages}
              onDataUpdate={setStats}
            />
          </div>
          <div className={`${currentPage === 'admin' ? 'block' : 'hidden'} absolute inset-0`}>
            <AdminPage stats={stats}  setStats={setStats}  currentPage={currentPage} />
          </div>
          <div className={`${currentPage === 'settings' ? 'block' : 'hidden'} absolute inset-0`}>
            <SettingPage />
          </div>
        </div>
      </main>
    </div>
  );
}
