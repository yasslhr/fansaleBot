// Content script pour monitorer les tickets Fansale
class FansaleMonitor {
    constructor() {
        this.isMonitoring = false;
        this.monitoringInterval = null;
        this.settings = {
            maxPrice: null,
            keywords: [],
            autoAdd: false,
            notifications: true,
            refreshInterval: 5
        };
        this.stats = {
            ticketsFound: 0,
            ticketsAdded: 0,
            lastCheck: null
        };
        this.knownTickets = new Set();
        this.lastCookieCapture = null;
        this.serverUrl = 'http://localhost:3002';
        this.init();
    }

    async init() {
        console.log('🎫 Fansale Monitor initialisé');
        await this.loadSettings();
        this.setupMessageListener();
        this.createFloatingButton();
        this.setupCartDetection();
    }

    async loadSettings() {
        try {
            const result = await chrome.storage.sync.get(['fansaleSettings', 'fansaleStats']);
            if (result.fansaleSettings) {
                this.settings = { ...this.settings, ...result.fansaleSettings };
            }
            if (result.fansaleStats) {
                this.stats = { ...this.stats, ...result.fansaleStats };
            }
        } catch (error) {
            console.log('Paramètres par défaut utilisés');
        }
    }

    async saveStats() {
        try {
            await chrome.storage.sync.set({ fansaleStats: this.stats });
        } catch (error) {
            console.error('Erreur sauvegarde stats:', error);
        }
    }

    // Nouvelle méthode pour capturer les cookies
    async captureAllCookies() {
        return new Promise((resolve) => {
            chrome.runtime.sendMessage({
                type: 'captureCookies',
                domain: window.location.hostname
            }, (response) => {
                resolve(response?.cookies || []);
            });
        });
    }

    // Envoyer les cookies au serveur Node.js
    async sendCookiesToServer(cookies, context = {}) {
        try {
            const response = await fetch(`${this.serverUrl}/api/cookies/capture`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    cookies: cookies,
                    url: window.location.href,
                    timestamp: Date.now(),
                    context: context
                })
            });

            return await response.json();
        } catch (error) {
            console.error('Erreur envoi cookies:', error);
            return { success: false, error: error.message };
        }
    }

    // Détecter l'ajout au panier
    detectCartAddition() {
        const cartIndicators = [
            '/cart',
            '/warenkorb',
            '/basket',
            '/checkout',
            'cart=1',
            'added=1'
        ];

        const currentUrl = window.location.href.toLowerCase();
        const isCartPage = cartIndicators.some(indicator => 
            currentUrl.includes(indicator)
        );

        const successSelectors = [
            '.cart-success',
            '.added-to-cart',
            '.success-message',
            '[class*="success"]',
            '[class*="added"]',
            '.alert-success',
            '.notification-success'
        ];

        const hasSuccessElement = successSelectors.some(selector => 
            document.querySelector(selector)
        );

        return isCartPage || hasSuccessElement;
    }

    // Configurer la détection d'ajout au panier
    setupCartDetection() {
        // Observer les mutations DOM
        const observer = new MutationObserver(async (mutations) => {
            let shouldCheckCart = false;

            mutations.forEach(mutation => {
                mutation.addedNodes.forEach(node => {
                    if (node.nodeType === Node.ELEMENT_NODE) {
                        const element = node;
                        
                        if (element.className && typeof element.className === 'string') {
                            const className = element.className.toLowerCase();
                            if (className.includes('success') || 
                                className.includes('cart') || 
                                className.includes('added')) {
                                shouldCheckCart = true;
                            }
                        }

                        const successElements = element.querySelectorAll && 
                            element.querySelectorAll('.success, .cart, [class*="added"]');
                        if (successElements && successElements.length > 0) {
                            shouldCheckCart = true;
                        }
                    }
                });
            });

            if (shouldCheckCart) {
                setTimeout(async () => {
                    if (this.detectCartAddition()) {
                        await this.handleCartAddition();
                    }
                }, 500);
            }
        });

        observer.observe(document.body, {
            childList: true,
            subtree: true,
            attributes: true,
            attributeFilter: ['class', 'id']
        });

        // Observer les clics sur les boutons d'ajout
        document.addEventListener('click', async (event) => {
            const target = event.target;
            
            const cartButtons = [
                'button[type="submit"]',
                '.buy-button',
                '.add-to-cart',
                '.purchase-btn',
                '[class*="buy"]',
                '[class*="cart"]',
                '[class*="purchase"]'
            ];

            const isCartButton = cartButtons.some(selector => {
                try {
                    return target.matches(selector) || target.closest(selector);
                } catch {
                    return false;
                }
            });

            if (isCartButton) {
                console.log('🔘 Clic détecté sur bouton panier');
                setTimeout(async () => {
                    if (this.detectCartAddition()) {
                        await this.handleCartAddition();
                    }
                }, 1000);
            }
        });

        // Vérifier si on est déjà sur une page de panier
        if (this.detectCartAddition()) {
            this.handleCartAddition();
        }
    }

    // Gérer l'ajout au panier détecté
    async handleCartAddition() {
        console.log('🛒 Ajout au panier détecté !');

        try {
            const cookies = await this.captureAllCookies();
            
            if (cookies && cookies.length > 0) {
                const result = await this.sendCookiesToServer(cookies, {
                    type: 'cart_addition',
                    url: window.location.href,
                    userAgent: navigator.userAgent,
                    timestamp: Date.now()
                });

                if (result.success) {
                    console.log('✅ Cookies envoyés au serveur');
                    this.lastCookieCapture = Date.now();
                    this.stats.ticketsAdded++;
                    await this.saveStats();
                    
                    // Notifier l'extension
                    chrome.runtime.sendMessage({
                        type: 'cartAdded',
                        url: window.location.href,
                        cookieCount: cookies.length,
                        timestamp: Date.now()
                    });

                    this.showNotification('🛒 Ticket ajouté au panier !', 'Cookies capturés et envoyés');
                } else {
                    console.error('❌ Erreur envoi cookies:', result.error);
                }
            }
        } catch (error) {
            console.error('❌ Erreur handling cart addition:', error);
        }
    }

    setupMessageListener() {
        chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
            switch (request.action) {
                case 'startMonitoring':
                    this.startMonitoring(request.settings);
                    sendResponse({ success: true });
                    break;
                case 'stopMonitoring':
                    this.stopMonitoring();
                    sendResponse({ success: true });
                    break;
                case 'getStatus':
                    sendResponse({ 
                        isMonitoring: this.isMonitoring,
                        stats: this.stats 
                    });
                    break;
                case 'updateSettings':
                    this.settings = { ...this.settings, ...request.settings };
                    sendResponse({ success: true });
                    break;
            }
        });
    }

    createFloatingButton() {
        // Bouton flottant pour contrôle rapide
        const button = document.createElement('div');
        button.id = 'fansale-monitor-button';
        button.innerHTML = '🎫';
        button.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            width: 50px;
            height: 50px;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 20px;
            cursor: pointer;
            z-index: 10000;
            box-shadow: 0 4px 15px rgba(0,0,0,0.3);
            transition: all 0.3s ease;
            border: 3px solid white;
        `;

        button.addEventListener('click', () => {
            if (this.isMonitoring) {
                this.stopMonitoring();
            } else {
                this.startMonitoring(this.settings);
            }
            this.updateButtonState(button);
        });

        document.body.appendChild(button);
        this.updateButtonState(button);
    }

    updateButtonState(button) {
        if (this.isMonitoring) {
            button.style.background = 'linear-gradient(135deg, #2ed573 0%, #17c0eb 100%)';
            button.style.animation = 'pulse 2s infinite';
            button.title = 'Monitoring actif - Cliquer pour arrêter';
        } else {
            button.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
            button.style.animation = 'none';
            button.title = 'Monitoring arrêté - Cliquer pour démarrer';
        }
    }

    startMonitoring(settings) {
        if (this.isMonitoring) return;

        this.settings = { ...this.settings, ...settings };
        this.isMonitoring = true;
        
        console.log('🚀 Monitoring démarré avec les paramètres:', this.settings);

        // Scan initial
        this.scanForTickets();

        // Programmation des scans réguliers
        this.monitoringInterval = setInterval(() => {
            this.scanForTickets();
        }, (this.settings.refreshInterval || 5) * 1000);

        this.showNotification('✅ Monitoring démarré', 'Surveillance active des nouveaux tickets');
    }

    stopMonitoring() {
        if (!this.isMonitoring) return;

        this.isMonitoring = false;
        if (this.monitoringInterval) {
            clearInterval(this.monitoringInterval);
            this.monitoringInterval = null;
        }

        console.log('⏹️ Monitoring arrêté');
        this.showNotification('⏹️ Monitoring arrêté', 'Surveillance des tickets désactivée');
    }

    async scanForTickets() {
        try {
            console.log('🔍 Scan des tickets...');
            this.stats.lastCheck = new Date().toLocaleTimeString();

            const tickets = this.extractTicketsFromPage();
            const newTickets = this.filterNewTickets(tickets);
            const matchingTickets = this.filterMatchingTickets(newTickets);

            if (matchingTickets.length > 0) {
                console.log(`🎯 ${matchingTickets.length} nouveaux tickets trouvés:`, matchingTickets);
                this.stats.ticketsFound += matchingTickets.length;

                for (const ticket of matchingTickets) {
                    this.handleNewTicket(ticket);
                }
            }

            await this.saveStats();
            
            // Notifier le popup des nouvelles stats
            chrome.runtime.sendMessage({
                action: 'statsUpdated',
                stats: this.stats
            });

        } catch (error) {
            console.error('❌ Erreur lors du scan:', error);
        }
    }

    extractTicketsFromPage() {
        const tickets = [];
        
        // Sélecteurs pour différentes pages Fansale
        const selectors = [
            '.ticket-card',
            '.event-ticket',
            '.listing-item',
            '[data-testid="ticket"]',
            '.ticket-listing'
        ];

        for (const selector of selectors) {
            const elements = document.querySelectorAll(selector);
            elements.forEach(element => {
                const ticket = this.parseTicketElement(element);
                if (ticket) tickets.push(ticket);
            });
            
            if (tickets.length > 0) break; // Arrêter au premier sélecteur qui fonctionne
        }

        // Fallback: chercher des éléments contenant des prix
        if (tickets.length === 0) {
            const priceElements = document.querySelectorAll('[class*="price"], [class*="cost"], [class*="amount"]');
            priceElements.forEach(element => {
                const ticket = this.parseTicketFromPriceElement(element);
                if (ticket) tickets.push(ticket);
            });
        }

        return tickets;
    }

    parseTicketElement(element) {
        try {
            const ticket = {
                id: this.generateTicketId(element),
                element: element,
                title: '',
                price: null,
                currency: 'EUR',
                section: '',
                row: '',
                url: window.location.href
            };

            // Extraction du titre
            const titleSelectors = [
                '.title', '.event-title', '.ticket-title', 
                'h2', 'h3', '.name', '[class*="title"]'
            ];
            
            for (const selector of titleSelectors) {
                const titleEl = element.querySelector(selector);
                if (titleEl && titleEl.textContent.trim()) {
                    ticket.title = titleEl.textContent.trim();
                    break;
                }
            }

            // Extraction du prix
            const priceSelectors = [
                '.price', '.cost', '.amount', '[class*="price"]',
                '[class*="cost"]', '[class*="amount"]'
            ];

            for (const selector of priceSelectors) {
                const priceEl = element.querySelector(selector);
                if (priceEl) {
                    const priceText = priceEl.textContent.trim();
                    const price = this.extractPrice(priceText);
                    if (price) {
                        ticket.price = price;
                        break;
                    }
                }
            }

            // Extraction de la section/rangée
            const sectionSelectors = [
                '.section', '.seat-section', '[class*="section"]',
                '.row', '.seat-row', '[class*="row"]'
            ];

            for (const selector of sectionSelectors) {
                const sectionEl = element.querySelector(selector);
                if (sectionEl && sectionEl.textContent.trim()) {
                    if (selector.includes('row')) {
                        ticket.row = sectionEl.textContent.trim();
                    } else {
                        ticket.section = sectionEl.textContent.trim();
                    }
                }
            }

            return ticket.price ? ticket : null;

        } catch (error) {
            console.error('Erreur parsing ticket:', error);
            return null;
        }
    }

    parseTicketFromPriceElement(priceElement) {
        try {
            const priceText = priceElement.textContent.trim();
            const price = this.extractPrice(priceText);
            
            if (!price) return null;

            const parentElement = priceElement.closest('div, article, section, li');
            if (!parentElement) return null;

            const ticket = {
                id: this.generateTicketId(parentElement),
                element: parentElement,
                title: this.extractTitleFromParent(parentElement),
                price: price,
                currency: 'EUR',
                section: '',
                row: '',
                url: window.location.href
            };

            return ticket;

        } catch (error) {
            console.error('Erreur parsing prix:', error);
            return null;
        }
    }

    extractPrice(text) {
        // Regex pour capturer différents formats de prix
        const patterns = [
            /(\d+(?:[,.]\d{2})?)\s*€/,
            /€\s*(\d+(?:[,.]\d{2})?)/,
            /(\d+(?:[,.]\d{2})?)\s*EUR/,
            /EUR\s*(\d+(?:[,.]\d{2})?)/,
            /(\d+(?:[,.]\d{2})?)\s*euro/i,
            /(\d+(?:[,.]\d{2})?)/
        ];

        for (const pattern of patterns) {
            const match = text.match(pattern);
            if (match) {
                return parseFloat(match[1].replace(',', '.'));
            }
        }
        return null;
    }

    extractTitleFromParent(element) {
        const textElements = element.querySelectorAll('h1, h2, h3, h4, .title, [class*="title"], [class*="name"]');
        for (const el of textElements) {
            const text = el.textContent.trim();
            if (text && text.length > 3) {
                return text;
            }
        }
        return element.textContent.trim().substring(0, 50) + '...';
    }

    generateTicketId(element) {
        const text = element.textContent.trim();
        const position = element.getBoundingClientRect();
        return btoa(text.substring(0, 100) + position.top + position.left).substring(0, 16);
    }

    filterNewTickets(tickets) {
        return tickets.filter(ticket => {
            if (this.knownTickets.has(ticket.id)) {
                return false;
            }
            this.knownTickets.add(ticket.id);
            return true;
        });
    }

    filterMatchingTickets(tickets) {
        return tickets.filter(ticket => {
            // Filtre par prix
            if (this.settings.maxPrice && ticket.price > this.settings.maxPrice) {
                return false;
            }

            // Filtre par mots-clés
            if (this.settings.keywords && this.settings.keywords.length > 0) {
                const ticketText = (ticket.title + ' ' + ticket.section + ' ' + ticket.row).toLowerCase();
                const hasKeyword = this.settings.keywords.some(keyword => 
                    ticketText.includes(keyword.toLowerCase().trim())
                );
                if (!hasKeyword) {
                    return false;
                }
            }

            return true;
        });
    }

    async handleNewTicket(ticket) {
        console.log('🎯 Nouveau ticket trouvé:', ticket);

        // Notification
        if (this.settings.notifications) {
            this.showNotification(
                `🎫 Nouveau ticket: ${ticket.title}`,
                `Prix: ${ticket.price}€ | Section: ${ticket.section || 'N/A'}`
            );
        }

        // Ajout automatique au panier
        if (this.settings.autoAdd) {
            const success = await this.addToCart(ticket);
            if (success) {
                this.stats.ticketsAdded++;
                this.showNotification(
                    '🛒 Ticket ajouté au panier!',
                    `${ticket.title} - ${ticket.price}€`
                );
            }
        }
    }

    async addToCart(ticket) {
        try {
            console.log('🛒 Tentative d\'ajout au panier:', ticket);

            // Chercher le bouton d'ajout au panier
            const addButtons = ticket.element.querySelectorAll(
                'button, .btn, [class*="add"], [class*="buy"], [class*="cart"], a[href*="cart"], a[href*="buy"]'
            );

            for (const button of addButtons) {
                const buttonText = button.textContent.toLowerCase();
                if (buttonText.includes('ajouter') || 
                    buttonText.includes('panier') || 
                    buttonText.includes('acheter') || 
                    buttonText.includes('buy') ||
                    buttonText.includes('add')) {
                    
                    // Simuler un clic utilisateur
                    button.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    await this.sleep(200);
                    
                    button.click();
                    await this.sleep(500);
                    
                    console.log('✅ Clic sur bouton d\'ajout effectué');
                    return true;
                }
            }

            console.log('❌ Aucun bouton d\'ajout trouvé');
            return false;

        } catch (error) {
            console.error('❌ Erreur ajout panier:', error);
            return false;
        }
    }

    showNotification(title, message) {
        if (!this.settings.notifications) return;

        // Notification système
        if ('Notification' in window && Notification.permission === 'granted') {
            new Notification(title, {
                body: message,
                icon: chrome.runtime.getURL('icons/icon48.png'),
                badge: chrome.runtime.getURL('icons/icon16.png')
            });
        }

        // Notification in-page
        this.showInPageNotification(title, message);
    }

    showInPageNotification(title, message) {
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 80px;
            right: 20px;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            padding: 15px 20px;
            border-radius: 10px;
            box-shadow: 0 4px 20px rgba(0,0,0,0.3);
            z-index: 10001;
            max-width: 300px;
            font-family: 'Segoe UI', sans-serif;
            animation: slideIn 0.3s ease;
        `;

        notification.innerHTML = `
            <div style="font-weight: bold; margin-bottom: 5px;">${title}</div>
            <div style="font-size: 14px; opacity: 0.9;">${message}</div>
        `;

        document.body.appendChild(notification);

        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 4000);
    }

    sleep(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
}

// Démarrage du monitor
let fansaleMonitor;

// Attendre que la page soit prête
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        fansaleMonitor = new FansaleMonitor();
    });
} else {
    fansaleMonitor = new FansaleMonitor();
}

// Ajouter les animations CSS
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
    
    @keyframes pulse {
        0% { transform: scale(1); }
        50% { transform: scale(1.05); }
        100% { transform: scale(1); }
    }
`;
document.head.appendChild(style);