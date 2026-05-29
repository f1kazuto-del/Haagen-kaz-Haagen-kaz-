export type CursorRole =
  | 'normal'
  | 'help'
  | 'working'
  | 'busy'
  | 'text'
  | 'unavailable'
  | 'link'
  | 'move';

export type CursorPack = Record<CursorRole, CustomCursor>;

export interface CursorPreset {
  id: string;
  name: string;
  image: string; // PNG or SVG Data URL
  hotspotX: number;
  hotspotY: number;
  width: number;
  height: number;
  category: 'Classic' | 'Gaming' | 'Cute' | 'Retro' | 'Sci-Fi';
}

export interface CustomCursor {
  name: string;
  image: string; // PNG Data URL
  hotspotX: number;
  hotspotY: number;
  width: number;
  height: number;
}

export type ThemeType = 'dark' | 'light';

