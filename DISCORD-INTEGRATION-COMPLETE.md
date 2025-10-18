# 🚀 Fansale Ultra Monitor v2.0 - Configuration Discord Terminée !

## ✅ Fonctionnalités Implémentées

### 🔔 Système de Notifications Discord
- **Configuration webhook Discord** via l'interface Chrome extension
- **Notifications automatiques** lors de l'ajout au panier avec :
  - Informations détaillées du ticket
  - Lien vers le panier avec cookies inclus
  - Données de l'événement
- **Test de notification** pour vérifier la configuration
- **Statut en temps réel** de la configuration Discord

### 🍪 Système de Capture et Export des Cookies
- **Capture automatique** des cookies lors de l'ajout au panier
- **Stockage temporaire sécurisé** avec expiration (1 heure)
- **Génération de liens uniques** pour récupérer les cookies
- **Interface HTML/JavaScript** pour importer automatiquement les cookies
- **API endpoints** pour la gestion des cookies

### 🎯 Monitoring Ultra-Rapide
- **Serveur Node.js** indépendant pour surveillance 24/7
- **Monitoring simultané** fansale.de et fansale.es
- **Fréquence 2 secondes** pour détection rapide
- **WebSocket temps réel** pour communication extension ↔ serveur
- **Base de données SQLite** pour historique et statistiques

### 🔧 Architecture Hybride
- **Chrome Extension (Manifest V3)** : Interface utilisateur et capture cookies
- **Serveur Node.js** : Monitoring haute performance et notifications
- **Content Script** : Détection automatique ajout panier sur sites
- **Background Script** : Gestion cookies et communication

## 📁 Structure du Projet

```
extFansale0.1/
├── 📁 node-monitor/                # Serveur Node.js
│   ├── monitor.js                  # Serveur principal avec Discord
│   ├── discord-notifier.js         # Module notifications Discord
│   ├── package.json               # Dépendances Node.js
│   └── database.db                # Base SQLite (auto-créée)
├── 📄 manifest.json               # Configuration extension Chrome
├── 📄 background.js               # Service Worker + capture cookies
├── 📄 content.js                  # Script injection + détection panier
├── 📄 popup.html/.js/.css         # Interface contrôle + config Discord
└── 📁 icons/                      # Icônes extension
```

## 🎮 Mode d'Emploi Complet

### 1️⃣ Installation et Démarrage
```bash
# Installer les dépendances
cd node-monitor
npm install

# Démarrer le serveur
npm start
```

### 2️⃣ Configuration Chrome Extension
1. Charger l'extension en mode développeur dans Chrome
2. Ouvrir le popup de l'extension
3. Cliquer "Se connecter" pour liaison avec serveur Node.js

### 3️⃣ Configuration Discord
1. Créer un webhook Discord dans votre serveur :
   - Paramètres serveur → Intégrations → Webhooks → Nouveau webhook
   - Copier l'URL du webhook
2. Dans le popup extension :
   - Coller l'URL webhook dans le champ Discord
   - Cliquer "Sauvegarder" puis "Tester"
   - Vérifier la réception du message test

### 4️⃣ Ajout d'Événements à Surveiller
Dans le popup extension :
- **Nom** : "PSG vs Real Madrid"
- **Mots-clés** : "PSG, Real, finale" (optionnel)
- **Prix max** : 500 (optionnel)
- **Sites** : Sélectionner fansale.de et/ou fansale.es
- Cliquer "Ajouter événement"

### 5️⃣ Démarrage du Monitoring
Cliquer "Démarrer" dans le popup → Monitoring actif !

## 🔔 Fonctionnement des Notifications Discord

Quand un ticket est ajouté au panier :
1. **Capture automatique** : Extension capture tous les cookies de session
2. **Génération lien unique** : Serveur crée un lien temporaire sécurisé
3. **Notification Discord** : Message envoyé avec embed contenant :
   - 📍 Nom du ticket et prix
   - 🏟️ Détails de l'événement  
   - 🔗 **Lien cookies** : Clic = import automatique cookies
   - ⏰ Timestamp et expiration

### Message Discord Type :
```
🛒 TICKET AJOUTÉ AU PANIER !

📍 Ticket: "PSG vs Real Madrid - Section VIP"
💰 Prix: 450€
🏟️ Événement: Champions League Final
🌐 Site: fansale.de

🍪 Récupérer le panier:
👆 Cliquez ici pour importer les cookies
⏰ Expire dans: 59min

🕒 18:30:15
```

## 🍪 Utilisation des Cookies Exportés

### Méthode Automatique (Recommandée)
1. Cliquer sur le lien dans la notification Discord
2. Page web s'ouvre automatiquement
3. Cookies importés automatiquement en JavaScript
4. Redirection vers le panier → Ticket disponible !

### Méthode Manuelle
1. Copier les cookies depuis l'API JSON : `/api/cookies/{id}/json`
2. Importer via extension navigateur ou script personnalisé

## 🚀 Avantages du Système

### ⚡ Performances Exceptionnelles
- **Monitoring serveur** : Pas de limite onglets, fonctionne 24/7
- **Fréquence 2s** : Détection ultra-rapide des nouveaux tickets
- **Multi-sites** : Surveillance simultanée fansale.de + fansale.es
- **Pas de captcha** : User-agents rotatifs et requêtes optimisées

### 🔔 Notifications Intelligentes
- **Discord intégré** : Notifications où que vous soyez
- **Cookies automatiques** : Récupération panier en 1 clic
- **Liens sécurisés** : Expiration automatique, pas de fuite
- **Informations complètes** : Tous détails ticket + événement

### 🛡️ Sécurité et Fiabilité
- **Cookies chiffrés** : Stockage sécurisé temporaire
- **Expiration 1h** : Pas de cookies traînant
- **IDs uniques** : Liens impossibles à deviner
- **Monitoring continu** : Détection de tous les nouveaux tickets

## 🎯 Workflow Optimal

```
1. Lancer serveur Node.js ✅
2. Connecter extension Chrome ✅  
3. Configurer webhook Discord ✅
4. Ajouter événements à surveiller ✅
5. Démarrer monitoring ✅
6. 🤖 SYSTÈME AUTOMATIQUE ACTIF
   ↓
7. 🎫 Nouveau ticket détecté
   ↓  
8. 🛒 Ajout automatique au panier
   ↓
9. 🍪 Capture cookies de session
   ↓
10. 🔔 Notification Discord avec lien
    ↓
11. 👆 Clic sur lien = Import cookies
    ↓
12. 🎉 PANIER RÉCUPÉRÉ !
```

## 🚨 Points Importants

- **Serveur requis** : Le serveur Node.js doit tourner en permanence pour le monitoring
- **Extension active** : Pour la capture de cookies, l'extension Chrome doit être activée
- **Discord configuré** : URL webhook obligatoire pour recevoir les notifications
- **Cookies temporaires** : Liens expiration 1h pour sécurité
- **Multi-onglets** : L'extension fonctionne sur tous onglets fansale.de/es ouverts

## 🎉 Résultat Final

**Système de monitoring ultra-rapide avec notifications Discord et récupération automatique de panier via cookies exportés !**

Le système combine :
- 🚀 Vitesse maximale (serveur Node.js)
- 🔔 Notifications instantanées (Discord)  
- 🍪 Récupération panier en 1 clic (cookies)
- 🎯 Surveillance continue (24/7)
- 🛡️ Sécurité totale (chiffrement + expiration)

**Le monitoring Fansale le plus avancé jamais créé ! 🏆**