/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Plus, 
  MousePointer, 
  Sparkles, 
  Upload, 
  Paintbrush, 
  BookOpen, 
  GalleryHorizontalEnd, 
  Grid,
  Info
} from 'lucide-react';

import { CustomCursor, CursorPack, CursorRole } from './types';
import { renderSvgToPng } from './utils/cursorConverter';
import { THEME_PACKS } from './utils/themePacks';
import { CURSOR_ROLES } from './utils/roleDefinitions';

import PresetGallery from './components/PresetGallery';
import ImageUploader from './components/ImageUploader';
import PixelEditor from './components/PixelEditor';
import RoleManager from './components/RoleManager';
import CursorPlayground from './components/CursorPlayground';
import ExportSection from './components/ExportSection';

export default function App() {
  const [currentTab, setCurrentTab] = useState<'presets' | 'upload' | 'draw'>('presets');
  
  // Selected Active Role that is currently loaded in editors
  const [activeRole, setActiveRole] = useState<CursorRole>('normal');

  // Full 8-Pointer Cursor Package state loaded dynamically
  const [cursorPack, setCursorPack] = useState<CursorPack>({
    normal: { name: '通常の選択', image: '', width: 32, height: 32, hotspotX: 2, hotspotY: 2 },
    help: { name: 'ヘルプの選択', image: '', width: 32, height: 32, hotspotX: 2, hotspotY: 2 },
    working: { name: 'バックグラウンド作業中', image: '', width: 32, height: 32, hotspotX: 2, hotspotY: 2 },
    busy: { name: 'ビジー状態', image: '', width: 32, height: 32, hotspotX: 16, hotspotY: 16 },
    text: { name: 'テキスト選択', image: '', width: 32, height: 32, hotspotX: 16, hotspotY: 16 },
    unavailable: { name: '選択不可', image: '', width: 32, height: 32, hotspotX: 16, hotspotY: 16 },
    link: { name: 'リンクの選択', image: '', width: 32, height: 32, hotspotX: 10, hotspotY: 2 },
    move: { name: '移動', image: '', width: 32, height: 32, hotspotX: 16, hotspotY: 16 },
  });

  // Load Cyberpunk Neon Complete Pack on Mount as initial high-fidelity state
  useEffect(() => {
    const loadDefaultPack = async () => {
      try {
        const defaultPack = THEME_PACKS[0]; // cyberpunk-neon
        const generatedPack: Partial<CursorPack> = {};
        const roles = Object.keys(defaultPack.roles) as CursorRole[];

        const conversions = roles.map(async (role) => {
          const roleData = defaultPack.roles[role];
          const pngUrl = await renderSvgToPng(roleData.svg, 32);
          generatedPack[role] = {
            name: `${defaultPack.name} (${role})`,
            image: pngUrl,
            width: 32,
            height: 32,
            hotspotX: roleData.hotspotX,
            hotspotY: roleData.hotspotY
          };
        });

        await Promise.all(conversions);
        setCursorPack(generatedPack as CursorPack);
      } catch (err) {
        console.error('Failed to parse default cyberpunk neon theme pack:', err);
      }
    };
    loadDefaultPack();
  }, []);

  // Set entire package at once (e.g., from Theme presets)
  const handleApplyWholePack = (newPack: CursorPack) => {
    setCursorPack(newPack);
  };

  // Overwrite specific active cursor role
  const handleUpdateActiveCursor = (newCursor: CustomCursor) => {
    setCursorPack(prev => ({
      ...prev,
      [activeRole]: newCursor
    }));
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col font-sans selection:bg-cyan-500/30 selection:text-cyan-200">
      
      {/* 🚀 Top Navigation / Branding Header */}
      <header className="border-b border-zinc-900 bg-zinc-950/85 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-gradient-to-br from-cyan-500 to-indigo-500 rounded-xl text-black shadow-[0_0_15px_rgba(6,182,212,0.15)]">
              <MousePointer className="w-5 h-5 fill-black" strokeWidth={2.5} />
            </div>
            <div>
              <h1 id="app-title" className="text-sm font-bold tracking-tight text-white flex items-center gap-1.5">
                カーソル・スタジオ <span>(Cursor Studio Pro)</span>
              </h1>
              <p className="text-[10px] text-zinc-400 font-medium">8種類の全状態をフルカスタマイズ可能なマウスポインターテーマ作成ツール</p>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono bg-zinc-900/60 border border-zinc-800/80 px-3 py-1.5 rounded-lg text-zinc-400">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
            <span>マルチポインター役割 対応版</span>
          </div>
        </div>
      </header>

      {/* 🔍 Main Workspace Grid */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8 space-y-8">
        
        {/* Banner Alert Explanation */}
        <div className="bg-gradient-to-r from-cyan-950/20 via-indigo-950/10 to-zinc-950 border border-cyan-950/60 rounded-2xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-5 shadow-sm">
          <div className="space-y-1">
            <h2 className="text-sm font-bold text-cyan-300 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-cyan-400" />
              WindowsやWebサイトのすべての cursor 状態をフルカスタマイズ！
            </h2>
            <p className="text-xs text-zinc-400 leading-relaxed max-w-4xl">
              マウスポインターは矢印だけではありません。<strong>「リンク（手）」「待機中」「ビジー」「選択不可（禁止）」「テキスト選択」</strong>など、
              PCの操作状態に合わせて自動で切り替わるすべての形状を統一したテーマアセットとしてデザインできます。
              作成したすべてのカーソル一括や個別に、<strong>Windows対応の「.CUR」形式</strong>で保存可能です。
            </p>
          </div>
        </div>

        {/* 0. Full 8-Pointer Status Dashboard Section */}
        <RoleManager 
          cursorPack={cursorPack} 
          activeRole={activeRole} 
          onSelectRole={(role) => setActiveRole(role)} 
        />

        {/* Workspace Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT COLUMN: Input Control Panel (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-zinc-900/30 border border-zinc-855 rounded-2xl overflow-hidden shadow-sm">
              
              {/* Tab Selector Buttons */}
              <div className="flex border-b border-zinc-850 bg-zinc-950/50 p-2 gap-1.5">
                <button
                  onClick={() => setCurrentTab('presets')}
                  className={`flex-1 py-2.5 px-3 rounded-lg text-xs font-semibold flex items-center justify-center gap-2 transition cursor-pointer ${
                    currentTab === 'presets'
                      ? 'bg-zinc-900 border border-zinc-805 text-cyan-400 shadow-sm'
                      : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900/40'
                  }`}
                >
                  <GalleryHorizontalEnd className="w-3.5 h-3.5" />
                  <span>テーマ一括 / 単品アセット</span>
                </button>
                <button
                  onClick={() => setCurrentTab('upload')}
                  className={`flex-1 py-2.5 px-3 rounded-lg text-xs font-semibold flex items-center justify-center gap-2 transition cursor-pointer ${
                    currentTab === 'upload'
                      ? 'bg-zinc-900 border border-zinc-805 text-cyan-400 shadow-sm'
                      : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900/40'
                  }`}
                >
                  <Upload className="w-3.5 h-3.5" />
                  <span>画像をアップロード</span>
                </button>
                <button
                  onClick={() => setCurrentTab('draw')}
                  className={`flex-1 py-2.5 px-3 rounded-lg text-xs font-semibold flex items-center justify-center gap-2 transition cursor-pointer ${
                    currentTab === 'draw'
                      ? 'bg-zinc-900 border border-zinc-805 text-cyan-400 shadow-sm'
                      : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900/40'
                  }`}
                >
                  <Paintbrush className="w-3.5 h-3.5" />
                  <span>ドット絵を描く</span>
                </button>
              </div>

              {/* Dynamic Body content based on Active Tab */}
              <div className="p-5">
                {currentTab === 'presets' && (
                  <div className="space-y-4">
                    <div className="space-y-1">
                      <h3 className="text-sm font-semibold text-zinc-205 flex items-center gap-1.5">
                        <Grid className="w-4 h-4 text-cyan-455" />
                        アセットおよびテーマライブラリ
                      </h3>
                      <p className="text-xs text-zinc-400">プロ作成の統一同調テーマパックを一括適用するか、選択中の役割「{CURSOR_ROLES.find(r => r.id === activeRole)?.name}」に個別の上書きパーツ素材を選びます。</p>
                    </div>
                    
                    <PresetGallery 
                      activeRole={activeRole}
                      onApplyWholePack={handleApplyWholePack}
                      onApplySingleCursor={handleUpdateActiveCursor}
                    />
                  </div>
                )}

                {currentTab === 'upload' && (
                  <div className="space-y-4">
                    <div className="space-y-1 bg-zinc-950 p-3 rounded-xl border border-zinc-900 text-xs">
                      <p className="text-zinc-300 font-semibold mb-0.5 flex items-center gap-1 text-[11px]">
                        <Info className="w-3.5 h-3.5 text-cyan-400" />
                        現在の変更対象：<span className="font-bold text-cyan-400">「{CURSOR_ROLES.find(r => r.id === activeRole)?.name}」</span>
                      </p>
                      <p className="text-zinc-500 leading-normal">アップロードした画像は、自動的に対応するマウスポインタサイズに最適化され、この特定の役割に保存されます。</p>
                    </div>
                    
                    <ImageUploader 
                      onCursorChange={handleUpdateActiveCursor}
                      activeCursor={cursorPack[activeRole]}
                    />
                  </div>
                )}

                {currentTab === 'draw' && (
                  <div className="space-y-4">
                    <div className="space-y-1 bg-zinc-950 p-3 rounded-xl border border-zinc-900 text-xs">
                      <p className="text-zinc-300 font-semibold mb-0.5 flex items-center gap-1 text-[11px]">
                        <Paintbrush className="w-3.5 h-3.5 text-cyan-400" />
                        現在の変更対象：<span className="font-bold text-cyan-400">「{CURSOR_ROLES.find(r => r.id === activeRole)?.name}」</span>
                      </p>
                      <p className="text-zinc-500 leading-normal">ピクセルキャンバスにドットを描き、この特定の役割のポインタのグラフィックを最初からビルドします。</p>
                    </div>

                    <PixelEditor 
                      onCursorChange={handleUpdateActiveCursor}
                      activeCursor={cursorPack[activeRole]}
                    />
                  </div>
                )}
              </div>

            </div>
          </div>

          {/* RIGHT COLUMN: Live Interactive Trials & Exports (5 cols) */}
          <div className="lg:col-span-12 xl:col-span-5 lg:sticky lg:top-20 space-y-6">
            
            {/* Interactive Trial Sandbox Panel */}
            <div className="space-y-1">
              <h3 className="text-sm font-semibold text-zinc-205 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-cyan-500 shadow-[0_0_8px_rgba(6,182,212,0.8)] animate-pulse" />
                統合カーソル・テストボード
              </h3>
              <p className="text-xs text-zinc-400">
                テスト用ボードの中でマウスポインタを動かすことで、設定した各役割への切り替え体験をすぐに検証できます。
              </p>
            </div>
            
            <CursorPlayground 
              cursorPack={cursorPack} 
              activeRole={activeRole} 
            />

            {/* Downloader & Exports Panel */}
            <ExportSection 
              cursorPack={cursorPack} 
              activeRole={activeRole} 
            />

          </div>
        </div>
      </main>

      {/* 📋 Footer credits metadata */}
      <footer className="mt-auto border-t border-zinc-900 bg-zinc-950 text-center py-6 text-xs text-zinc-500">
        <div className="max-w-7xl mx-auto px-4 space-y-2">
          <p>© 2026 Cursor Studio Pro. All rights reserved.</p>
          <p className="text-[10px] text-zinc-600 leading-normal">
            ※ Windowsポインタテーマを変更するには、「マウスの追加設定」よりポインタ状態リスト（通常の選択、ヘルプなど）に各ダウンロードファイルを指定し、「マイカスタム」等のテーマとして保存し適用してください。
          </p>
        </div>
      </footer>

    </div>
  );
}
