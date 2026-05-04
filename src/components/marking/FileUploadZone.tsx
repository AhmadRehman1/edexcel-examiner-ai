'use client';
import { useState, useRef, useCallback, useEffect } from 'react';
import { Upload, X, FileText, Loader2 } from 'lucide-react';

export interface UploadedFile {
  id: string;
  file: File;
  type: 'pdf' | 'image';
  status: 'uploading' | 'done' | 'error';
  previewUrl: string; // blob URL for immediate preview
  path?: string;      // Supabase Storage path (stored in DB)
  signedUrl?: string; // 30-day signed URL for display
  error?: string;
}

interface Props {
  pdfItem:       UploadedFile | null;
  imageItems:    UploadedFile[];
  setPdfItem:    (item: UploadedFile | null) => void;
  setImageItems: React.Dispatch<React.SetStateAction<UploadedFile[]>>;
}

export default function FileUploadZone({ pdfItem, imageItems, setPdfItem, setImageItems }: Props) {
  const [dragging, setDragging] = useState(false);
  const pdfInputRef = useRef<HTMLInputElement>(null);
  const imgInputRef = useRef<HTMLInputElement>(null);

  // Revoke blob URLs on unmount to avoid memory leaks
  useEffect(() => {
    return () => {
      if (pdfItem) URL.revokeObjectURL(pdfItem.previewUrl);
      imageItems.forEach(i => URL.revokeObjectURL(i.previewUrl));
    };
    // Run only on unmount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const uploadOne = useCallback(async (file: File): Promise<{ path: string; signedUrl: string }> => {
    const fd = new FormData();
    fd.append('file', file);
    const res = await fetch('/api/upload', { method: 'POST', body: fd });
    if (!res.ok) {
      const err = await res.json().catch(() => ({ error: 'Upload failed' }));
      throw new Error(err.error ?? 'Upload failed');
    }
    return res.json();
  }, []);

  const processFiles = useCallback(async (files: FileList | null) => {
    if (!files?.length) return;
    for (const file of Array.from(files)) {
      const isPdf  = file.type === 'application/pdf';
      const isImg  = file.type.startsWith('image/');
      if (!isPdf && !isImg) continue;
      if (file.size > 10 * 1024 * 1024) {
        alert(`${file.name} exceeds 10 MB and was skipped.`);
        continue;
      }

      const id         = Math.random().toString(36).slice(2);
      const previewUrl = URL.createObjectURL(file);
      const type       = isPdf ? 'pdf' : 'image' as const;
      const uploading: UploadedFile = { id, file, type, status: 'uploading', previewUrl };

      if (isPdf) {
        if (pdfItem) URL.revokeObjectURL(pdfItem.previewUrl); // replace existing PDF
        setPdfItem(uploading);
        uploadOne(file)
          .then(res => setPdfItem({ ...uploading, status: 'done', path: res.path, signedUrl: res.signedUrl }))
          .catch(e  => setPdfItem({ ...uploading, status: 'error', error: e.message }));
      } else {
        setImageItems(prev => [...prev, uploading]);
        uploadOne(file)
          .then(res => setImageItems(prev => prev.map(p => p.id === id ? { ...p, status: 'done', path: res.path, signedUrl: res.signedUrl } : p)))
          .catch(e  => setImageItems(prev => prev.map(p => p.id === id ? { ...p, status: 'error', error: e.message }   : p)));
      }
    }
  }, [pdfItem, setPdfItem, setImageItems, uploadOne]);

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    processFiles(e.dataTransfer.files);
  };

  const removePdf = () => {
    if (pdfItem) URL.revokeObjectURL(pdfItem.previewUrl);
    setPdfItem(null);
  };

  const removeImage = (id: string) => {
    setImageItems(prev => {
      const item = prev.find(i => i.id === id);
      if (item) URL.revokeObjectURL(item.previewUrl);
      return prev.filter(i => i.id !== id);
    });
  };

  const hasFiles = pdfItem || imageItems.length > 0;

  return (
    <div style={{ padding: '20px 24px', borderTop: '1px solid #e5e7eb' }}>
      {/* Section header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
        <div>
          <div style={{ fontSize: 10.5, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#6b7280', marginBottom: 2 }}>
            Supporting Materials
          </div>
          <div style={{ fontSize: 12, color: '#9ca3af' }}>
            Optional — attach diagrams, essay plans, or handwritten notes
          </div>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button
            type="button"
            onClick={() => pdfInputRef.current?.click()}
            style={{ fontSize: 12, color: '#374151', border: '1px solid #d1d5db', borderRadius: 5, padding: '5px 12px', background: '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 5 }}
          >
            <FileText size={12} /> Add PDF
          </button>
          <button
            type="button"
            onClick={() => imgInputRef.current?.click()}
            style={{ fontSize: 12, color: '#374151', border: '1px solid #d1d5db', borderRadius: 5, padding: '5px 12px', background: '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 5 }}
          >
            <Upload size={12} /> Add Images
          </button>
        </div>
      </div>

      {/* Drop zone */}
      <div
        onDragOver={e => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={onDrop}
        onClick={() => !hasFiles && imgInputRef.current?.click()}
        style={{
          border: `2px dashed ${dragging ? '#1e3a5f' : '#d1d5db'}`,
          borderRadius: 8,
          padding: hasFiles ? '12px 16px' : '28px 20px',
          background: dragging ? '#eff6ff' : '#f9fafb',
          cursor: hasFiles ? 'default' : 'pointer',
          transition: 'all 0.15s',
          minHeight: hasFiles ? undefined : 80,
          display: 'flex',
          alignItems: 'center',
          justifyContent: hasFiles ? 'flex-start' : 'center',
          flexWrap: 'wrap',
          gap: 12,
        }}
      >
        {/* Empty state */}
        {!hasFiles && (
          <div style={{ textAlign: 'center' }}>
            <Upload size={18} style={{ color: '#9ca3af', margin: '0 auto 6px' }} />
            <div style={{ fontSize: 13, color: '#6b7280' }}>Drop PDFs or images here</div>
            <div style={{ fontSize: 11, color: '#9ca3af', marginTop: 2 }}>JPG, PNG, WEBP, PDF · max 10 MB each</div>
          </div>
        )}

        {/* PDF chip */}
        {pdfItem && (
          <PdfChip item={pdfItem} onRemove={removePdf} />
        )}

        {/* Image thumbnails */}
        {imageItems.map(item => (
          <ImageThumb key={item.id} item={item} onRemove={() => removeImage(item.id)} />
        ))}

        {/* Add more hint when files exist */}
        {hasFiles && (
          <button
            type="button"
            onClick={() => imgInputRef.current?.click()}
            style={{ fontSize: 11, color: '#9ca3af', background: 'none', border: '1px dashed #d1d5db', borderRadius: 6, padding: '6px 10px', cursor: 'pointer' }}
          >
            + Add more
          </button>
        )}
      </div>

      {/* Hidden inputs */}
      <input ref={pdfInputRef} type="file" accept=".pdf,application/pdf" style={{ display: 'none' }}
        onChange={e => { processFiles(e.target.files); e.target.value = ''; }} />
      <input ref={imgInputRef} type="file" accept="image/*" multiple style={{ display: 'none' }}
        onChange={e => { processFiles(e.target.files); e.target.value = ''; }} />
    </div>
  );
}

function PdfChip({ item, onRemove }: { item: UploadedFile; onRemove: () => void }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 8,
      background: '#fff', border: '1px solid #e5e7eb', borderRadius: 6,
      padding: '6px 10px',
    }}>
      {item.status === 'uploading' ? (
        <Loader2 size={14} style={{ color: '#6b7280', animation: 'spin 0.8s linear infinite' }} />
      ) : item.status === 'error' ? (
        <span style={{ fontSize: 13 }}>⚠️</span>
      ) : (
        <FileText size={14} style={{ color: '#dc2626' }} />
      )}
      <span style={{ fontSize: 12, color: '#374151', maxWidth: 160, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
        {item.file.name}
      </span>
      {item.status === 'error' && (
        <span style={{ fontSize: 11, color: '#dc2626' }}>{item.error}</span>
      )}
      <button type="button" onClick={onRemove}
        style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#9ca3af', display: 'flex', padding: 0, marginLeft: 2 }}>
        <X size={13} />
      </button>
    </div>
  );
}

function ImageThumb({ item, onRemove }: { item: UploadedFile; onRemove: () => void }) {
  return (
    <div style={{ position: 'relative', flexShrink: 0 }}>
      <div style={{
        width: 64, height: 64, borderRadius: 6, overflow: 'hidden',
        border: '1px solid #e5e7eb',
        background: '#f3f4f6',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        <img src={item.previewUrl} alt={item.file.name}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        {item.status === 'uploading' && (
          <div style={{ position: 'absolute', inset: 0, background: 'rgba(255,255,255,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Loader2 size={16} style={{ color: '#1e3a5f', animation: 'spin 0.8s linear infinite' }} />
          </div>
        )}
        {item.status === 'error' && (
          <div style={{ position: 'absolute', inset: 0, background: 'rgba(254,242,242,0.85)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>⚠️</div>
        )}
      </div>
      <button type="button" onClick={onRemove}
        style={{
          position: 'absolute', top: -6, right: -6,
          width: 18, height: 18, borderRadius: '50%',
          background: '#374151', border: '1.5px solid #fff',
          cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
          padding: 0,
        }}>
        <X size={10} color="#fff" />
      </button>
    </div>
  );
}
