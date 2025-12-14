// Quantum Entanglement PWA Configuration
window.QUANTUM_CONFIG = {
    // App Info
    APP_NAME: 'Quantum Entanglement PWA',
    VERSION: '1.0.0',
    
    // Signaling Server (WebSocket)
    // For demo, we'll use a simple WebSocket echo server
    SIGNALING_SERVER: 'wss://ws.postman-echo.com/raw',
    // Alternative: 'wss://echo.websocket.org' or your own server
    
    // STUN/TURN servers for WebRTC
    ICE_SERVERS: [
        { urls: 'stun:stun.l.google.com:19302' },
        { urls: 'stun:global.stun.twilio.com:3478' }
    ],
    
    // AI Model Settings
    AI_MODEL: {
        embeddingSize: 512,
        contextLength: 5,
        learningRate: 0.001,
        memoryLimit: 50
    },
    
    // Sync Settings
    SYNC: {
        frequency: 1000, // ms
        retryAttempts: 3,
        retryDelay: 1000
    },
    
    // Quantum Effects
    QUANTUM: {
        maxSuperposition: 5,
        interferenceStrength: 0.3,
        collapseProbability: 0.5
    },
    
    // UI Defaults
    UI: {
        theme: 'dark',
        animations: true,
        soundEffects: false,
        notifications: true
    }
};

// Generate a unique client ID
window.CLIENT_ID = 'client_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);

// Generate entanglement code
window.generateEntanglementCode = function() {
    const chars = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    let code = '';
    for (let i = 0; i < 8; i++) {
        code += chars[Math.floor(Math.random() * chars.length)];
    }
    return `${code.substring(0, 4)}-${code.substring(4)}`;
};

// Local storage keys
window.STORAGE_KEYS = {
    AI_CONTEXT: 'quantum_ai_context',
    SETTINGS: 'quantum_settings',
    MESSAGES: 'quantum_messages',
    ENTANGLEMENT: 'quantum_entanglement'
};

// Check if running on GitHub Pages
window.IS_GITHUB_PAGES = window.location.hostname.includes('github.io');