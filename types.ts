export type FilterType = 'all' | 'urban' | 'nature' | 'base' | 'port';

export interface LocationData {
  id: number;
  ep: number;
  title: string;
  location: string;
  description: string;
  lat: number;
  lng: number;
  type: string; // 'urban' | 'nature' | 'base' | 'port' | 'none'
  image: string;
}