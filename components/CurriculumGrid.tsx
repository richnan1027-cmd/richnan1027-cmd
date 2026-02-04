
import React from 'react';
import { GRADES, CURRICULUM_DATA, ExtendedCurriculumRow } from '../constants';
import { FileStore, FileData } from '../types';

interface CurriculumGridProps {
  isAdmin: boolean;
  fileStore: FileStore;
  onUpload: (id: string, file: FileData) => void;
  onDelete: (id: string) => void;
  onOpen: (id: string) => void;
}

export const CurriculumGrid: React.FC<CurriculumGridProps> = ({ 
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

  return (
    <div className="mt-8 bg-white border-2 border-black overflow-hidden shadow-md w-full mx-auto">
      <div className="overflow-x-auto">
        {/* 使用 table-fixed 確保比例精準控制 */}
        <table className="w-full text-center text-xs border-collapse font-bold border-2 border-black table-fixed">
          {/* 定義各欄寬度比例 */}
          <colgroup>
            <col className="w-[8%]" />   {/* 領域類別 (直寫) */}
            <col className="w-[20%]" />  {/* 科目名稱 */}
            {/* 6 個年級，每個年級有 A/B 兩欄，共 12 欄，每欄約 6% */}
            {Array.from({ length: 12 }).map((_, i) => (
              <col key={i} className="w-[6%]" />
            ))}
          </colgroup>

          <thead>
            {/* Red Title Header */}
            <tr className="border-b-2 border-black h-12">
              <th colSpan={2} className="bg-white text-red-600 text-xl border-r-2 border-black align-middle">
                <div className="leading-tight tracking-widest">G 課程計畫內容</div>
              </th>
              {GRADES.map((grade) => (
                <th key={grade} colSpan={2} className="p-1 border-r-2 border-black bg-white align-middle text-gray-800 text-sm md:text-base">
                  {grade}
                </th>
              ))}
            </tr>
            {/* Semester Legend Header */}
            <tr className="border-b-2 border-black bg-slate-50 h-8">
              <th colSpan={2} className="border-r-2 border-black text-[10px] text-gray-400 font-normal italic align-middle">
                (A: 上學期 / B: 下學期)
              </th>
              {GRADES.map((_, i) => (
                <React.Fragment key={i}>
                  <th className="border-r border-black text-[11px] font-bold text-blue-700 bg-blue-50/40">A</th>
                  <th className="border-r-2 border-black text-[11px] font-bold text-rose-700 bg-rose-50/40">B</th>
                </React.Fragment>
              ))}
            </tr>
          </thead>
          <tbody>
            {CURRICULUM_DATA.map((row, idx) => {
              if (row.isHighlight) {
                return (
                  <tr key={idx} className="border-b-2 border-black bg-white text-red-600 min-h-[40px]">
                    <td colSpan={2} className="p-2 border-r-2 border-black text-base leading-snug align-middle">
                      <div className="font-black text-rose-800">{row.category}</div>
                      {row.subject && <div className="text-xs mt-0.5">{row.subject}</div>}
                    </td>
                    
                    {row.specialColSpan ? (
                      <>
                        <td colSpan={3} className="border-r-2 border-black p-1 align-middle">
                           <button 
                            onClick={() => onOpen(`G-${row.category}-base`)}
                            className={`text-sm font-bold px-2 py-1 rounded underline ${
                              fileStore[`G-${row.category}-base`] ? 'text-blue-900' : 'text-blue-800'
                            }`}
                           >
                            {row.specialLabel}
                           </button>
                        </td>
                        <td colSpan={9} className="p-1 border-r-2 border-black text-left align-middle">
                          <div className="flex flex-col gap-0.5 border-l-2 border-blue-800 pl-3 py-1">
                            {row.specialItems?.map(item => (
                              <button 
                                key={item.id}
                                onClick={() => onOpen(`G-${row.category}-${item.id}`)}
                                className={`text-[11px] text-left underline ${fileStore[`G-${row.category}-${item.id}`] ? 'text-blue-900 font-black' : 'text-blue-700'}`}
                              >
                                {item.label}
                              </button>
                            ))}
                          </div>
                        </td>
                      </>
                    ) : (
                      GRADES.map((_, gIdx) => {
                        const gradeKey = (gIdx + 1).toString();
                        const subjects = row.grades[gradeKey] || [];
                        return (
                          <React.Fragment key={gIdx}>
                            {['A', 'B'].map(suffix => (
                              <td key={suffix} className="p-1 border-r border-black bg-yellow-50/5 align-middle h-12">
                                {renderCell(gradeKey, suffix, subjects, row, fileStore, isAdmin, onOpen, onDelete, handleFileChange)}
                              </td>
                            ))}
                          </React.Fragment>
                        );
                      })
                    )}
                  </tr>
                );
              }

              return (
                <tr key={idx} className="border-b border-black">
                  {!row.hideCategory && (
                    <td 
                      rowSpan={row.rowSpan || 1} 
                      className="p-1 border-r-2 border-black align-middle text-red-800 font-bold bg-white text-base"
                      style={row.rowSpan ? { writingMode: 'vertical-rl', textOrientation: 'upright' } : {}}
                    >
                      <span className={row.category.length > 5 ? 'text-xs tracking-tighter' : 'tracking-widest'}>{row.category}</span>
                    </td>
                  )}

                  <td className="p-2 border-r-2 border-black text-center text-red-800 align-middle text-[15px]">
                    <span className="leading-tight block font-bold">{row.subject || row.category}</span>
                  </td>

                  {GRADES.map((_, gIdx) => {
                    const gradeKey = (gIdx + 1).toString();
                    const subjects = row.grades[gradeKey] || [];
                    
                    if (row.isMergedGrade) {
                      return (
                        <td key={gIdx} colSpan={2} className="p-1 border-r border-black align-middle text-center bg-white h-10">
                           <div className="flex justify-center items-center">
                              {renderMergedCell(gradeKey, subjects, row, fileStore, isAdmin, onOpen, onDelete, handleFileChange)}
                           </div>
                        </td>
                      );
                    }

                    return (
                      <React.Fragment key={gIdx}>
                        {['A', 'B'].map(suffix => (
                          <td key={suffix} className={`p-1 border-r border-black align-middle h-10 ${suffix === 'A' ? 'bg-blue-50/5' : 'bg-rose-50/5'}`}>
                            {renderCell(gradeKey, suffix, subjects, row, fileStore, isAdmin, onOpen, onDelete, handleFileChange)}
                          </td>
                        ))}
                      </React.Fragment>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

function renderMergedCell(
  gradeKey: string,
  subjects: string[],
  row: ExtendedCurriculumRow,
  fileStore: FileStore,
  isAdmin: boolean,
  onOpen: (id: string) => void,
  onDelete: (id: string) => void,
  handleFileChange: (id: string, e: React.ChangeEvent<HTMLInputElement>) => void
) {
  if (subjects.length === 0) return null;

  return (
    <div className="flex flex-col items-center gap-1">
      {subjects.map((code, sIdx) => {
        const cellId = `G-merged-${row.category}-${gradeKey}-${code}-${sIdx}`;
        const file = fileStore[cellId];
        return (
          <div key={sIdx} className="relative group py-0.5">
            <button 
              onClick={() => onOpen(cellId)}
              className={`text-[13px] font-bold px-1 rounded transition-all underline decoration-1 underline-offset-2 ${
                file ? 'text-blue-900' : 'text-blue-700 hover:text-blue-900'
              }`}
            >
              {code}
            </button>
            {isAdmin && (
              <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity absolute -top-4 -right-8 bg-white/95 p-1 rounded-sm shadow-xl border border-black z-30 scale-75">
                <label className="cursor-pointer text-[9px] bg-indigo-600 text-white px-1 py-0.5 rounded font-bold">
                  {file ? '更' : '傳'}
                  <input type="file" className="hidden" onChange={(e) => handleFileChange(cellId, e)} />
                </label>
                {file && (
                  <button onClick={() => onDelete(cellId)} className="text-red-600 font-black px-0.5 text-[10px]">×</button>
                )}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

function renderCell(
  gradeKey: string, 
  suffix: string, 
  subjects: string[], 
  row: ExtendedCurriculumRow, 
  fileStore: FileStore, 
  isAdmin: boolean, 
  onOpen: (id: string) => void, 
  onDelete: (id: string) => void,
  handleFileChange: (id: string, e: React.ChangeEvent<HTMLInputElement>) => void
) {
  const filteredSubjects = subjects.filter(code => {
    if (row.forceAllToA) {
      if (suffix === 'A') {
        if (row.category === '特殊需求領域') {
            if (code === 'A' && gradeKey === '1') return true;
            if (code === 'B' && gradeKey === '2') return true;
            return false;
        }
        if (row.category.includes('輔導班')) {
            return gradeKey === '1';
        }
        return code.startsWith(gradeKey);
      }
      return false;
    }

    if (code === `${gradeKey}${suffix}`) return true;
    if (['C', 'E'].some(c => code.endsWith(c)) && suffix === 'A') return true;
    if (['D', 'F'].some(c => code.endsWith(c)) && suffix === 'B') return true;
    return false;
  });

  if (filteredSubjects.length === 0) return null;

  return (
    <div className="flex flex-col items-center gap-1">
      {filteredSubjects.map((code, sIdx) => {
        const cellId = `G-${row.category}-${row.subject || 'none'}-${gradeKey}${suffix}-${code}-${sIdx}`;
        const file = fileStore[cellId];
        
        return (
          <div key={sIdx} className="relative group py-0.5">
            <button 
              onClick={() => onOpen(cellId)}
              className={`text-[13px] font-bold px-1 rounded transition-all underline decoration-1 underline-offset-2 ${
                file ? 'text-blue-900' : 'text-blue-700 hover:text-blue-900'
              }`}
            >
              {code}
            </button>
            {isAdmin && (
              <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity absolute -top-4 -right-8 bg-white/95 p-1 rounded-sm shadow-xl border border-black z-30 scale-75">
                <label className="cursor-pointer text-[9px] bg-indigo-600 text-white px-1 py-0.5 rounded font-bold">
                  {file ? '更' : '傳'}
                  <input type="file" className="hidden" onChange={(e) => handleFileChange(cellId, e)} />
                </label>
                {file && (
                  <button onClick={() => onDelete(cellId)} className="text-red-600 font-black px-0.5 text-[10px]">×</button>
                )}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
