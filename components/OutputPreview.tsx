import React, { useState } from 'react';
import { Copy, Check, Code } from 'lucide-react';
import { RowData, ColumnMapping } from '../types';

interface OutputPreviewProps {
  data: RowData[];
  mapping: ColumnMapping;
}

export const OutputPreview: React.FC<OutputPreviewProps> = ({ data, mapping }) => {
  const [copiedIndex, setCopiedIndex] = useState<string | null>(null);
  const [showHtmlSource, setShowHtmlSource] = useState(false);

  // Helper to safely get cell content
  const getCellText = (row: RowData, index: number) => {
    const cell = row.cells[index];
    if (!cell) return '';
    return cell.text;
  };

  const generateRowHTML = (row: RowData) => {
    const titleCell = row.cells[mapping.titleIndex];
    const meta = getCellText(row, mapping.metaIndex);
    const desc = getCellText(row, mapping.descriptionIndex);

    let titleHtml = '';
    if (titleCell) {
        if (titleCell.isLink) {
            // Keep the original HTML if it's a link
            titleHtml = titleCell.html;
        } else {
            // Otherwise make it bold
            titleHtml = `<strong>${titleCell.text}</strong>`;
        }
    }

    // Structure:
    // [Title] | [Meta] <br>
    // [Description]
    // Wrapped in <p> for spacing between rows
    
    let content = titleHtml;
    if (meta) {
        content += ` | ${meta}`;
    }
    
    if (desc) {
        content += `<br>\n${desc}`;
    }

    // Using margin-bottom to create space between rows (hard return effect between entries)
    return `<p style="margin-bottom: 1.5em;">${content}</p>`;
  };

  const handleCopyAll = async () => {
    const allHTML = data.map(row => generateRowHTML(row)).join('\n');
    
    // Create a temporary hidden container to copy rich text
    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = allHTML;
    tempDiv.style.position = 'fixed';
    tempDiv.style.left = '-9999px';
    document.body.appendChild(tempDiv);
    
    try {
      const range = document.createRange();
      range.selectNodeContents(tempDiv);
      const selection = window.getSelection();
      selection?.removeAllRanges();
      selection?.addRange(range);
      document.execCommand('copy');
      selection?.removeAllRanges();
      
      setCopiedIndex('all');
      setTimeout(() => setCopiedIndex(null), 2000);
    } catch (err) {
      console.error('Failed to copy', err);
    } finally {
      document.body.removeChild(tempDiv);
    }
  };
  
  const handleCopySource = async () => {
      const allHTML = data.map(row => generateRowHTML(row)).join('\n');
      await navigator.clipboard.writeText(allHTML);
      setCopiedIndex('source');
      setTimeout(() => setCopiedIndex(null), 2000);
  }

  if (data.length === 0) {
    return (
      <div className="h-full flex flex-col items-center justify-center text-gray-400 p-8 border-2 border-dashed border-gray-200 rounded-xl">
        <p>No data generated yet.</p>
        <p className="text-sm">Import data to see preview.</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-gray-50">
        <h2 className="font-semibold text-gray-800">Preview Output</h2>
        <div className="flex space-x-2">
            <button
                onClick={() => setShowHtmlSource(!showHtmlSource)}
                className="flex items-center px-3 py-1.5 text-xs font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
            >
                <Code className="w-3.5 h-3.5 mr-1.5" />
                {showHtmlSource ? 'Show Preview' : 'Show HTML'}
            </button>
            <button
                onClick={handleCopyAll}
                className="flex items-center px-3 py-1.5 text-xs font-medium text-white bg-brand-600 rounded-md hover:bg-brand-700 transition-colors shadow-sm"
            >
                {copiedIndex === 'all' ? (
                <Check className="w-3.5 h-3.5 mr-1.5" />
                ) : (
                <Copy className="w-3.5 h-3.5 mr-1.5" />
                )}
                {copiedIndex === 'all' ? 'Copied Rich Text!' : 'Copy Rich Text'}
            </button>
             <button
                onClick={handleCopySource}
                className="flex items-center px-3 py-1.5 text-xs font-medium text-brand-700 bg-brand-50 border border-brand-200 rounded-md hover:bg-brand-100 transition-colors"
            >
                {copiedIndex === 'source' ? (
                <Check className="w-3.5 h-3.5 mr-1.5" />
                ) : (
                <Code className="w-3.5 h-3.5 mr-1.5" />
                )}
                {copiedIndex === 'source' ? 'Copied HTML!' : 'Copy Source'}
            </button>
        </div>
      </div>

      <div className="flex-1 overflow-auto p-6 bg-white">
        {showHtmlSource ? (
            <pre className="text-xs text-gray-600 font-mono whitespace-pre-wrap p-4 bg-gray-50 rounded-lg border border-gray-100">
                {data.map(row => generateRowHTML(row)).join('\n\n')}
            </pre>
        ) : (
             <div className="text-gray-900">
                {data.map((row) => {
                    const htmlContent = generateRowHTML(row);
                    return (
                    <div 
                        key={row.id} 
                        dangerouslySetInnerHTML={{ __html: htmlContent }} 
                    />
                    );
                })}
            </div>
        )}
      </div>
    </div>
  );
};