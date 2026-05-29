import React, { useState } from 'react';
import { Download, Code, FileCode, Check, Copy, Monitor, Accessibility, Globe, Award, FolderDown, FileDown } from 'lucide-react';
import { CustomCursor, CursorPack, CursorRole } from '../types';
import { CURSOR_ROLES } from '../utils/roleDefinitions';
import { downloadCurFile } from '../utils/cursorConverter';

interface ExportSectionProps {
  cursorPack: CursorPack;
  activeRole: CursorRole;
}

export default function ExportSection({ cursorPack, activeRole }: ExportSectionProps) {
  const [copied, setCopied] = useState(false);
  const [activeGuideTab, setActiveGuideTab] = useState<'windows' | 'macos' | 'web'>('windows');

  const activeCursor = cursorPack[activeRole];

  // Trigger download of Windows .CUR file for active role
  const handleDownloadCur = () => {
    if (!activeCursor || !activeCursor.image) return;
    const filename = `custom_${activeRole}.cur`;
    downloadCurFile(activeCursor.image, activeCursor.hotspotX, activeCursor.hotspotY, activeCursor.width, filename);
  };

  // Convert and trigger sequencial download for all 8 states in a batch loop
  const handleDownloadAllSelected = () => {
    CURSOR_ROLES.forEach((role, idx) => {
      const cursor = cursorPack[role.id];
      if (cursor && cursor.image) {
        setTimeout(() => {
          downloadCurFile(
            cursor.image,
            cursor.hotspotX,
            cursor.hotspotY,
            cursor.width,
            `custom_${role.id}.cur`
          );
        }, idx * 300); // Small delay to avoid popup blocker warnings in standard layouts
      }
    });
  };

  // Trigger download of standard PNG asset
  const handleDownloadPng = () => {
    if (!activeCursor || !activeCursor.image) return;
    const filename = `custom_${activeRole}.png`;
    const link = document.createElement('a');
    link.href = activeCursor.image;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Construct copyable CSS code block applying all 8 custom cursors inside web templates!
  const cssCode = `/* 🎯 Webサイト制作用：全8状態のカスタムカーソルCSS */
body, html {
  cursor: url('${cursorPack.normal?.image || ''}') ${cursorPack.normal?.hotspotX || 0} ${cursorPack.normal?.hotspotY || 0}, default;
}

/* ❔ ヘルプ要素 */
.help-section, [title], [help] {
  cursor: url('${cursorPack.help?.image || ''}') ${cursorPack.help?.hotspotX || 0} ${cursorPack.help?.hotspotY || 0}, help;
}

/* ⏳ 読込中 / ビジー */
.is-loading, .busy-state {
  cursor: url('${cursorPack.busy?.image || ''}') ${cursorPack.busy?.hotspotX || 16} ${cursorPack.busy?.hotspotY || 16}, wait;
}

/* 📝 テキスト入力・文字選択 */
input, textarea, [contenteditable], p, span {
  cursor: url('${cursorPack.text?.image || ''}') ${cursorPack.text?.hotspotX || 16} ${cursorPack.text?.hotspotY || 16}, text;
}

/* 🚫 禁止・クリック不可能 */
[disabled], .disabled, .not-allowed {
  cursor: url('${cursorPack.unavailable?.image || ''}') ${cursorPack.unavailable?.hotspotX || 16} ${cursorPack.unavailable?.hotspotY || 16}, not-allowed;
}

/* 🖱️ リンク / ボタン要素 */
a, button, [role="button"], .interactive-element {
  cursor: url('${cursorPack.link?.image || ''}') ${cursorPack.link?.hotspotX || 10} ${cursorPack.link?.hotspotY || 2}, pointer;
}

/* 🗺️ ドラッグ移動要素 */
.draggable, [draggable="true"], .move-handle {
  cursor: url('${cursorPack.move?.image || ''}') ${cursorPack.move?.hotspotX || 16} ${cursorPack.move?.hotspotY || 16}, move;
}`;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(cssCode).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <div className="bg-zinc-900/40 rounded-2xl border border-zinc-800/80 p-5 space-y-6">
      
      {/* Upper Pack Exporter and Bulk Action */}
      <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-850 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-zinc-900 pb-3">
          <div className="space-y-0.5">
            <h4 className="text-xs font-bold text-white flex items-center gap-1.5">
              <Award className="w-3.5 h-3.5 text-cyan-400" />
              テーマパック統合エクスポート
            </h4>
            <p className="text-[10px] text-zinc-400">作成した全8種類のマウスポインタを一括で保存、または現在選択中のアイテムを保存できます。</p>
          </div>

          <button
            onClick={handleDownloadAllSelected}
            className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-1.5 px-3 rounded-lg text-[10px] flex items-center justify-center gap-1.5 transition cursor-pointer self-start sm:self-center"
          >
            <FolderDown className="w-3.5 h-3.5" />
            <span>全8種を順次一括ダウンロード</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
          {/* Active selection */}
          <div className="bg-zinc-900/60 p-3.5 rounded-xl border border-zinc-850/80 flex items-center gap-3">
            <img 
              src={activeCursor?.image} 
              alt="Active" 
              className="w-10 h-10 bg-zinc-950 p-1 rounded-lg border border-zinc-800 object-contain image-render-pixelated"
              referrerPolicy="no-referrer"
            />
            <div className="text-[10px] leading-relaxed truncate">
              <p className="font-bold text-white truncate">現在編集中のカーソル</p>
              <p className="text-cyan-400 font-bold mt-0.5">{CURSOR_ROLES.find(r => r.id === activeRole)?.name}</p>
              <p className="text-zinc-500 font-mono">作用点: ({activeCursor?.hotspotX}, {activeCursor?.hotspotY})</p>
            </div>
          </div>

          {/* Action trigger group */}
          <div className="flex flex-col justify-center gap-1.5">
            <button
              onClick={handleDownloadCur}
              disabled={!activeCursor?.image}
              className="w-full bg-cyan-500 hover:bg-cyan-400 text-black font-bold py-2 px-3 rounded-lg text-[11px] flex items-center justify-center gap-1.5 transition cursor-pointer disabled:opacity-40"
            >
              <Download className="w-3.5 h-3.5 text-black" />
              <span>選択中のCURを保存</span>
            </button>
            <button
              onClick={handleDownloadPng}
              disabled={!activeCursor?.image}
              className="w-full bg-zinc-900 hover:bg-zinc-800 text-zinc-300 border border-zinc-850 py-1.5 px-3 rounded-lg text-[11px] flex items-center justify-center gap-1.5 transition cursor-pointer disabled:opacity-40"
            >
              <FileCode className="w-3.5 h-3.5 text-zinc-500" />
              <span>PNG画像アセットを保存</span>
            </button>
          </div>
        </div>
      </div>

      {/* Manual and Guides Panel */}
      <div className="space-y-4">
        <div className="flex border-b border-zinc-800">
          <button
            onClick={() => setActiveGuideTab('windows')}
            className={`py-2 px-4 text-xs font-semibold flex items-center gap-1.5 border-b-2 transition-all cursor-pointer ${
              activeGuideTab === 'windows'
                ? 'border-cyan-500 text-cyan-400 font-bold'
                : 'border-transparent text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <Monitor className="w-3.5 h-3.5" />
            Windows設定手順
          </button>
          <button
            onClick={() => setActiveGuideTab('macos')}
            className={`py-2 px-4 text-xs font-semibold flex items-center gap-1.5 border-b-2 transition-all cursor-pointer ${
              activeGuideTab === 'macos'
                ? 'border-cyan-500 text-cyan-400 font-bold'
                : 'border-transparent text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <Accessibility className="w-3.5 h-3.5" />
            Mac / Chrome設定手順
          </button>
          <button
            onClick={() => setActiveGuideTab('web')}
            className={`py-2 px-4 text-xs font-semibold flex items-center gap-1.5 border-b-2 transition-all cursor-pointer ${
              activeGuideTab === 'web'
                ? 'border-cyan-500 text-cyan-400 font-bold'
                : 'border-transparent text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <Globe className="w-3.5 h-3.5" />
            CSS実装コード (全状態)
          </button>
        </div>

        <div className="min-h-56">
          {/* Windows Detailed Mappings Guide */}
          {activeGuideTab === 'windows' && (
            <div className="space-y-3 text-xs text-zinc-300 leading-normal">
              <p className="font-semibold text-white">Windowsでの全状態マッピング設定手順：</p>
              <ol className="list-decimal list-inside space-y-2 text-[11px] text-zinc-400">
                <li>一括ダウンロードした 8つのポインタファイル <code className="bg-zinc-950 px-1 py-0.2 rounded text-cyan-400 font-mono">custom_*.cur</code> を特定のフォルダ（例：C:\Windows\Cursors あるいはマイドキュメント）に集めます。</li>
                <li>Windowsのスタートメニューで <strong className="text-zinc-200 font-semibold">「マウス設定」</strong> と検索して開き、右端または下部にある <strong className="text-zinc-200 font-semibold">「マウスの追加設定」</strong> をクリックしてクラシックダイアログを表示。</li>
                <li><strong className="text-zinc-200 font-semibold">「ポインター」タブ</strong> を開きます。</li>
                <li>リスト内の以下の各状態をダブルクリックし、対応するダウンロード済みファイルを指定します：
                  <ul className="list-none pl-4 space-y-1 mt-1 text-zinc-300 font-mono text-[10px]">
                    <li>• <span className="text-zinc-500">通常の選択</span> → <span className="text-cyan-400">custom_normal.cur</span></li>
                    <li>• <span className="text-zinc-500">ヘルプの選択</span> → <span className="text-cyan-400">custom_help.cur</span></li>
                    <li>• <span className="text-zinc-500">バックグラウンドで作業中</span> → <span className="text-cyan-400">custom_working.cur</span></li>
                    <li>• <span className="text-zinc-500">待ち状態（砂時計）</span> → <span className="text-cyan-400">custom_busy.cur</span></li>
                    <li>• <span className="text-zinc-500">テキスト選択</span> → <span className="text-cyan-400">custom_text.cur</span></li>
                    <li>• <span className="text-zinc-500">利用不可（禁止）</span> → <span className="text-cyan-400">custom_unavailable.cur</span></li>
                    <li>• <span className="text-zinc-500">手書き / リンク選択</span> → <span className="text-cyan-400">custom_link.cur</span></li>
                    <li>• <span className="text-zinc-500">移動</span> → <span className="text-cyan-400">custom_move.cur</span></li>
                  </ul>
                </li>
                <li>すべて選択し終えたら、右下の <strong className="text-zinc-200 font-semibold">「名前を付けて保存」</strong> で「マイカスタムテーマ」などと保存した後に「適用」を押すと安心です。</li>
              </ol>
            </div>
          )}

          {/* macOS Explanation Detail */}
          {activeGuideTab === 'macos' && (
            <div className="space-y-3.5 text-[11px] text-zinc-300 leading-relaxed shadow-sm">
              <div className="bg-amber-950/20 border border-amber-900/40 p-3 rounded-lg text-amber-300">
                <p className="font-semibold">※ macOS上での一括ポインター設定について</p>
                <p className="text-[10px] text-zinc-400 mt-1">
                  macOSはOSのセキュリティ制限により、システム全体のポインターテーマを公式メニューから変更することができません。
                </p>
              </div>
              <p className="font-semibold text-white">活用パターン：</p>
              <ul className="list-disc list-inside pl-2 space-y-2 text-zinc-400">
                <li><strong className="text-zinc-300">Chrome拡張機能を利用する：</strong> 「Custom Cursor for Chrome」に作成したアセット画像(PNG)を連携することで、Webサーフィン中のみ常にパーソナライズされたポインター環境をご利用可能です。</li>
                <li><strong className="text-zinc-300">「Mousecape」アプリを併用する：</strong> Mac全体の表示形状を一新できる無料のテーマオーガナイザーです。エクスポートしたアセットをMousecape用の「Cape」ファイル内にマッピングして適用可能です。</li>
              </ul>
            </div>
          )}

          {/* Full State CSS Implementation Code Block */}
          {activeGuideTab === 'web' && (
            <div className="space-y-3.5">
              <p className="text-xs text-zinc-400 leading-relaxed">
                制作しているポートフォリオサイト、個人ブログなどに適用したい場合は、以下の統合CSSブロックをコピーしてください。ホバー対象（リンク、入力ボックス等）に応じた適切なマウスポインターに自動で切り替わります。
              </p>
              
              <div className="relative">
                <pre className="bg-zinc-950 p-4 rounded-xl border border-zinc-800 text-[9px] font-mono text-cyan-300 overflow-x-auto max-h-56 scrollbar-thin">
                  <code>{cssCode}</code>
                </pre>
                
                <button
                  onClick={copyToClipboard}
                  className="absolute top-2 right-2 bg-zinc-900 hover:bg-zinc-85c border border-zinc-700 hover:border-zinc-650 text-zinc-300 p-1.5 rounded-lg text-xs flex items-center gap-1 transition cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-green-400" />
                      <span className="text-[10px] text-green-400">コピーしました</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span className="text-[10px]">CSSをコピー</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

    </div>
  );
}
