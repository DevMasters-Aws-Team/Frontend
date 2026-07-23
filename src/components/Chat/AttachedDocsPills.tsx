import React from 'react';
import { useAppStore } from '../../stores/appStore';
import { X } from 'lucide-react';

export const AttachedDocsPills: React.FC = () => {
  const { attachedDocs, removeAttachedDoc } = useAppStore();

  if (attachedDocs.length === 0) return null;

  return (
    <div className="flex flex-wrap items-center gap-2 mb-2">
      {attachedDocs.map((doc) => (
        <div 
          key={doc.id}
          className="inline-flex items-center space-x-2 bg-[#1B1B24] border border-[#9147FF]/60 text-white text-xs px-3 py-1.5 rounded-xl shadow-lg animate-fade-in"
        >
          <span className="text-sm">📄</span>
          <div className="flex flex-col">
            <span className="font-bold text-white text-[11px] truncate max-w-[180px]">{doc.name}</span>
            <span className="text-[9px] text-kiro-muted font-mono">{doc.size}</span>
          </div>
          <button 
            onClick={() => removeAttachedDoc(doc.id)} 
            className="text-kiro-muted hover:text-kiro-danger font-bold text-xs ml-1 p-1 rounded hover:bg-kiro-hover transition-colors" 
            title="Quitar este documento"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      ))}
    </div>
  );
};
