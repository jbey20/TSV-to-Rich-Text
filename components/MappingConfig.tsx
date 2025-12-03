import React from 'react';
import { ColumnMapping, RowData } from '../types';
import { Settings2 } from 'lucide-react';

interface MappingConfigProps {
  mapping: ColumnMapping;
  onChange: (newMapping: ColumnMapping) => void;
  sampleRow?: RowData;
}

export const MappingConfig: React.FC<MappingConfigProps> = ({ mapping, onChange, sampleRow }) => {
  const handleChange = (field: keyof ColumnMapping, value: string) => {
    onChange({
      ...mapping,
      [field]: parseInt(value, 10)
    });
  };

  // Determine how many columns exist based on sample data
  const maxCols = sampleRow ? sampleRow.cells.length : 5;
  const columns = Array.from({ length: Math.max(maxCols, 3) }, (_, i) => i);

  return (
    <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 mb-6">
      <div className="flex items-center mb-4 text-gray-800">
        <Settings2 className="w-5 h-5 mr-2 text-brand-600" />
        <h3 className="font-semibold text-sm uppercase tracking-wide">Column Mapping</h3>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div>
          <label className="block text-xs font-medium text-gray-500 mb-1.5">
            Field 1 (Bold Title + Hyperlink)
          </label>
          <select
            value={mapping.titleIndex}
            onChange={(e) => handleChange('titleIndex', e.target.value)}
            className="block w-full text-sm border-gray-300 rounded-md shadow-sm focus:border-brand-500 focus:ring-brand-500 p-2 border"
          >
            {columns.map(i => (
              <option key={i} value={i}>Column {i + 1} {sampleRow?.cells[i] ? `(${sampleRow.cells[i].text.substring(0, 15)}...)` : ''}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-medium text-gray-500 mb-1.5">
            Field 2 (Metadata / Right side)
          </label>
          <select
            value={mapping.metaIndex}
            onChange={(e) => handleChange('metaIndex', e.target.value)}
            className="block w-full text-sm border-gray-300 rounded-md shadow-sm focus:border-brand-500 focus:ring-brand-500 p-2 border"
          >
            {columns.map(i => (
              <option key={i} value={i}>Column {i + 1} {sampleRow?.cells[i] ? `(${sampleRow.cells[i].text.substring(0, 15)}...)` : ''}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-medium text-gray-500 mb-1.5">
            Field 3 (Description / New Line)
          </label>
          <select
            value={mapping.descriptionIndex}
            onChange={(e) => handleChange('descriptionIndex', e.target.value)}
            className="block w-full text-sm border-gray-300 rounded-md shadow-sm focus:border-brand-500 focus:ring-brand-500 p-2 border"
          >
             {columns.map(i => (
              <option key={i} value={i}>Column {i + 1} {sampleRow?.cells[i] ? `(${sampleRow.cells[i].text.substring(0, 15)}...)` : ''}</option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
};
