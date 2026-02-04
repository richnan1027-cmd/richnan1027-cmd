
import React from 'react';
import { SectionData, FileStore, FileData, SubItem } from '../types';

interface SectionCardProps {
  section: SectionData;
  isAdmin: boolean;
  fileStore: FileStore;
  onUpload: (id: string, file: FileData) => void;
  onDelete: (id: string) => void;
  onOpen: (id: string) => void;
}

export const SectionCard: React.FC<SectionCardProps> = ({ 
  section, 
  isAdmin, 
  fileStore, 
  onUpload, 
  onDelete, 
  onOpen 
}) => {
  
  const handleFileChange = (id: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        onUpload(id, {
          name: file.name,
          type: file.type,
          content: event.target?.result as string
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const isCompact = !section.subItems;

  const renderLinkItem = (item: SubItem, showId: boolean = true, isSubChild: boolean = false) => (
    <div key={item.id} className={`group relative flex items-start ${isSubChild ? 'w-auto' : 'w-full'}`}>
      <div 
        className="cursor-pointer flex items-start py-0.5 w-full"
        onClick={() => onOpen(item.id)}
      >
        {showId && (
          <span className={`font-bold text-rose-600 mr-2 shrink-0 mt-0.5 ${isSubChild ? 'text-[11px]' : 'text-sm'}`}>
            {item.id}
          </span>
        )}
        <span className={`underline hover:text-blue-800 transition-colors underline-offset-4 break-words leading-tight whitespace-nowrap ${
          fileStore[item.id] ? 'text-blue-900 font-black decoration-2' : 'text-blue-600'
        } ${isSubChild ? 'text-[15px] font-bold' : ''}`}>
          {item.label}
        </span>
      </div>
      
      {isAdmin && (
        <div className={`flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity absolute ${isSubChild ? '-top-7 left-0 bg-white/95 p-1 rounded shadow-md z-10 border border-gray-200' : 'right-0 top-0'}`}>
          <label className="cursor-pointer bg-white/70 p-0.5 rounded border border-gray-300 text-[10px] font-bold hover:bg-white shadow-sm">
            {fileStore[item.id] ? '更' : '傳'}
            <input type="file" className="hidden" onChange={(e) => handleFileChange(item.id, e)} />
          </label>
          {fileStore[item.id] && (
            <button onClick={() => onDelete(item.id)} className="text-red-500 font-bold px-0.5 leading-none hover:scale-125 transition-transform text-xs">×</button>
          )}
        </div>
      )}
    </div>
  );

  return (
    <div className={`border border-gray-300 rounded-sm overflow-visible flex ${section.color} transition-all hover:shadow-sm h-full`}>
      <div className={`bg-gray-100 text-gray-700 w-8 md:w-9 flex items-center justify-center font-bold text-base border-r border-gray-300 shrink-0`}>
        {section.id}
      </div>
      <div className={`${isCompact ? 'p-1.5 px-3' : 'p-3'} flex-1 flex flex-col justify-start`}>
        <div className={`flex items-start justify-between gap-2 ${isCompact ? '' : 'mb-1.5'}`}>
          <h3 className={`font-bold text-gray-800 leading-tight ${isCompact ? 'text-sm' : 'text-base md:text-lg'}`}>
            {section.title}
          </h3>
          {isAdmin && !section.subItems && (
            <div className="flex gap-1 shrink-0">
              <label className="cursor-pointer bg-white p-0.5 px-1 rounded border shadow-sm hover:bg-gray-50 text-[10px] font-bold">
                {fileStore[section.id] ? '已傳' : '上傳'}
                <input type="file" className="hidden" onChange={(e) => handleFileChange(section.id, e)} />
              </label>
              {fileStore[section.id] && (
                <button onClick={() => onDelete(section.id)} className="text-red-500 font-bold px-1 leading-none">×</button>
              )}
            </div>
          )}
        </div>

        {section.subItems && (
          <div className="space-y-2 mt-1">
            {section.subItems.map((item) => (
              <div key={item.id} className="text-sm flex flex-col gap-0.5">
                {renderLinkItem(item)}
                {item.description && (
                  <div className="text-[11px] text-gray-500 ml-8 italic leading-tight mb-0.5">
                    {item.description}
                  </div>
                )}
                {item.children && (
                  <div className="flex flex-row flex-nowrap items-center gap-x-1 ml-8 mt-1 py-1 px-1.5 bg-emerald-50/60 rounded border border-emerald-100/50 overflow-x-auto no-scrollbar shadow-inner">
                    {item.children.map((child, idx) => (
                      <React.Fragment key={child.id}>
                        {renderLinkItem(child, false, true)}
                        {idx < item.children!.length - 1 && <span className="text-emerald-300 mx-0.5 text-xs font-bold shrink-0">、</span>}
                      </React.Fragment>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
