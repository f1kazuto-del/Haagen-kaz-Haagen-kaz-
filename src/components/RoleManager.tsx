import React from 'react';
import { CURSOR_ROLES, CursorRoleInfo, CursorRole } from '../utils/roleDefinitions';
import { CursorPack } from '../types';
import { Crosshair, Award, HelpCircle, FileDown, Eye } from 'lucide-react';
import { downloadCurFile } from '../utils/cursorConverter';

interface RoleManagerProps {
  cursorPack: CursorPack;
  activeRole: CursorRole;
  onSelectRole: (role: CursorRole) => void;
}

export default function RoleManager({ cursorPack, activeRole, onSelectRole }: RoleManagerProps) {
  
  const handleSingleRoleDownload = (roleId: CursorRole, e: React.MouseEvent) => {
    e.stopPropagation(); // Stop changing selected item on click download
    const cursor = cursorPack[roleId];
    if (!cursor || !cursor.image) return;

    const filePrefix = roleId.toLowerCase();
    downloadCurFile(
      cursor.image, 
      cursor.hotspotX, 
      cursor.hotspotY, 
      cursor.width, 
      `custom_${filePrefix}.cur`
    );
  };

  return (
    <div className="bg-zinc-900/30 border border-zinc-850 rounded-2xl p-5 space-y-4 shadow-sm">
      <div className="flex justify-between items-center pb-2 border-b border-zinc-850">
        <div>
          <h3 className="text-sm font-bold text-zinc-100 flex items-center gap-1.5">
            <Award className="w-4 h-4 text-cyan-400" />
            ポインター状態・役割の一覧 (8種)
          </h3>
          <p className="text-xs text-zinc-400 mt-0.5">
            編集したい役割をクリックしてください。カードにホバーするとそのマークを体感できます。
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {CURSOR_ROLES.map((role: CursorRoleInfo) => {
          const isSelected = activeRole === role.id;
          const currentCursor = cursorPack[role.id];
          const hasImage = currentCursor && currentCursor.image;

          // Build dynamic inline hover cursor so they can live-test by hovering!
          const hoverCursorStyle = hasImage 
            ? `url("${currentCursor.image}") ${currentCursor.hotspotX} ${currentCursor.hotspotY}, ${role.cssCursor}`
            : role.cssCursor;

          return (
            <div
              key={role.id}
              onClick={() => onSelectRole(role.id)}
              style={{ cursor: hoverCursorStyle }}
              className={`p-3.5 rounded-xl border relative flex flex-col justify-between items-center text-center h-36 transition-all group ${
                isSelected
                  ? 'border-cyan-500 bg-cyan-950/20 shadow-[0_0_12px_rgba(6,182,212,0.12)] scale-[1.02]'
                  : 'border-zinc-800 bg-zinc-950/40 hover:border-zinc-700/80 hover:bg-zinc-900/40'
              }`}
            >
              {/* Tooltip Description on hover */}
              <div className="absolute inset-x-0 -top-1 bg-zinc-900 text-[10px] text-zinc-400 p-2 rounded-lg border border-zinc-805 opacity-0 group-hover:opacity-100 pointer-events-none transition duration-200 -translate-y-full z-30 shadow-xl leading-normal w-48 mx-auto">
                <p className="font-semibold text-white">{role.name}</p>
                <p className="text-[9px] text-zinc-400 mt-0.5">{role.desc}</p>
              </div>

              {/* Status Header Badge */}
              <div className="w-full flex justify-between items-center text-[8px] font-mono text-zinc-500">
                <span className="truncate max-w-[50px] font-semibold">{role.englishName}</span>
                {isSelected ? (
                  <span className="bg-cyan-500 text-black px-1.5 py-0.2 rounded font-sans font-bold">編集対象</span>
                ) : (
                  <span className="bg-zinc-800 px-1 py-0.2 rounded">ホバー移動可能</span>
                )}
              </div>

              {/* Cursor Icon Preview (Middle) */}
              <div className="w-12 h-12 flex items-center justify-center relative bg-zinc-900/40 rounded-lg p-1 border border-zinc-850 bg-grid-tiny">
                {hasImage ? (
                  <img 
                    src={currentCursor.image} 
                    alt={role.name} 
                    className="w-8 h-8 object-contain image-render-pixelated drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <div className="w-6 h-6 rounded-full border border-dashed border-zinc-700 flex items-center justify-center text-[9px] text-zinc-500">
                    空
                  </div>
                )}

                {/* Hotspot Dot element overlay indicator */}
                {hasImage && (
                  <div 
                    className="absolute w-1.5 h-1.5 bg-red-500 border border-white rounded-full z-20 pointer-events-none animate-pulse"
                    style={{
                      left: `${(currentCursor.hotspotX / currentCursor.width) * 100}%`,
                      top: `${(currentCursor.hotspotY / currentCursor.height) * 100}%`,
                      transform: 'translate(-50%, -50%)'
                    }}
                  />
                )}
              </div>

              {/* Footer text description */}
              <div className="w-full text-center space-y-1">
                <p className="text-[11px] font-bold text-zinc-200 leading-none">{role.name}</p>
                <p className="text-[9px] text-zinc-500 font-mono">
                  {hasImage ? `X:${currentCursor.hotspotX} Y:${currentCursor.hotspotY}` : '未設定'}
                </p>
              </div>

              {/* Individual Download Icon Floating Button */}
              {hasImage && (
                <button
                  onClick={(e) => handleSingleRoleDownload(role.id, e)}
                  title={`${role.name}を単体でCUR形式保存`}
                  className="absolute bottom-1 right-1 p-1 rounded bg-zinc-900 hover:bg-cyan-500 hover:text-black border border-zinc-800/80 text-zinc-400 opacity-0 group-hover:opacity-100 transition shadow cursor-pointer z-10"
                >
                  <FileDown className="w-3 h-3" />
                </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
