import React, { useState, useEffect } from 'react';
import { PasteInput } from './components/PasteInput';
import { FileUpload } from './components/FileUpload';
import { OutputPreview } from './components/OutputPreview';
import { MappingConfig } from './components/MappingConfig';
import { RowData, ColumnMapping } from './types';
import { Layout, Sparkles, Trash2 } from 'lucide-react';

export default function App() {
  const [data, setData] = useState<RowData[]>([]);
  const [mapping, setMapping] = useState<ColumnMapping>({
    titleIndex: 0,
    metaIndex: 1,
    descriptionIndex: 2
  });

  const handleDataParsed = (newData: RowData[]) => {
    setData(newData);
    // Auto-detect best mapping if possible? For now, stick to defaults or keep user selection
  };

  const handleClear = () => {
    if (window.confirm("Are you sure you want to clear all data?")) {
        setData([]);
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6 md:p-8 font-sans text-gray-900">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 h-[calc(100vh-4rem)]">
        
        {/* Left Column: Input & Config */}
        <div className="lg:col-span-5 flex flex-col space-y-6">
          <div className="flex items-center space-x-3 mb-2">
            <div className="bg-brand-600 p-2 rounded-lg text-white">
               <Layout className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Formatter</h1>
              <p className="text-sm text-gray-500">TSV to Rich HTML Layout</p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <div className="flex justify-between items-center mb-4">
                 <h2 className="font-semibold text-gray-800 flex items-center">
                    <Sparkles className="w-4 h-4 mr-2 text-yellow-500" />
                    Input Data
                </h2>
                {data.length > 0 && (
                    <button 
                        onClick={handleClear}
                        className="text-xs text-red-500 hover:text-red-700 flex items-center"
                    >
                        <Trash2 className="w-3 h-3 mr-1" />
                        Clear
                    </button>
                )}
            </div>
           
            <PasteInput onDataParsed={handleDataParsed} />
            <FileUpload onDataParsed={handleDataParsed} />
            
            <div className="mt-4 text-xs text-gray-400">
                <p>Supported: Tab-separated values, Excel Copy/Paste, Google Sheets.</p>
                <p>Example Structure: Col 1 (Title), Col 2 (Meta), Col 3 (Desc)</p>
            </div>
          </div>

          <MappingConfig 
            mapping={mapping} 
            onChange={setMapping} 
            sampleRow={data[0]} 
          />
        </div>

        {/* Right Column: Output */}
        <div className="lg:col-span-7 h-full min-h-[500px]">
          <OutputPreview data={data} mapping={mapping} />
        </div>

      </div>
    </div>
  );
}
