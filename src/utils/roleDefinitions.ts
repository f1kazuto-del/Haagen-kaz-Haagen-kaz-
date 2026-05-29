export type CursorRole =
  | 'normal'        // 通常の選択
  | 'help'          // ヘルプの選択
  | 'working'       // バックグラウンドで作業中
  | 'busy'          // ビジー状態 (読込中)
  | 'text'          // テキストの選択
  | 'unavailable'   // 選択不可 (禁止)
  | 'link'          // リンクの選択 (クリック)
  | 'move';         // 移動

export interface CursorRoleInfo {
  id: CursorRole;
  name: string;
  englishName: string;
  desc: string;
  cssCursor: string; // The CSS cursor property value for testing
  defaultHotspotX: number;
  defaultHotspotY: number;
}

export const CURSOR_ROLES: CursorRoleInfo[] = [
  {
    id: 'normal',
    name: '通常の選択',
    englishName: 'Normal Select',
    desc: '標準の矢印ポインターです。通常のクリックや操作に使用します。',
    cssCursor: 'default',
    defaultHotspotX: 0,
    defaultHotspotY: 0,
  },
  {
    id: 'help',
    name: 'ヘルプの選択',
    englishName: 'Help Select',
    desc: 'ヘルプ情報や説明を表示できる場所を指すポインターです。',
    cssCursor: 'help',
    defaultHotspotX: 0,
    defaultHotspotY: 0,
  },
  {
    id: 'working',
    name: 'バックグラウンド作業中',
    englishName: 'Working in Background',
    desc: 'PCが処理中（クリック可能）であることを示す矢印＋待機インジケータ。',
    cssCursor: 'progress',
    defaultHotspotX: 0,
    defaultHotspotY: 0,
  },
  {
    id: 'busy',
    name: 'ビジー状態 (読込中)',
    englishName: 'Busy',
    desc: 'PCが完全に処理中で、操作を一時待機していることを示すマーク。',
    cssCursor: 'wait',
    defaultHotspotX: 16,
    defaultHotspotY: 16,
  },
  {
    id: 'text',
    name: 'テキスト選択',
    englishName: 'Text Select',
    desc: '文字入力やテキスト選択ができる箇所で表示されるI字型ポインター。',
    cssCursor: 'text',
    defaultHotspotX: 16,
    defaultHotspotY: 16,
  },
  {
    id: 'unavailable',
    name: '選択不可 (禁止)',
    englishName: 'Unavailable',
    desc: 'アクションを実行できない場所や、ドラッグ制限を示すポインター。',
    cssCursor: 'not-allowed',
    defaultHotspotX: 16,
    defaultHotspotY: 16,
  },
  {
    id: 'link',
    name: 'リンクの選択 (手)',
    englishName: 'Link Select',
    desc: 'クリック可能なボタンやハイパーリンクを指す際の手のマーク。',
    cssCursor: 'pointer',
    defaultHotspotX: 10,
    defaultHotspotY: 2,
  },
  {
    id: 'move',
    name: '移動',
    englishName: 'Move',
    desc: 'ウィンドウやオブジェクトをドラッグ移動できる十字方向ポインター。',
    cssCursor: 'move',
    defaultHotspotX: 16,
    defaultHotspotY: 16,
  },
];
