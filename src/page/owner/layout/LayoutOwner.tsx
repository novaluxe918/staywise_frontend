import React from 'react';
import { Outlet } from 'react-router-dom';
import OwnerSidebar from '../../../components/owner/OwnerSidebar';
import HeaderOwner from '../../../components/owner/HeaderOwner';
import ChatWidget from '../chat/ChatWidget';

function LayoutOwner() {
  return (
    <div className="relative min-h-screen bg-[#f4f7f6] text-slate-800 overflow-x-hidden selection:bg-emerald-100 selection:text-emerald-900">
      {/* Hiệu ứng ánh sáng ngọc bích & xanh bạc hà dịu nhẹ */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div className="absolute -top-32 left-1/4 h-[450px] w-[450px] rounded-full bg-emerald-400/15 blur-[120px]" />
        <div className="absolute top-1/3 -right-24 h-[400px] w-[400px] rounded-full bg-teal-300/20 blur-[110px]" />
      </div>

      <OwnerSidebar />
      <HeaderOwner />

      <main className="relative z-10 min-h-screen pl-72 pt-16">
        <div className="mx-auto max-w-7xl p-6 md:p-8">
          <Outlet />
        </div>
      </main>
   
    </div>
  );
}

export default LayoutOwner;