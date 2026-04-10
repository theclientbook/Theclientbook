import { motion } from "framer-motion";

export function MockupPhone() {
  return (
    <div className="relative mx-auto w-[280px] h-[580px] sm:w-[320px] sm:h-[650px] bg-white rounded-[40px] border-[8px] border-gray-100 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.15)] overflow-hidden">
      {/* Notch */}
      <div className="absolute top-0 inset-x-0 h-6 bg-gray-100 rounded-b-3xl w-40 mx-auto z-20"></div>
      
      {/* Screen Content - CRM View */}
      <div className="w-full h-full bg-[#F7F6F4] relative z-10 flex flex-col text-[#4A4A4A]">
        {/* App Header */}
        <div className="pt-12 pb-4 px-6 bg-white border-b border-gray-100 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full bg-[#C2A3A3] flex items-center justify-center text-white font-medium text-sm shadow-sm">
              SJ
            </div>
            <div>
              <h3 className="font-semibold text-sm">Sarah Jenkins</h3>
              <p className="text-[10px] text-gray-400">Last visit: 2 days ago</p>
            </div>
          </div>
          <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center cursor-pointer">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-400"><circle cx="12" cy="12" r="1"></circle><circle cx="19" cy="12" r="1"></circle><circle cx="5" cy="12" r="1"></circle></svg>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          
          {/* Action Row */}
          <div className="grid grid-cols-3 gap-2">
            <div className="bg-white rounded-xl p-3 flex flex-col items-center justify-center gap-1 shadow-sm">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#C2A3A3" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><line x1="10" y1="9" x2="8" y2="9"></line></svg>
              <span className="text-[10px] font-medium mt-1">Notes</span>
            </div>
            <div className="bg-white rounded-xl p-3 flex flex-col items-center justify-center gap-1 shadow-sm border border-[#C2A3A3]/20">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#C2A3A3" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline></svg>
              <span className="text-[10px] font-medium mt-1 text-[#C2A3A3]">Photos</span>
            </div>
            <div className="bg-white rounded-xl p-3 flex flex-col items-center justify-center gap-1 shadow-sm">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#C2A3A3" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20h9"></path><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path></svg>
              <span className="text-[10px] font-medium mt-1">Forms</span>
            </div>
          </div>

          {/* Photos Grid */}
          <div className="bg-white rounded-2xl p-4 shadow-sm">
            <div className="flex justify-between items-center mb-3">
              <h4 className="font-semibold text-xs">Recent Photos</h4>
              <span className="text-[10px] text-[#C2A3A3] font-medium">View all</span>
            </div>
            <div className="flex gap-2">
              <div className="w-1/2 aspect-square rounded-lg bg-gray-100 overflow-hidden relative">
                <img src="/images/hero-lifestyle.png" alt="Before" className="w-full h-full object-cover" />
                <div className="absolute bottom-1 left-1 bg-black/40 backdrop-blur-md text-white text-[8px] px-1.5 py-0.5 rounded">Before</div>
              </div>
              <div className="w-1/2 aspect-square rounded-lg bg-gray-100 overflow-hidden relative">
                <img src="/images/hero-lifestyle.png" alt="After" className="w-full h-full object-cover" />
                <div className="absolute bottom-1 left-1 bg-[#C2A3A3]/80 backdrop-blur-md text-white text-[8px] px-1.5 py-0.5 rounded">After</div>
              </div>
            </div>
          </div>

          {/* Notes Preview */}
          <div className="bg-white rounded-2xl p-4 shadow-sm">
            <h4 className="font-semibold text-xs mb-2">Latest Treatment Note</h4>
            <p className="text-[11px] text-gray-500 leading-relaxed">
              Client presented with mild congestion on jawline. Proceeded with gentle enzyme peel and extractions. Used soothing mask post-treatment. Client reported no discomfort.
            </p>
            <div className="mt-3 flex items-center justify-between">
              <span className="text-[9px] text-gray-400">Oct 12, 2025 • Microneedling</span>
            </div>
          </div>

        </div>

        {/* Bottom Tab Bar */}
        <div className="bg-white border-t border-gray-100 px-6 py-4 flex justify-between items-center">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#C2A3A3" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#d1d5db" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>
          <div className="w-10 h-10 rounded-full bg-[#C2A3A3] text-white flex items-center justify-center -mt-8 shadow-lg">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
          </div>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#d1d5db" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#d1d5db" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>
        </div>
      </div>
    </div>
  );
}
