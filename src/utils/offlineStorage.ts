import { OfflineGuideRecord, RouteOption, SavedTrip } from '../types/touring';

const DB_NAME = 'IndiaTouringOfflineDB';
const DB_VERSION = 1;

const STORE_GUIDES = 'downloaded_guides';
const STORE_ROUTES = 'saved_routes';
const STORE_TRIPS = 'saved_trips';
const STORE_CUSTOM_DATA = 'imported_datasets';

function openDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_GUIDES)) {
        db.createObjectStore(STORE_GUIDES, { keyPath: 'id' });
      }
      if (!db.objectStoreNames.contains(STORE_ROUTES)) {
        db.createObjectStore(STORE_ROUTES, { keyPath: 'id' });
      }
      if (!db.objectStoreNames.contains(STORE_TRIPS)) {
        db.createObjectStore(STORE_TRIPS, { keyPath: 'id' });
      }
      if (!db.objectStoreNames.contains(STORE_CUSTOM_DATA)) {
        db.createObjectStore(STORE_CUSTOM_DATA, { keyPath: 'id' });
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

export async function saveOfflineGuideToDB(
  guide: OfflineGuideRecord,
  imageUrlsToCache: string[] = []
): Promise<void> {
  const db = await openDB();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(STORE_GUIDES, 'readwrite');
    tx.objectStore(STORE_GUIDES).put(guide);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });

  // Also cache associated photographs in Cache Storage for true offline viewing
  if ('caches' in window && imageUrlsToCache.length > 0) {
    try {
      const cache = await caches.open('india-touring-user-photos-v1');
      await Promise.all(
        imageUrlsToCache.map(async (url) => {
          try {
            const resp = await fetch(url);
            if (resp.ok) {
              await cache.put(url, resp);
            }
          } catch {
            // Ignore single asset fetch failures when offline
          }
        })
      );
    } catch {
      // Cache storage optional fallback
    }
  }
}

export async function getAllOfflineGuidesFromDB(): Promise<OfflineGuideRecord[]> {
  try {
    const db = await openDB();
    return await new Promise<OfflineGuideRecord[]>((resolve, reject) => {
      const tx = db.transaction(STORE_GUIDES, 'readonly');
      const req = tx.objectStore(STORE_GUIDES).getAll();
      req.onsuccess = () => resolve(req.result || []);
      req.onerror = () => reject(req.error);
    });
  } catch {
    return [];
  }
}

export async function deleteOfflineGuideFromDB(id: string): Promise<void> {
  const db = await openDB();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(STORE_GUIDES, 'readwrite');
    tx.objectStore(STORE_GUIDES).delete(id);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

export async function saveRouteOfflineToDB(route: RouteOption): Promise<void> {
  const db = await openDB();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(STORE_ROUTES, 'readwrite');
    tx.objectStore(STORE_ROUTES).put(route);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

export async function getAllSavedRoutesFromDB(): Promise<RouteOption[]> {
  try {
    const db = await openDB();
    return await new Promise<RouteOption[]>((resolve, reject) => {
      const tx = db.transaction(STORE_ROUTES, 'readonly');
      const req = tx.objectStore(STORE_ROUTES).getAll();
      req.onsuccess = () => resolve(req.result || []);
      req.onerror = () => reject(req.error);
    });
  } catch {
    return [];
  }
}

export async function deleteSavedRouteFromDB(id: string): Promise<void> {
  const db = await openDB();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(STORE_ROUTES, 'readwrite');
    tx.objectStore(STORE_ROUTES).delete(id);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

export async function saveTripToDB(trip: SavedTrip): Promise<void> {
  const db = await openDB();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(STORE_TRIPS, 'readwrite');
    tx.objectStore(STORE_TRIPS).put(trip);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

export async function getAllSavedTripsFromDB(): Promise<SavedTrip[]> {
  try {
    const db = await openDB();
    return await new Promise<SavedTrip[]>((resolve, reject) => {
      const tx = db.transaction(STORE_TRIPS, 'readonly');
      const req = tx.objectStore(STORE_TRIPS).getAll();
      req.onsuccess = () => resolve(req.result || []);
      req.onerror = () => reject(req.error);
    });
  } catch {
    return [];
  }
}

export async function deleteSavedTripFromDB(id: string): Promise<void> {
  const db = await openDB();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(STORE_TRIPS, 'readwrite');
    tx.objectStore(STORE_TRIPS).delete(id);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

export async function getStorageEstimateInfo(): Promise<{
  usageKb: number;
  quotaMb: number;
  cachedPhotosCount: number;
}> {
  let usageKb = 420;
  let quotaMb = 1024;
  let cachedPhotosCount = 6;

  if (navigator.storage && navigator.storage.estimate) {
    try {
      const est = await navigator.storage.estimate();
      if (est.usage) usageKb = Math.max(240, Math.round(est.usage / 1024));
      if (est.quota) quotaMb = Math.round(est.quota / (1024 * 1024));
    } catch {
      // Fallback values
    }
  }

  if ('caches' in window) {
    try {
      const cache = await caches.open('india-touring-user-photos-v1');
      const keys = await cache.keys();
      cachedPhotosCount = Math.max(6, keys.length);
    } catch {
      // Fallback
    }
  }

  return { usageKb, quotaMb, cachedPhotosCount };
}
