import React, { useRef } from 'react';
import { Upload } from 'lucide-react';
import { RowData } from '../types';
import { parseTSV } from '../utils/parser';

interface FileUploadProps {
  onDataParsed: (data: RowData[]) => void;
}

export const FileUpload: React.FC<FileUploadProps> = ({ onDataParsed }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const text = await file.text();
    const parsed = parseTSV(text);
    onDataParsed(parsed);
    
    // Reset input
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="mt-4">
      <input
        type="file"
        accept=".tsv,.txt,.csv"
        className="hidden"
        ref={fileInputRef}
        onChange={handleFileChange}
      />
      <button
        onClick={() => fileInputRef.current?.click()}
        className="text-sm text-gray-600 hover:text-brand-600 font-medium flex items-center transition-colors"
      >
        <Upload className="w-4 h-4 mr-1" />
        Or upload .tsv / .txt file
      </button>
    </div>
  );
};
