export type MaterialCategory = 'todos' | 'protocolo' | 'cardapios' | 'shots' | 'planilhas' | 'audios' | 'bonus';

export type FileType = 'pdf' | 'audio' | 'sheet' | 'video' | 'link' | 'zip';

export interface Chapter {
  title: string;
  content: string;
}

export interface MaterialItem {
  id: string;
  title: string;
  subtitle: string;
  category: MaterialCategory;
  type: FileType;
  fileSize: string;
  pagesOrDuration: string;
  description: string;
  downloadUrl?: string; // External URL or direct file download
  coverGradient: string;
  iconName: string;
  badge?: string;
  isBonus?: boolean;
  isLocked?: boolean;
  minProgress?: number; // % needed to unlock if locked
  downloadCount: number;
  featured?: boolean;
  chapters?: Chapter[];
  audioUrl?: string;
  tags: string[];
  lastUpdated: string;
}

export interface ClientAccess {
  id: string;
  name: string;
  email: string;
  token: string;
  createdAt: string;
  lastAccessAt?: string;
  downloadsCount: number;
  downloadedItemIds: string[];
  status: 'active' | 'blocked';
  notes?: string;
}

export interface DownloadLog {
  id: string;
  clientEmail: string;
  clientName: string;
  materialId: string;
  materialTitle: string;
  timestamp: string;
}

export interface PortalSettings {
  portalTitle: string;
  portalSubtitle: string;
  producerName: string;
  supportWhatsApp: string;
  supportEmail: string;
  vipCommunityUrl: string;
  announcementText: string;
  showAnnouncement: boolean;
  customBrandColor: string;
  securityWatermarkEnabled: boolean;
}
