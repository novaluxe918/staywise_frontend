import React from 'react';
import { Outlet } from 'react-router-dom';
import SidebarAdmin from '../../../components/admin/SidebarAdmin';
import HeaderAdmin from '../../../components/admin/HeaderAdmin';
import ChatWidget from '../../owner/chat/ChatWidget';

function LayoutAdmin() {
  return (
    <div className="relative min-h-screen bg-[#f3f7f5] text-slate-800 overflow-x-hidden selection:bg-emerald-100 selection:text-emerald-900">
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div className="absolute -top-32 left-1/4 h-[460px] w-[460px] rounded-full bg-teal-400/15 blur-[120px]" />
        <div className="absolute top-1/3 -right-24 h-[420px] w-[420px] rounded-full bg-emerald-300/20 blur-[110px]" />
        <div className="absolute -bottom-32 left-72 h-[360px] w-[360px] rounded-full bg-green-300/15 blur-[110px]" />
      </div>

      {/* Lưới kỹ thuật siêu mảnh */}
      <div className="pointer-events-none fixed inset-0 z-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:48px_48px] opacity-35 [mask-image:linear-gradient(to_bottom,#000_25%,transparent_85%)]" />

      <SidebarAdmin />
      <HeaderAdmin />

      <main className="relative z-10 min-h-screen pl-72 pt-[74px]">
        <div className="mx-auto max-w-7xl p-6 md:p-8">
          <Outlet />
        </div>
      </main>
              <ChatWidget />
    </div>
  );
}

export default LayoutAdmin;