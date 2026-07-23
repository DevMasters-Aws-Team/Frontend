import React, { useState } from 'react';
import { FileText, Upload, Search, Trash2, Loader2, CheckCircle2 } from 'lucide-react';
import { useAppStore } from '../../stores/appStore';
import { DocItem } from '../../types/docs';

export const DocModal: React.FC = () => {
  const { 
    isDocModalOpen, 
    closeDocModal, 
    availableDocs, 
    tempSelectedDocIDs, 
    toggleDocSelectionInModal, 
    confirmDocSelection, 
    deleteDocFromLibrary,
    addUploadedDocsToLibrary
  } = useAppStore();

  const [searchQuery, setSearchQuery] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadSuccessCount, setUploadSuccessCount] = useState<number | null>(null);

  if (!isDocModalOpen) return null;

  const filteredDocs = availableDocs.filter(d => 
    d.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    d.desc.toLowerCase().includes(searchQuery.toLowerCase()) ||
    d.type.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;

    setIsUploading(true);
    setUploadProgress(0);
    setUploadSuccessCount(null);

    let pct = 0;
    const interval = setInterval(() => {
      pct += 25;
      if (pct <= 100) {
        setUploadProgress(pct);
      } else {
        clearInterval(interval);
        setIsUploading(false);
        setUploadSuccessCount(files.length);

        const newDocs: DocItem[] = files.map((file, idx) => ({
          id: 'uploaded_' + Date.now() + '_' + idx,
          name: file.name,
          size: (file.size / 1024).toFixed(1) + " KB",
          type: file.name.split('.').pop() || 'file',
          desc: "Documento indexado en Base Vectorial RAG"
        }));

        addUploadedDocsToLibrary(newDocs);
      }
    }, 250);
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-[#121218] border border-[#22222E] rounded-2xl max-w-3xl w-full p-6 space-y-4 shadow-2xl">
        
        <div className="flex items-center justify-between border-b border-kiro-border pb-3">
          <div className="flex items-center space-x-2">
            <FileText className="h-5 w-5 text-kiro-purple" />
            <h3 className="text-sm font-bold text-white">Gestionar y Adjuntar Documentación (Base RAG)</h3>
          </div>
          <button onClick={closeDocModal} className="text-kiro-muted hover:text-white text-lg font-bold">✕</button>
        </div>

        {/* CONTENEDOR DIVIDIDO EN 2 COLUMNAS */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-1">
          
          {/* LADO IZQUIERDO: SUBIR DOCUMENTACIÓN CON ANIMACIÓN */}
          <div className="space-y-3 border-b md:border-b-0 md:border-r border-kiro-border pb-4 md:pb-0 md:pr-5">
            <div className="flex items-center space-x-1.5">
              <Upload className="h-4 w-4 text-kiro-purple" />
              <h4 className="text-xs font-bold text-white">1. Subir Documentación al RAG</h4>
            </div>
            <p className="text-[11px] text-kiro-muted">Sube archivos para indexarlos en la base de datos vectorial RAG:</p>

            <label className="border-2 border-dashed border-kiro-border hover:border-kiro-purple bg-black/40 rounded-xl p-6 text-center cursor-pointer transition-all space-y-2 block">
              <div className="w-10 h-10 rounded-full bg-kiro-purple/20 text-kiro-purple flex items-center justify-center mx-auto">
                <Upload className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-white">Haz clic para examinar o arrastra archivos</p>
                <p className="text-[10px] text-kiro-muted">Soporta múltiples .pdf, .md, .txt, .json</p>
              </div>
              <input type="file" multiple className="hidden" onChange={handleFileUpload} />
            </label>

            {/* ANIMACIÓN DE PROGRESO DE CARGA */}
            {isUploading && (
              <div className="glass-card p-3 border border-kiro-purple/60 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-kiro-secondary font-bold flex items-center space-x-1.5">
                    <Loader2 className="animate-spin h-3.5 w-3.5 text-kiro-purple" />
                    <span>Subiendo e Indexando en Base RAG...</span>
                  </span>
                  <span className="text-[10px] font-mono text-kiro-muted">{uploadProgress}%</span>
                </div>
                <div className="w-full bg-black rounded-full h-1.5 overflow-hidden">
                  <div className="bg-kiro-purple h-1.5 transition-all duration-300" style={{ width: `${uploadProgress}%` }}></div>
                </div>
              </div>
            )}

            {uploadSuccessCount !== null && !isUploading && (
              <div className="glass-card p-2.5 border border-kiro-success/60 bg-kiro-success/10 space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-kiro-success font-bold flex items-center space-x-1">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    <span>Archivos indexados en RAG con éxito</span>
                  </span>
                  <span className="text-[10px] text-kiro-muted font-mono">{uploadSuccessCount} archivo(s)</span>
                </div>
              </div>
            )}
          </div>

          {/* LADO DERECHO: SELECCIONAR / ELIMINAR DE BIBLIOTECA CON BUSCADOR */}
          <div className="space-y-3 pl-0 md:pl-1">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-1.5">
                <Search className="h-4 w-4 text-kiro-cyan" />
                <h4 className="text-xs font-bold text-white">2. Biblioteca de Documentos</h4>
              </div>
              <span className="text-[10px] bg-kiro-purple/20 text-kiro-secondary font-mono px-2 py-0.5 rounded font-bold">
                {tempSelectedDocIDs.size} seleccionados
              </span>
            </div>

            {/* Buscador */}
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar documento en la biblioteca..." 
              className="w-full bg-black border border-kiro-border rounded-xl px-3 py-1.5 text-xs text-white focus:outline-none focus:border-kiro-purple"
            />

            {/* Lista de Documentos */}
            <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
              {filteredDocs.length === 0 ? (
                <p className="text-xs text-kiro-muted text-center py-6">No hay documentos en la biblioteca RAG.</p>
              ) : (
                filteredDocs.map((doc) => {
                  const isChecked = tempSelectedDocIDs.has(doc.id);
                  return (
                    <div 
                      key={doc.id}
                      className={`flex items-center justify-between p-2.5 rounded-xl border border-kiro-border bg-black/40 hover:bg-kiro-hover transition-all ${
                        isChecked ? 'border-kiro-purple/80 bg-kiro-purple/10' : ''
                      }`}
                    >
                      <div className="flex items-center space-x-2.5 overflow-hidden cursor-pointer flex-1" onClick={() => toggleDocSelectionInModal(doc.id)}>
                        <span className="text-base shrink-0">{doc.type === 'pdf' ? '📄' : doc.type === 'md' ? '📘' : '📜'}</span>
                        <div className="truncate">
                          <p className="text-xs font-bold text-white truncate">{doc.name}</p>
                          <p className="text-[10px] text-kiro-muted truncate">{doc.desc} • {doc.size}</p>
                        </div>
                      </div>

                      <div className="flex items-center space-x-2 shrink-0 ml-2">
                        <button 
                          onClick={(e) => { e.stopPropagation(); deleteDocFromLibrary(doc.id); }} 
                          className="p-1 text-kiro-muted hover:text-kiro-danger rounded hover:bg-kiro-danger/10 transition-colors" 
                          title="Eliminar de la Base RAG"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                        <input 
                          type="checkbox" 
                          checked={isChecked} 
                          onChange={() => toggleDocSelectionInModal(doc.id)} 
                          className="rounded text-kiro-purple focus:ring-0 border-kiro-border cursor-pointer"
                        />
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>

        </div>

        <div className="flex items-center justify-end space-x-3 pt-3 border-t border-kiro-border">
          <button onClick={closeDocModal} className="px-4 py-1.5 text-xs text-kiro-muted hover:text-white">Cancelar</button>
          <button onClick={confirmDocSelection} className="purple-btn px-5 py-1.5 text-xs font-bold">Adjuntar Documentos Seleccionados</button>
        </div>

      </div>
    </div>
  );
};
