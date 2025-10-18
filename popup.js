// Interface de contrôle pour Fansale Ultra Monitor
class FansaleControlPanel {
    constructor() {
        this.ws = null;
        this.isConnected = false;
        this.isMonitoring = false;
        this.events = [];
        this.stats = {
            totalRequests: 0,
            totalTicketsFound: 0,
            totalTicketsAdded: 0,
            averageResponseTime: 0
        };
        
        this.serverUrl = 'http://localhost:3001';
        this.wsUrl = 'ws://localhost:3002';
        
        this.init();
    }

    async init() {
        console.log('🎛️ Control Panel initialisé');
        this.setupEventListeners();
        this.updateUI();
        
        // Activer l'onglet URL par défaut
        this.switchTab('url');
        
        // Charger la configuration Discord sauvegardée
        try {
            const result = await chrome.storage.sync.get(['discordWebhook']);
            if (result.discordWebhook) {
                document.getElementById('discordWebhook').value = result.discordWebhook;
            }
        } catch (error) {
            console.log('Aucune configuration Discord sauvegardée');
        }
        
        // Tentative de connexion automatique
        setTimeout(() => {
            this.connectToServer();
        }, 500);
    }

    setupEventListeners() {
        // Connexion serveur (avec vérification d'existence)
        const connectBtn = document.getElementById('connectServer');
        if (connectBtn) {
            connectBtn.addEventListener('click', () => {
                this.connectToServer();
            });
        }

        // Contrôles monitoring (avec vérification d'existence)
        const startBtn = document.getElementById('startMonitoring');
        if (startBtn) {
            startBtn.addEventListener('click', () => {
                this.startMonitoring();
            });
        }

        const stopBtn = document.getElementById('stopMonitoring');
        if (stopBtn) {
            stopBtn.addEventListener('click', () => {
                this.stopMonitoring();
            });
        }

        // Ajout d'événement (avec vérification d'existence)
        const addEventBtn = document.getElementById('addEvent');
        if (addEventBtn) {
            addEventBtn.addEventListener('click', () => {
                this.addEvent();
            });
        }

        // Discord (avec vérification d'existence)
        const saveDiscordBtn = document.getElementById('saveDiscord');
        if (saveDiscordBtn) {
            saveDiscordBtn.addEventListener('click', () => {
                this.saveDiscordConfig();
            });
        }

        const testDiscordBtn = document.getElementById('testDiscord');
        if (testDiscordBtn) {
            testDiscordBtn.addEventListener('click', () => {
                this.testDiscord();
            });
        }

        // Enter key sur les champs (avec vérification d'existence)
        const eventNameField = document.getElementById('eventName');
        if (eventNameField) {
            eventNameField.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') this.addEvent();
            });
        }

        const discordWebhookField = document.getElementById('discordWebhook');
        if (discordWebhookField) {
            discordWebhookField.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') this.saveDiscordConfig();
            });
        }

        // Gestion des onglets événements (avec vérification d'existence)
        const tabGeneral = document.getElementById('tabGeneral');
        if (tabGeneral) {
            tabGeneral.addEventListener('click', () => {
                this.switchTab('general');
            });
        }

        const tabUrl = document.getElementById('tabUrl');
        if (tabUrl) {
            tabUrl.addEventListener('click', () => {
                this.switchTab('url');
            });
        }

        const eventUrlField = document.getElementById('eventUrl');
        if (eventUrlField) {
            eventUrlField.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') this.addEvent();
            });

            eventUrlField.addEventListener('input', (e) => {
                this.previewEventUrl(e.target.value);
            });

            eventUrlField.addEventListener('blur', (e) => {
                this.previewEventUrl(e.target.value);
            });
        }

        // Écouteur pour le sélecteur de site (avec vérification d'existence)
        const eventIdSite = document.getElementById('eventIdSite');
        if (eventIdSite) {
            eventIdSite.addEventListener('change', (e) => {
                const eventIdField = document.getElementById('eventId');
                const eventId = eventIdField ? eventIdField.value : '';
                if (eventId) {
                    this.previewEvent(eventId);
                }
            });
        }
    }

    async previewEventUrl(url) {
        const preview = document.getElementById('eventPreview');
        const previewName = document.getElementById('previewName');
        const previewSite = document.getElementById('previewSite');

        // Vérifier que les éléments existent
        if (!preview || !previewName || !previewSite) {
            console.warn('Éléments preview manquants');
            return;
        }

        if (!url || !url.trim() || !url.includes('fansale')) {
            preview.style.display = 'none';
            return;
        }

        preview.style.display = 'block';
        previewName.textContent = 'Analyse du lien...';
        previewName.className = 'preview-name loading';
        previewSite.textContent = '';

        try {
            // Extraire les informations du lien
            const urlObj = new URL(url);
            const hostname = urlObj.hostname;
            const pathname = urlObj.pathname;
            
            // Extraire les parties du chemin
            const pathParts = pathname.split('/').filter(part => part);
            let eventName = 'Événement';
            let eventId = null;
            
            // Extraire l'ID depuis la fin de l'URL (CRUCIAL)
            if (pathParts.length >= 1) {
                const lastPart = pathParts[pathParts.length - 1];
                if (/^\d+$/.test(lastPart)) {
                    eventId = lastPart;
                }
            }
            
            // Extraire le nom de l'événement (avant-dernier élément)
            if (pathParts.length >= 3) {
                eventName = pathParts[pathParts.length - 3] || 'Événement';
                eventName = eventName.charAt(0).toUpperCase() + eventName.slice(1);
            }

            if (eventId) {
                previewName.textContent = `${eventName} (ID: ${eventId})`;
                previewName.className = 'preview-name';
                previewSite.textContent = `🌍 ${hostname} | 🔗 Lien valide avec ID`;
            } else {
                previewName.textContent = 'ID d\'événement manquant';
                previewName.className = 'preview-name';
                previewSite.textContent = '⚠️ Format attendu: /artiste/id1/id2';
            }
            
        } catch (error) {
            previewName.textContent = 'Lien invalide';
            previewName.className = 'preview-name';
            previewSite.textContent = '⚠️ Veuillez vérifier le lien Fansale';
        }
    }

    async fetchEventInfo(eventId, preferredSite = 'auto') {
        if (!preview || !previewName || !previewSite) {
            console.warn('Éléments preview manquants');
            return;
        }

        if (!eventId || !eventId.trim() || !/^\d+$/.test(eventId.trim())) {
            preview.style.display = 'none';
            return;
        }

        preview.style.display = 'block';
        previewName.textContent = 'Recherche des informations...';
        previewName.className = 'preview-name loading';
        previewSite.textContent = '';

        try {
            // Récupérer le site sélectionné
            const siteSelector = document.getElementById('eventIdSite');
            const selectedSite = siteSelector ? siteSelector.value || 'auto' : 'auto';
            
            // Essayer de récupérer les infos de l'événement
            const eventInfo = await this.fetchEventInfo(eventId.trim(), selectedSite);
            
            if (eventInfo) {
                previewName.textContent = eventInfo.name;
                previewName.className = 'preview-name';
                previewSite.textContent = `🌍 ${eventInfo.site} | 📅 ${eventInfo.date || 'Date à déterminer'}`;
            } else {
                previewName.textContent = `Événement ${eventId}`;
                previewName.className = 'preview-name';
                previewSite.textContent = '⚠️ Informations non trouvées, mais monitoring possible';
            }
        } catch (error) {
            previewName.textContent = `Événement ${eventId}`;
            previewName.className = 'preview-name';
            previewSite.textContent = '⚠️ Erreur récupération infos, mais monitoring possible';
        }
    }

    async fetchEventInfo(eventId, preferredSite = 'auto') {
        try {
            let sites = [];
            
            // Déterminer les sites à tester selon la sélection
            if (preferredSite === 'auto') {
                sites = ['fansale.de', 'fansale.es'];
            } else if (preferredSite === 'fansale.de' || preferredSite === 'fansale.es') {
                sites = [preferredSite]; // Tester seulement le site choisi
            } else {
                sites = ['fansale.de', 'fansale.es']; // Fallback sur auto
            }
            
            for (const site of sites) {
                try {
                    const response = await fetch(`${this.serverUrl}/api/events/preview`, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json'
                        },
                        body: JSON.stringify({
                            eventId: eventId,
                            site: site
                        })
                    });

                    if (response.ok) {
                        const result = await response.json();
                        if (result.success && result.eventInfo) {
                            return {
                                name: result.eventInfo.name,
                                site: site,
                                date: result.eventInfo.date,
                                venue: result.eventInfo.venue
                            };
                        }
                    }
                } catch (error) {
                    console.log(`Erreur preview ${site}:`, error.message);
                }
            }
            
            return null;
        } catch (error) {
            console.error('Erreur fetchEventInfo:', error);
            return null;
        }
    }

    switchTab(tabName) {
        // Désactiver tous les onglets
        document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
        document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));

        // Activer l'onglet sélectionné
        if (tabName === 'general') {
            document.getElementById('tabGeneral').classList.add('active');
            document.getElementById('generalTab').classList.add('active');
        } else if (tabName === 'url') {
            document.getElementById('tabUrl').classList.add('active');
            document.getElementById('urlTab').classList.add('active');
        }
    }

    async connectToServer() {
        this.updateConnectionStatus('connecting', 'Connexion...');
        
        try {
            // Test de l'API REST
            const response = await fetch(`${this.serverUrl}/api/status`);
            if (!response.ok) throw new Error('Serveur inaccessible');
            
            // Connexion WebSocket
            this.ws = new WebSocket(this.wsUrl);
            
            this.ws.onopen = () => {
                console.log('✅ WebSocket connecté');
                this.isConnected = true;
                this.updateConnectionStatus('connected', 'Connecté');
                this.enableControls();
                this.requestStatus();
                this.loadEvents(); // Charger les événements existants
            };

            this.ws.onmessage = (event) => {
                this.handleWebSocketMessage(JSON.parse(event.data));
            };

            this.ws.onclose = () => {
                console.log('❌ WebSocket déconnecté');
                this.isConnected = false;
                this.updateConnectionStatus('disconnected', 'Déconnecté');
                this.disableControls();
            };

            this.ws.onerror = (error) => {
                console.error('❌ Erreur WebSocket:', error);
                this.updateConnectionStatus('error', 'Erreur');
                this.addLog('error', 'Erreur de connexion WebSocket');
            };

        } catch (error) {
            console.error('❌ Erreur connexion:', error);
            this.updateConnectionStatus('error', 'Erreur');
            this.addLog('error', `Impossible de se connecter: ${error.message}`);
            this.showNotification('❌ Serveur Node.js non accessible. Lancez d\'abord le serveur!', 'error');
        }
    }

    handleWebSocketMessage(data) {
        switch (data.type) {
            case 'status':
                this.updateStatus(data.data);
                break;
                
            case 'monitoring_started':
                this.isMonitoring = true;
                this.updateMonitoringButtons();
                this.addLog('success', 'Monitoring démarré');
                break;
                
            case 'monitoring_stopped':
                this.isMonitoring = false;
                this.updateMonitoringButtons();
                this.addLog('warning', 'Monitoring arrêté');
                break;
                
            case 'ticket_found':
                this.handleTicketFound(data.ticket, data.event);
                break;
                
            case 'event_added':
                this.loadEvents();
                this.addLog('info', `Événement ajouté: ${data.event.name}`);
                break;

            case 'cartAddedFromExtension':
                this.handleCartAddedFromExtension(data);
                break;
        }
    }

    handleCartAddedFromExtension(data) {
        this.addLog('success', `🛒 Ticket ajouté via extension: ${data.url}`);
        this.showNotification('🛒 Ticket ajouté au panier via l\'extension!', 'success');
        this.stats.totalTicketsAdded++;
        this.updateStats();
    }

    updateStatus(status) {
        this.isMonitoring = status.running;
        this.stats = status.stats;
        this.events = status.events || [];
        
        this.updateUI();
        this.updateStats();
        this.updateEventsList();
    }

    updateConnectionStatus(status, text) {
        const statusDot = document.getElementById('statusDot');
        const statusText = document.getElementById('statusText');
        
        statusDot.className = 'status-dot';
        
        switch (status) {
            case 'connected':
                statusDot.classList.add('connected');
                break;
            case 'connecting':
                statusDot.classList.add('connecting');
                break;
            case 'disconnected':
                statusDot.classList.add('disconnected');
                break;
            case 'error':
                statusDot.classList.add('error');
                break;
        }
        
        statusText.textContent = text;
    }

    enableControls() {
        document.getElementById('startMonitoring').disabled = false;
        document.getElementById('stopMonitoring').disabled = false;
        document.getElementById('addEvent').disabled = false;
    }

    disableControls() {
        document.getElementById('startMonitoring').disabled = true;
        document.getElementById('stopMonitoring').disabled = true;
        document.getElementById('addEvent').disabled = true;
    }

    updateUI() {
        this.updateMonitoringButtons();
        this.updateConnectionStatus(
            this.isConnected ? 'connected' : 'disconnected',
            this.isConnected ? 'Connecté' : 'Déconnecté'
        );
    }

    updateMonitoringButtons() {
        const startBtn = document.getElementById('startMonitoring');
        const stopBtn = document.getElementById('stopMonitoring');
        
        if (this.isMonitoring) {
            startBtn.style.display = 'none';
            stopBtn.style.display = 'inline-block';
        } else {
            startBtn.style.display = 'inline-block';
            stopBtn.style.display = 'none';
        }
    }

    requestStatus() {
        if (this.ws && this.ws.readyState === WebSocket.OPEN) {
            this.ws.send(JSON.stringify({ type: 'getStatus' }));
        }
    }

    async startMonitoring() {
        try {
            const response = await fetch(`${this.serverUrl}/api/start`, {
                method: 'POST'
            });
            
            if (!response.ok) throw new Error('Erreur démarrage');
            
            this.addLog('success', 'Demande de démarrage envoyée');
            
        } catch (error) {
            this.addLog('error', `Erreur démarrage: ${error.message}`);
            this.showNotification('❌ Erreur lors du démarrage', 'error');
        }
    }

    async stopMonitoring() {
        try {
            const response = await fetch(`${this.serverUrl}/api/stop`, {
                method: 'POST'
            });
            
            if (!response.ok) throw new Error('Erreur arrêt');
            
            this.addLog('warning', 'Demande d\'arrêt envoyée');
            
        } catch (error) {
            this.addLog('error', `Erreur arrêt: ${error.message}`);
            this.showNotification('❌ Erreur lors de l\'arrêt', 'error');
        }
    }

    async addEvent() {
        try {
            const activeTab = document.querySelector('.tab-content.active')?.id;
            
            if (!activeTab) {
                this.showNotification('❌ Aucun onglet actif trouvé', 'error');
                return;
            }
            
            let event = {};

            if (activeTab === 'generalTab') {
                // Mode recherche générale
                const nameField = document.getElementById('eventName');
                const keywordsField = document.getElementById('eventKeywords');
                const maxPriceField = document.getElementById('eventGeneralMaxPrice');
                const sitesField = document.getElementById('eventSites');
                
                if (!nameField || !keywordsField || !maxPriceField || !sitesField) {
                    this.showNotification('❌ Éléments de formulaire manquants', 'error');
                    return;
                }
                
                const name = nameField.value.trim();
                const keywords = keywordsField.value.trim();
                const maxPrice = maxPriceField.value;
                const sites = Array.from(sitesField.selectedOptions).map(o => o.value);
                
                if (!name) {
                    this.showNotification('❌ Nom d\'événement requis', 'error');
                    return;
                }
                
                event = {
                    type: 'general',
                    name: name,
                    keywords: keywords,
                    max_price: maxPrice ? parseInt(maxPrice) : null,
                    sites: sites.length > 0 ? sites : ['all']
                };

                // Réinitialiser le formulaire général
                nameField.value = '';
                keywordsField.value = '';
                maxPriceField.value = '';
                sitesField.selectedIndex = -1;

            } else if (activeTab === 'urlTab') {
                // Mode URL événement
                const eventUrlField = document.getElementById('eventUrl');
                const maxPriceField = document.getElementById('eventMaxPrice');
                const previewDiv = document.getElementById('eventPreview');
                
                if (!eventUrlField || !maxPriceField) {
                    this.showNotification('❌ Éléments de formulaire manquants', 'error');
                    return;
                }
                
                const eventUrl = eventUrlField.value.trim();
                const maxPrice = maxPriceField.value;
                
                if (!eventUrl) {
                    this.showNotification('❌ Lien Fansale requis', 'error');
                    return;
                }

                // Valider que l'URL contient fansale
                if (!eventUrl.includes('fansale')) {
                    this.showNotification('❌ Veuillez entrer un lien Fansale valide', 'error');
                    return;
                }

                // Extraire l'ID de l'événement depuis l'URL (CRUCIAL)
                let eventId = null;
                let eventName = 'Événement';
                let eventSite = 'fansale.de';
                
                try {
                    const urlObj = new URL(eventUrl);
                    eventSite = urlObj.hostname.replace('www.', '');
                    
                    const pathParts = urlObj.pathname.split('/').filter(part => part);
                    
                    // Extraire l'ID depuis la fin de l'URL (ex: /ayliva/768273/19419961)
                    if (pathParts.length >= 1) {
                        const lastPart = pathParts[pathParts.length - 1];
                        if (/^\d+$/.test(lastPart)) {
                            eventId = lastPart;
                        }
                    }
                    
                    // Extraire le nom de l'événement (avant-dernier élément)
                    if (pathParts.length >= 3) {
                        eventName = pathParts[pathParts.length - 3] || 'Événement';
                        eventName = eventName.charAt(0).toUpperCase() + eventName.slice(1);
                    }
                    
                } catch (error) {
                    console.log('Erreur analyse URL, utilisation nom par défaut');
                }

                // Vérifier que l'ID a été trouvé
                if (!eventId) {
                    this.showNotification('❌ ID d\'événement introuvable dans l\'URL. Format attendu: /artiste/id1/id2', 'error');
                    return;
                }

                event = {
                    type: 'url',
                    url: eventUrl,
                    eventId: eventId, // ID crucial pour le monitoring
                    name: eventName,
                    site: eventSite,
                    max_price: maxPrice ? parseInt(maxPrice) : null
                };

                // Réinitialiser le formulaire URL
                eventUrlField.value = '';
                maxPriceField.value = '';
                if (previewDiv) {
                    previewDiv.style.display = 'none';
                }
            }
            
            // Envoyer l'événement au serveur
            const response = await fetch(`${this.serverUrl}/api/events`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(event)
            });
            
            if (!response.ok) throw new Error('Erreur ajout événement');
            
            this.showNotification('✅ Événement ajouté avec succès', 'success');
            
        } catch (error) {
            this.addLog('error', `Erreur ajout événement: ${error.message}`);
            this.showNotification('❌ Erreur lors de l\'ajout', 'error');
        }
    }

    updateStats() {
        document.getElementById('totalRequests').textContent = this.stats.totalRequests || 0;
        document.getElementById('totalTickets').textContent = this.stats.totalTicketsFound || 0;
        document.getElementById('totalAdded').textContent = this.stats.totalTicketsAdded || 0;
        document.getElementById('avgResponse').textContent = `${this.stats.averageResponseTime || 0}ms`;
    }

    async loadEvents() {
        try {
            const response = await fetch(`${this.serverUrl}/api/events`);
            if (!response.ok) throw new Error('Erreur chargement événements');
            
            this.events = await response.json();
            this.updateEventsList();
            this.addLog('info', `${this.events.length} événement(s) chargé(s)`);
            
        } catch (error) {
            this.addLog('error', `Erreur chargement événements: ${error.message}`);
            this.events = [];
            this.updateEventsList();
        }
    }

    updateEventsList() {
        const container = document.getElementById('eventsList');
        container.innerHTML = '';
        
        if (this.events.length === 0) {
            container.innerHTML = '<div class="no-events">Aucun événement ajouté</div>';
            return;
        }
        
        this.events.forEach(event => {
            const eventElement = document.createElement('div');
            eventElement.className = 'event-item';
            eventElement.innerHTML = `
                <div class="event-name">${event.name || 'Événement sans nom'}</div>
            `;
            container.appendChild(eventElement);
        });
    }

    handleTicketFound(ticket, event) {
        // Ajouter au feed de tickets
        this.addTicketToFeed(ticket, event);
        
        // Notification
        this.showNotification(`🎫 Ticket trouvé: ${ticket.title} - ${ticket.price}€`, 'success');
        
        // Log
        this.addLog('success', `Ticket trouvé: ${ticket.title} (${ticket.price}€) sur ${ticket.site}`);
        
        // Mettre à jour les stats
        this.stats.totalTicketsFound++;
        this.updateStats();
    }

    addTicketToFeed(ticket, event) {
        const feed = document.getElementById('ticketsFeed');
        
        // Supprimer le message "aucun ticket"
        const noTickets = feed.querySelector('.no-tickets');
        if (noTickets) {
            noTickets.remove();
        }

        const ticketElement = document.createElement('div');
        ticketElement.className = 'ticket-item';
        ticketElement.innerHTML = `
            <div class="ticket-header">
                <span class="ticket-title">${ticket.title}</span>
                <span class="ticket-price">${ticket.price}€</span>
            </div>
            <div class="ticket-details">
                ${event.name} | ${ticket.site} | ${new Date().toLocaleTimeString()}
                ${ticket.section ? ` | Section: ${ticket.section}` : ''}
            </div>
        `;

        // Ajouter en premier (plus récent en haut)
        feed.insertBefore(ticketElement, feed.firstChild);

        // Limiter à 10 tickets max
        const tickets = feed.querySelectorAll('.ticket-item');
        if (tickets.length > 10) {
            tickets[tickets.length - 1].remove();
        }
    }

    addLog(level, message) {
        const container = document.getElementById('logsContainer');
        const logElement = document.createElement('div');
        logElement.className = `log-item ${level}`;
        logElement.textContent = `[${new Date().toLocaleTimeString()}] ${message}`;
        
        // Ajouter en premier (plus récent en haut)
        container.insertBefore(logElement, container.firstChild);
        
        // Limiter à 20 logs max
        const logs = container.querySelectorAll('.log-item');
        if (logs.length > 20) {
            logs[logs.length - 1].remove();
        }
    }

    async saveDiscordConfig() {
        const webhookUrl = document.getElementById('discordWebhook').value.trim();
        
        if (!webhookUrl) {
            this.showNotification('❌ Veuillez entrer une URL de webhook Discord', 'error');
            return;
        }

        if (!webhookUrl.includes('discord.com/api/webhooks/')) {
            this.showNotification('❌ URL de webhook Discord invalide', 'error');
            return;
        }

        try {
            const response = await fetch(`${this.serverUrl}/api/discord/configure`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ webhookUrl })
            });

            const result = await response.json();
            
            if (result.success) {
                this.updateDiscordStatus('configured', 'Configuré');
                this.showNotification('✅ Discord configuré avec succès', 'success');
                
                // Sauvegarder localement pour réutilisation
                chrome.storage.sync.set({ discordWebhook: webhookUrl });
            } else {
                throw new Error(result.error || 'Erreur configuration');
            }
        } catch (error) {
            console.error('Erreur configuration Discord:', error);
            this.updateDiscordStatus('error', 'Erreur configuration');
            this.showNotification(`❌ Erreur: ${error.message}`, 'error');
        }
    }

    async testDiscord() {
        try {
            const response = await fetch(`${this.serverUrl}/api/discord/test`, {
                method: 'POST'
            });

            const result = await response.json();
            
            if (result.success) {
                this.updateDiscordStatus('working', 'Test réussi');
                this.showNotification('✅ Test Discord envoyé avec succès', 'success');
            } else {
                throw new Error(result.error || 'Erreur test');
            }
        } catch (error) {
            console.error('Erreur test Discord:', error);
            this.updateDiscordStatus('error', 'Erreur test');
            this.showNotification(`❌ Erreur test: ${error.message}`, 'error');
        }
    }

    updateDiscordStatus(status, text) {
        const indicator = document.getElementById('discordIndicator');
        const statusText = document.getElementById('discordStatusText');
        
        statusText.textContent = text;
        
        switch (status) {
            case 'configured':
                indicator.textContent = '🟢';
                break;
            case 'working':
                indicator.textContent = '✅';
                break;
            case 'error':
                indicator.textContent = '🔴';
                break;
            default:
                indicator.textContent = '⚪';
        }
    }

    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 10px;
            left: 10px;
            right: 10px;
            padding: 8px;
            border-radius: 5px;
            font-size: 11px;
            font-weight: 600;
            z-index: 10000;
            text-align: center;
            animation: slideDown 0.3s ease;
        `;

        // Couleurs selon le type
        switch (type) {
            case 'success':
                notification.style.background = '#2ed573';
                notification.style.color = 'white';
                break;
            case 'error':
                notification.style.background = '#ff4757';
                notification.style.color = 'white';
                break;
            case 'warning':
                notification.style.background = '#ffa502';
                notification.style.color = 'white';
                break;
            default:
                notification.style.background = '#3742fa';
                notification.style.color = 'white';
        }

        document.body.appendChild(notification);

        setTimeout(() => {
            notification.style.animation = 'slideUp 0.3s ease';
            setTimeout(() => {
                if (document.body.contains(notification)) {
                    document.body.removeChild(notification);
                }
            }, 300);
        }, 3000);
    }
}

// Animations CSS
const style = document.createElement('style');
style.textContent = `
    @keyframes slideDown {
        from { transform: translateY(-100%); opacity: 0; }
        to { transform: translateY(0); opacity: 1; }
    }
    
    @keyframes slideUp {
        from { transform: translateY(0); opacity: 1; }
        to { transform: translateY(-100%); opacity: 0; }
    }
`;
document.head.appendChild(style);

// Initialisation
const controlPanel = new FansaleControlPanel();