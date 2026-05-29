import React, { useState } from 'react';
import { Sparkles, Command, Paintbrush, Library, Check, Play, Download, Loader } from 'lucide-react';
import { CustomCursor, CursorRole } from '../types';
import { THEME_PACKS } from '../utils/themePacks';
import { PRESET_CURSORS } from '../utils/presets';
import { renderSvgToPng } from '../utils/cursorConverter';

interface PresetGalleryProps {
  activeRole: CursorRole;
  onApplyWholePack: (roles: Record<CursorRole, CustomCursor>) => void;
  onApplySingleCursor: (cursor: CustomCursor) => void;
}

export default function PresetGallery({ activeRole, onApplyWholePack, onApplySingleCursor }: PresetGalleryProps) {
  const [loadingPackId, setLoadingPackId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'packs' | 'singles'>('packs');

  // Convert and apply all 8 pointers of a cohesive theme pack
  const handleApplyThemePack = async (packId: string) => {
    const pack = THEME_PACKS.find(p => p.id === packId);
    if (!pack) return;

    setLoadingPackId(packId);
    try {
      const generatedPack: any = {};
      const roles = Object.keys(pack.roles) as CursorRole[];

      const conversions = roles.map(async (role) => {
        const roleData = pack.roles[role];
        const pngUrl = await renderSvgToPng(roleData.svg, 32);
        generatedPack[role] = {
          name: `${pack.name} (${role})`,
          image: pngUrl,
          width: 32,
          height: 32,
          hotspotX: roleData.hotspotX,
          hotspotY: roleData.hotspotY
        };
      });

      await Promise.all(conversions);
      onApplyWholePack(generatedPack);
    } catch (err) {
      console.error('Failed to convert theme pack SVGs:', err);
      alert('テーマパックの画像変換に失敗しました。');
    } finally {
      setLoadingPackId(null);
    }
  };

  // Select an individual cursor override for the currently active role
  const handleApplySingle = async (preset: typeof PRESET_CURSORS[0]) => {
    try {
      const pngUrl = await renderSvgToPng(preset.image, preset.width);
      onApplySingleCursor({
        name: preset.name,
        image: pngUrl,
        width: preset.width,
        height: preset.height,
        hotspotX: preset.hotspotX,
        hotspotY: preset.hotspotY
      });
    } catch (err) {
      console.error('Failed to convert default cursor preset:', err);
    }
  };

  return (
    <div className="space-y-4">
      {/* Selector Tabs: Pack vs Single */}
      <div className="flex gap-2 p-1 bg-zinc-950 rounded-lg border border-zinc-850 max-w-sm">
        <button
          onClick={() => setActiveTab('packs')}
          className={`flex-1 py-1.5 px-3 rounded text-xs font-semibold flex items-center justify-center gap-1.5 transition ${
            activeTab === 'packs' 
              ? 'bg-zinc-900 border border-zinc-800 text-cyan-400 font-bold' 
              : 'text-zinc-500 hover:text-zinc-300'
          }`}
        >
          <Command className="w-3.5 h-3.5" />
          テーマ一括適用 (推奨)
        </button>
        <button
          onClick={() => setActiveTab('singles')}
          className={`flex-1 py-1.5 px-3 rounded text-xs font-semibold flex items-center justify-center gap-1.5 transition ${
            activeTab === 'singles' 
              ? 'bg-zinc-900 border border-zinc-800 text-cyan-400 font-bold' 
              : 'text-zinc-500 hover:text-zinc-300'
          }`}
        >
          <Library className="w-3.5 h-3.5" />
          単品パーツ素材
        </button>
      </div>

      {/* Packs Visual Catalog */}
      {activeTab === 'packs' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {THEME_PACKS.map((pack) => {
              const isLoading = loadingPackId === pack.id;
              return (
                <div 
                  key={pack.id} 
                  className="bg-zinc-900/50 p-5 rounded-2xl border border-zinc-800 flex flex-col justify-between space-y-4 hover:border-zinc-700 transition"
                >
                  <div className="space-y-1.5">
                    <span className="text-[9px] font-mono tracking-wider text-cyan-400 uppercase bg-cyan-950/40 border border-cyan-800/30 px-2 py-0.5 rounded">
                      {pack.creator}
                    </span>
                    <h4 className="text-sm font-bold text-white mt-1">{pack.name}</h4>
                    <p className="text-[11px] text-zinc-400 leading-relaxed">{pack.description}</p>
                  </div>

                  {/* Thumbnail Row exhibiting standard states: Normal, Link, Busy, Text */}
                  <div className="bg-zinc-950 p-2.5 rounded-xl border border-zinc-900 flex justify-around gap-2">
                    {['normal', 'busy', 'text', 'link'].map((role) => {
                      const item = pack.roles[role as CursorRole];
                      return (
                        <div key={role} className="flex flex-col items-center gap-1">
                          <div 
                            className="w-8 h-8 flex items-center justify-center bg-zinc-905 rounded border border-zinc-850 p-1 bg-grid-tiny"
                            dangerouslySetInnerHTML={{ __html: item.svg }}
                          />
                          <span className="text-[8px] text-zinc-500 capitalize">{role}</span>
                        </div>
                      );
                    })}
                  </div>

                  <button
                    onClick={() => handleApplyThemePack(pack.id)}
                    disabled={!!loadingPackId}
                    className="w-full bg-cyan-500 hover:bg-cyan-400 text-black text-xs font-bold py-2 px-3 rounded-xl transition flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    {isLoading ? (
                      <>
                        <Loader className="w-3.5 h-3.5 animate-spin" />
                        <span>展開中...</span>
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>このテーマを全適用</span>
                      </>
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Single overriding preset assets */}
      {activeTab === 'singles' && (
        <div className="space-y-3">
          <div className="bg-cyan-950/20 border border-cyan-900/40 p-3 rounded-xl text-xs text-zinc-300">
            編集中の役割：<span className="font-bold text-cyan-400">「{activeRole === 'normal' ? '通常の選択' : activeRole === 'help' ? 'ヘルプの選択' : activeRole === 'working' ? 'バックグラウンド作業中' : activeRole === 'busy' ? 'ビジー状態' : activeRole === 'text' ? 'テキスト選択' : activeRole === 'unavailable' ? '選択不可' : activeRole === 'link' ? 'リンクの選択' : '移動'}」</span> に適用するデザインを選んで個別上書きできます。
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {PRESET_CURSORS.map((preset) => (
              <button
                key={preset.id}
                onClick={() => handleApplySingle(preset)}
                className="p-4 rounded-xl border border-zinc-800 bg-zinc-900/40 hover:border-zinc-700 hover:bg-zinc-850/60 transition flex flex-col items-center gap-2 cursor-pointer"
              >
                <div 
                  className="w-10 h-10 flex items-center justify-center bg-zinc-950 rounded-lg p-1.5 border border-zinc-850"
                  dangerouslySetInnerHTML={{ __html: preset.image }}
                />
                <span className="text-xs font-semibold text-zinc-300">{preset.name}</span>
                <span className="text-[9px] text-zinc-500 font-mono">作用点: ({preset.hotspotX}, {preset.hotspotY})</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
