import { MaterialItem, PortalSettings, ClientAccess, DownloadLog } from '../types';
import { INITIAL_MATERIALS, DEFAULT_SETTINGS } from '../data/defaultMaterials';

const STORAGE_KEYS = {
  MATERIALS: 'evoluafit_materials_v3',
  SETTINGS: 'evoluafit_settings_v1',
  CLIENTS: 'evoluafit_clients_v1',
  LOGS: 'evoluafit_download_logs_v1',
  CURRENT_USER: 'evoluafit_current_user_v1',
  DOWNLOADED_ITEMS: 'evoluafit_downloaded_items_v1',
  COMPLETED_DAYS: 'evoluafit_completed_days_v1',
  CURRENT_DAY: 'evoluafit_current_day_v1',
};

// Initial default members for portal testing
const DEFAULT_CLIENTS: ClientAccess[] = [
  {
    id: 'cli-01',
    name: 'Membro VIP',
    email: 'membro@evoluafit.com',
    token: 'EVO-VIP-8891',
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
    token: 'EVO-MARI-4421',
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
    token: 'EVO-CARL-9912',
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
      const parsed: MaterialItem[] = JSON.parse(raw);
      const initialMap = new Map(INITIAL_MATERIALS.map(m => [m.id, m]));
      const existingIds = new Set(parsed.map(m => m.id));

      const updated = parsed.map(item => {
        const defaultItem = initialMap.get(item.id);
        if (defaultItem) {
          return {
            ...item,
            imageUrl: defaultItem.imageUrl || item.imageUrl,
            coverGradient: item.coverGradient || defaultItem.coverGradient
          };
        }
        return item;
      });

      // Add any new initial materials that are not in stored state
      for (const item of INITIAL_MATERIALS) {
        if (!existingIds.has(item.id)) {
          updated.push(item);
        }
      }

      return updated;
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

export function getStoredCompletedDays(): number[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.COMPLETED_DAYS);
    if (raw) {
      return JSON.parse(raw);
    }
  } catch (e) {
    console.error('Error reading completed days:', e);
  }
  // Default first 7 days completed for a great onboarding experience
  return [1, 2, 3, 4, 5, 6, 7];
}

export function saveStoredCompletedDays(days: number[]): void {
  try {
    localStorage.setItem(STORAGE_KEYS.COMPLETED_DAYS, JSON.stringify(days));
  } catch (e) {
    console.error('Error saving completed days:', e);
  }
}

export function getStoredCurrentDay(): number {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.CURRENT_DAY);
    if (raw) {
      const num = parseInt(raw, 10);
      if (!isNaN(num) && num >= 1 && num <= 25) return num;
    }
  } catch (e) {
    console.error('Error reading current day:', e);
  }
  return 8; // Default Day 8
}

export function saveStoredCurrentDay(day: number): void {
  try {
    localStorage.setItem(STORAGE_KEYS.CURRENT_DAY, day.toString());
  } catch (e) {
    console.error('Error saving current day:', e);
  }
}
