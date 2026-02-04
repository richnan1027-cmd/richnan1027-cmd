
import { SectionData, CurriculumRow } from './types';

export const DASHBOARD_SECTIONS: SectionData[] = [
  { id: 'A', title: '學校計畫首頁', color: 'bg-emerald-100' },
  { id: 'B', title: '學校基本資料', color: 'bg-emerald-100' },
  { id: 'C', title: '學校課程發展背景分析', color: 'bg-emerald-100' },
  { 
    id: 'D', 
    title: '學校課程願景', 
    color: 'bg-white',
    subItems: [
      { id: 'd-1', label: '學校整體課程架構', description: '(含學校願景、學生圖像等)' },
      { id: 'd-2', label: '彈性課程規劃', description: '(含彈性學習課程類型、節數分配表、各課程系統脈絡表)' }
    ]
  },
  { 
    id: 'E', 
    title: '學生學習節數', 
    color: 'bg-white',
    subItems: [
      { id: 'e-1', label: '學生學習節數一覽表', description: '(核章版)' },
      { id: 'e-2', label: '法律規定教育議題實施規劃' }
    ]
  },
  { 
    id: 'F', 
    title: '學校課程實施與課程評鑑規劃', 
    color: 'bg-white',
    subItems: [
      { id: 'f-1', label: '學校課程實施說明' },
      { id: 'f-2', label: '學校課程評鑑實施計畫' },
      { id: 'f-3', label: '課程評鑑實施規劃表暨實施結果分析省思' },
      { id: 'f-4', label: '學校公開授課實施計畫' }
    ]
  },
  { 
    id: 'H', 
    title: '學校課程發展委員會', 
    color: 'bg-emerald-100',
    subItems: [
      { id: 'h-1', label: '課發會組織設置要點' },
      { 
        id: 'h-2', 
        label: '學年度課發會會議紀錄至少 4 次', 
        children: [
          { id: 'h-2-1', label: '一' },
          { id: 'h-2-2', label: '二' },
          { id: 'h-2-3', label: '三' },
          { id: 'h-2-4', label: '四' },
          { id: 'h-2-5', label: '五' }
        ]
      }
    ]
  },
  { id: 'I', title: '學生在校一週作息時間表', color: 'bg-emerald-100' },
  { id: 'J', title: '教科書選用版本暨自編教材一覽表', color: 'bg-yellow-50' },
  { id: 'K', title: '特殊教育課程規劃(特教科檢核)', color: 'bg-yellow-50' },
  { id: 'L', title: '協同教學課程計畫(非必要項目)', color: 'bg-yellow-50' }
];

export const GRADES = ['一年級', '二年級', '三年級', '四年級', '五年級', '六年級'];

export interface ExtendedCurriculumRow extends CurriculumRow {
  isHighlight?: boolean;
  rowSpan?: number;
  hideCategory?: boolean;
  specialColSpan?: number;
  specialLabel?: string;
  specialItems?: { id: string; label: string }[];
  forceAllToA?: boolean;
  isMergedGrade?: boolean; // 新增：是否合併該年級的 A、B 欄位
}

const allGrades = {
  '1': ['1A', '1B'], '2': ['2A', '2B'], '3': ['3A', '3B'], '4': ['4A', '4B'], '5': ['5A', '5B'], '6': ['6A', '6B']
};

export const CURRICULUM_DATA: ExtendedCurriculumRow[] = [
  {
    category: '進度總表',
    subject: 'g-1、g-3',
    isHighlight: true,
    grades: allGrades
  },
  {
    category: '語文領域',
    subject: '國語文',
    rowSpan: 4,
    grades: allGrades
  },
  {
    category: '語文領域',
    subject: '本土語',
    hideCategory: true,
    grades: allGrades
  },
  {
    category: '語文領域',
    subject: '新住民語',
    hideCategory: true,
    grades: allGrades
  },
  {
    category: '語文領域',
    subject: '英語文',
    hideCategory: true,
    grades: {
      '3': ['3A', '3B'], '4': ['4A', '4B'], '5': ['5A', '5B'], '6': ['6A', '6B']
    }
  },
  {
    category: '數學領域',
    grades: allGrades
  },
  {
    category: '社會領域',
    grades: {
      '3': ['3A', '3B'], '4': ['4A', '4B'], '5': ['5A', '5B'], '6': ['6A', '6B']
    }
  },
  {
    category: '自然科學領域',
    grades: {
      '3': ['3A', '3B'], '4': ['4A', '4B'], '5': ['5A', '5B'], '6': ['6A', '6B']
    }
  },
  {
    category: '藝術領域',
    grades: {
      '3': ['3A', '3B'], '4': ['4A', '4B'], '5': ['5A', '5B'], '6': ['6A', '6B']
    }
  },
  {
    category: '綜合活動領域',
    grades: {
      '3': ['3A', '3B'], '4': ['4A', '4B'], '5': ['5A', '5B'], '6': ['6A', '6B']
    }
  },
  {
    category: '生活課程',
    grades: {
      '1': ['1A', '1B'], '2': ['2A', '2B']
    }
  },
  {
    category: '健康與體育領域',
    grades: allGrades
  },
  {
    category: '彈性學習課程 g-2、g-4 教案設計',
    isHighlight: true,
    grades: {}
  },
  {
    category: '雨豆風情',
    grades: allGrades
  },
  {
    category: '食農學堂',
    grades: allGrades
  },
  {
    category: '家鄉巡禮',
    grades: {
      '1': ['1A'], 
      '2': ['2A'], 
      '3': ['3A', '3B'], 
      '4': ['4A', '4B'], 
      '5': ['5A', '5A', '5B'], 
      '6': ['6A', '6B']
    }
  },
  {
    category: '國際漫步',
    grades: allGrades
  },
  {
    category: '嘉興有品',
    grades: {
      '1': ['1B'], 
      '2': ['2B'], 
      '3': ['3A', '3B'], 
      '4': ['4A', '4B'], 
      '5': ['5A', '5B'], 
      '6': ['6A', '6B']
    }
  },
  {
    category: '資訊邏輯',
    grades: {
      '3': ['3A', '3B'], 
      '4': ['4A', '4B'], 
      '5': ['5A', '5B'], 
      '6': ['6A', '6A', '6A', '6B'] 
    }
  },
  {
    category: '資源班課程計畫',
    isHighlight: true,
    specialColSpan: 12,
    specialLabel: '資源班基本資料',
    specialItems: [
      { id: 'sp-1', label: '學習節數' },
      { id: 'sp-2', label: '分散式資源班' },
      { id: 'sp-3', label: '語障巡迴輔導班' },
      { id: 'sp-4', label: '聽障巡迴輔導班' }
    ],
    grades: {}
  },
  {
    category: '分散式資源班',
    isMergedGrade: true,
    grades: {
      '1': ['1A'], '2': ['2B'], '3': ['3C'], '4': ['4D'], '5': ['5E'], '6': ['6F']
    }
  },
  {
    category: '語障巡迴輔導班',
    isMergedGrade: true,
    grades: {
      '1': ['5A'] 
    }
  },
  {
    category: '聽障巡迴輔導班',
    isMergedGrade: true,
    grades: {
      '1': ['6A'] 
    }
  },
  {
    category: '特殊需求領域',
    isMergedGrade: true,
    grades: {
      '1': ['A'],
      '2': ['B']
    }
  },
  {
    category: '學校自行增列',
    grades: {}
  }
];
