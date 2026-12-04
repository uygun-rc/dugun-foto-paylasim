import { useState, useRef, useEffect } from 'react';

const EVENT_TITLE = import.meta.env.VITE_EVENT_TITLE || 'Ayşe & Mehmet';
const EVENT_MESSAGE =
  import.meta.env.VITE_EVENT_MESSAGE ||
  'Düğünümüzün en güzel anlarını sizin gözünüzden görmek istiyoruz. ❤️';
const BOT_TOKEN = import.meta.env.VITE_TELEGRAM_BOT_TOKEN;
const CHAT_ID = import.meta.env.VITE_TELEGRAM_CHAT_ID;

export default function App() {
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [isUploading, setIsUploading] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [modalConfig, setModalConfig] = useState({ isOpen: false, message: '' });
  const fileInputRef = useRef(null);

  useEffect(() => {
    document.title = `${EVENT_TITLE} · Fotoğraf Paylaşımı`;
  }, []);

  const handleFileChange = (event) => {
    const files = Array.from(event.target.files);
    addFiles(files);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const files = Array.from(e.dataTransfer.files).filter(file => file.type.startsWith('image/'));
    addFiles(files);
  };

  const addFiles = (newFiles) => {
    const filesWithPreview = newFiles.map(file => ({
      file,
      id: Math.random().toString(36).substring(7),
      previewUrl: URL.createObjectURL(file)
    }));
    setSelectedFiles(prev => [...prev, ...filesWithPreview]);
  };

  const removeFile = (idToRemove) => {
    setSelectedFiles(prev => prev.filter(f => f.id !== idToRemove));
  };

  const showModal = (message) => {
    setModalConfig({ isOpen: true, message });
  };

  const closeModal = () => {
    setModalConfig({ isOpen: false, message: '' });
  };

  const handleUpload = async () => {
    if (selectedFiles.length === 0) return;
    setIsUploading(true);

    if (!BOT_TOKEN || !CHAT_ID) {
      showModal("Yükleme ayarları eksik: .env dosyasına Telegram bilgilerini ekleyin.");
      setIsUploading(false);
      return;
    }
    const TELEGRAM_API_URL = `https://api.telegram.org/bot${BOT_TOKEN}/sendDocument`;

    let successCount = 0;
    let failCount = 0;

    try {
      for (const item of selectedFiles) {
        const formData = new FormData();
        formData.append("chat_id", CHAT_ID);
        formData.append("document", item.file);

        const response = await fetch(TELEGRAM_API_URL, {
          method: "POST",
          body: formData,
        });

        if (response.ok) {
          successCount++;
        } else {
          failCount++;
        }
      }

      if (failCount === 0) {
        showModal(`Tebrikler! ${successCount} fotoğraf başarıyla iletildi. 🎉`);
        setSelectedFiles([]); 
      } else {
        showModal(`${successCount} fotoğraf başarıyla iletildi ancak ${failCount} fotoğraf yüklenirken hata oluştu.`);
      }
    } catch {
      showModal("Sistemsel bir hata oluştu. Lütfen daha sonra tekrar deneyin.");
    } finally {
      setIsUploading(false);
    }
  };

  const styles = `
    @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,500;0,600;1,500&family=Plus+Jakarta+Sans:wght@400;500;600&display=swap');

    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    html, body, #root {
      width: 100%;
      height: 100%;
      margin: 0;
      padding: 0;
      overflow: hidden; 
    }

    .app-wrapper {
      width: 100%;
      height: 100%;
      display: flex;
      justify-content: center;
      align-items: center;
      background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
      font-family: 'Plus Jakarta Sans', sans-serif;
      padding: 20px;
      position: relative;
    }

    .bg-shape-1 {
      position: absolute;
      top: -10%;
      left: -10%;
      width: 40vw;
      height: 40vw;
      background: radial-gradient(circle, rgba(206,212,218,0.4) 0%, rgba(255,255,255,0) 70%);
      z-index: 0;
      border-radius: 50%;
    }

    .bg-shape-2 {
      position: absolute;
      bottom: -10%;
      right: -10%;
      width: 50vw;
      height: 50vw;
      background: radial-gradient(circle, rgba(222,226,230,0.4) 0%, rgba(255,255,255,0) 70%);
      z-index: 0;
      border-radius: 50%;
    }

    .upload-card {
      background: rgba(255, 255, 255, 0.95);
      backdrop-filter: blur(12px);
      width: 100%;
      max-width: 460px;
      max-height: 90vh; 
      overflow-y: auto; 
      border-radius: 24px;
      padding: 40px 32px;
      box-shadow: 0 20px 40px rgba(0, 0, 0, 0.04), 0 1px 3px rgba(0,0,0,0.02);
      position: relative;
      z-index: 1;
      animation: slideUp 0.6s cubic-bezier(0.16, 1, 0.3, 1);
      border: 1px solid rgba(255, 255, 255, 1);
    }
    
    .upload-card::-webkit-scrollbar { width: 4px; }
    .upload-card::-webkit-scrollbar-track { background: transparent; }
    .upload-card::-webkit-scrollbar-thumb { background: #dee2e6; border-radius: 4px; }

    @keyframes slideUp {
      from { opacity: 0; transform: translateY(20px); }
      to { opacity: 1; transform: translateY(0); }
    }

    .header-section {
      text-align: center;
      margin-bottom: 32px;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 16px;
    }

    .header-logo {
      width: 72px;
      height: auto;
      margin-bottom: 8px;
    }

    .header-section h1 {
      font-family: 'Playfair Display', serif;
      font-size: 2.2rem;
      color: #212529;
      margin-bottom: 4px;
      letter-spacing: -0.5px;
    }

    .header-section p {
      color: #6c757d;
      font-size: 0.95rem;
      line-height: 1.6;
      margin: 0 auto;
      max-width: 95%;
    }

    .drop-zone {
      border: 2px dashed #ced4da;
      border-radius: 16px;
      padding: 36px 20px;
      text-align: center;
      background-color: #f8f9fa;
      cursor: pointer;
      transition: all 0.3s ease;
      margin-bottom: 24px;
    }

    .drop-zone:hover, .drop-zone.dragging {
      border-color: #adb5bd;
      background-color: #f1f3f5;
      transform: translateY(-2px);
    }

    .drop-zone svg {
      width: 44px;
      height: 44px;
      color: #adb5bd;
      margin-bottom: 12px;
      transition: color 0.3s ease;
    }

    .drop-zone:hover svg {
      color: #6c757d;
    }

    .drop-zone-text {
      color: #495057;
      font-weight: 500;
      font-size: 1rem;
      margin-bottom: 4px;
    }

    .drop-zone-subtext {
      color: #adb5bd;
      font-size: 0.85rem;
    }

    .preview-section {
      margin-bottom: 24px;
    }

    .preview-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 12px;
      font-size: 0.9rem;
      font-weight: 600;
      color: #495057;
    }

    .preview-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(70px, 1fr));
      gap: 12px;
      max-height: 200px;
      overflow-y: auto;
      padding-right: 4px;
    }

    .preview-grid::-webkit-scrollbar { width: 6px; }
    .preview-grid::-webkit-scrollbar-track { background: #f8f9fa; border-radius: 4px; }
    .preview-grid::-webkit-scrollbar-thumb { background: #dee2e6; border-radius: 4px; }

    .preview-item {
      position: relative;
      aspect-ratio: 1;
      border-radius: 10px;
      overflow: hidden;
      box-shadow: 0 2px 8px rgba(0,0,0,0.05);
    }

    .preview-item img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .remove-btn {
      position: absolute;
      top: 4px;
      right: 4px;
      background: rgba(0,0,0,0.5);
      color: white;
      border: none;
      border-radius: 50%;
      width: 22px;
      height: 22px;
      font-size: 14px;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      backdrop-filter: blur(4px);
      transition: background 0.2s;
    }

    .remove-btn:hover {
      background: rgba(220, 38, 38, 0.9);
    }

    .upload-btn {
      width: 100%;
      padding: 16px;
      border: none;
      border-radius: 12px;
      background: #212529; 
      color: white;
      font-family: inherit;
      font-size: 1.05rem;
      font-weight: 600;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      transition: all 0.3s ease;
      box-shadow: 0 4px 12px rgba(33, 37, 41, 0.2);
    }

    .upload-btn:hover:not(:disabled) {
      background: #343a40;
      transform: translateY(-2px);
      box-shadow: 0 6px 16px rgba(33, 37, 41, 0.3);
    }

    .upload-btn:disabled {
      background: #e9ecef;
      color: #adb5bd;
      cursor: not-allowed;
      box-shadow: none;
      transform: none;
    }

    .upload-btn svg {
      width: 20px;
      height: 20px;
      animation: isUploading 1.5s infinite linear;
    }

    @keyframes isUploading {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }

    .creator-signature {
      position: absolute;
      bottom: 16px;
      font-size: 0.85rem;
      font-weight: 700;
      color: #343a40; 
      letter-spacing: 2px;
      opacity: 0.8; 
      user-select: none;
      transition: opacity 0.3s ease;
      z-index: 2;
    }

    .creator-signature:hover {
      opacity: 1; 
    }

    .modal-overlay {
      position: fixed;
      top: 0; left: 0; right: 0; bottom: 0;
      background: rgba(0, 0, 0, 0.4);
      backdrop-filter: blur(4px);
      display: flex;
      justify-content: center;
      align-items: center;
      z-index: 9999;
      animation: fadeIn 0.3s ease;
    }

    .modal-content {
      background: white;
      padding: 32px;
      border-radius: 20px;
      width: 90%;
      max-width: 360px;
      text-align: center;
      box-shadow: 0 20px 40px rgba(0,0,0,0.1);
      animation: slideUp 0.3s ease;
    }

    .modal-content p {
      color: #495057;
      font-size: 1.05rem;
      line-height: 1.5;
      margin-bottom: 24px;
    }

    .modal-close-btn {
      background: #212529;
      color: white;
      border: none;
      padding: 12px 24px;
      border-radius: 8px;
      font-family: inherit;
      font-weight: 600;
      font-size: 1rem;
      cursor: pointer;
      width: 100%;
      transition: background 0.2s;
    }

    .modal-close-btn:hover {
      background: #343a40;
    }

    @keyframes fadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }
  `;

  return (
    <div className="app-wrapper">
      <style>{styles}</style>
      
      <div className="bg-shape-1"></div>
      <div className="bg-shape-2"></div>

      <div className="upload-card">
        <div className="header-section">
          <img src="/logo.svg" alt="" className="header-logo" />
          <h1>{EVENT_TITLE}</h1>
          <p>{EVENT_MESSAGE}</p>
        </div>

        <div 
          className={`drop-zone ${isDragging ? 'dragging' : ''}`}
          onClick={() => fileInputRef.current.click()}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
        >
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleFileChange} 
            accept="image/*" 
            multiple 
            style={{ display: 'none' }} 
          />
          <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
          </svg>
          <p className="drop-zone-text">Fotoğrafları seçmek için dokun</p>
          <p className="drop-zone-subtext">veya sürükleyip bırakabilirsin</p>
        </div>

        {selectedFiles.length > 0 && (
          <div className="preview-section">
            <div className="preview-header">
              <span>Seçilenler</span>
              <span style={{ color: '#6b7280', fontSize: '0.85rem' }}>{selectedFiles.length} fotoğraf</span>
            </div>
            <div className="preview-grid">
              {selectedFiles.map((item) => (
                <div key={item.id} className="preview-item">
                  <img src={item.previewUrl} alt="Önizleme" />
                  <button 
                    className="remove-btn" 
                    onClick={(e) => {
                      e.stopPropagation(); 
                      removeFile(item.id);
                    }}
                    title="Kaldır"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        <button 
          className="upload-btn"
          onClick={handleUpload}
          disabled={selectedFiles.length === 0 || isUploading}
        >
          {isUploading ? (
            <>
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              Gönderiliyor...
            </>
          ) : (
            "Fotoğrafları Yükle"
          )}
        </button>
      </div>
      
      <div className="creator-signature">RCU - 2026</div>

      {modalConfig.isOpen && (
        <div className="modal-overlay">
          <div className="modal-content">
            <p>{modalConfig.message}</p>
            <button className="modal-close-btn" onClick={closeModal}>Tamam</button>
          </div>
        </div>
      )}
    </div>
  );
}