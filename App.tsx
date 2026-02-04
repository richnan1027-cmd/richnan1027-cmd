
import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { SectionCard } from './components/SectionCard';
import { CurriculumGrid } from './components/CurriculumGrid';
import { LoginModal } from './components/LoginModal';
import { ChangePasswordModal } from './components/ChangePasswordModal';
import { DASHBOARD_SECTIONS } from './constants';
import { FileStore, FileData } from './types';

function App() {
  const [isAdmin, setIsAdmin] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showChangePasswordModal, setShowChangePasswordModal] = useState(false);
  const [adminPassword, setAdminPassword] = useState('113');
  const [fileStore, setFileStore] = useState<FileStore>({});

  // Load from localStorage on mount
  useEffect(() => {
    // Load files
    const savedFiles = localStorage.getItem('curriculum_files');
    if (savedFiles) {
      try { setFileStore(JSON.parse(savedFiles)); } catch (e) { console.error(e); }
    }
    // Load password
    const savedPass = localStorage.getItem('admin_password');
    if (savedPass) {
      setAdminPassword(savedPass);
    }
  }, []);

  // Save to localStorage when updated
  const updateFileStore = (newStore: FileStore) => {
    setFileStore(newStore);
    localStorage.setItem('curriculum_files', JSON.stringify(newStore));
  };

  const handlePasswordChange = (newPass: string) => {
    setAdminPassword(newPass);
    localStorage.setItem('admin_password', newPass);
  };

  const handleUpload = (id: string, file: FileData) => {
    updateFileStore({ ...fileStore, [id]: file });
  };

  const handleDelete = (id: string) => {
    const newStore = { ...fileStore };
    delete newStore[id];
    updateFileStore(newStore);
  };

  const handleOpen = (id: string) => {
    const file = fileStore[id];
    if (file) {
      const win = window.open();
      if (win) {
        win.document.write(`<iframe src="${file.content}" frameborder="0" style="border:0; top:0px; left:0px; bottom:0px; right:0px; width:100%; height:100%;" allowfullscreen></iframe>`);
        win.document.title = file.name;
      }
    } else {
      alert("此項目尚未上傳檔案。");
    }
  };

  const handleToggleAdmin = () => {
    if (isAdmin) {
      setIsAdmin(false);
    } else {
      setShowLoginModal(true);
    }
  };

  const handleLogin = (success: boolean) => {
    if (success) {
      setIsAdmin(true);
      setShowLoginModal(false);
    }
  };

  // 依照使用者紅線標註重新分配區塊
  const col1 = DASHBOARD_SECTIONS.filter(s => ['A', 'B', 'C', 'E'].includes(s.id));
  const col2 = DASHBOARD_SECTIONS.filter(s => ['D', 'F'].includes(s.id));
  const col3 = DASHBOARD_SECTIONS.filter(s => ['H', 'I', 'J', 'K', 'L'].includes(s.id));

  return (
    <div className="min-h-screen bg-slate-100 p-2 md:p-4">
      <div className="max-w-[1400px] mx-auto bg-white shadow-xl border border-gray-200 rounded-lg p-3 md:p-6 relative">
        
        <Header 
          isAdmin={isAdmin} 
          onToggleAdmin={handleToggleAdmin} 
          onChangePasswordRequest={() => setShowChangePasswordModal(true)}
        />

        {showLoginModal && (
          <LoginModal 
            correctPassword={adminPassword}
            onLogin={handleLogin} 
            onClose={() => setShowLoginModal(false)} 
          />
        )}

        {showChangePasswordModal && (
          <ChangePasswordModal 
            currentPassword={adminPassword}
            onPasswordChange={handlePasswordChange}
            onClose={() => setShowChangePasswordModal(false)}
          />
        )}

        <div className="mb-4 bg-yellow-100 w-fit px-16 py-1 mx-auto rounded-full border-2 border-yellow-400 font-black text-yellow-900 text-xl shadow-sm tracking-[0.8em] flex justify-center items-center">
          <span className="ml-[0.8em]">目錄</span>
        </div>

        {/* 調整為 3 欄平均分配，並縮減 gap 使畫面紮實 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-2 items-stretch">
          {/* 第一欄：A, B, C, E */}
          <div className="flex flex-col gap-2">
            {col1.map(section => (
              <SectionCard 
                key={section.id} 
                section={section} 
                isAdmin={isAdmin}
                fileStore={fileStore}
                onUpload={handleUpload}
                onDelete={handleDelete}
                onOpen={handleOpen}
              />
            ))}
          </div>

          {/* 第二欄：D, F */}
          <div className="flex flex-col gap-2">
            {col2.map(section => (
              <SectionCard 
                key={section.id} 
                section={section} 
                isAdmin={isAdmin}
                fileStore={fileStore}
                onUpload={handleUpload}
                onDelete={handleDelete}
                onOpen={handleOpen}
              />
            ))}
          </div>

          {/* 第三欄：H, I, J, K, L */}
          <div className="flex flex-col gap-2">
            {col3.map(section => (
              <SectionCard 
                key={section.id} 
                section={section} 
                isAdmin={isAdmin}
                fileStore={fileStore}
                onUpload={handleUpload}
                onDelete={handleDelete}
                onOpen={handleOpen}
              />
            ))}
          </div>
        </div>

        <CurriculumGrid 
          isAdmin={isAdmin}
          fileStore={fileStore}
          onUpload={handleUpload}
          onDelete={handleDelete}
          onOpen={handleOpen}
        />

        <footer className="mt-8 pt-6 border-t border-gray-100 text-center text-gray-400 text-xs">
          <p>© 115學年度 高雄市學校總體課程計畫系統</p>
          <p className="mt-1">
            {isAdmin 
              ? <span className="text-red-500 font-bold">目前處於管理者模式 - 您可以上傳或更換檔案</span>
              : '訪客模式 - 點擊藍色代碼可開啟已上傳的文件'
            }
          </p>
        </footer>
      </div>
    </div>
  );
}

export default App;
