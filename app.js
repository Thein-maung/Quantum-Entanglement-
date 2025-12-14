// Quantum Entanglement PWA - Main Application
class QuantumEntanglementApp {
    constructor() {
        // State
        this.isConnected = false;
        this.entanglementCode = null;
        this.otherClients = new Set();
        this.pendingMessages = [];
        this.syncInterval = null;
        
        // Components
        this.localAI = new QuantumAI('local');
        this.remoteAI = new QuantumAI('remote');
        this.syncEngine = new QuantumSyncEngine();
        this.visualizer = new QuantumVisualizer();
        
        // Statistics
        this.stats = {
            messagesSent: 0,
            messagesReceived: 0,
            syncLatency: [],
            entanglementStrength: 0
        };
        
        this.init();
    }

    async init() {
        console.log('🚀 Quantum Entanglement PWA Initializing...');
        
        // Show loading progress
        this.showLoadingProgress(10);
        
        try {
            // Load AI model
            this.showLoadingProgress(30);
            await this.localAI.initialize();
            
            // Initialize sync engine
            this.showLoadingProgress(50);
            await this.syncEngine.initialize();
            
            // Generate entanglement code
            this.showLoadingProgress(70);
            this.entanglementCode = generateEntanglementCode();
            
            // Setup UI
            this.showLoadingProgress(90);
            this.setupUI();
            
            // Show app
            this.showLoadingProgress(100);
            setTimeout(() => {
                document.getElementById('loading-screen').style.display = 'none';
                document.getElementById('app').style.display = 'flex';
                this.log('✅ Quantum AI initialized successfully!');
                this.showToast('Ready', 'Quantum entanglement PWA is ready!', 'success');
            }, 500);
            
        } catch (error) {
            console.error('❌ Initialization failed:', error);
            this.showToast('Initialization Failed', 'Please refresh the page', 'error');
        }
    }

    setupUI() {
        // Set entanglement code
        const codeInput = document.getElementById('entanglement-code');
        if (codeInput) codeInput.value = this.entanglementCode;
        
        // Connection buttons
        document.getElementById('create-connection').addEventListener('click', () => {
            this.createEntanglement();
        });
        
        document.getElementById('join-connection').addEventListener('click', () => {
            this.showJoinForm();
        });
        
        document.getElementById('join-submit').addEventListener('click', () => {
            this.joinEntanglement();
        });
        
        document.getElementById('join-cancel').addEventListener('click', () => {
            this.hideJoinForm();
        });
        
        // Copy code button
        document.getElementById('copy-code').addEventListener('click', () => {
            this.copyEntanglementCode();
        });
        
        // New code button
        document.getElementById('new-code').addEventListener('click', () => {
            this.generateNewCode();
        });
        
        // Send thought button
        document.getElementById('send-thought').addEventListener('click', () => {
            this.sendThought();
        });
        
        // Enter key for textarea
        document.getElementById('local-input').addEventListener('keypress', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                this.sendThought();
            }
        });
        
        // Quantum effects
        document.getElementById('effect-superposition').addEventListener('click', () => {
            this.createSuperposition();
        });
        
        document.getElementById('effect-collapse').addEventListener('click', () => {
            this.collapseSuperposition();
        });
        
        document.getElementById('effect-interfere').addEventListener('click', () => {
            this.createInterference();
        });
        
        // Slider updates
        document.getElementById('strength-slider').addEventListener('input', (e) => {
            this.updateEntanglementStrength(e.target.value);
        });
        
        // Sync frequency
        document.getElementById('sync-frequency').addEventListener('change', (e) => {
            this.updateSyncFrequency(e.target.value);
        });
        
        // Clear data
        document.getElementById('clear-data').addEventListener('click', () => {
            if (confirm('Clear all local data?')) {
                this.clearData();
            }
        });
        
        // Settings
        document.getElementById('settings-btn').addEventListener('click', () => {
            this.showSettings();
        });
        
        // Update UI periodically
        setInterval(() => this.updateUI(), 1000);
        
        // Network monitoring
        window.addEventListener('online', () => {
            this.log('🌐 Network connection restored');
            this.showToast('Online', 'Connection restored', 'success');
            this.hideOfflineIndicator();
            if (this.isConnected) {
                this.reconnect();
            }
        });
        
        window.addEventListener('offline', () => {
            this.log('⚠️ Network connection lost');
            this.showToast('Offline', 'Working in offline mode', 'warning');
            this.showOfflineIndicator();
        });
    }

    async createEntanglement() {
        this.log('🌀 Creating quantum entanglement...');
        
        try {
            // Create WebSocket connection
            await this.syncEngine.connect(this.entanglementCode);
            
            // Update UI
            this.updateConnectionStatus(true);
            this.log('✅ Quantum entanglement created!');
            this.showToast('Entanglement Created', 'Share the code with others', 'success');
            
            // Start sync loop
            this.startSyncLoop();
            
        } catch (error) {
            this.log(`❌ Failed to create entanglement: ${error.message}`);
            this.showToast('Connection Failed', error.message, 'error');
        }
    }

    async joinEntanglement() {
        const codeInput = document.getElementById('join-input');
        const code = codeInput.value.trim().toUpperCase();
        
        if (!code || code.length !== 9) {
            this.showToast('Invalid Code', 'Please enter a valid 9-character code', 'error');
            return;
        }
        
        this.log(`🔗 Joining entanglement: ${code}...`);
        
        try {
            // Connect to existing entanglement
            await this.syncEngine.connect(code);
            this.entanglementCode = code;
            
            // Update UI
            document.getElementById('entanglement-code').value = code;
            this.updateConnectionStatus(true);
            this.hideJoinForm();
            
            this.log('✅ Successfully joined entanglement!');
            this.showToast('Connected', 'Successfully joined entanglement', 'success');
            
            // Start sync loop
            this.startSyncLoop();
            
        } catch (error) {
            this.log(`❌ Failed to join: ${error.message}`);
            this.showToast('Join Failed', error.message, 'error');
        }
    }

    startSyncLoop() {
        // Clear existing interval
        if (this.syncInterval) {
            clearInterval(this.syncInterval);
        }
        
        // Get sync frequency
        const frequency = parseInt(document.getElementById('sync-frequency').value) || 1000;
        
        // Start new sync loop
        this.syncInterval = setInterval(() => {
            this.syncContext();
        }, frequency);
        
        this.isConnected = true;
    }

    async syncContext() {
        if (!this.isConnected) return;
        
        try {
            const context = this.localAI.getContext();
            const message = {
                type: 'quantum-sync',
                clientId: CLIENT_ID,
                entanglementCode: this.entanglementCode,
                context: context,
                timestamp: Date.now()
            };
            
            // Send sync message
            await this.syncEngine.send(message);
            this.stats.messagesSent++;
            
            // Update sent message count
            document.getElementById('messages-sent').textContent = this.stats.messagesSent;
            
        } catch (error) {
            console.error('Sync failed:', error);
        }
    }

    handleSyncMessage(message) {
        if (!this.isConnected) return;
        
        try {
            // Update remote AI
            this.remoteAI.updateContext(message.context);
            
            // Update statistics
            this.stats.messagesReceived++;
            document.getElementById('messages-received').textContent = this.stats.messagesReceived;
            
            // Calculate entanglement strength
            const localContext = this.localAI.getContext();
            const strength = this.calculateEntanglementStrength(localContext, message.context);
            this.stats.entanglementStrength = strength;
            
            // Update remote thoughts display
            this.updateRemoteThoughts(message.context);
            
            // Update sync latency
            const latency = Date.now() - message.timestamp;
            this.stats.syncLatency.push(latency);
            if (this.stats.syncLatency.length > 10) {
                this.stats.syncLatency.shift();
            }
            
            // Log
            this.log(`📡 Sync received from ${message.clientId} (${latency}ms)`);
            
        } catch (error) {
            console.error('Failed to process sync message:', error);
        }
    }

    async sendThought() {
        const input = document.getElementById('local-input');
        const text = input.value.trim();
        
        if (!text) return;
        
        try {
            // Clear input
            input.value = '';
            
            // Process with local AI
            const thought = await this.localAI.processThought(text);
            
            // Update local display
            this.updateLocalDisplay(thought);
            
            // Trigger immediate sync
            await this.syncContext();
            
            // Log
            this.log(`💭 Thought: "${text.substring(0, 30)}${text.length > 30 ? '...' : ''}"`);
            
        } catch (error) {
            console.error('Failed to send thought:', error);
            this.showToast('Error', 'Failed to process thought', 'error');
        }
    }

    createSuperposition() {
        this.log('🌊 Creating superposition...');
        this.visualizer.animateSuperposition();
        this.showToast('Superposition', 'Created quantum superposition states', 'info');
    }

    collapseSuperposition() {
        this.log('📏 Collapsing superposition...');
        this.visualizer.animateCollapse();
        this.localAI.collapseSuperposition();
        this.showToast('Collapse', 'Quantum state collapsed', 'info');
    }

    createInterference() {
        this.log('🌌 Creating interference pattern...');
        this.visualizer.animateInterference();
        this.showToast('Interference', 'Quantum interference pattern created', 'info');
    }

    calculateEntanglementStrength(contextA, contextB) {
        if (!contextA || !contextB) return 0;
        
        // Simple similarity calculation
        let similarity = 0;
        if (contextA.lastThought && contextB.lastThought) {
            const wordsA = contextA.lastThought.toLowerCase().split(/\s+/);
            const wordsB = contextB.lastThought.toLowerCase().split(/\s+/);
            const common = wordsA.filter(word => wordsB.includes(word)).length;
            const total = new Set([...wordsA, ...wordsB]).size;
            similarity = total > 0 ? (common / total) * 100 : 0;
        }
        
        return Math.round(similarity);
    }

    updateUI() {
        // Update connection status
        const statusText = document.getElementById('status-text');
        const statusIndicator = document.getElementById('status-indicator');
        
        if (this.isConnected) {
            statusText.textContent = 'Connected';
            statusIndicator.className = 'status-dot connected';
        } else {
            statusText.textContent = 'Disconnected';
            statusIndicator.className = 'status-dot disconnected';
        }
        
        // Update entanglement strength
        const strengthValue = document.getElementById('entanglement-strength');
        strengthValue.textContent = `${this.stats.entanglementStrength}%`;
        
        // Update strength fill
        const strengthFill = document.getElementById('strength-fill');
        if (strengthFill) {
            strengthFill.style.width = `${this.stats.entanglementStrength}%`;
        }
        
        // Update peer count
        const peerCount = document.getElementById('peer-count');
        peerCount.textContent = this.otherClients.size;
        
        // Update local coherence
        const localCoherence = document.getElementById('local-coherence');
        localCoherence.textContent = `${this.localAI.getCoherence()}%`;
        
        // Update wave animations
        this.updateWaveAnimations();
    }

    updateWaveAnimations() {
        const localWave = document.getElementById('local-wave');
        const remoteWave = document.getElementById('remote-wave');
        
        if (localWave) {
            const speed = 3 - (this.localAI.getIntensity() * 2);
            localWave.style.animationDuration = `${speed}s`;
        }
        
        if (remoteWave) {
            const speed = 3 - (this.stats.entanglementStrength / 50);
            remoteWave.style.animationDuration = `${speed}s`;
        }
    }

    updateLocalDisplay(thought) {
        const contextDisplay = document.getElementById('local-context');
        if (contextDisplay) {
            contextDisplay.innerHTML = `
                <p><strong>Last Thought:</strong> ${thought.text}</p>
                <p><strong>Intensity:</strong> ${thought.intensity.toFixed(2)}</p>
                <p><strong>Timestamp:</strong> ${new Date(thought.timestamp).toLocaleTimeString()}</p>
            `;
        }
        
        // Update intensity display
        const intensityDisplay = document.getElementById('local-intensity');
        if (intensityDisplay) {
            intensityDisplay.textContent = thought.intensity.toFixed(2);
        }
    }

    updateRemoteThoughts(context) {
        const thoughtsContainer = document.getElementById('remote-thoughts');
        if (!thoughtsContainer) return;
        
        const thoughtDiv = document.createElement('div');
        thoughtDiv.className = 'thought-bubble';
        thoughtDiv.innerHTML = `
            <p>${context.lastThought || 'Thinking...'}</p>
            <small>${new Date().toLocaleTimeString()}</small>
        `;
        
        // Add to container
        thoughtsContainer.insertBefore(thoughtDiv, thoughtsContainer.firstChild);
        
        // Limit to 5 thoughts
        while (thoughtsContainer.children.length > 5) {
            thoughtsContainer.removeChild(thoughtsContainer.lastChild);
        }
    }

    updateEntanglementStrength(value) {
        const strengthValue = document.getElementById('strength-value');
        strengthValue.textContent = `${value}%`;
    }

    updateSyncFrequency(value) {
        const label = document.querySelector('option[value="' + value + '"]').text;
        this.log(`⚙️ Sync frequency changed to: ${label}`);
        
        if (this.isConnected) {
            this.startSyncLoop();
        }
    }

    copyEntanglementCode() {
        const codeInput = document.getElementById('entanglement-code');
        codeInput.select();
        document.execCommand('copy');
        
        this.showToast('Copied!', 'Entanglement code copied to clipboard', 'success');
        this.log('📋 Code copied to clipboard');
    }

    generateNewCode() {
        this.entanglementCode = generateEntanglementCode();
        document.getElementById('entanglement-code').value = this.entanglementCode;
        this.showToast('New Code', 'Generated new entanglement code', 'info');
        this.log('🔄 Generated new entanglement code');
    }

    showJoinForm() {
        document.getElementById('join-form').style.display = 'block';
        document.getElementById('join-input').focus();
    }

    hideJoinForm() {
        document.getElementById('join-form').style.display = 'none';
        document.getElementById('join-input').value = '';
    }

    updateConnectionStatus(connected) {
        this.isConnected = connected;
        const statusText = document.getElementById('status-text');
        const statusIndicator = document.getElementById('status-indicator');
        
        if (connected) {
            statusText.textContent = 'Connected';
            statusIndicator.className = 'status-dot connected';
        } else {
            statusText.textContent = 'Disconnected';
            statusIndicator.className = 'status-dot disconnected';
        }
    }

    reconnect() {
        if (this.entanglementCode) {
            this.log('🔄 Attempting to reconnect...');
            this.syncEngine.connect(this.entanglementCode).catch(error => {
                this.log(`❌ Reconnect failed: ${error.message}`);
            });
        }
    }

    clearData() {
        localStorage.clear();
        this.localAI.clearContext();
        this.remoteAI.clearContext();
        this.pendingMessages = [];
        
        document.getElementById('local-context').innerHTML = '<p>No context yet...</p>';
        document.getElementById('remote-thoughts').innerHTML = '<div class="thought-bubble">Waiting for entanglement...</div>';
        document.getElementById('log-output').innerHTML = '';
        
        this.log('🗑️ All local data cleared');
        this.showToast('Cleared', 'All local data has been cleared', 'info');
    }

    showSettings() {
        const settings = `
            <div class="panel">
                <h3>⚙️ Settings</h3>
                <div class="control">
                    <label>Theme:</label>
                    <select id="theme-select">
                        <option value="dark">Dark</option>
                        <option value="light">Light</option>
                        <option value="quantum">Quantum</option>
                    </select>
                </div>
                <div class="control">
                    <label>AI Complexity:</label>
                    <select id="ai-complexity">
                        <option value="low">Low</option>
                        <option value="medium" selected>Medium</option>
                        <option value="high">High</option>
                    </select>
                </div>
                <button class="btn" onclick="this.parentElement.remove()">Close</button>
            </div>
        `;
        
        // Create modal
        const modal = document.createElement('div');
        modal.className = 'modal';
        modal.innerHTML = `
            <div class="modal-content">
                <div class="modal-header">
                    <h3>Settings</h3>
                    <button class="close" onclick="this.parentElement.parentElement.remove()">&times;</button>
                </div>
                <div class="modal-body">
                    ${settings}
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
    }

    showLoadingProgress(percent) {
        const progressBar = document.getElementById('loading-progress');
        if (progressBar) {
            progressBar.style.width = `${percent}%`;
        }
    }

    log(message) {
        const logOutput = document.getElementById('log-output');
        if (!logOutput) return;
        
        const timestamp = new Date().toLocaleTimeString();
        const entry = document.createElement('div');
        entry.innerHTML = `[${timestamp}] ${message}`;
        
        logOutput.appendChild(entry);
        logOutput.scrollTop = logOutput.scrollHeight;
    }

    showToast(title, message, type = 'info') {
        const container = document.getElementById('toast-container');
        if (!container) return;
        
        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.innerHTML = `
            <strong>${title}</strong>
            <p>${message}</p>
        `;
        
        // Add type-specific styling
        if (type === 'success') {
            toast.style.borderLeftColor = '#10b981';
        } else if (type === 'error') {
            toast.style.borderLeftColor = '#ff4757';
        } else if (type === 'warning') {
            toast.style.borderLeftColor = '#ff9d00';
        }
        
        container.appendChild(toast);
        
        // Remove after 5 seconds
        setTimeout(() => {
            if (toast.parentElement) {
                toast.remove();
            }
        }, 5000);
    }

    showOfflineIndicator() {
        const indicator = document.getElementById('offline-indicator');
        if (indicator) indicator.style.display = 'block';
    }

    hideOfflineIndicator() {
        const indicator = document.getElementById('offline-indicator');
        if (indicator) indicator.style.display = 'none';
    }
}

// Quantum AI Class
class QuantumAI {
    constructor(id) {
        this.id = id;
        this.context = {
            lastThought: '',
            intensity: 0,
            coherence: 0,
            memories: [],
            timestamp: Date.now()
        };
        this.encoder = null;
        this.isInitialized = false;
    }

    async initialize() {
        try {
            // Load Universal Sentence Encoder
            if (typeof use !== 'undefined') {
                this.encoder = await use.load();
            }
            this.isInitialized = true;
            console.log(`✅ Quantum AI ${this.id} initialized`);
            return true;
        } catch (error) {
            console.error(`❌ Failed to initialize AI:`, error);
            // Fallback to simple processing
            this.isInitialized = true;
            return true;
        }
    }

    async processThought(text) {
        const thought = {
            text: text,
            timestamp: Date.now(),
            intensity: this.calculateIntensity(text),
            vector: await this.encodeText(text)
        };
        
        // Update context
        this.context.lastThought = text;
        this.context.intensity = thought.intensity;
        this.context.coherence = this.calculateCoherence();
        this.context.timestamp = Date.now();
        
        // Add to memories
        this.context.memories.push(thought);
        if (this.context.memories.length > QUANTUM_CONFIG.AI_MODEL.memoryLimit) {
            this.context.memories.shift();
        }
        
        return thought;
    }

    async encodeText(text) {
        if (this.encoder) {
            const embeddings = await this.encoder.embed([text]);
            return Array.from(await embeddings.array())[0];
        }
        // Fallback: simple vector based on character codes
        const vector = new Array(QUANTUM_CONFIG.AI_MODEL.embeddingSize).fill(0);
        for (let i = 0; i < Math.min(text.length, vector.length); i++) {
            vector[i] = text.charCodeAt(i) / 256;
        }
        return vector;
    }

    calculateIntensity(text) {
        // Simple intensity based on text properties
        const lengthFactor = Math.min(text.length / 100, 1);
        const questionFactor = text.includes('?') ? 0.2 : 0;
        const exclamationFactor = text.includes('!') ? 0.3 : 0;
        const capsFactor = (text.match(/[A-Z]/g) || []).length / text.length * 0.2;
        
        return 0.3 + lengthFactor * 0.4 + questionFactor + exclamationFactor + capsFactor;
    }

    calculateCoherence() {
        if (this.context.memories.length < 2) return 50;
        
        // Simple coherence calculation based on memory similarity
        let totalSimilarity = 0;
        for (let i = 1; i < this.context.memories.length; i++) {
            const sim = this.calculateSimilarity(
                this.context.memories[i-1].vector,
                this.context.memories[i].vector
            );
            totalSimilarity += sim;
        }
        
        const avgSimilarity = totalSimilarity / (this.context.memories.length - 1);
        return Math.round(avgSimilarity * 100);
    }

    calculateSimilarity(vecA, vecB) {
        if (!vecA || !vecB) return 0;
        
        let dot = 0;
        let magA = 0;
        let magB = 0;
        
        const minLength = Math.min(vecA.length, vecB.length);
        for (let i = 0; i < minLength; i++) {
            dot += vecA[i] * vecB[i];
            magA += vecA[i] * vecA[i];
            magB += vecB[i] * vecB[i];
        }
        
        magA = Math.sqrt(magA);
        magB = Math.sqrt(magB);
        
        if (magA === 0 || magB === 0) return 0;
        return dot / (magA * magB);
    }

    getContext() {
        return {
            ...this.context,
            memoryCount: this.context.memories.length
        };
    }

    updateContext(newContext) {
        if (newContext.lastThought && newContext.lastThought !== this.context.lastThought) {
            this.context.lastThought = newContext.lastThought;
            this.context.intensity = newContext.intensity || 0;
            this.context.timestamp = Date.now();
        }
    }

    getCoherence() {
        return this.context.coherence;
    }

    getIntensity() {
        return this.context.intensity;
    }

    collapseSuperposition() {
        // Simulate quantum collapse
        if (this.context.memories.length > 0) {
            const randomIndex = Math.floor(Math.random() * this.context.memories.length);
            this.context.lastThought = this.context.memories[randomIndex].text;
            this.context.intensity = this.context.memories[randomIndex].intensity;
        }
    }

    clearContext() {
        this.context = {
            lastThought: '',
            intensity: 0,
            coherence: 0,
            memories: [],
            timestamp: Date.now()
        };
    }
}

// Quantum Sync Engine (WebSocket based)
class QuantumSyncEngine {
    constructor() {
        this.websocket = null;
        this.reconnectAttempts = 0;
        this.maxReconnectAttempts = 5;
        this.messageQueue = [];
    }

    async initialize() {
        console.log('Initializing sync engine...');
        return true;
    }

    async connect(entanglementCode) {
        return new Promise((resolve, reject) => {
            try {
                // Create WebSocket connection
                this.websocket = new WebSocket(QUANTUM_CONFIG.SIGNALING_SERVER);
                
                this.websocket.onopen = () => {
                    console.log('✅ WebSocket connected');
                    this.reconnectAttempts = 0;
                    
                    // Send connection message
                    const message = {
                        type: 'connect',
                        clientId: CLIENT_ID,
                        entanglementCode: entanglementCode,
                        timestamp: Date.now()
                    };
                    
                    this.websocket.send(JSON.stringify(message));
                    resolve();
                };
                
                this.websocket.onmessage = (event) => {
                    this.handleMessage(event.data);
                };
                
                this.websocket.onerror = (error) => {
                    console.error('WebSocket error:', error);
                    reject(new Error('Connection failed'));
                };
                
                this.websocket.onclose = () => {
                    console.log('WebSocket disconnected');
                    this.handleDisconnect();
                };
                
            } catch (error) {
                reject(error);
            }
        });
    }

    handleMessage(data) {
        try {
            const message = JSON.parse(data);
            
            switch (message.type) {
                case 'welcome':
                    console.log('Connected to signaling server');
                    break;
                    
                case 'sync':
                    // Forward to app
                    if (window.quantumApp) {
                        window.quantumApp.handleSyncMessage(message);
                    }
                    break;
                    
                case 'peer-connected':
                    console.log(`Peer connected: ${message.clientId}`);
                    if (window.quantumApp) {
                        window.quantumApp.otherClients.add(message.clientId);
                    }
                    break;
                    
                case 'peer-disconnected':
                    console.log(`Peer disconnected: ${message.clientId}`);
                    if (window.quantumApp) {
                        window.quantumApp.otherClients.delete(message.clientId);
                    }
                    break;
                    
                default:
                    console.log('Unknown message type:', message.type);
            }
        } catch (error) {
            console.error('Failed to parse message:', error);
        }
    }

    async send(message) {
        if (this.websocket && this.websocket.readyState === WebSocket.OPEN) {
            this.websocket.send(JSON.stringify(message));
        } else {
            // Queue message for retry
            this.messageQueue.push(message);
            console.log('Message queued (connection closed)');
        }
    }

    handleDisconnect() {
        if (window.quantumApp) {
            window.quantumApp.updateConnectionStatus(false);
        }
        
        // Try to reconnect
        if (this.reconnectAttempts < this.maxReconnectAttempts) {
            this.reconnectAttempts++;
            const delay = Math.min(1000 * Math.pow(2, this.reconnectAttempts), 10000);
            
            setTimeout(() => {
                console.log(`Attempting reconnect (${this.reconnectAttempts}/${this.maxReconnectAttempts})...`);
                // This would reconnect if we had the code
            }, delay);
        }
    }
}

// Quantum Visualizer
class QuantumVisualizer {
    animateSuperposition() {
        // Add visual effect
        const waves = document.querySelectorAll('.wave-function');
        waves.forEach(wave => {
            wave.style.animationDuration = '1s';
            wave.style.opacity = '0.8';
            
            setTimeout(() => {
                wave.style.animationDuration = '';
                wave.style.opacity = '';
            }, 1000);
        });
    }

    animateCollapse() {
        // Flash effect
        document.body.style.backgroundColor = 'rgba(0, 216, 255, 0.1)';
        
        setTimeout(() => {
            document.body.style.backgroundColor = '';
        }, 300);
    }

    animateInterference() {
        // Create interference pattern
        const pattern = document.createElement('div');
        pattern.style.position = 'fixed';
        pattern.style.top = '0';
        pattern.style.left = '0';
        pattern.style.width = '100%';
        pattern.style.height = '100%';
        pattern.style.background = 'radial-gradient(circle at 50% 50%, transparent 30%, rgba(157, 78, 221, 0.1) 70%, transparent 100%)';
        pattern.style.pointerEvents = 'none';
        pattern.style.zIndex = '999';
        pattern.style.animation = 'fadeOut 1s forwards';
        
        document.body.appendChild(pattern);
        
        setTimeout(() => {
            if (pattern.parentElement) {
                pattern.remove();
            }
        }, 1000);
        
        // Add CSS for fadeOut
        if (!document.querySelector('style[data-interference]')) {
            const style = document.createElement('style');
            style.setAttribute('data-interference', 'true');
            style.textContent = `
                @keyframes fadeOut {
                    from { opacity: 1; }
                    to { opacity: 0; }
                }
            `;
            document.head.appendChild(style);
        }
    }
}

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Check for service worker support
    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('service-worker.js')
            .then(() => console.log('Service Worker registered'))
            .catch(err => console.log('Service Worker registration failed:', err));
    }
    
    // Initialize app
    window.quantumApp = new QuantumEntanglementApp();
    
    // Make available globally for debugging
    window.tf = tf;
    window.use = use;
    
    // Handle beforeunload
    window.addEventListener('beforeunload', () => {
        // Save state
        if (window.quantumApp) {
            localStorage.setItem('quantum_state', JSON.stringify({
                entanglementCode: window.quantumApp.entanglementCode,
                localContext: window.quantumApp.localAI.getContext()
            }));
        }
    });
    
    // Load saved state
    try {
        const saved = localStorage.getItem('quantum_state');
        if (saved) {
            const state = JSON.parse(saved);
            if (state.entanglementCode) {
                setTimeout(() => {
                    document.getElementById('entanglement-code').value = state.entanglementCode;
                }, 1000);
            }
        }
    } catch (error) {
        console.log('No saved state found');
    }
});