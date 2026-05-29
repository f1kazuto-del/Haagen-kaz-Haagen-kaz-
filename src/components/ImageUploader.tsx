import React, { useState, useRef, useEffect } from 'react';
import { Upload, Crosshair, HelpCircle, AlertCircle, Sparkles } from 'lucide-react';
import { processUploadedImage } from '../utils/cursorConverter';
import { CustomCursor } from '../types';

interface ImageUploaderProps {
  onCursorChange: (cursor: CustomCursor) => void;
  activeCursor: CustomCursor;
}

export default function ImageUploader({ onCursorChange, activeCursor }: ImageUploaderProps) {
  const [dragActive, setDragActive] = useState(false);
  const [size, setSize] = useState<number>(32);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [zoomRatio, setZoomRatio] = useState<number>(8); // Visual zoom for hotspot selection

  // Trigger processing whenever size changes on an already uploaded file
  useEffect(() => {
    if (uploadedFile) {
      handleFileProcessing(uploadedFile, size);
    }
  }, [size]);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      await validateAndProcessFile(file);
    }
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      await validateAndProcessFile(file);
    }
  };

  const validateAndProcessFile = async (file: File) => {
    // Check type
    if (!file.type.match('image/.*')) {
      setErrorMsg('画像ファイル(PNG, JPG, SVGなど)を選択してください。');
      return;
    }
    setErrorMsg(null);
    setUploadedFile(file);
    await handleFileProcessing(file, size);
  };

  const handleFileProcessing = async (file: File, targetSize: number) => {
    try {
      const result = await processUploadedImage(file, targetSize);
      
      // Default hotspot to top-left (0, 0)
      onCursorChange({
        name: file.name.substring(0, 15) || 'アップロード画像',
        image: result.dataUrl,
        width: targetSize,
        height: targetSize,
        hotspotX: 0,
        hotspotY: 0
      });
    } catch (err) {
      console.error(err);
      setErrorMsg('画像の読み込みと変換に失敗しました。');
    }
  };

  const handleGridClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Calculate grid coord based on visual sizing
    const pixelWidth = rect.width / size;
    const pixelHeight = rect.height / size;

    const gridX = Math.floor(x / pixelWidth);
    const gridY = Math.floor(y / pixelHeight);

    // Clamp coordinates safely
    const posX = Math.max(0, Math.min(size - 1, gridX));
    const posY = Math.max(0, Math.min(size - 1, gridY));

    onCursorChange({
      ...activeCursor,
      hotspotX: posX,
      hotspotY: posY
    });
  };

  return (
    <div className="space-y-6">
      {/* File Upload Area */}
      <div 
        id="upload-dropzone"
        onDragEnter={handleDrag}
        onDragOver={handleDrag}
        onDragLeave={handleDrag}
        onDrop={handleDrop}
        className={`relative border-2 border-dashed rounded-2xl p-8 text-center transition-all ${
          dragActive 
            ? 'border-cyan-500 bg-cyan-950/20 shadow-[0_0_15px_rgba(6,182,212,0.15)]' 
            : 'border-zinc-800 bg-zinc-900/50 hover:border-zinc-700'
        }`}
      >
        <input 
          type="file" 
          id="cursor-file-upload" 
          accept="image/*" 
          onChange={handleFileChange}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
        />
        <div className="flex flex-col items-center justify-center space-y-3">
          <div className="p-4 bg-zinc-850 rounded-full border border-zinc-800 shadow-sm text-cyan-400">
            <Upload className="w-8 h-8" />
          </div>
          <div>
            <p className="font-semibold text-zinc-100">ここに画像をドラッグ＆ドロップ</p>
            <p className="text-xs text-zinc-400 mt-1">またはクリックしてファイルを選択 (PNG, JPG, SVGなど)</p>
          </div>
          <div className="inline-flex gap-2">
            <span className="text-[10px] bg-zinc-800 text-zinc-300 px-2 py-1 rounded">OSカーソル用 32×32 から 64×64 推奨</span>
          </div>
        </div>
      </div>

      {errorMsg && (
        <div className="flex items-center gap-3 p-4 bg-red-950/30 text-red-400 rounded-xl border border-red-900/50 text-sm">
          <AlertCircle className="w-5 h-5 flex-shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Editor Panel When Image Loaded */}
      {uploadedFile && (
        <div className="bg-zinc-900/40 rounded-2xl border border-zinc-800/80 p-5 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-sm font-semibold text-zinc-200 flex items-center gap-2">
                <Crosshair className="w-4 h-4 text-cyan-400" />
                ホットスポットの決定 (作用点設定)
              </h3>
              <p className="text-xs text-zinc-400 mt-0.5">画像のどの部分を「クリックする先端(点)」にするか拡大図をクリックして決めます。</p>
            </div>
            
            {/* Sizing Controller */}
            <div className="flex bg-zinc-950 p-1 rounded-lg border border-zinc-800/60 max-w-fit">
              {[32, 48, 64].map((sizeOption) => (
                <button
                  key={sizeOption}
                  onClick={() => setSize(sizeOption)}
                  className={`px-3 py-1 text-xs font-semibold rounded-md transition-all ${
                    size === sizeOption 
                      ? 'bg-cyan-500 text-black shadow-sm'
                      : 'text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  {sizeOption} × {sizeOption}px
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            {/* Visual Magnifier & Hotspot Selection Grid */}
            <div className="md:col-span-8 flex justify-center">
              <div className="relative border border-zinc-800 bg-zinc-950/60 p-4 rounded-xl flex flex-col items-center">
                <div className="text-[11px] text-zinc-500 mb-2 font-mono flex items-center gap-1.5 bg-zinc-900 px-2 py-0.5 rounded">
                  <span>プレビュー (全体を{zoomRatio}倍に拡大表示中)</span>
                </div>
                
                <div 
                  ref={containerRef}
                  onClick={handleGridClick}
                  className="relative cursor-crosshair border border-zinc-700/50 overflow-hidden shadow-inner selection:bg-transparent"
                  style={{
                    width: `${size * zoomRatio}px`,
                    height: `${size * zoomRatio}px`,
                    backgroundImage: 'radial-gradient(#27272a 1px, transparent 1px)',
                    backgroundSize: `${zoomRatio}px ${zoomRatio}px`
                  }}
                >
                  {/* Grid Lines Overlay */}
                  <div className="absolute inset-0 grid" style={{
                    gridTemplateColumns: `repeat(${size}, 1fr)`,
                    gridTemplateRows: `repeat(${size}, 1fr)`
                  }}>
                    {Array.from({ length: size * size }).map((_, i) => (
                      <div key={i} className="border-b border-r border-zinc-800/10 pointer-events-none" />
                    ))}
                  </div>

                  {/* Rendered Uploaded Cursor Image */}
                  <img 
                    src={activeCursor.image} 
                    alt="Uploaded Scaled Preview"
                    className="absolute inset-0 w-full h-full object-contain pointer-events-none image-render-pixelated"
                    referrerPolicy="no-referrer"
                  />

                  {/* Red Glowing Target Hotspot Marker */}
                  <div 
                    className="absolute pointer-events-none transition-all duration-75 flex items-center justify-center"
                    style={{
                      left: `${activeCursor.hotspotX * zoomRatio}px`,
                      top: `${activeCursor.hotspotY * zoomRatio}px`,
                      width: `${zoomRatio}px`,
                      height: `${zoomRatio}px`
                    }}
                  >
                    {/* Pulsing Core */}
                    <div className="absolute w-2.5 h-2.5 bg-red-500 rounded-full border border-white shadow-[0_0_8px_rgba(239,68,68,0.8)] z-20 animate-pulse" />
                    
                    {/* Targeting Hairlines */}
                    <div className="absolute h-[2px] w-24 bg-red-500/70 opacity-40 z-10" />
                    <div className="absolute w-[2px] h-24 bg-red-500/70 opacity-40 z-10" />
                  </div>
                </div>

                <div className="flex gap-4 mt-3">
                  <div className="flex items-center gap-2 text-xs text-zinc-400 bg-zinc-900 border border-zinc-800/60 px-3 py-1 rounded">
                    <span className="font-semibold text-zinc-300">現在の座標:</span>
                    <span className="font-mono text-cyan-400 bg-cyan-950/40 px-1.5 py-0.2 rounded font-bold">
                      X: {activeCursor.hotspotX}, Y: {activeCursor.hotspotY}
                    </span>
                  </div>
                  <button 
                    onClick={() => onCursorChange({ ...activeCursor, hotspotX: 0, hotspotY: 0 })}
                    className="text-xs text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800 px-3 py-1 rounded border border-zinc-800 transition"
                  >
                    (0,0)にリセット
                  </button>
                </div>
              </div>
            </div>

            {/* Live Indicator Instructions */}
            <div className="md:col-span-4 space-y-4">
              <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-800/60 text-xs text-zinc-300 space-y-3">
                <p className="font-semibold text-zinc-100 flex items-center gap-1.5">
                  <HelpCircle className="w-3.5 h-3.5 text-cyan-400" />
                  ホットスポットとは？
                </p>
                <p className="leading-relaxed text-zinc-400">
                  マウスを動かしたときに、実際に「クリックを実行」する基準点のことです。
                </p>
                <div className="grid grid-cols-2 gap-2 pt-1">
                  <div className="bg-zinc-900 p-2 rounded text-center">
                    <p className="text-[10px] text-zinc-500">標準的な矢印</p>
                    <p className="font-semibold text-white mt-0.5">左上端 (0, 0)</p>
                  </div>
                  <div className="bg-zinc-900 p-2 rounded text-center">
                    <p className="text-[10px] text-zinc-500">照準 / 十字</p>
                    <p className="font-semibold text-white mt-0.5">中央 (16, 16)</p>
                  </div>
                </div>
                <p className="text-[10px] text-zinc-500 leading-relaxed border-t border-zinc-800/60 pt-2 flex items-start gap-1">
                  <Sparkles className="w-3 h-3 text-amber-400 flex-shrink-0 mt-0.5" />
                  <span>拡大図をクリックしたところが即時に適用されます。画面全体を動かしてテストしてみてください！</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
