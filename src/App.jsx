import React, { useState, useRef, useEffect, useCallback } from 'react';
import { 
  Crop, 
  RotateCcw, 
  Download, 
  ImagePlus, 
  Maximize, 
  Check, 
  Monitor,
  Square,
  Smartphone,
  Layers,
  Settings2,
  Scaling,
  Lamp
} from 'lucide-react';

// Consolidated styles to ensure single-file compatibility and resolve import errors
const styles = `
:root {
  --bg-darker: #020617;
  --bg-dark: #0f172a;
  --bg-sidebar: rgba(15, 23, 42, 0.8);
  --bg-button: #1e293b;
  --border-color: #1e293b;
  --primary: #f59e0b;
  --primary-hover: #fbbf24;
  --text-main: #f8fafc;
  --text-muted: #94a3b8;
  --text-dark: #0f172a;
}

.nl-app {
  min-height: 100vh;
  background-color: var(--bg-dark);
  color: var(--text-main);
  display: flex;
  flex-direction: column;
  font-family: 'Inter', system-ui, -apple-system, sans-serif;
}

.nl-header {
  height: 64px;
  border-bottom: 1px solid var(--border-color);
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 24px;
  background-color: rgba(15, 23, 42, 0.7);
  backdrop-filter: blur(16px);
  position: sticky;
  top: 0;
  z-index: 100;
}

.nl-logo-area {
  display: flex;
  align-items: center;
  gap: 12px;
}

.nl-logo-icon {
  width: 32px;
  height: 32px;
  background-color: var(--primary);
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--text-dark);
  box-shadow: 0 0 15px rgba(245, 158, 11, 0.3);
}

.nl-logo-text {
  font-size: 18px;
  font-weight: 800;
  letter-spacing: -0.02em;
}

.nl-logo-text span {
  color: var(--primary-hover);
}

.nl-header-actions {
  display: flex;
  gap: 12px;
}

.nl-main {
  flex: 1;
  display: flex;
  overflow: hidden;
}

.nl-workspace {
  flex: 1;
  background-color: var(--bg-darker);
  background-image: radial-gradient(circle at 50% 50%, #1e293b 0%, #020617 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40px;
  overflow: auto;
  position: relative;
}

.nl-empty-state {
  max-width: 448px;
  width: 100%;
  aspect-ratio: 16/9;
  border: 2px dashed var(--border-color);
  border-radius: 24px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 16px;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.nl-empty-state:hover {
  border-color: var(--primary);
  background-color: rgba(245, 158, 11, 0.05);
  transform: translateY(-2px);
}

.nl-empty-icon {
  width: 64px;
  height: 64px;
  background-color: var(--bg-button);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--text-muted);
}

.nl-sidebar {
  width: 320px;
  border-left: 1px solid var(--border-color);
  background-color: var(--bg-sidebar);
  backdrop-filter: blur(20px);
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 28px;
  overflow-y: auto;
}

.nl-section-title {
  font-size: 11px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  color: var(--text-muted);
  margin-bottom: 14px;
  display: flex;
  align-items: center;
  gap: 8px;
}

.nl-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 10px 20px;
  border-radius: 12px;
  font-size: 14px;
  font-weight: 600;
  border: none;
  cursor: pointer;
  transition: all 0.2s ease;
}

.nl-btn-secondary {
  background-color: var(--bg-button);
  color: var(--text-main);
  border: 1px solid transparent;
}

.nl-btn-secondary:hover {
  background-color: #334155;
  border-color: #475569;
}

.nl-btn-primary {
  background-color: var(--primary);
  color: var(--text-dark);
  box-shadow: 0 4px 12px rgba(245, 158, 11, 0.2);
}

.nl-btn-primary:hover {
  background-color: var(--primary-hover);
  transform: translateY(-1px);
  box-shadow: 0 6px 16px rgba(245, 158, 11, 0.3);
}

.nl-grid-presets {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
}

.nl-preset-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 12px 8px;
  border-radius: 12px;
  border: 1px solid var(--border-color);
  background-color: rgba(30, 41, 59, 0.3);
  color: var(--text-muted);
  cursor: pointer;
  transition: all 0.2s ease;
}

.nl-preset-item:hover {
  border-color: #475569;
  background-color: rgba(30, 41, 59, 0.6);
}

.nl-preset-item.active {
  background-color: rgba(245, 158, 11, 0.1);
  border-color: var(--primary);
  color: var(--primary-hover);
}

.nl-preset-item span {
  font-size: 10px;
  font-weight: 500;
  margin-top: 6px;
}

.nl-res-inputs {
  display: flex;
  align-items: center;
  gap: 10px;
  background-color: rgba(15, 23, 42, 0.6);
  padding: 14px;
  border-radius: 14px;
  border: 1px solid var(--border-color);
}

.nl-input-group {
  flex: 1;
}

.nl-input-group label {
  display: block;
  font-size: 10px;
  font-weight: 600;
  color: var(--text-muted);
  margin-bottom: 6px;
}

.nl-input-group input {
  background: transparent;
  border: none;
  width: 100%;
  color: white;
  font-family: 'JetBrains Mono', monospace;
  font-size: 14px;
}

.nl-input-group input:focus {
  outline: none;
}

.nl-image-container {
  position: relative;
  box-shadow: 0 30px 60px -12px rgba(0, 0, 0, 0.7);
  background-color: var(--bg-darker);
  border-radius: 4px;
  overflow: hidden;
}

.nl-base-img {
  max-height: 70vh;
  display: block;
  pointer-events: none;
  opacity: 0.3;
  filter: blur(2px) grayscale(0.5);
}

.nl-crop-box {
  position: absolute;
  z-index: 10;
  border: 2px solid var(--primary);
  box-shadow: 0 0 0 9999px rgba(0, 0, 0, 0.7);
  cursor: move;
}

.nl-crop-box::after {
  content: '';
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(to right, rgba(255,255,255,0.1) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(255,255,255,0.1) 1px, transparent 1px);
  background-size: 33.33% 33.33%;
  pointer-events: none;
}

.nl-crop-preview {
  position: absolute;
  inset: 0;
  overflow: hidden;
  pointer-events: none;
}

.nl-crop-preview img {
  position: absolute;
  max-width: none;
  max-height: none;
}

.nl-handle {
  position: absolute;
  width: 14px;
  height: 14px;
  background-color: var(--primary);
  border: 3px solid var(--bg-darker);
  border-radius: 4px;
  z-index: 20;
  transition: transform 0.1s ease;
}

.nl-handle:hover {
  transform: scale(1.2);
}

.nl-handle-tl { top: -8px; left: -8px; cursor: nwse-resize; }
.nl-handle-tr { top: -8px; right: -8px; cursor: nesw-resize; }
.nl-handle-bl { bottom: -8px; left: -8px; cursor: nesw-resize; }
.nl-handle-br { bottom: -8px; right: -8px; cursor: nwse-resize; }

.nl-footer {
  height: 36px;
  border-top: 1px solid var(--border-color);
  background-color: #020617;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 24px;
  font-size: 11px;
  color: var(--text-muted);
  letter-spacing: 0.02em;
}
`;

const ASPECT_RATIOS = [
  { id: 'free', label: 'Free Form', icon: <Maximize size={18} />, value: null },
  { id: '1:1', label: 'Square', icon: <Square size={18} />, value: 1 },
  { id: '4:3', label: 'Classic', icon: <Monitor size={18} />, value: 4/3 },
  { id: '16:9', label: 'Wide', icon: <Monitor size={18} />, value: 16/9 },
  { id: '9:16', label: 'Story', icon: <Smartphone size={18} />, value: 9/16 },
  { id: '3:2', label: 'Photo', icon: <Layers size={18} />, value: 3/2 },
];

const RES_PRESETS = [16, 32, 64, 128, 256, 512];

export default function App() {
  const [image, setImage] = useState(null);
  const [imgData, setImgData] = useState({ width: 0, height: 0, src: '' });
  const [aspectRatio, setAspectRatio] = useState(null);
  const [targetRes, setTargetRes] = useState({ width: '', height: '' });
  const [crop, setCrop] = useState({ x: 10, y: 10, width: 80, height: 80 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragType, setDragType] = useState(null);

  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const fileInputRef = useRef(null);

  // Inject styles on mount to maintain a single-file structure for the previewer
  useEffect(() => {
    const styleSheet = document.createElement("style");
    styleSheet.type = "text/css";
    styleSheet.innerText = styles;
    document.head.appendChild(styleSheet);
    return () => {
      document.head.removeChild(styleSheet);
    };
  }, []);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const img = new Image();
        img.onload = () => {
          setImgData({
            src: event.target.result,
            width: img.width,
            height: img.height,
            element: img
          });
          setImage(event.target.result);
          resetCrop();
        };
        img.src = event.target.result;
      };
      reader.readAsDataURL(file);
    }
  };

  const resetCrop = () => {
    setCrop({ x: 10, y: 10, width: 80, height: 80 });
  };

  const handleResPreset = (size) => {
    setTargetRes({ width: size, height: size });
    setAspectRatio(1); 
  };

  useEffect(() => {
    if (aspectRatio && imgData.width) {
      const containerAspect = imgData.width / imgData.height;
      let newWidth, newHeight;
      if (aspectRatio > containerAspect) {
        newWidth = 80;
        newHeight = (80 / aspectRatio) * containerAspect;
      } else {
        newHeight = 80;
        newWidth = (80 * aspectRatio) / containerAspect;
      }
      setCrop(prev => ({
        ...prev,
        width: newWidth,
        height: newHeight,
        x: (100 - newWidth) / 2,
        y: (100 - newHeight) / 2
      }));
    }
  }, [aspectRatio, imgData.width, imgData.height]);

  const handleMouseDown = (e, type) => {
    e.preventDefault();
    setIsDragging(true);
    setDragType(type);
  };

  const handleMouseMove = useCallback((e) => {
    if (!isDragging || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const mouseX = ((e.clientX - rect.left) / rect.width) * 100;
    const mouseY = ((e.clientY - rect.top) / rect.height) * 100;

    setCrop(prev => {
      let { x, y, width, height } = { ...prev };
      if (dragType === 'move') {
        const deltaX = mouseX - (x + width / 2);
        const deltaY = mouseY - (y + height / 2);
        x = Math.max(0, Math.min(100 - width, x + deltaX));
        y = Math.max(0, Math.min(100 - height, y + deltaY));
      } else {
        if (dragType.includes('right')) width = Math.max(5, Math.min(100 - x, mouseX - x));
        if (dragType.includes('bottom')) height = Math.max(5, Math.min(100 - y, mouseY - y));
        if (dragType.includes('left')) {
          const newX = Math.max(0, Math.min(x + width - 5, mouseX));
          width = width + (x - newX);
          x = newX;
        }
        if (dragType.includes('top')) {
          const newY = Math.max(0, Math.min(y + height - 5, mouseY));
          height = height + (y - newY);
          y = newY;
        }
        if (aspectRatio) {
          const containerAspect = imgData.width / imgData.height;
          if (dragType.includes('right') || dragType.includes('left')) {
             height = (width / aspectRatio) * containerAspect;
          } else {
             width = (height * aspectRatio) / containerAspect;
          }
        }
      }
      return { x, y, width, height };
    });
  }, [isDragging, dragType, aspectRatio, imgData]);

  const handleMouseUp = () => {
    setIsDragging(false);
    setDragType(null);
  };

  useEffect(() => {
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [handleMouseMove]);

  const executeCrop = () => {
    if (!imgData.element) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const sourceX = (crop.x / 100) * imgData.width;
    const sourceY = (crop.y / 100) * imgData.height;
    const sourceWidth = (crop.width / 100) * imgData.width;
    const sourceHeight = (crop.height / 100) * imgData.height;
    const finalWidth = targetRes.width ? parseInt(targetRes.width) : sourceWidth;
    const finalHeight = targetRes.height ? parseInt(targetRes.height) : sourceHeight;
    canvas.width = finalWidth;
    canvas.height = finalHeight;
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(imgData.element, sourceX, sourceY, sourceWidth, sourceHeight, 0, 0, finalWidth, finalHeight);
    const croppedImageData = canvas.toDataURL('image/png');
    setImage(croppedImageData);
    const newImg = new Image();
    newImg.onload = () => {
      setImgData({ src: croppedImageData, width: newImg.width, height: newImg.height, element: newImg });
      resetCrop();
    };
    newImg.src = croppedImageData;
  };

  return (
    <div className="nl-app">
      <header className="nl-header">
        <div className="nl-logo-area">
          <div className="nl-logo-icon">
            <Lamp size={20} />
          </div>
          <h1 className="nl-logo-text">NightLamp<span>Studios</span></h1>
        </div>
        
        <div className="nl-header-actions">
          <button onClick={() => fileInputRef.current.click()} className="nl-btn nl-btn-secondary">
            <ImagePlus size={16} /> Open Image
          </button>
          {image && (
            <button onClick={() => {
              const link = document.createElement('a');
              link.download = `nightlamp-asset-${targetRes.width || 'export'}x${targetRes.height || 'export'}.png`;
              link.href = image;
              link.click();
            }} className="nl-btn nl-btn-primary">
              <Download size={16} /> Export Asset
            </button>
          )}
        </div>
        <input type="file" ref={fileInputRef} style={{display: 'none'}} accept="image/*" onChange={handleImageUpload} />
      </header>

      <main className="nl-main">
        <div className="nl-workspace">
          {!image ? (
            <div className="nl-empty-state" onClick={() => fileInputRef.current.click()}>
              <div className="nl-empty-icon"><ImagePlus size={32} /></div>
              <div style={{textAlign: 'center'}}>
                <p style={{fontSize: '18px', fontWeight: 600, color: '#e2e8f0', marginBottom: '4px'}}>NightLamp UI Suite</p>
                <p style={{fontSize: '14px', color: '#64748b'}}>Drop an image here to prepare game assets</p>
              </div>
            </div>
          ) : (
            <div className="nl-image-container">
              <div ref={containerRef} style={{position: 'relative', userSelect: 'none', cursor: isDragging ? 'grabbing' : 'default'}}>
                <img src={image} alt="Edit target" className="nl-base-img" />
                
                <div className="nl-crop-box"
                  style={{ left: `${crop.x}%`, top: `${crop.y}%`, width: `${crop.width}%`, height: `${crop.height}%` }}
                  onMouseDown={(e) => handleMouseDown(e, 'move')}
                >
                  <div className="nl-crop-preview">
                    <img src={image} alt="Crop View"
                      style={{ 
                        width: `${100 / (crop.width / 100)}%`, 
                        height: `${100 / (crop.height / 100)}%`, 
                        left: `${- (crop.x / crop.width) * 100}%`, 
                        top: `${- (crop.y / crop.height) * 100}%` 
                      }}
                    />
                  </div>
                  <div className="nl-handle nl-handle-tl" onMouseDown={(e) => { e.stopPropagation(); handleMouseDown(e, 'top-left'); }} />
                  <div className="nl-handle nl-handle-tr" onMouseDown={(e) => { e.stopPropagation(); handleMouseDown(e, 'top-right'); }} />
                  <div className="nl-handle nl-handle-bl" onMouseDown={(e) => { e.stopPropagation(); handleMouseDown(e, 'bottom-left'); }} />
                  <div className="nl-handle nl-handle-br" onMouseDown={(e) => { e.stopPropagation(); handleMouseDown(e, 'bottom-right'); }} />
                </div>
              </div>
            </div>
          )}
        </div>

        <aside className="nl-sidebar">
          <section>
            <h2 className="nl-section-title"><Scaling size={12} /> Canvas Aspect</h2>
            <div className="nl-grid-presets">
              {ASPECT_RATIOS.map((ratio) => (
                <div 
                  key={ratio.id} 
                  onClick={() => setAspectRatio(ratio.value)} 
                  className={`nl-preset-item ${aspectRatio === ratio.value ? 'active' : ''}`}
                >
                  {ratio.icon}
                  <span>{ratio.label}</span>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="nl-section-title"><Settings2 size={12} /> Export Resolution</h2>
            <div className="nl-grid-presets" style={{marginBottom: '16px'}}>
              {RES_PRESETS.map(size => (
                <div 
                  key={size} 
                  onClick={() => handleResPreset(size)} 
                  className={`nl-preset-item ${targetRes.width == size && targetRes.height == size ? 'active' : ''}`} 
                  style={{fontFamily: 'monospace'}}
                >
                  {size}x{size}
                </div>
              ))}
            </div>
            
            <div className="nl-res-inputs">
              <div className="nl-input-group">
                <label>Width</label>
                <input type="number" value={targetRes.width} onChange={e => setTargetRes({...targetRes, width: e.target.value})} placeholder="Auto" />
              </div>
              <div style={{color: '#475569', fontSize: '12px'}}>×</div>
              <div className="nl-input-group">
                <label>Height</label>
                <input type="number" value={targetRes.height} onChange={e => setTargetRes({...targetRes, height: e.target.value})} placeholder="Auto" />
              </div>
            </div>
          </section>

          <div style={{marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: '12px'}}>
             <button onClick={resetCrop} disabled={!image} className="nl-btn nl-btn-secondary" style={{width: '100%'}}>
               <RotateCcw size={14} /> Reset Area
             </button>
             <button onClick={executeCrop} disabled={!image} className="nl-btn nl-btn-primary" style={{width: '100%', padding: '14px'}}>
               <Check size={18} /> Process Selection
             </button>
          </div>
          
          <div style={{backgroundColor: 'rgba(30, 41, 59, 0.4)', padding: '16px', borderRadius: '16px'}}>
            <h3 style={{fontSize: '11px', fontWeight: 700, color: '#64748b', textTransform: 'uppercase', marginBottom: '8px'}}>Workspace Info</h3>
            <div style={{display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: '#94a3b8', marginBottom: '4px'}}>
              <span>Canvas:</span>
              <span style={{fontFamily: 'monospace'}}>{imgData.width}×{imgData.height}</span>
            </div>
            <div style={{display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: '#f59e0b', fontWeight: 700}}>
              <span>Output:</span>
              <span style={{fontFamily: 'monospace'}}>{targetRes.width || 'Native' }×{targetRes.height || 'Native' }</span>
            </div>
          </div>
        </aside>
      </main>

      <canvas ref={canvasRef} style={{display: 'none'}} />

      <footer className="nl-footer">
        <div style={{display: 'flex', gap: '16px'}}>
          <span>Game Asset Toolkit</span>
          <span>•</span>
          <span>NightLamp Studios Internal Build</span>
        </div>
        <div>v1.2.0 Stable</div>
      </footer>
    </div>
  );
}