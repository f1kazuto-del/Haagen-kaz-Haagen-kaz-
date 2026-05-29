import { CursorPreset } from '../types';

export const PRESET_CURSORS: CursorPreset[] = [
  {
    id: 'cyber-neon',
    name: 'ネオン・アロー (Cyan)',
    category: 'Sci-Fi',
    width: 32,
    height: 32,
    hotspotX: 0,
    hotspotY: 0,
    image: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="32" height="32">
      <!-- Glow effect -->
      <path d="M2.5 1.5 L24.5 12.5 L13.5 15.5 L24.5 28.5 L20.5 29.5 L10.5 17.5 L4.5 20.5 Z" 
            fill="#00f3ff" opacity="0.4" filter="blur(1px)"/>
      <!-- Inner core -->
      <path d="M4 3 L22 12 L12 15 L22.5 27.5 L19.5 28 L9.5 16.5 L4 19 Z" 
            fill="#ffffff" stroke="#00f3ff" stroke-width="1.5" stroke-linejoin="round"/>
      <circle cx="4" cy="3" r="1.5" fill="#00f3ff"/>
    </svg>`
  },
  {
    id: 'rpg-sword',
    name: '冒険者の魔剣',
    category: 'Gaming',
    width: 32,
    height: 32,
    hotspotX: 2,
    hotspotY: 2,
    image: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="32" height="32">
      <!-- Blade (Top Left) -->
      <polygon points="2,2 5,2 19,16 16,19 2,5" fill="#00e5ff" stroke="#002d40" stroke-width="1.5"/>
      <polygon points="4,4 5,4 17,16 16,17 4,5" fill="#ffffff" />
      <polygon points="3,3 4,3 15,14 14,15 3,4" fill="#a4f8ff" />
      <!-- Guard -->
      <polygon points="19,13 22,13 22,16 19,16" fill="#ffd700" stroke="#002d40" stroke-width="1.5"/>
      <polygon points="13,19 16,19 16,22 13,22" fill="#ffd700" stroke="#002d40" stroke-width="1.5"/>
      <polygon points="16,16 19,16 19,19 16,19" fill="#e6b800" stroke="#002d40" stroke-width="1.5"/>
      <!-- Hilt/Handle -->
      <polygon points="18,18 25,25" stroke="#8b4513" stroke-width="2" stroke-linecap="square"/>
      <polygon points="19,19 24,24" stroke="#d2691e" stroke-width="1"/>
      <!-- Pommel (Bottom Right) -->
      <circle cx="26" cy="26" r="2.5" fill="#ffd700" stroke="#002d40" stroke-width="1"/>
      <circle cx="26" cy="26" r="1" fill="#ff4d4d"/>
    </svg>`
  },
  {
    id: 'cute-heart',
    name: 'ファンシー・ハート',
    category: 'Cute',
    width: 32,
    height: 32,
    hotspotX: 5,
    hotspotY: 5,
    image: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="32" height="32">
      <!-- Magic Sparkle Arrow -->
      <polygon points="2,2 14,8 9,10 13,15 11,17 7,12 5,14" fill="#ffa1c9" stroke="#68153b" stroke-width="1.5" stroke-linejoin="round"/>
      <!-- The Kawaii Heart -->
      <path d="M21 12 C18 12, 17 15, 17 15 C17 15, 16 12, 13 12 C10.5 12, 9 14.5, 9 17 C9 22.5, 17 27, 17 27 C17 27, 25 22.5, 25 17 C25 14.5, 23.5 12, 21 12 Z" 
            fill="#ff4181" stroke="#68153b" stroke-width="2" stroke-linejoin="round"/>
      <!-- Highlights -->
      <path d="M11 16.5 C11 15, 12 14, 13 14" fill="none" stroke="#ffffff" stroke-width="1.2" stroke-linecap="round"/>
      <!-- Pixie Dust Star -->
      <polygon points="27,4 28.5,6.5 31,7 29,9 29.5,11.5 27,10 24.5,11.5 25,9 23,7 25.5,6.5" fill="#ffd54f" stroke="#68153b" stroke-width="1"/>
    </svg>`
  },
  {
    id: 'retro-hand',
    name: 'レトロ 8-Bitハンド',
    category: 'Retro',
    width: 32,
    height: 32,
    hotspotX: 8,
    hotspotY: 2,
    image: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="32" height="32">
      <!-- 8-Bit pointing index hand -->
      <!-- Black Outline shadow -->
      <path d="M7 1h4v12h14v10H19v4H7V1z" fill="#1e1e24"/>
      <!-- Main Filled Shape (White) -->
      <path d="M8 2h2v11h14v8H10v4H8V2z" fill="#ffffff" stroke="#1e1e24" stroke-width="1.5" stroke-linejoin="miter"/>
      <!-- Detailing inside Hand -->
      <path d="M12 13h4v1M12 16h6v1M12 19h8v1" stroke="#a0a0ab" stroke-width="1.5"/>
      <!-- Orange Retro highlight cuff -->
      <rect x="9" y="23" width="9" height="2" fill="#ff7a00"/>
    </svg>`
  },
  {
    id: 'magic-wand',
    name: '魔法使いの杖',
    category: 'Cute',
    width: 32,
    height: 32,
    hotspotX: 4,
    hotspotY: 4,
    image: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="32" height="32">
      <!-- Wand Rod (aligned diagonally) -->
      <line x1="4" y1="4" x2="26" y2="26" stroke="#5d4037" stroke-width="3" stroke-linecap="round"/>
      <line x1="4" y1="4" x2="22" y2="22" stroke="#8d6e63" stroke-width="1.5" stroke-linecap="round"/>
      <!-- Gold Tips -->
      <circle cx="5" cy="5" r="2.5" fill="#fbc02d"/>
      <circle cx="25" cy="25" r="2" fill="#ffd54f"/>
      <!-- Sparkle/Energy Ring (Magic Core on Tip) -->
      <path d="M5 5 M0 5 L10 5 M5 0 L5 10" stroke="#00e5ff" stroke-width="1" opacity="0.8"/>
      <polygon points="5,1 7,4 10,5 7,6 5,9 3,6 0,5 3,4" fill="#ffff8d" stroke="#fbc02d" stroke-width="0.75"/>
      <!-- Starry trail -->
      <circle cx="12" cy="6" r="1" fill="#00e5ff" opacity="0.9"/>
      <circle cx="6" cy="14" r="1.5" fill="#e040fb" opacity="0.9"/>
      <circle cx="16" cy="16" r="0.75" fill="#ffff8d" opacity="0.8"/>
    </svg>`
  },
  {
    id: 'cosmic-rocket',
    name: 'スペース・ロケット',
    category: 'Retro',
    width: 32,
    height: 32,
    hotspotX: 2,
    hotspotY: 2,
    image: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="32" height="32">
      <!-- Rocket Body pointing Top Left -->
      <!-- Fins -->
      <polygon points="12,18 8,24 14,24" fill="#ef5350" stroke="#263238" stroke-width="1"/>
      <polygon points="18,12 24,8 24,14" fill="#ef5350" stroke="#263238" stroke-width="1"/>
      <!-- Rocket Base -->
      <polygon points="6,6 20,12 12,20" fill="#cfd8dc" stroke="#263238" stroke-width="1.5"/>
      <!-- Cockpit details -->
      <circle cx="12" cy="12" r="2.5" fill="#00e5ff" stroke="#263238" stroke-width="1"/>
      <!-- Thruster Flare (Fire trailing Bottom Right) -->
      <polygon points="16,16 26,26 23,20" fill="#ff9100"/>
      <polygon points="16,16 22,22 20,18" fill="#ffea00"/>
      <circle cx="2" cy="2" r="1.5" fill="#ffea00"/>
    </svg>`
  }
];
