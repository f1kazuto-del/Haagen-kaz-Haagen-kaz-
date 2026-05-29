import React, { useState, useEffect, useRef } from 'react';
import { Paintbrush, Eraser, AlignCenter, RefreshCw, Eye, EyeOff, LayoutGrid, Check, Wand2 } from 'lucide-react';
import { CustomCursor } from '../types';

interface PixelEditorProps {
  onCursorChange: (cursor: CustomCursor) => void;
  activeCursor: CustomCursor;
}

const DEFAULT_PALETTE = [
  '#000000', '#ffffff', '#ef4444', '#f97316', 
  '#eab308', '#22c55e', '#06b6d4', '#6366f1', 
  '#a855f7', '#ec4899', 'transparent'
];

export default function PixelEditor({ onCursorChange, activeCursor }: PixelEditorProps) {
  const gridSize = 32;
  const [pixels, setPixels] = useState<string[][]>(() => 
    Array(32).fill(null).map(() => Array(32).fill(''))
  );
  const [activeColor, setActiveColor] = useState<string>('#000000');
  const [activeTool, setActiveTool] = useState<'pen' | 'eraser' | 'bucket' | 'hotspot'>('pen');
  const [showGrid, setShowGrid] = useState<boolean>(true);
  const [customColor, setCustomColor] = useState<string>('#1de9b6');
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isDrawingRef = useRef<boolean>(false);

  // Synchronize pixel grid when cursor is chosen from external presets or reset
  // Avoid loop by checking if the canvas generated URL is same
  useEffect(() => {
    // If it's a custom draw, don't write over, but if activeCursor was reset or changed from preset
    if (activeCursor.name !== 'ドロー・カーソル' && activeCursor.image) {
      loadFromImage(activeCursor.image);
    }
  }, [activeCursor.image]);

  // Redraw the main cursor canvas whenever the pixel states or hotspot changes
  useEffect(() => {
    renderGridToCanvas();
  }, [pixels, activeCursor.hotspotX, activeCursor.hotspotY]);

  // Load an external cursor image, drawing it in 32x32 pixel cells
  const loadFromImage = (dataUrl: string) => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = gridSize;
      canvas.height = gridSize;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.clearRect(0, 0, gridSize, gridSize);
        ctx.drawImage(img, 0, 0, gridSize, gridSize);
        const imgData = ctx.getImageData(0, 0, gridSize, gridSize);
        const newPixels = Array(gridSize).fill(null).map(() => Array(gridSize).fill(''));
        
        for (let y = 0; y < gridSize; y++) {
          for (let x = 0; x < gridSize; x++) {
            const idx = (y * gridSize + x) * 4;
            const r = imgData.data[idx];
            const g = imgData.data[idx + 1];
            const b = imgData.data[idx + 2];
            const a = imgData.data[idx + 3];
            
            if (a > 20) { // Keep if opaque enough
              const hex = '#' + [r, g, b].map(v => v.toString(16).padStart(2, '0')).join('');
              newPixels[y][x] = hex;
            } else {
              newPixels[y][x] = '';
            }
          }
        }
        setPixels(newPixels);
      }
    };
    img.src = dataUrl;
  };

  // Renders the drawing grid to an in-memory high DPI `<canvas>` & triggers `onCursorChange`
  const renderGridToCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, gridSize, gridSize);
    
    for (let y = 0; y < gridSize; y++) {
      for (let x = 0; x < gridSize; x++) {
        const color = pixels[y][x];
        if (color && color !== 'transparent') {
          ctx.fillStyle = color;
          ctx.fillRect(x, y, 1, 1);
        }
      }
    }

    const dataUrl = canvas.toDataURL('image/png');
    // Call parent update to immediately reflect drawing
    onCursorChange({
      name: 'ドロー・カーソル',
      image: dataUrl,
      width: gridSize,
      height: gridSize,
      hotspotX: activeCursor.hotspotX,
      hotspotY: activeCursor.hotspotY
    });
  };

  // Paint cell action
  const handleCellAction = (row: number, col: number) => {
    if (activeTool === 'hotspot') {
      onCursorChange({
        ...activeCursor,
        hotspotX: col,
        hotspotY: row
      });
      return;
    }

    const newGrid = pixels.map(r => [...r]);
    
    if (activeTool === 'pen') {
      newGrid[row][col] = activeColor === 'transparent' ? '' : activeColor;
      setPixels(newGrid);
    } else if (activeTool === 'eraser') {
      newGrid[row][col] = '';
      setPixels(newGrid);
    } else if (activeTool === 'bucket') {
      const targetColor = pixels[row][col];
      const replacementColor = activeColor === 'transparent' ? '' : activeColor;
      if (targetColor === replacementColor) return;
      
      const flooded = floodFill(pixels, row, col, targetColor, replacementColor);
      setPixels(flooded);
    }
  };

  // Perform flood fill BFS
  const floodFill = (grid: string[][], startR: number, startC: number, target: string, replacement: string): string[][] => {
    const output = grid.map(r => [...r]);
    const queue: [number, number][] = [[startR, startC]];
    
    while(queue.length > 0) {
      const [r, c] = queue.shift()!;
      if (r < 0 || r >= gridSize || c < 0 || c >= gridSize) continue;
      if (output[r][c] !== target) continue;
      
      output[r][c] = replacement;
      queue.push([r + 1, c]);
      queue.push([r - 1, c]);
      queue.push([r, c + 1]);
      queue.push([r, c - 1]);
    }
    return output;
  };

  const handleCellMouseEnter = (row: number, col: number) => {
    if (!isDrawingRef.current) return;
    if (activeTool === 'hotspot' || activeTool === 'bucket') return;

    const newGrid = pixels.map(r => [...r]);
    if (activeTool === 'pen') {
      newGrid[row][col] = activeColor === 'transparent' ? '' : activeColor;
      setPixels(newGrid);
    } else if (activeTool === 'eraser') {
      newGrid[row][col] = '';
      setPixels(newGrid);
    }
  };

  const clearCanvas = () => {
    if (confirm('キャンバスをクリアして初期化しますか？')) {
      const cleaned = Array(32).fill(null).map(() => Array(32).fill(''));
      setPixels(cleaned);
      onCursorChange({
        ...activeCursor,
        hotspotX: 0,
        hotspotY: 0
      });
    }
  };

  // Pre-load standard outline arrow design helper
  const loadArrowTemplate = () => {
    const template = Array(32).fill(null).map(() => Array(32).fill(''));
    
    // Generate Classic White Arrow outline
    for (let r = 0; r < 18; r++) {
      for (let c = 0; c <= r; c++) {
        if (r < 14 && c < r && r > 2 && c > 0) {
          template[r][c] = '#ffffff'; // Fill
        } else if (r <= 15) {
          template[r][c] = '#000000'; // Border
        }
      }
    }
    // Handle shaft
    for (let i = 11; i < 22; i++) {
      template[i][i - 3] = '#ffffff';
      template[i][i - 2] = '#ffffff';
      template[i][i - 4] = '#000000';
      template[i][i - 1] = '#000000';
    }
    // Bottom border of pointer
    template[15][11] = '#000000';
    template[15][12] = '#000000';
    template[14][11] = '#000000';
    template[16][12] = '#000000';
    template[17][13] = '#000000';
    template[18][14] = '#000000';
    template[19][15] = '#000000';
    template[20][16] = '#000000';
    template[21][17] = '#000000';
    template[22][18] = '#000000';
    template[22][19] = '#000000';
    template[21][19] = '#000000';

    setPixels(template);
    onCursorChange({
      ...activeCursor,
      hotspotX: 0,
      hotspotY: 0
    });
  };

  const loadCrosshairTemplate = () => {
    const template = Array(32).fill(null).map(() => Array(32).fill(''));
    const mid = 16;
    
    // Circle crosshair
    for (let r = 0; r < 32; r++) {
      for (let c = 0; c < 32; r++) {
        // Build precision circle
      }
    }

    // Direct paint
    for(let i = 4; i < 28; i++) {
      if (i !== mid && i !== mid - 1 && i !== mid + 1) {
        template[mid][i] = '#00f3ff';
        template[i][mid] = '#00f3ff';
      }
    }
    // Middle dot
    template[mid][mid] = '#ef4444';

    // Borders
    template[mid-1][mid-1] = '#ffffff';
    template[mid-1][mid+1] = '#ffffff';
    template[mid+1][mid-1] = '#ffffff';
    template[mid+1][mid+1] = '#ffffff';

    setPixels(template);
    onCursorChange({
      ...activeCursor,
      hotspotX: mid,
      hotspotY: mid
    });
  };

  return (
    <div className="bg-zinc-900/40 rounded-2xl border border-zinc-800/80 p-5 space-y-5">
      {/* Hidden Render Canvas */}
      <canvas ref={canvasRef} width={gridSize} height={gridSize} className="hidden" />

      {/* Editor Grid & Actions Workspace */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* Drawing Canvas Area (8 cols) */}
        <div className="md:col-span-8 flex flex-col items-center">
          <div className="flex gap-2 mb-3 bg-zinc-950 p-1.5 rounded-lg border border-zinc-800/80">
            <button
              onClick={() => setActiveTool('pen')}
              className={`p-2 rounded ${activeTool === 'pen' ? 'bg-cyan-500 text-black' : 'text-zinc-400 hover:text-white'}`}
              title="ペン (描画)"
            >
              <Paintbrush className="w-4 h-4" />
            </button>
            <button
              onClick={() => setActiveTool('eraser')}
              className={`p-2 rounded ${activeTool === 'eraser' ? 'bg-cyan-500 text-black' : 'text-zinc-400 hover:text-white'}`}
              title="消しゴム"
            >
              <Eraser className="w-4 h-4" />
            </button>
            <button
              onClick={() => setActiveTool('bucket')}
              className={`p-2 rounded ${activeTool === 'bucket' ? 'bg-cyan-500 text-black' : 'text-zinc-400 hover:text-white'}`}
              title="塗りつぶし"
            >
              <Wand2 className="w-4 h-4" />
            </button>
            <button
              onClick={() => setActiveTool('hotspot')}
              className={`p-2 rounded flex items-center gap-1 ${activeTool === 'hotspot' ? 'bg-red-500 text-white' : 'text-zinc-400 hover:text-white'}`}
              title="作用点 (ホットスポット) 指定"
            >
              <AlignCenter className="w-4 h-4" />
              <span className="text-[10px] hidden sm:inline">作用点</span>
            </button>
            <div className="w-[1px] bg-zinc-800 my-1 mx-1" />
            <button
              onClick={() => setShowGrid(!showGrid)}
              className={`p-2 rounded ${showGrid ? 'bg-zinc-800 text-cyan-400' : 'text-zinc-500'}`}
              title="グリッド切り替え"
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button
              onClick={clearCanvas}
              className="p-2 rounded text-zinc-400 hover:text-red-400 transition hover:bg-red-950/20"
              title="全クリア"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
          </div>

          {/* Core Pixel Grid container */}
          <div 
            className="border-2 border-zinc-800 bg-zinc-950 p-2 rounded-xl flex items-center justify-center overflow-auto max-w-full select-none"
            onMouseDown={() => { isDrawingRef.current = true; }}
            onMouseUp={() => { isDrawingRef.current = false; }}
            onMouseLeave={() => { isDrawingRef.current = false; }}
          >
            <div 
              style={{
                display: 'grid',
                gridTemplateColumns: `repeat(${gridSize}, 12px)`,
                gridTemplateRows: `repeat(${gridSize}, 12px)`,
                gap: showGrid ? '1px' : '0px',
                backgroundColor: showGrid ? '#18181b' : 'transparent',
              }}
              className="bg-zinc-900 border border-zinc-850"
            >
              {pixels.map((row, rIdx) =>
                row.map((color, cIdx) => {
                  const isHotspot = cIdx === activeCursor.hotspotX && rIdx === activeCursor.hotspotY;
                  return (
                    <div
                      key={`${rIdx}-${cIdx}`}
                      onClick={() => handleCellAction(rIdx, cIdx)}
                      onMouseEnter={() => handleCellMouseEnter(rIdx, cIdx)}
                      onDragStart={(e) => e.preventDefault()}
                      style={{
                        backgroundColor: color || 'transparent',
                        backgroundImage: color ? 'none' : 'radial-gradient(#27272a 1px, transparent 1px)',
                        backgroundSize: '4px 4px',
                        backgroundPosition: 'center',
                      }}
                      className={`w-3 h-3 cursor-crosshair transition-all relative ${
                        showGrid ? 'hover:scale-[1.15] hover:z-10' : ''
                      }`}
                    >
                      {/* Hotspot Target Crosshair Overlay */}
                      {isHotspot && (
                        <div className="absolute inset-x-0 inset-y-0 flex items-center justify-center pointer-events-none z-20">
                          <div className="w-2.5 h-2.5 bg-red-500 rounded-full border border-white shadow-[0_0_5px_rgba(239,68,68,0.9)] animate-pulse" />
                        </div>
                      )}
                    </div>
                  )
                })
              )}
            </div>
          </div>
        </div>

        {/* Color Palette, Custom Options, Sandbox Templates (4 cols) */}
        <div className="md:col-span-4 flex flex-col justify-between space-y-4">
          <div className="space-y-4">
            {/* Color Select Grid */}
            <div>
              <h4 className="text-xs font-semibold text-zinc-300 mb-2">パレットカラー</h4>
              <div className="grid grid-cols-4 gap-2">
                {DEFAULT_PALETTE.map((color) => (
                  <button
                    key={color}
                    onClick={() => {
                      setActiveColor(color);
                      if (activeTool === 'eraser' || activeTool === 'hotspot') {
                        setActiveTool('pen');
                      }
                    }}
                    style={{ backgroundColor: color === 'transparent' ? '#18181b' : color }}
                    className={`h-8 rounded-lg border transition-all flex items-center justify-center relative ${
                      activeColor === color && activeTool !== 'eraser' && activeTool !== 'hotspot'
                        ? 'border-cyan-400 scale-105 shadow-[0_0_8px_rgba(6,182,212,0.3)]'
                        : 'border-zinc-800 hover:border-zinc-700'
                    }`}
                  >
                    {color === 'transparent' && (
                      <span className="text-[9px] text-zinc-500 font-semibold font-sans">Eraser</span>
                    )}
                    {activeColor === color && activeTool !== 'eraser' && activeTool !== 'hotspot' && (
                      <Check className={`w-3.5 h-3.5 ${color === '#ffffff' || color === 'transparent' ? 'text-black' : 'text-white'}`} />
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Custom Palette Color picker */}
            <div className="bg-zinc-950 p-3 rounded-xl border border-zinc-800/60 flex items-center justify-between gap-3">
              <div className="text-xs text-zinc-400">カスタムカラー</div>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={customColor}
                  onChange={(e) => {
                    setCustomColor(e.target.value);
                    setActiveColor(e.target.value);
                    if (activeTool === 'eraser' || activeTool === 'hotspot') {
                      setActiveTool('pen');
                    }
                  }}
                  className="w-8 h-8 rounded border-none bg-transparent cursor-pointer"
                />
                <span className="font-mono text-xs text-zinc-200">{customColor.toUpperCase()}</span>
              </div>
            </div>

            {/* Base Draw Templates */}
            <div className="border border-zinc-800/50 rounded-xl p-3 bg-zinc-950/40">
              <h4 className="text-[11px] font-semibold text-zinc-400 mb-2">標準型テンプレート</h4>
              <div className="flex gap-2">
                <button
                  onClick={loadArrowTemplate}
                  className="flex-1 text-[11px] bg-zinc-900 border border-zinc-800 text-zinc-300 hover:bg-zinc-800 px-2 py-1.5 rounded transition"
                >
                  矢印型
                </button>
                <button
                  onClick={loadCrosshairTemplate}
                  className="flex-1 text-[11px] bg-zinc-900 border border-zinc-800 text-zinc-300 hover:bg-zinc-800 px-2 py-1.5 rounded transition"
                >
                  クロスヘア型
                </button>
              </div>
            </div>
          </div>

          {/* Information box */}
          <div className="bg-zinc-950/80 p-3.5 rounded-xl border border-zinc-800 text-[11px] text-zinc-400 leading-relaxed space-y-1.5">
            <p className="font-semibold text-white">操作アクションのヒント:</p>
            <ul className="list-disc list-inside space-y-1">
              <li>クリックしたままドラッグすると連続して描けます。</li>
              <li><span className="text-red-400 font-medium">作用点モード</span>に変更すると、マウスクリックを行う基準のピクセル(赤い丸)を選択できます。</li>
              <li>すべての変更はリアルタイムにカーソルへ反映されます！</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
