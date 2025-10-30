export interface MediaEntry {
  id: number;
  title: string;
  type: 'MOVIE' | 'TV_SHOW';
  director: string;
  budget: string;
  location: string;
  duration: string;
  year: string;
  poster?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface CreateMediaEntry {
  title: string;
  type: 'MOVIE' | 'TV_SHOW';
  director: string;
  budget: string;
  location: string;
  duration: string;
  year: string;
}

export interface UpdateMediaEntry extends Partial<CreateMediaEntry> {
  id: number;
}