// Service Worker pour l'extension Fansale Monitor
class FansaleBackground {
    constructor() {
        this.init();
    }

    init() {
        console.log('🎫 Fansale Monitor Service Worker démarré');
        this.setupMessageHandlers();
        this.setupNotificationPermissions();
        this.setupAlarms();
    }

    setupMessageHandlers() {
        chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
            switch (request.action || request.type) {
                case 'showNotification':
                    this.showNotification(request.title, request.message, request.options);
                    sendResponse({ success: true });
                    break;
                    
                case 'statsUpdated':
                    this.handleStatsUpdate(request.stats);
                    sendResponse({ success: true });
                    break;
                    
                case 'checkPermissions':
                    this.checkPermissions().then(result => {
                        sendResponse(result);
                    });
                    return true; // Pour les réponses asynchrones

                case 'captureCookies':
                    this.captureCookies(request.domain).then(cookies => {
                        sendResponse({ cookies: cookies });
                    });
                    return true; // Pour les réponses asynchrones

                case 'cartAdded':
                    this.handleCartAdded(request);
                    sendResponse({ success: true });
                    break;

                case 'contentScriptReady':
                    console.log('📋 Content script prêt sur:', request.url);
                    sendResponse({ success: true });
                    break;
                    
                default:
                    sendResponse({ error: 'Action non reconnue' });
            }
        });
    }

    async captureCookies(domain) {
        try {
            // Capturer tous les cookies du domaine
            const cookies = await chrome.cookies.getAll({
                domain: domain
            });

            console.log(`🍪 ${cookies.length} cookies capturés pour ${domain}`);
            return cookies;

        } catch (error) {
            console.error('Erreur capture cookies:', error);
            return [];
        }
    }

    handleCartAdded(request) {
        // Afficher une notification
        this.showNotification(
            '🛒 Ticket ajouté au panier !',
            `${request.cookieCount} cookies capturés et envoyés au serveur`
        );

        // Mettre à jour le badge
        chrome.action.setBadgeText({ text: '✓' });
        chrome.action.setBadgeBackgroundColor({ color: '#2ed573' });

        // Retirer le badge après 5 secondes
        setTimeout(() => {
            chrome.action.setBadgeText({ text: '' });
        }, 5000);
    }

    async setupNotificationPermissions() {
        try {
            if ('Notification' in window) {
                if (Notification.permission === 'default') {
                    await Notification.requestPermission();
                }
            }
        } catch (error) {
            console.log('Permissions notification non disponibles');
        }
    }

    setupAlarms() {
        // Nettoyage des données anciennes toutes les heures
        chrome.alarms.create('cleanup', { periodInMinutes: 60 });
        
        chrome.alarms.onAlarm.addListener((alarm) => {
            if (alarm.name === 'cleanup') {
                this.cleanupOldData();
            }
        });
    }

    async showNotification(title, message, options = {}) {
        try {
            const notificationOptions = {
                type: 'basic',
                iconUrl: 'icons/icon48.png',
                title: title,
                message: message,
                priority: 2,
                ...options
            };

            await chrome.notifications.create(notificationOptions);
        } catch (error) {
            console.error('Erreur notification:', error);
        }
    }

    handleStatsUpdate(stats) {
        // Mettre à jour le badge avec le nombre de tickets trouvés
        const badgeText = stats.ticketsFound > 0 ? stats.ticketsFound.toString() : '';
        chrome.action.setBadgeText({ text: badgeText });
        chrome.action.setBadgeBackgroundColor({ color: '#ff6b6b' });
    }

    async checkPermissions() {
        const permissions = {
            notifications: false,
            storage: false,
            activeTab: false
        };

        try {
            // Vérifier les permissions
            const hasNotifications = await chrome.permissions.contains({
                permissions: ['notifications']
            });
            const hasStorage = await chrome.permissions.contains({
                permissions: ['storage']
            });
            const hasActiveTab = await chrome.permissions.contains({
                permissions: ['activeTab']
            });

            permissions.notifications = hasNotifications;
            permissions.storage = hasStorage;
            permissions.activeTab = hasActiveTab;

        } catch (error) {
            console.error('Erreur vérification permissions:', error);
        }

        return permissions;
    }

    async cleanupOldData() {
        try {
            // Nettoyer les anciennes données de plus de 7 jours
            const result = await chrome.storage.sync.get(['fansaleStats']);
            if (result.fansaleStats) {
                const stats = result.fansaleStats;
                const now = new Date();
                const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
                
                // Réinitialiser les stats si elles sont trop anciennes
                if (stats.lastCheck && new Date(stats.lastCheck) < weekAgo) {
                    await chrome.storage.sync.set({
                        fansaleStats: {
                            ticketsFound: 0,
                            ticketsAdded: 0,
                            lastCheck: null
                        }
                    });
                    console.log('🧹 Anciennes données nettoyées');
                }
            }
        } catch (error) {
            console.error('Erreur nettoyage:', error);
        }
    }
}

// Démarrage du service worker
const fansaleBackground = new FansaleBackground();

// Gestion de l'installation de l'extension
chrome.runtime.onInstalled.addListener((details) => {
    if (details.reason === 'install') {
        console.log('🎉 Extension Fansale Monitor installée');
        
        // Ouvrir la page d'accueil
        chrome.tabs.create({
            url: 'https://fansale.fr'
        });
        
        // Initialiser les paramètres par défaut
        chrome.storage.sync.set({
            fansaleSettings: {
                maxPrice: null,
                keywords: [],
                autoAdd: false,
                notifications: true,
                refreshInterval: 5
            },
            fansaleStats: {
                ticketsFound: 0,
                ticketsAdded: 0,
                lastCheck: null
            }
        });
        
    } else if (details.reason === 'update') {
        console.log('🔄 Extension Fansale Monitor mise à jour');
    }
});

// Gestion des clics sur l'icône de l'extension
chrome.action.onClicked.addListener((tab) => {
    // Si on clique sur l'icône, ouvrir Fansale si on n'y est pas déjà
    if (!tab.url.includes('fansale.fr')) {
        chrome.tabs.create({
            url: 'https://fansale.fr'
        });
    }
});

// Gestion des notifications cliquées
chrome.notifications.onClicked.addListener((notificationId) => {
    // Ouvrir Fansale quand on clique sur une notification
    chrome.tabs.create({
        url: 'https://fansale.fr'
    });
    chrome.notifications.clear(notificationId);
});

// Gestion de la fermeture des onglets
chrome.tabs.onRemoved.addListener((tabId, removeInfo) => {
    // Optionnel: arrêter le monitoring si tous les onglets Fansale sont fermés
    chrome.tabs.query({ url: '*://*.fansale.fr/*' }, (tabs) => {
        if (tabs.length === 0) {
            // Tous les onglets Fansale fermés
            chrome.action.setBadgeText({ text: '' });
        }
    });
});