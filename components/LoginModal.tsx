
import React, { useState } from 'react';

interface LoginModalProps {
  correctPassword: string;
  onLogin: (success: boolean) => void;
  onClose: () => void;
}

export const LoginModal: React.FC<LoginModalProps> = ({ correctPassword, onLogin, onClose }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // 帳號固定為 admin，密碼由父組件傳入
    if (username === 'admin' && password === correctPassword) {
      onLogin(true);
      setError('');
    } else {
      setError('帳號或密碼錯誤');
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-[100] p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-sm overflow-hidden border border-gray-200 animate-in fade-in zoom-in duration-200">
        <div className="bg-indigo-900 p-6 text-white text-center">
          <h2 className="text-2xl font-bold">管理者登入</h2>
          <p className="text-indigo-200 text-sm mt-1">請輸入憑證以啟用管理功能</p>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {error && (
            <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm font-medium border border-red-100 text-center">
              {error}
            </div>
          )}
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1">管理帳號</label>
            <input
              autoFocus
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
              placeholder="預設帳號: admin"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1">登入密碼</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
              placeholder="請輸入密碼"
              required
            />
          </div>
          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-bold transition-colors"
            >
              取消
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2 bg-indigo-900 text-white rounded-lg hover:bg-indigo-800 font-bold shadow-lg transition-all"
            >
              登入
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
