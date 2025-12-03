import React, { useRef, useState } from 'react';
import { Clipboard } from 'lucide-react';
import { RowData } from '../types';
import { parseClipboardData } from '../utils/parser';

interface PasteInputProps {
  onDataParsed: (data: RowData[]) => void;
}

export const PasteInput: React.FC<PasteInputProps> = ({ onDataParsed }) => {
  const [isDragging, setIsDragging] = useState(false);
  const editorRef = useRef<HTMLDivElement>(null);

  const handlePaste = (e: React.ClipboardEvent<HTMLDivElement>) => {
    e.preventDefault();
    const html = e.clipboardData.getData('text/html');
    const text = e.clipboardData.getData('text/plain');
    
    // Clear the editable area to avoid visual clutter
    if (editorRef.current) {
        editorRef.current.innerHTML = 'Data received!';
        setTimeout(() => {
            if (editorRef.current) editorRef.current.innerHTML = '';
        }, 1000);
    }

    const parsed = parseClipboardData(html, text);
    onDataParsed(parsed);
  };

  return (
    <div className="w-full">
      <label className="block text-sm font-medium text-gray-700 mb-2">
        Paste Data (Excel / Sheets / TSV)
      </label>
      <div
        ref={editorRef}
        contentEditable
        onPaste={handlePaste}
        className={`
          w-full min-h-[150px] p-4 border-2 rounded-xl border-dashed transition-all duration-200 outline-none overflow-y-auto max-h-[300px]
          ${isDragging ? 'border-brand-500 bg-brand-50' : 'border-gray-300 bg-white hover:border-gray-400 focus:border-brand-500 focus:ring-4 focus:ring-brand-100'}
        `}
        onDragEnter={() => setIsDragging(true)}
        onDragLeave={() => setIsDragging(false)}
        data-placeholder="Paste your spreadsheet data here..."
      >
      </div>
      <p className="mt-2 text-xs text-gray-500 flex items-center">
        <Clipboard className="w-3 h-3 mr-1" />
        Paste directly from Excel or Google Sheets to preserve hyperlinks.
      </p>
      
      <style>{`
        [contenteditable]:empty:before {
          content: attr(data-placeholder);
          color: #9ca3af;
          pointer-events: none;
        }
      `}</style>
    </div>
  );
};
