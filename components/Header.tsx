
import React from 'react';

interface HeaderProps {
  isAdmin: boolean;
  onToggleAdmin: () => void;
  onChangePasswordRequest?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ isAdmin, onToggleAdmin, onChangePasswordRequest }) => {
  return (
    <header className="mb-8 text-center border-b-2 border-blue-900 pb-6 relative">
      <div className="absolute right-0 top-0 flex flex-col md:flex-row items-end md:items-center gap-2">
        {isAdmin && (
          <button 
            onClick={onChangePasswordRequest}
            className="flex items-center gap-2 px-4 py-2 rounded-full border border-gray-300 bg-white text-gray-600 text-sm font-bold hover:bg-gray-50 transition-all shadow-sm"
          >
            🔒 修改密碼
          </button>
        )}
        <button 
          onClick={onToggleAdmin}
          className={`flex items-center gap-2 px-4 py-2 rounded-full border text-sm font-bold transition-all shadow-sm ${
            isAdmin 
            ? 'bg-red-50 text-red-700 border-red-200 hover:bg-red-100' 
            : 'bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200'
          }`}
        >
          <div className={`w-3 h-3 rounded-full ${isAdmin ? 'bg-red-500 animate-pulse' : 'bg-slate-400'}`}></div>
          {isAdmin ? '登出管理者' : '管理者登入'}
        </button>
      </div>
      
      <h1 className="text-3xl font-bold text-blue-900 mb-2 mt-20 md:mt-0">
        高雄市岡山區嘉興國民小學115學年度學校總體課程計畫
      </h1>
      <div className="flex flex-col md:flex-row justify-between items-center text-gray-600 max-w-4xl mx-auto mt-4 px-4 gap-2">
        <div className="bg-white px-4 py-1 border rounded shadow-sm w-full md:w-auto">
          備查文號：115 年 8 月 20 日
        </div>
        <div className="bg-white px-4 py-1 border rounded shadow-sm w-full md:w-auto">
          高市教小字第 115001123456 號
        </div>
      </div>
    </header>
  );
};