export type ArchitectureId =
  | 'api'
  | 'nexusphp'
  | 'tnode'
  | 'mtorrent'
  | 'piggo'
  | 'haidan'
  | 'sunnypt'
  | 'stageabove'
  | 'rousi'
  | 'yema'
  | 'cola'
  | 'gazelle'
  | 'unit3d'
  | 'btitracker'
  | 'beyondhd'
  | 'exoticaz' | 'filelist' | 'cinemageddon' | 'hdbits' | 'karagarga' | 'torrentleech' | 'ying' | 'iptorrents' | 'yzyy'
  | 'private'
  | 'unknown';

export interface PageLink {
  text: string;
  href: string;
}

export interface StorageEntry {
  area: 'local' | 'session';
  key: string;
  value: string;
}

export interface PageCandidate {
  key: string;
  value: string;
  source: string;
}

export interface PageSnapshot {
  url: string;
  origin: string;
  host: string;
  title: string;
  userAgent: string;
  documentCookie?: string;
  meta: Array<{ name: string; property: string; content: string }>;
  resources: string[];
  links: PageLink[];
  domMarkers?: string[];
  textSample: string;
  storage: StorageEntry[];
  candidates: PageCandidate[];
  pigVisitorId?: string;
}

export interface DetectionResult {
  id: ArchitectureId;
  supported: boolean;
  confidence: 'certain' | 'likely' | 'unknown';
  reasons: string[];
}
