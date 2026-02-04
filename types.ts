
export interface SubItem {
  id: string;
  label: string;
  description?: string;
  children?: SubItem[];
}

export interface SectionData {
  id: string;
  title: string;
  subItems?: SubItem[];
  color: string;
  textColor?: string;
}

export interface CurriculumRow {
  category: string;
  subject?: string;
  grades: {
    [key: string]: string[]; // key like '1', '2'... value like ['1A', '1B']
  };
  isSubHeader?: boolean;
}

export interface FileData {
  name: string;
  type: string;
  content: string; // Base64
}

export type FileStore = Record<string, FileData>;