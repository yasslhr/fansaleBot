# 🎫 Guide d'utilisation - Fansale Ultra Monitor avec Discord

## 📋 Étapes d'installation et utilisation

### 1️⃣ **Installation de l'extension Chrome**

1. **Ouvrir Chrome** et aller dans les extensions :
   - Tapez `chrome://extensions/` dans la barre d'adresse
   - OU Menu ≡ → Plus d'outils → Extensions

2. **Activer le mode développeur** :
   - Cliquez sur le bouton "Mode développeur" en haut à droite

3. **Charger l'extension** :
   - Cliquez "Charger l'extension non empaquetée"
   - Sélectionnez le dossier `c:\Users\Yass\Desktop\extFansale0.1`
   - L'extension apparaît avec l'icône 🎫

### 2️⃣ **Démarrer le serveur Node.js**

1. **Ouvrir un terminal** (PowerShell) dans le dossier `node-monitor`
2. **Installer les dépendances** (première fois seulement) :
   ```powershell
   cd "c:\Users\Yass\Desktop\extFansale0.1\node-monitor"
   npm install
   ```
3. **Démarrer le serveur** :
   ```powershell
   npm start
   ```
4. **Vérifier** que vous voyez :
   ```
   ✅ API Server sur port 3001
   ✅ WebSocket Server sur port 3002
   🎯 Prêt pour le monitoring ultra-rapide !
   ```

### 3️⃣ **Configurer Discord (optionnel mais recommandé)**

1. **Créer un webhook Discord** :
   - Allez dans votre serveur Discord
   - Paramètres du salon → Intégrations → Webhooks
   - "Nouveau webhook" → Copiez l'URL

2. **Configurer dans l'extension** :
   - Cliquez sur l'icône 🎫 de l'extension
   - Section "🔔 Notifications Discord"
   - Collez votre URL webhook
   - Cliquez "Sauvegarder" puis "Tester"

### 4️⃣ **Utilisation normale**

#### **A. Via l'interface extension (recommandé)**

1. **Cliquer sur l'icône 🎫** dans Chrome
2. **Se connecter au serveur** :
   - Cliquez "Se connecter" (connexion automatique)
   - Statut passe à "Connecté" 🟢

3. **Ajouter un événement** à surveiller :
   ```
   Nom: PSG vs Real Madrid
   Mots-clés: PSG, Real, Finale
   Prix max: 200 (optionnel)
   Sites: fansale.de, fansale.es
   ```
   - Cliquez "Ajouter événement"

4. **Démarrer le monitoring** :
   - Cliquez "Démarrer"
   - Le système scanne toutes les 2 secondes !

#### **B. Navigation manuelle (bonus)**

1. **Aller sur fansale.de ou fansale.es**
2. **L'extension détecte automatiquement** les ajouts au panier
3. **Notification Discord automatique** avec lien cookies

### 5️⃣ **Réception des notifications Discord**

Quand un ticket est ajouté au panier, vous recevez :

```
🛒 TICKET AJOUTÉ AU PANIER !

📅 Événement: PSG vs Real Madrid
🎫 Ticket: Tribune Présidentielle
💰 Prix: 150€
🏟️ Section: Tribune VIP
🌍 Site: fansale.de

🍪 Récupérer le panier
[Lien unique valide 1h]

🕐 18:35:42
```

### 6️⃣ **Récupération du panier**

1. **Cliquer sur le lien** "🍪 Récupérer le panier"
2. **Page d'import automatique** s'ouvre
3. **Cookies importés** automatiquement
4. **Redirection** vers le panier avec vos tickets ! 🎯

---

## 🎮 Interface de l'extension

### **Sections disponibles :**

- **🖥️ Serveur Node.js** : Statut connexion et contrôles
- **🎯 Événements surveillés** : Ajouter/gérer vos recherches  
- **🔔 Notifications Discord** : Configuration webhook
- **📊 Statistiques temps réel** : Performance monitoring
- **🎫 Tickets trouvés** : Feed en direct des résultats
- **📝 Logs** : Historique des actions

### **Indicateurs de statut :**

- 🟢 **Connecté** : Tout fonctionne
- 🟡 **Connexion...** : En cours de connexion
- 🔴 **Déconnecté** : Problème serveur
- ✅ **Discord configuré** : Notifications actives

---

## 🚀 Conseils pour un monitoring efficace

### **Mots-clés optimaux :**
```
✅ Bien : "PSG, Real Madrid, Finale"
✅ Bien : "Liverpool, Manchester"
❌ Éviter : "football, match, sport"
```

### **Prix maximum :**
- Définissez un budget réaliste
- Laissez vide pour voir tous les prix
- L'extension filtre automatiquement

### **Sites surveillés :**
- **fansale.de** : Marché allemand (souvent moins cher)
- **fansale.es** : Marché espagnol (bonne disponibilité)
- **all** : Surveille les deux simultanément

---

## 🔧 Dépannage

### **Serveur ne démarre pas :**
```powershell
cd node-monitor
npm install
npm start
```

### **Extension ne se connecte pas :**
1. Vérifier que le serveur tourne
2. Actualiser la page
3. Redémarrer Chrome

### **Discord ne fonctionne pas :**
1. Vérifier l'URL webhook
2. Cliquer "Tester" dans l'extension
3. Vérifier les permissions du webhook

### **Cookies non importés :**
1. Autoriser les cookies sur fansale.de/.es
2. Désactiver le bloqueur de publicités temporairement
3. Utiliser le mode navigation privée

---

## ⚡ Mode expert : Monitoring ultra-rapide

Une fois configuré, votre système :

- 🔍 **Scanne toutes les 2 secondes** (plus rapide qu'une extension classique)
- 🎯 **Détecte instantanément** les nouveaux tickets
- 🛒 **Ajoute automatiquement** au panier
- 📱 **Vous notifie sur Discord** avec cookies inclus
- 🍪 **Import en 1 clic** pour récupérer votre panier

**Temps total : Ticket trouvé → Panier récupéré = < 10 secondes !** ⚡

---

## 📞 Support

En cas de problème :
1. Vérifiez les logs dans l'extension
2. Consultez la console du serveur Node.js  
3. Redémarrez serveur + extension
4. Vérifiez votre connexion Internet

**Bonne chasse aux tickets ! 🎫🏆**