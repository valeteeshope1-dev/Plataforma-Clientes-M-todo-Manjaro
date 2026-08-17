import { MaterialItem, PortalSettings, ClientAccess, DownloadLog } from '../types';
import { INITIAL_MATERIALS, DEFAULT_SETTINGS } from '../data/defaultMaterials';

const STORAGE_KEYS = {
  MATERIALS: 'metodo_manjaro_materials_v4',
  SETTINGS: 'metodo_manjaro_settings_v4',
  CLIENTS: 'metodo_manjaro_clients_v4',
  LOGS: 'metodo_manjaro_download_logs_v4',
  CURRENT_USER: 'metodo_manjaro_current_user_v4',
  DOWNLOADED_ITEMS: 'metodo_manjaro_downloaded_items_v4',
};

// Initial default members for portal testing
const DEFAULT_CLIENTS: ClientAccess[] = [
  {
    id: 'cli-01',
    name: 'Membro VIP',
    email: 'membro@metodomanjaro.com',
    token: 'MANJ-VIP-8891',
    createdAt: new Date().toISOString(),
    lastAccessAt: new Date().toISOString(),
    downloadsCount: 3,
    downloadedItemIds: ['mat-01', 'mat-02', 'mat-03'],
    status: 'active',
    notes: 'Acesso Oficial Liberado'
  },
  {
    id: 'cli-02',
    name: 'Mariana Silva',
    email: 'mariana.silva@exemplo.com',
    token: 'MANJ-MARI-4421',
    createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
    lastAccessAt: new Date(Date.now() - 3600000 * 4).toISOString(),
    downloadsCount: 5,
    downloadedItemIds: ['mat-01', 'mat-02', 'mat-03', 'mat-05', 'mat-06'],
    status: 'active',
    notes: 'Acesso VIP Ativo'
  },
  {
    id: 'cli-03',
    name: 'Carlos Eduardo',
    email: 'carlos.edu@exemplo.com',
    token: 'MANJ-CARL-9912',
    createdAt: new Date(Date.now() - 86400000 * 5).toISOString(),
    lastAccessAt: new Date(Date.now() - 86400000).toISOString(),
    downloadsCount: 2,
    downloadedItemIds: ['mat-01', 'mat-04'],
    status: 'active',
    notes: 'Acesso VIP Ativo'
  }
];

export function getStoredMaterials(): MaterialItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.MATERIALS);
    if (raw) {
      return JSON.parse(raw);
    }
  } catch (e) {
    console.error('Error loading materials from storage:', e);
  }
  return INITIAL_MATERIALS;
}

export function saveStoredMaterials(materials: MaterialItem[]): void {
  try {
    localStorage.setItem(STORAGE_KEYS.MATERIALS, JSON.stringify(materials));
  } catch (e) {
    console.error('Error saving materials:', e);
  }
}

export function getStoredSettings(): PortalSettings {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.SETTINGS);
    if (raw) {
      return JSON.parse(raw);
    }
  } catch (e) {
    console.error('Error loading settings:', e);
  }
  return DEFAULT_SETTINGS;
}

export function saveStoredSettings(settings: PortalSettings): void {
  try {
    localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
  } catch (e) {
    console.error('Error saving settings:', e);
  }
}

export function getStoredClients(): ClientAccess[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.CLIENTS);
    if (raw) {
      return JSON.parse(raw);
    }
  } catch (e) {
    console.error('Error loading clients:', e);
  }
  return DEFAULT_CLIENTS;
}

export function saveStoredClients(clients: ClientAccess[]): void {
  try {
    localStorage.setItem(STORAGE_KEYS.CLIENTS, JSON.stringify(clients));
  } catch (e) {
    console.error('Error saving clients:', e);
  }
}

export function getStoredLogs(): DownloadLog[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.LOGS);
    if (raw) {
      return JSON.parse(raw);
    }
  } catch (e) {
    console.error('Error loading logs:', e);
  }
  return [];
}

export function recordDownloadLog(email: string, name: string, materialId: string, materialTitle: string): void {
  try {
    const logs = getStoredLogs();
    const newLog: DownloadLog = {
      id: 'log-' + Math.random().toString(36).substring(2, 9),
      clientEmail: email || 'cliente.anonimo@exemplo.com',
      clientName: name || 'Aluno',
      materialId,
      materialTitle,
      timestamp: new Date().toISOString()
    };
    const updated = [newLog, ...logs].slice(0, 100);
    localStorage.setItem(STORAGE_KEYS.LOGS, JSON.stringify(updated));

    // Update client downloads
    const clients = getStoredClients();
    const clientIndex = clients.findIndex(c => c.email.toLowerCase() === email.toLowerCase());
    if (clientIndex >= 0) {
      const target = clients[clientIndex];
      const downloadedSet = new Set([...(target.downloadedItemIds || []), materialId]);
      clients[clientIndex] = {
        ...target,
        downloadsCount: (target.downloadsCount || 0) + 1,
        downloadedItemIds: Array.from(downloadedSet),
        lastAccessAt: new Date().toISOString()
      };
      saveStoredClients(clients);
    }

    // Update material download count
    const materials = getStoredMaterials();
    const matIndex = materials.findIndex(m => m.id === materialId);
    if (matIndex >= 0) {
      materials[matIndex].downloadCount = (materials[matIndex].downloadCount || 0) + 1;
      saveStoredMaterials(materials);
    }
  } catch (e) {
    console.error('Error recording download:', e);
  }
}

export function getClientDownloadedItems(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.DOWNLOADED_ITEMS);
    if (raw) {
      return JSON.parse(raw);
    }
  } catch (e) {
    console.error('Error reading downloaded items:', e);
  }
  return ['mat-01']; // Mark first material as viewed by default for great UX
}

export function saveClientDownloadedItem(id: string): string[] {
  const current = getClientDownloadedItems();
  if (!current.includes(id)) {
    const updated = [...current, id];
    localStorage.setItem(STORAGE_KEYS.DOWNLOADED_ITEMS, JSON.stringify(updated));
    return updated;
  }
  return current;
}

export function generateClientToken(email: string): string {
  const clean = email.replace(/[^a-zA-Z0-9]/g, '').slice(0, 4).toUpperCase();
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `MANJ-${clean || 'USER'}-${rand}`;
}
