import { CursorRole } from '../types';

export interface ThemePackPreset {
  id: string;
  name: string;
  creator: string;
  description: string;
  roles: Record<CursorRole, {
    svg: string;
    hotspotX: number;
    hotspotY: number;
  }>;
}

export const THEME_PACKS: ThemePackPreset[] = [
  {
    id: 'cyberpunk-neon',
    name: 'サイバー・ネオン (Cyber Neon)',
    creator: 'Cursor Studio',
    description: 'フューチャリスティックなシアンブルーとネオンイエローの輝きを持つ未来SF風テーマパック。',
    roles: {
      normal: {
        hotspotX: 2,
        hotspotY: 2,
        svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="32" height="32">
          <path d="M2.5 1.5 L24.5 12.5 L13.5 15.5 L24.5 28.5 L20.5 29.5 L10.5 17.5 L4.5 20.5 Z" fill="#00f3ff" opacity="0.3" filter="blur(1px)"/>
          <path d="M4 3 L22 12 L12 15 L22.5 27.5 L19.5 28 L9.5 16.5 L4 19 Z" fill="#ffffff" stroke="#00f3ff" stroke-width="1.5" stroke-linejoin="round"/>
          <circle cx="4" cy="3" r="1.5" fill="#00f3ff"/>
        </svg>`
      },
      help: {
        hotspotX: 2,
        hotspotY: 2,
        svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="32" height="32">
          <path d="M4 3 L22 12 L12 15 L22.5 27.5 L19.5 28 L9.5 16.5 L4 19 Z" fill="#ffffff" stroke="#00f3ff" stroke-width="1.5" stroke-linejoin="round"/>
          <!-- Question Mark Icon beside -->
          <circle cx="25" cy="20" r="6" fill="#18181b" stroke="#eab308" stroke-width="1.5"/>
          <text x="25" y="24" font-family="monospace" font-size="10" font-weight="bold" fill="#eab308" text-anchor="middle">?</text>
        </svg>`
      },
      working: {
        hotspotX: 2,
        hotspotY: 2,
        svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="32" height="32">
          <path d="M4 3 L22 12 L12 15 L22.5 27.5 L19.5 28 L9.5 16.5 L4 19 Z" fill="#ffffff" stroke="#00f3ff" stroke-width="1.5" stroke-linejoin="round"/>
          <!-- Ring indicator -->
          <circle cx="24" cy="22" r="5" fill="none" stroke="#00f3ff" stroke-width="1.5" stroke-dasharray="8,6" stroke-linecap="round">
            <animateTransform attributeName="transform" type="rotate" from="0 24 22" to="360 24 22" dur="1.5s" repeatCount="indefinite" />
          </circle>
        </svg>`
      },
      busy: {
        hotspotX: 16,
        hotspotY: 16,
        svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="32" height="32">
          <!-- Cyber Core spinner -->
          <circle cx="16" cy="16" r="10" fill="none" stroke="#27272a" stroke-width="3"/>
          <circle cx="16" cy="16" r="10" fill="none" stroke="#00f3ff" stroke-width="2.5" stroke-dasharray="16,14">
            <animateTransform attributeName="transform" type="rotate" from="0 16 16" to="360 16 16" dur="1s" repeatCount="indefinite" />
          </circle>
          <circle cx="16" cy="16" r="4" fill="#00f3ff">
            <animate attributeName="opacity" values="0.3;1;0.3" dur="1s" repeatCount="indefinite" />
          </circle>
        </svg>`
      },
      text: {
        hotspotX: 16,
        hotspotY: 16,
        svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="32" height="32">
          <line x1="16" y1="6" x2="16" y2="26" stroke="#00f3ff" stroke-width="2.5" stroke-linecap="round"/>
          <line x1="11" y1="6" x2="21" y2="6" stroke="#00f3ff" stroke-width="1.5"/>
          <line x1="11" y1="26" x2="21" y2="26" stroke="#00f3ff" stroke-width="1.5"/>
          <!-- Little node dot in the center -->
          <circle cx="16" cy="16" r="1.5" fill="#ffffff"/>
        </svg>`
      },
      unavailable: {
        hotspotX: 16,
        hotspotY: 16,
        svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="32" height="32">
          <circle cx="16" cy="16" r="10" fill="none" stroke="#ef4444" stroke-width="2.5"/>
          <line x1="9" y1="9" x2="23" y2="23" stroke="#ef4444" stroke-width="2.5"/>
        </svg>`
      },
      link: {
        hotspotX: 10,
        hotspotY: 2,
        svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="32" height="32">
          <!-- Cyber pointing hand -->
          <path d="M10 2h3v10h1v-7h3v7h1-6h3v5h1-5h3v5h1-4v10a4 4 0 0 1-4-4V11a3 3 0 0 1 3-3z" fill="#00f3ff" opacity="0.1"/>
          <path d="M10 2 L12 2 L12 12 M12 5 L14 5 L14 12 M14 6 L16 6 L16 12 M16 7 L18 7 L18 13 M18 13 C22 13 23 15 23 19 L21 27 L10 27 L6 19 C6 16 8 13 10 13 Z" 
                fill="#ffffff" stroke="#00f3ff" stroke-width="1.5" stroke-linejoin="round"/>
          <circle cx="11" cy="3" r="1" fill="#00f3ff"/>
        </svg>`
      },
      move: {
        hotspotX: 16,
        hotspotY: 16,
        svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="32" height="32">
          <!-- 4-way cross direction -->
          <line x1="16" y1="4" x2="16" y2="28" stroke="#00f3ff" stroke-width="2"/>
          <line x1="4" y1="16" x2="28" y2="16" stroke="#00f3ff" stroke-width="2"/>
          <!-- arrow heads -->
          <polygon points="16,2 12,7 20,7" fill="#ffffff" stroke="#00f3ff" stroke-width="1"/>
          <polygon points="16,30 12,25 20,25" fill="#ffffff" stroke="#00f3ff" stroke-width="1"/>
          <polygon points="2,16 7,12 7,20" fill="#ffffff" stroke="#00f3ff" stroke-width="1"/>
          <polygon points="30,16 25,12 25,20" fill="#ffffff" stroke="#00f3ff" stroke-width="1"/>
          <circle cx="16" cy="16" r="2.5" fill="#00f3ff"/>
        </svg>`
      }
    }
  },
  {
    id: 'retro-8bit',
    name: 'レトロ 8-Bit (Pixel Master)',
    creator: 'Cursor Studio',
    description: 'ファミコンやクラシックPCのピクセルアートを忠実に再現したノスタルジックなモノクロ調テーマ。',
    roles: {
      normal: {
        hotspotX: 0,
        hotspotY: 0,
        svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="32" height="32">
          <!-- Shadow -->
          <path d="M1 1h2v15h11l-5 5L15 28l-4 2-5-7L1 28V1z" fill="#1e1e24" opacity="0.5"/>
          <!-- Solid Pixel Outline -->
          <path d="M0 0h2v13h9L8 16l4 8-2 1-4-8-3 3V0zM8 12h2v1h-2v-1z" fill="#ffffff" stroke="#1c1917" stroke-width="1.5" stroke-linejoin="miter"/>
        </svg>`
      },
      help: {
        hotspotX: 0,
        hotspotY: 0,
        svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="32" height="32">
          <path d="M0 0h2v13h9L8 16l4 8-2 1-4-8-3 3V0z" fill="#ffffff" stroke="#1c1917" stroke-width="1.5"/>
          <!-- Pixel block Question Mark -->
          <rect x="18" y="14" width="8" height="12" fill="#111827" stroke="#ffffff" stroke-width="1"/>
          <rect x="20" y="16" width="4" height="2" fill="#eab308"/>
          <rect x="22" y="18" width="2" height="4" fill="#eab308"/>
          <rect x="22" y="23" width="2" height="2" fill="#eab308"/>
        </svg>`
      },
      working: {
        hotspotX: 0,
        hotspotY: 0,
        svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="32" height="32">
          <path d="M0 0h2v13h9L8 16l4 8-2 1-4-8-3 3V0z" fill="#ffffff" stroke="#1c1917" stroke-width="1.5"/>
          <!-- Little Pixel Clock beside -->
          <rect x="18" y="16" width="10" height="10" fill="#ffffff" stroke="#1c1917" stroke-width="1.5"/>
          <line x1="23" y1="21" x2="23" y2="18" stroke="#ef4444" stroke-width="1.5"/>
          <line x1="23" y1="21" x2="26" y2="21" stroke="#1c1917" stroke-width="1.5"/>
        </svg>`
      },
      busy: {
        hotspotX: 16,
        hotspotY: 16,
        svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="32" height="32">
          <!-- Pixel Hourglass -->
          <rect x="11" y="7" width="10" height="2" fill="#1c1917"/>
          <rect x="11" y="23" width="10" height="2" fill="#1c1917"/>
          <path d="M12 9h8l-3 6v2l3 6h-8l3-6v-2z" fill="#ffffff" stroke="#1c1917" stroke-width="1.5"/>
          <!-- Falling Sand particles -->
          <rect x="15" y="10" width="2" height="3" fill="#38bdf8"/>
          <rect x="15" y="15" width="2" height="1" fill="#38bdf8"/>
          <rect x="15" y="18" width="2" height="4" fill="#38bdf8"/>
        </svg>`
      },
      text: {
        hotspotX: 16,
        hotspotY: 16,
        svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="32" height="32">
          <!-- 8-Bit I-beam pointer -->
          <rect x="15" y="6" width="2" height="20" fill="#ffffff" stroke="#1c1917" stroke-width="1.5"/>
          <rect x="11" y="5" width="10" height="2" fill="#ffffff" stroke="#1c1917" stroke-width="1.5"/>
          <rect x="11" y="25" width="10" height="2" fill="#ffffff" stroke="#1c1917" stroke-width="1.5"/>
        </svg>`
      },
      unavailable: {
        hotspotX: 16,
        hotspotY: 16,
        svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="32" height="32">
          <!-- Pixel warning circle -->
          <rect x="12" y="8" width="8" height="16" rx="4" fill="none" stroke="#ef4444" stroke-width="3"/>
          <line x1="10" y1="10" x2="22" y2="22" stroke="#ef4444" stroke-width="2.5"/>
        </svg>`
      },
      link: {
        hotspotX: 8,
        hotspotY: 2,
        svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="32" height="32">
          <!-- Retro gloved pointing hand -->
          <path d="M7 1h4v12h14v10H19v4H7V1z" fill="#1e1e24" opacity="0.4"/>
          <path d="M8 2h2v11h14v8H10v4H8V2z" fill="#ffffff" stroke="#1c1917" stroke-width="1.5"/>
          <line x1="11" y1="13" x2="16" y2="13" stroke="#a0a0ab" stroke-width="1.5"/>
          <line x1="11" y1="16" x2="18" y2="16" stroke="#a0a0ab" stroke-width="1.5"/>
          <line x1="11" y1="19" x2="20" y2="19" stroke="#a0a0ab" stroke-width="1.5"/>
          <rect x="9" y="23" width="9" height="2" fill="#ff7a00"/>
        </svg>`
      },
      move: {
        hotspotX: 16,
        hotspotY: 16,
        svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="32" height="32">
          <!-- 8-Bit move icon -->
          <rect x="15" y="5" width="2" height="22" fill="#ffffff" stroke="#1c1917" stroke-width="1.5"/>
          <rect x="5" y="15" width="22" height="2" fill="#ffffff" stroke="#1c1917" stroke-width="1.5"/>
          <!-- Arrows -->
          <polygon points="16,2 12,7 20,7" fill="#1c1917"/>
          <polygon points="16,30 12,25 20,25" fill="#1c1917"/>
          <polygon points="2,16 7,12 7,20" fill="#1c1917"/>
          <polygon points="30,16 25,12 25,20" fill="#1c1917"/>
        </svg>`
      }
    }
  },
  {
    id: 'cute-magical',
    name: 'マジカル・ハート (Cute Pink)',
    creator: 'Cursor Studio',
    description: 'キラキラ魔法少女をテーマにした、パステルピンクのリボンとラブリーなハートが特徴のアセット。',
    roles: {
      normal: {
        hotspotX: 4,
        hotspotY: 4,
        svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="32" height="32">
          <!-- Magic Sparkle Core -->
          <polygon points="2,2 14,8 9,10 13,15 11,17 7,12 5,14" fill="#ffa1c9" stroke="#5d102e" stroke-width="1.5" stroke-linejoin="round"/>
          <path d="M21 12 C18 12, 17 15, 17 15 C17 15, 16 12, 13 12 C10.5 12, 9 14.5, 9 17 C9 22.5, 17 27, 17 27 C17 27, 25 22.5, 25 17 C25 14.5, 23.5 12, 21 12 Z" 
                fill="#ff4181" stroke="#5d102e" stroke-width="2" stroke-linejoin="round"/>
          <path d="M11 16.5 C11 15, 12 14, 13 14" fill="none" stroke="#ffffff" stroke-width="1.2" stroke-linecap="round"/>
          <polygon points="27,4 28.5,6.5 31,7 29,9 29.5,11.5 27,10 24.5,11.5 25,9 23,7" fill="#ffd54f" stroke="#5d102e" stroke-width="1"/>
        </svg>`
      },
      help: {
        hotspotX: 4,
        hotspotY: 4,
        svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="32" height="32">
          <polygon points="2,2 14,8 9,10 13,15 11,17 7,12 5,14" fill="#ffa1c9" stroke="#5d102e" stroke-width="1.5"/>
          <!-- Magical Sparkling Help Question Mark -->
          <circle cx="24" cy="20" r="6" fill="#fce7f3" stroke="#db2777" stroke-width="1.5"/>
          <text x="24" y="24" font-family="sans-serif" font-weight="900" font-size="9" fill="#db2777" text-anchor="middle">?</text>
        </svg>`
      },
      working: {
        hotspotX: 4,
        hotspotY: 4,
        svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="32" height="32">
          <polygon points="2,2 14,8 9,10 13,15 11,17 7,12 5,14" fill="#ffa1c9" stroke="#5d102e" stroke-width="1.5"/>
          <!-- Sparkling rotating flower moon -->
          <circle cx="24" cy="20" r="5" fill="none" stroke="#ffd54f" stroke-width="1.5" stroke-dasharray="6,4">
            <animateTransform attributeName="transform" type="rotate" from="0 24 20" to="360 24 20" dur="2s" repeatCount="indefinite" />
          </circle>
          <polygon points="24,17 24.8,19 26.8,19.2 25.4,20.4 25.8,22.4 24,21.4 22.2,22.4 22.6,20.4 21.2,19.2 23.2,19" fill="#ff4181" stroke="#5d102e" stroke-width="0.5"/>
        </svg>`
      },
      busy: {
        hotspotX: 16,
        hotspotY: 16,
        svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="32" height="32">
          <!-- Spinning Star Orb -->
          <polygon points="16,6 19,13 26,14 21,19 23,26 16,22 9,26 11,19 6,14 13,13" fill="#ffe082" stroke="#db2777" stroke-width="2" stroke-linejoin="round">
            <animateTransform attributeName="transform" type="rotate" from="0 16 16" to="360 16 16" dur="2.5s" repeatCount="indefinite" />
          </polygon>
          <circle cx="16" cy="16" r="3" fill="#ff4081"/>
        </svg>`
      },
      text: {
        hotspotX: 16,
        hotspotY: 16,
        svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="32" height="32">
          <!-- Ribbon Bow shaped text I-beam -->
          <line x1="16" y1="4" x2="16" y2="28" stroke="#db2777" stroke-width="3" stroke-linecap="round"/>
          <line x1="10" y1="4" x2="22" y2="4" stroke="#db2777" stroke-width="1.5"/>
          <line x1="10" y1="28" x2="22" y2="28" stroke="#db2777" stroke-width="1.5"/>
          <!-- Sweet Heart knot in center -->
          <path d="M16 13 C14 11 12 11 12 13 C12 16 16 19 16 19 C16 19 20 16 20 13 C20 11 18 11 16 13 Z" fill="#ff4181" stroke="#5d102e" stroke-width="1"/>
        </svg>`
      },
      unavailable: {
        hotspotX: 16,
        hotspotY: 16,
        svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="32" height="32">
          <!-- Sweets lock forbid -->
          <circle cx="16" cy="16" r="9" fill="#fdf2f8" stroke="#f43f5e" stroke-width="2.5"/>
          <line x1="9.5" y1="9.5" x2="22.5" y2="22.5" stroke="#f43f5e" stroke-width="3"/>
        </svg>`
      },
      link: {
        hotspotX: 10,
        hotspotY: 2,
        svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="32" height="32">
          <!-- Paw Pointing pointer -->
          <path d="M5 21 C5 15, 15 11, 15 11 C15 11, 14 1, 11 1 C8 1, 7 8, 7 8 M7 8 Q5 12 5 21 Z" fill="#fdf2f8" stroke="#db2777" stroke-width="1.5"/>
          <!-- Cat paw base -->
          <path d="M11 11 Q17 10 21 15 Q26 21 21 27 Q15 31 10 27 Q4 22 11 11 Z" fill="#ffa1c9" stroke="#db2777" stroke-width="1.5" stroke-linejoin="round"/>
          <!-- Toe pads -->
          <circle cx="12" cy="17" r="1.5" fill="#ff4181"/>
          <circle cx="16" cy="16" r="1.5" fill="#ff4181"/>
          <circle cx="20" cy="19" r="1.5" fill="#ff4181"/>
          <path d="M14 24 Q16 21 18 24 Q18 27 16 27 Q14 27 14 24 Z" fill="#ff4181"/>
        </svg>`
      },
      move: {
        hotspotX: 16,
        hotspotY: 16,
        svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="32" height="32">
          <!-- 4-way pastel stars -->
          <line x1="16" y1="5" x2="16" y2="27" stroke="#db2777" stroke-width="2"/>
          <line x1="5" y1="16" x2="27" y2="16" stroke="#db2777" stroke-width="2"/>
          <circle cx="16" cy="16" r="4" fill="#ff4081" stroke="#db2777" stroke-width="1"/>
          <!-- tiny star caps -->
          <polygon points="16,1 18,4 14,4" fill="#ffd54f"/>
          <polygon points="16,31 18,28 14,28" fill="#ffd54f"/>
          <polygon points="1,16 4,14 4,18" fill="#ffd54f"/>
          <polygon points="31,16 28,14 28,18" fill="#ffd54f"/>
        </svg>`
      }
    }
  }
];
