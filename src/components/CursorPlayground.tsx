import React, { useState, useEffect, useRef } from 'react';
import { Target, Play, RotateCcw, Sparkles, Footprints, MousePointerClick, Hourglass, HelpCircle, Ban, TextCursor, Move, Link } from 'lucide-react';
import { CustomCursor, CursorPack, CursorRole } from '../types';

interface CursorPlaygroundProps {
  cursorPack: CursorPack;
  activeRole: CursorRole;
}

interface Particle {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  maxLife: number;
  life: number;
}

interface Balloon {
  id: number;
  x: number;
  y: number;
  size: number;
  color: string;
  popped: boolean;
  speedY: number;
}

const BALLOON_COLORS = ['#ff4081', '#00e5ff', '#ffeb3b', '#e040fb', '#00e676', '#ff9100'];

export default function CursorPlayground({ cursorPack, activeRole }: CursorPlaygroundProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  // Custom Playground Mode Switch
  const [playMode, setPlayMode] = useState<'interactive' | 'game'>('interactive');

  // Busy Simulation Trigger
  const [isBusySimulated, setIsBusySimulated] = useState(false);
  const [busyProgress, setBusyProgress] = useState(0);

  // Drag simulation
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const dragBoxRef = useRef<HTMLDivElement>(null);

  // Game state
  const [score, setScore] = useState(0);
  const [clicks, setClicks] = useState(0);
  const [targetPos, setTargetPos] = useState({ x: 50, y: 50 });
  const [gameActive, setGameActive] = useState(false);
  const [timer, setTimer] = useState(15);
  const [highScore, setHighScore] = useState(0);

  // Floating Balloons state
  const [balloons, setBalloons] = useState<Balloon[]>([]);

  // Particle engine state (kept in a ref to avoid React state lag)
  const particlesRef = useRef<Particle[]>([]);
  const nextParticleId = useRef(0);

  // Simulated busy timer
  useEffect(() => {
    let interval: any;
    if (isBusySimulated) {
      interval = setInterval(() => {
        setBusyProgress(prev => {
          if (prev >= 100) {
            setIsBusySimulated(false);
            return 0;
          }
          return prev + 5;
        });
      }, 100);
    }
    return () => clearInterval(interval);
  }, [isBusySimulated]);

  // Setup/resize canvas and run particle loops
  useEffect(() => {
    let animationId: number;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const resizeCanvas = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * window.devicePixelRatio;
      canvas.height = rect.height * window.devicePixelRatio;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Particle render loop
    const ctx = canvas.getContext('2d');
    const renderLoop = () => {
      if (ctx && canvas) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.scale(window.devicePixelRatio, window.devicePixelRatio);

        // Update & Render particles
        particlesRef.current = particlesRef.current.map(p => ({
          ...p,
          x: p.x + p.vx,
          y: p.y + p.vy,
          life: p.life - 1
        })).filter(p => p.life > 0);

        particlesRef.current.forEach(p => {
          const ratio = p.life / p.maxLife;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * ratio, 0, Math.PI * 2);
          ctx.fillStyle = p.color;
          ctx.globalAlpha = ratio;
          ctx.shadowBlur = 8;
          ctx.shadowColor = p.color;
          ctx.fill();
        });

        ctx.globalAlpha = 1;
        ctx.shadowBlur = 0;
        ctx.scale(1 / window.devicePixelRatio, 1 / window.devicePixelRatio);
      }
      animationId = requestAnimationFrame(renderLoop);
    };
    animationId = requestAnimationFrame(renderLoop);

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationId);
    };
  }, []);

  // Timer Countdown loop for game
  useEffect(() => {
    let interval: any;
    if (gameActive && timer > 0) {
      interval = setInterval(() => {
        setTimer(prev => prev - 1);
      }, 1000);
    } else if (timer === 0) {
      setGameActive(false);
      if (score > highScore) {
        setHighScore(score);
      }
    }
    return () => clearInterval(interval);
  }, [gameActive, timer, score, highScore]);

  // Balloon Spawning & Raising loop (only in game mode)
  useEffect(() => {
    if (playMode !== 'game') return;

    spawnInitialBalloons();

    const interval = setInterval(() => {
      setBalloons(prev => {
        // Move balloons up
        const moved = prev.map(b => ({
          ...b,
          y: b.y - b.speedY
        }));
        
        // Remove offscreen, spawn replacements
        const onScreen = moved.filter(b => b.y > -50 && !b.popped);
        while (onScreen.length < 8) {
          onScreen.push(createRandomBalloon());
        }
        return onScreen;
      });
    }, 40);

    return () => clearInterval(interval);
  }, [playMode]);

  const createRandomBalloon = (): Balloon => {
    return {
      id: Math.random(),
      x: 10 + Math.random() * 80,
      y: 110,
      size: 25 + Math.random() * 20,
      color: BALLOON_COLORS[Math.floor(Math.random() * BALLOON_COLORS.length)],
      popped: false,
      speedY: 1.1 + Math.random() * 1.5
    };
  };

  const spawnInitialBalloons = () => {
    const list: Balloon[] = [];
    for (let i = 0; i < 8; i++) {
      list.push({
        ...createRandomBalloon(),
        y: 20 + Math.random() * 80
      });
    }
    setBalloons(list);
  };

  // Sparkle trail inner emit
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const hue = (Date.now() / 15) % 360;
    const color = `hsla(${hue}, 95%, 65%, 0.8)`;

    for (let i = 0; i < 2; i++) {
      particlesRef.current.push({
        id: nextParticleId.current++,
        x,
        y,
        vx: (Math.random() - 0.5) * 1.2,
        vy: (Math.random() - 0.5) * 1.2 + 0.2,
        size: 3 + Math.random() * 4,
        color,
        maxLife: 25 + Math.floor(Math.random() * 15),
        life: 25 + Math.floor(Math.random() * 15)
      });
    }

    // Handle box dragging mechanics
    if (isDragging && dragBoxRef.current) {
      const boxRect = dragBoxRef.current.getBoundingClientRect();
      const parentRect = containerRef.current.getBoundingClientRect();
      
      const nextX = x - dragOffset.x;
      const nextY = y - dragOffset.y;

      // Restrict box within bounds of parent
      const clientWidthLimit = parentRect.width - boxRect.width;
      const clientHeightLimit = parentRect.height - boxRect.height;

      const boundedX = Math.max(10, Math.min(clientWidthLimit - 10, nextX));
      const boundedY = Math.max(10, Math.min(clientHeightLimit - 10, nextY));

      dragBoxRef.current.style.left = `${boundedX}px`;
      dragBoxRef.current.style.top = `${boundedY}px`;
    }
  };

  const triggerClickEffect = (x: number, y: number, isGameTarget: boolean = false) => {
    const burstColor = isGameTarget ? '#f43f5e' : '#06b6d4';
    for (let i = 0; i < 12; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 1.2 + Math.random() * 2.8;
      particlesRef.current.push({
        id: nextParticleId.current++,
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        size: 2 + Math.random() * 3,
        color: burstColor,
        maxLife: 15 + Math.floor(Math.random() * 15),
        life: 15 + Math.floor(Math.random() * 15)
      });
    }
  };

  const handleContainerClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    setClicks(prev => prev + 1);
    triggerClickEffect(x, y);
  };

  const startGame = () => {
    setScore(0);
    setTimer(15);
    setGameActive(true);
    relocateTarget();
  };

  const relocateTarget = () => {
    setTargetPos({
      x: 15 + Math.random() * 70,
      y: 20 + Math.random() * 60
    });
  };

  const handleTargetHit = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!gameActive) return;

    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      triggerClickEffect(x, y, true);
    }

    setScore(prev => prev + 1);
    relocateTarget();
  };

  const popBalloon = (bId: number, e: React.MouseEvent) => {
    e.stopPropagation();
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const poppedBalloon = balloons.find(b => b.id === bId);
    if (poppedBalloon) {
      for (let i = 0; i < 18; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 2 + Math.random() * 3.5;
        particlesRef.current.push({
          id: nextParticleId.current++,
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.8,
          size: 3 + Math.random() * 4,
          color: poppedBalloon.color,
          maxLife: 20 + Math.floor(Math.random() * 15),
          life: 20 + Math.floor(Math.random() * 15)
        });
      }
    }

    setBalloons(prev => prev.map(b => b.id === bId ? { ...b, popped: true } : b));
    setScore(s => s + 2);
  };

  const handleDragStart = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!dragBoxRef.current || !containerRef.current) return;
    
    const boxRect = dragBoxRef.current.getBoundingClientRect();
    const parentRect = containerRef.current.getBoundingClientRect();
    
    const clickXWithinBox = e.clientX - boxRect.left;
    const clickYWithinBox = e.clientY - boxRect.top;

    setDragOffset({ x: clickXWithinBox, y: clickYWithinBox });
    setIsDragging(true);

    // Capture pointer events
    document.addEventListener('mouseup', handleDragEnd);
  };

  const handleDragEnd = () => {
    setIsDragging(false);
    document.removeEventListener('mouseup', handleDragEnd);
  };

  const triggerBusySimulation = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isBusySimulated) return;
    setIsBusySimulated(true);
    setBusyProgress(0);
  };

  // Helper to resolve custom cursor styling for a specific role
  const getRoleCursorStyle = (roleId: CursorRole): string => {
    const cursor = cursorPack[roleId];
    if (cursor && cursor.image) {
      return `url("${cursor.image}") ${cursor.hotspotX} ${cursor.hotspotY}, auto`;
    }
    // Fallbacks
    if (roleId === 'link') return 'pointer';
    if (roleId === 'text') return 'text';
    if (roleId === 'help') return 'help';
    if (roleId === 'unavailable') return 'not-allowed';
    if (roleId === 'busy') return 'wait';
    if (roleId === 'working') return 'progress';
    if (roleId === 'move') return 'move';
    return 'default';
  };

  // Determine active composite cursor applying to the overall sandbox frame based on current states
  const getOverallPlaygroundCursorStyle = (): string => {
    if (isBusySimulated) {
      return getRoleCursorStyle('busy');
    }
    if (isDragging) {
      return getRoleCursorStyle('move');
    }
    // Otherwise use currently active global role
    return getRoleCursorStyle(activeRole);
  };

  return (
    <div className="space-y-4">
      
      {/* Tab Switcher between simulation of web elements and raw mini-game */}
      <div className="flex bg-zinc-950 p-1.5 rounded-xl border border-zinc-850 max-w-sm">
        <button
          onClick={() => setPlayMode('interactive')}
          className={`flex-1 py-1 px-3 rounded-lg text-[11px] font-bold transition flex items-center justify-center gap-1.5 cursor-pointer ${
            playMode === 'interactive' 
              ? 'bg-zinc-900 border border-zinc-850 text-cyan-400 shadow-sm' 
              : 'text-zinc-500 hover:text-zinc-300'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5" />
          役割別のホバー体験 (Web mockup)
        </button>
        <button
          onClick={() => setPlayMode('game')}
          className={`flex-1 py-1 px-3 rounded-lg text-[11px] font-bold transition flex items-center justify-center gap-1.5 cursor-pointer ${
            playMode === 'game' 
              ? 'bg-zinc-900 border border-zinc-850 text-cyan-400 shadow-sm' 
              : 'text-zinc-500 hover:text-zinc-300'
          }`}
        >
          <Target className="w-3.5 h-3.5" />
          風船 Aim ゲーム
        </button>
      </div>

      {/* Main Sandbox Frame Wrapper */}
      <div 
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onClick={handleContainerClick}
        style={{ cursor: getOverallPlaygroundCursorStyle() }}
        className="w-full h-96 relative rounded-2xl bg-zinc-950 border border-zinc-850 shadow-[inset_0_4px_30px_rgba(0,0,0,0.65)] overflow-hidden select-none"
      >
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />

        {/* 1. INTERACTIVE WEB PAGE MOCKUP PANEL */}
        {playMode === 'interactive' && (
          <div className="absolute inset-0 p-6 flex flex-col justify-between pointer-events-none">
            {/* Top Bar simulated headers */}
            <div className="w-full flex justify-between items-center bg-zinc-900/40 p-3 rounded-xl border border-zinc-800/40 backdrop-blur-sm pointer-events-auto">
              <span className="text-[10px] font-mono text-zinc-500 font-bold tracking-tight">MOCKUP_ENVIRONMENT_CONTAINER</span>
              <div 
                style={{ cursor: getRoleCursorStyle('help') }}
                className="flex items-center gap-1.5 bg-zinc-950 px-2.5 py-1 rounded-md border border-zinc-800 text-[10px] text-zinc-400 transition hover:text-white"
              >
                <HelpCircle className="w-3 h-3 text-cyan-400" />
                <span>ヘルプを検索する</span>
              </div>
            </div>

            {/* Middle Grid of Interactive Zones */}
            <div className="grid grid-cols-2 gap-4 my-auto w-full max-w-xl mx-auto pointer-events-auto">
              {/* Item A: Link Buttons Select */}
              <div className="p-4 rounded-xl bg-zinc-900/60 border border-zinc-850 flex flex-col items-center justify-center space-y-2 text-center">
                <p className="text-[10px] text-zinc-500 font-mono">LINK SELECT (ポインター)</p>
                <button
                  style={{ cursor: getRoleCursorStyle('link') }}
                  onClick={(e) => { e.stopPropagation(); alert('リンクのクリック成功！'); }}
                  className="bg-cyan-500/10 border border-cyan-400/30 text-cyan-300 text-[11px] font-bold px-4 py-2 rounded-lg hover:bg-cyan-500/25 hover:border-cyan-400 transition w-full"
                >
                  <span className="flex items-center justify-center gap-1.5">
                    <Link className="w-3.5 h-3.5" />
                    リンク用ボタン
                  </span>
                </button>
              </div>

              {/* Item B: Text Inputs focus */}
              <div className="p-4 rounded-xl bg-zinc-900/60 border border-zinc-850 flex flex-col items-center justify-center space-y-2 text-center">
                <p className="text-[10px] text-zinc-500 font-mono">TEXT SELECT</p>
                <div 
                  style={{ cursor: getRoleCursorStyle('text') }}
                  className="w-full bg-zinc-950 border border-zinc-800/80 rounded-lg p-2 text-left flex items-center justify-between text-zinc-400 text-[10px]"
                >
                  <span className="truncate">ここにカーソルをのせるとI字型に...</span>
                  <TextCursor className="w-3.5 h-3.5 text-zinc-600" />
                </div>
              </div>

              {/* Item C: Busy Spinner simulation */}
              <div className="p-4 rounded-xl bg-zinc-900/60 border border-zinc-850 flex flex-col items-center justify-center space-y-2 text-center relative overflow-hidden">
                <p className="text-[10px] text-zinc-500 font-mono">BUSY REACTION</p>
                <button
                  style={{ cursor: getRoleCursorStyle('working') }}
                  onClick={triggerBusySimulation}
                  disabled={isBusySimulated}
                  className="bg-zinc-950 border border-zinc-800 text-zinc-300 hover:text-white hover:border-zinc-700 text-[11px] font-bold px-4 py-2 rounded-lg transition w-full disabled:opacity-30"
                >
                  {isBusySimulated ? '処理を待機中...' : '2秒間ビジーにする'}
                </button>

                {isBusySimulated && (
                  <div className="absolute inset-0 bg-black/90 flex flex-col items-center justify-center space-y-1.5">
                    <Hourglass className="w-4 h-4 text-cyan-400 animate-spin" />
                    <p className="text-[9px] text-cyan-400 font-mono">LOADING ({busyProgress}%)</p>
                  </div>
                )}
              </div>

              {/* Item D: Not Allowed / Forbidden bounds */}
              <div 
                style={{ cursor: getRoleCursorStyle('unavailable') }}
                className="p-4 rounded-xl bg-red-950/10 border border-red-950/45 flex flex-col items-center justify-center space-y-1 text-center select-none"
              >
                <p className="text-[10px] text-red-400 font-mono flex items-center gap-1">
                  <Ban className="w-3 h-3 text-red-500" />
                  UNAVAILABLE AREA
                </p>
                <p className="text-[9px] text-zinc-500 leading-normal">
                  ここに入ると禁止マーク（選択不可）になります
                </p>
              </div>
            </div>

            {/* Draggable box representing Move role */}
            <div 
              ref={dragBoxRef}
              onMouseDown={handleDragStart}
              style={{ 
                cursor: getRoleCursorStyle('move'),
                position: 'absolute',
                left: '70px',
                top: '160px',
              }}
              className="px-4 py-3 bg-zinc-900 border border-zinc-800 text-white rounded-xl shadow-xl flex items-center gap-2 pointer-events-auto z-20 select-none hover:border-cyan-500 transition-colors"
            >
              <Move className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
              <div className="text-[10px] leading-tight select-none">
                <p className="font-bold">MOVE (移動ポインタ)</p>
                <p className="text-[8px] text-zinc-500 mt-0.5">ここをドラッグして動かせます</p>
              </div>
            </div>

            {/* Footer tips */}
            <div className="w-full text-center text-[10px] text-zinc-500 font-medium">
              ※ 各エリアに入ると、適用された「対応する状態」のカーソル形状が体験できます。
            </div>
          </div>
        )}

        {/* 2. BALLOON AIM GAME PANEL */}
        {playMode === 'game' && (
          <div className="absolute inset-0 pointer-events-none">
            {/* Balloons (only in game) */}
            {balloons.map(b => !b.popped && (
              <div
                key={b.id}
                onClick={(e) => popBalloon(b.id, e)}
                style={{
                  left: `${b.x}%`,
                  top: `${b.y}%`,
                  width: `${b.size}px`,
                  height: `${b.size * 1.25}px`,
                  backgroundColor: b.color,
                  boxShadow: `inset -5px -5px 12px rgba(0,0,0,0.3), 0 5px 15px ${b.color}20`,
                  cursor: getRoleCursorStyle('normal')
                }}
                className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full cursor-pointer hover:scale-[1.08] transition-transform duration-75 flex flex-col justify-end items-center pointer-events-auto"
              >
                <div className="w-[1px] h-12 bg-zinc-800 translate-y-12" />
                <div 
                  style={{ borderBottomColor: b.color }} 
                  className="w-0 h-0 border-l-[3.5px] border-l-transparent border-r-[3.5px] border-r-transparent border-b-[6px] translate-y-[5px]" 
                />
              </div>
            ))}

            {/* Red Reflex Target */}
            {gameActive && (
              <button
                onClick={handleTargetHit}
                style={{
                  left: `${targetPos.x}%`,
                  top: `${targetPos.y}%`,
                  cursor: getRoleCursorStyle('normal')
                }}
                className="absolute -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-red-500 rounded-full border-[3px] border-white ring-4 ring-red-500/20 flex items-center justify-center animate-pulse shadow-lg scale-100 hover:scale-[1.08] transition-transform duration-100 pointer-events-auto"
              >
                <Target className="w-5 h-5 text-white" />
              </button>
            )}

            {/* Info panel */}
            <div className="absolute bottom-3 left-3 bg-zinc-900/90 border border-zinc-700/50 rounded-lg px-3 py-1.5 flex gap-4 text-xs font-mono text-zinc-400 backdrop-blur">
              <span className="flex items-center gap-1">
                <Footprints className="w-3.5 h-3.5 text-cyan-400" />
                パーティクルON
              </span>
              <span className="flex items-center gap-1">
                <MousePointerClick className="w-3.5 h-3.5 text-cyan-400" />
                クリック数: {clicks}
              </span>
            </div>

            {/* Game Controller Badge */}
            <div className="absolute top-3 right-3 bg-zinc-900/95 border border-zinc-850 rounded-xl p-3 text-[11px] flex gap-4 items-center backdrop-blur shadow-md pointer-events-auto">
              {gameActive ? (
                <>
                  <div className="flex flex-col">
                    <span className="text-[9px] text-zinc-500 uppercase font-mono">TIME_LEFT</span>
                    <span className="font-mono font-bold text-base text-amber-400">{timer}s</span>
                  </div>
                  <div className="h-6 w-[1px] bg-zinc-800" />
                  <div className="flex flex-col">
                    <span className="text-[9px] text-zinc-500 uppercase font-mono">GAME_SCORE</span>
                    <span className="font-mono font-bold text-base text-cyan-400">{score}</span>
                  </div>
                </>
              ) : (
                <button
                  onClick={startGame}
                  className="bg-cyan-500 hover:bg-cyan-400 text-black px-3.5 py-1.5 rounded-lg flex items-center gap-1.5 font-bold text-xs transition shadow-sm cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5 fill-black" />
                  <span>的当てゲームを開始</span>
                </button>
              )}

              {!gameActive && score > 0 && (
                <>
                  <div className="h-6 w-[1px] bg-zinc-800" />
                  <div className="flex flex-col">
                    <span className="text-[9px] text-zinc-500">点数</span>
                    <span className="font-mono font-bold text-cyan-400">{score}</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[9px] text-zinc-500">最高記録</span>
                    <span className="font-mono font-bold text-zinc-400">{highScore}</span>
                  </div>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
