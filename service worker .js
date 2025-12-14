// Quantum Entanglement PWA Service Worker
const CACHE_NAME = 'quantum-pwa-v1.0';
const STATIC_CACHE = 'static-v1';
const OFFLINE_URL = 'offline.html';

// Files to cache immediately
const STATIC_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './styles.css',
  './app.js',
  './config.js',
  './offline.html',
  './icons/icon-72x72.png',
  './icons/icon-192x192.png',
  './icons/icon-512x512.png'
];

// External dependencies to cache
const EXTERNAL_ASSETS = [
  'https://cdn.jsdelivr.net/npm/@tensorflow/tfjs@4.10.0/dist/tf.min.js',
  'https://cdn.jsdelivr.net/npm/@tensorflow-models/universal-sentence-encoder@1.3.3',
  'https://cdn.jsdelivr.net/npm/libsodium-wrappers@0.7.10/dist/sodium.min.js'
];

// Install event - cache static assets
self.addEventListener('install', event => {
  event.waitUntil(
    Promise.all([
      caches.open(CACHE_NAME).then(cache => cache.addAll(STATIC_ASSETS)),
      caches.open(STATIC_CACHE).then(cache => cache.addAll(EXTERNAL_ASSETS))
    ])
    .then(() => self.skipWaiting())
  );
});

// Activate event - clean up old caches
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          if (cacheName !== CACHE_NAME && cacheName !== STATIC_CACHE) {
            return caches.delete(cacheName);
          }
        })
      );
    })
    .then(() => self.clients.claim())
  );
});

// Fetch event - cache-first strategy
self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);
  
  // Skip non-GET requests
  if (event.request.method !== 'GET') return;
  
  // Skip WebSocket connections
  if (url.protocol.startsWith('ws')) return;
  
  // Handle different origins
  if (url.origin === self.location.origin) {
    // Same origin - cache first
    event.respondWith(cacheFirst(event.request));
  } else if (EXTERNAL_ASSETS.includes(url.href)) {
    // External assets - cache first
    event.respondWith(cacheFirst(event.request));
  } else {
    // Other requests - network first
    event.respondWith(networkFirst(event.request));
  }
});

// Cache-first strategy
async function cacheFirst(request) {
  const cached = await caches.match(request);
  if (cached) {
    // Update cache in background
    event.waitUntil(updateCache(request));
    return cached;
  }
  return fetch(request).catch(() => caches.match(OFFLINE_URL));
}

// Network-first strategy
async function networkFirst(request) {
  try {
    const response = await fetch(request);
    if (response.ok) {
      const cache = await caches.open(CACHE_NAME);
      cache.put(request, response.clone());
    }
    return response;
  } catch (error) {
    const cached = await caches.match(request);
    if (cached) return cached;
    if (request.mode === 'navigate') {
      return caches.match(OFFLINE_URL);
    }
    throw error;
  }
}

// Update cache in background
async function updateCache(request) {
  try {
    const response = await fetch(request);
    if (response.ok) {
      const cache = await caches.open(CACHE_NAME);
      cache.put(request, response);
    }
  } catch (error) {
    // Silently fail for background updates
  }
}

// Background sync for offline data
self.addEventListener('sync', event => {
  if (event.tag === 'sync-quantum-data') {
    event.waitUntil(syncPendingData());
  }
});

// Push notifications
self.addEventListener('push', event => {
  const data = event.data?.json() || {
    title: 'Quantum AI',
    body: 'New entanglement update available',
    icon: './icons/icon-192x192.png'
  };
  
  event.waitUntil(
    self.registration.showNotification(data.title, {
      body: data.body,
      icon: data.icon,
      badge: './icons/icon-72x72.png',
      vibrate: [100, 50, 100],
      data: {
        url: data.url || './',
        timestamp: Date.now()
      }
    })
  );
});

self.addEventListener('notificationclick', event => {
  event.notification.close();
  event.waitUntil(
    clients.matchAll({ type: 'window' }).then(clientList => {
      for (const client of clientList) {
        if (client.url === './' && 'focus' in client) {
          return client.focus();
        }
      }
      if (clients.openWindow) {
        return clients.openWindow(event.notification.data.url || './');
      }
    })
  );
});

// Sync pending data when back online
async function syncPendingData() {
  try {
    const db = await openQuantumDB();
    const pending = await db.getAll('pending_updates');
    
    for (const update of pending) {
      await sendUpdate(update);
      await db.delete('pending_updates', update.id);
    }
  } catch (error) {
    console.error('Background sync failed:', error);
  }
}

// Simple IndexedDB helper
async function openQuantumDB() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open('quantum-pwa', 1);
    
    request.onupgradeneeded = (event) => {
      const db = event.target.result;
      if (!db.objectStoreNames.contains('pending_updates')) {
        db.createObjectStore('pending_updates', { keyPath: 'id' });
      }
    };
    
    request.onsuccess = (event) => {
      const db = event.target.result;
      resolve({
        getAll: (storeName) => {
          return new Promise((res, rej) => {
            const tx = db.transaction(storeName, 'readonly');
            const store = tx.objectStore(storeName);
            const request = store.getAll();
            request.onsuccess = () => res(request.result);
            request.onerror = () => rej(request.error);
          });
        },
        delete: (storeName, id) => {
          return new Promise((res, rej) => {
            const tx = db.transaction(storeName, 'readwrite');
            const store = tx.objectStore(storeName);
            const request = store.delete(id);
            request.onsuccess = () => res();
            request.onerror = () => rej(request.error);
          });
        }
      });
    };
    
    request.onerror = (event) => reject(event.target.error);
  });
}

// Simulated update sending
async function sendUpdate(update) {
  console.log('Sending update:', update);
  // In production, send to your server
  return Promise.resolve();
}