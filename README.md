# 🎫 Fansale Ticket Monitor

Extension Chrome pour monitorer et ajouter automatiquement des tickets au panier sur Fansale.fr

## 🚀 Fonctionnalités

- **Monitoring en temps réel** : Surveillance automatique des nouveaux tickets disponibles
- **Ajout automatique au panier** : Ajout instantané des tickets correspondant à vos critères
- **Filtres intelligents** : Prix maximum, mots-clés, sections spécifiques
- **Notifications** : Alertes instantanées pour les nouveaux tickets
- **Interface intuitive** : Popup avec configuration facile
- **Bouton flottant** : Contrôle rapide directement sur la page

## 📥 Installation

### Installation en mode développeur

1. **Télécharger l'extension**
   - Clonez ou téléchargez ce dossier sur votre ordinateur

2. **Ouvrir Chrome Extensions**
   - Tapez `chrome://extensions/` dans la barre d'adresse
   - Ou allez dans Menu → Plus d'outils → Extensions

3. **Activer le mode développeur**
   - Activez le bouton "Mode développeur" en haut à droite

4. **Charger l'extension**
   - Cliquez sur "Charger l'extension non empaquetée"
   - Sélectionnez le dossier `extFansale0.1`

5. **Vérifier l'installation**
   - L'icône 🎫 devrait apparaître dans la barre d'outils
   - Épinglez-la pour un accès facile

## 🎯 Utilisation

### Configuration initiale

1. **Ouvrir Fansale.fr** dans un nouvel onglet
2. **Cliquer sur l'icône** de l'extension (🎫)
3. **Configurer vos paramètres** :
   - Prix maximum souhaité
   - Mots-clés (événements, équipes, etc.)
   - Activer/désactiver l'ajout automatique
   - Intervalle de vérification

### Démarrage du monitoring

1. **Cliquer sur "Démarrer le monitoring"** dans le popup
2. **Un bouton flottant** apparaît sur la page Fansale
3. **Les notifications** vous alertent des nouveaux tickets

### Contrôles

- **Bouton flottant** : Clic pour démarrer/arrêter rapidement
- **Popup extension** : Configuration détaillée et statistiques
- **Notifications** : Alertes automatiques

## ⚙️ Configuration

### Paramètres disponibles

| Paramètre | Description | Exemple |
|-----------|-------------|---------|
| **Prix maximum** | Limite de prix en euros | 150 |
| **Mots-clés** | Filtres sur le contenu | "PSG, Real Madrid" |
| **Ajout automatique** | Ajout direct au panier | ✅ Activé |
| **Notifications** | Alertes de nouveaux tickets | ✅ Activé |
| **Intervalle** | Fréquence de vérification | 5 secondes |

### Conseils d'utilisation

- **Soyez spécifique** avec les mots-clés pour éviter les faux positifs
- **Prix raisonnable** : définissez un maximum réaliste
- **Intervalle court** : 3-5 secondes pour les tickets très demandés
- **Testez d'abord** sans l'ajout automatique

## 🔧 Fonctionnement technique

### Architecture

```
extFansale0.1/
├── manifest.json          # Configuration de l'extension
├── content.js             # Script de monitoring sur Fansale
├── background.js          # Service worker
├── popup.html/js/css      # Interface utilisateur
├── styles.css             # Styles pour l'injection
└── icons/                 # Icônes de l'extension
```

### Scripts principaux

1. **Content Script** (`content.js`)
   - Injection dans les pages Fansale
   - Détection des tickets
   - Ajout automatique au panier

2. **Service Worker** (`background.js`)
   - Gestion des notifications
   - Stockage des paramètres
   - Communication entre scripts

3. **Popup** (`popup.js`)
   - Interface de configuration
   - Contrôle du monitoring
   - Affichage des statistiques

## 🛡️ Sécurité et permissions

### Permissions demandées

- **storage** : Sauvegarde des paramètres
- **notifications** : Alertes de nouveaux tickets
- **activeTab** : Accès à l'onglet actif
- **host_permissions** : Accès à fansale.fr uniquement

### Données collectées

- ❌ **Aucune donnée personnelle** n'est collectée
- ✅ **Paramètres locaux** : stockés dans votre navigateur
- ✅ **Statistiques** : compteurs locaux uniquement

## 🐛 Dépannage

### Problèmes courants

1. **L'extension ne démarre pas**
   - Vérifiez que vous êtes sur fansale.fr
   - Rechargez la page et relancez

2. **Aucun ticket détecté**
   - Fansale a pu changer sa structure
   - Vérifiez les paramètres de filtrage
   - Contactez pour mise à jour

3. **Notifications non reçues**
   - Vérifiez les permissions du navigateur
   - Autorisez les notifications pour Chrome

4. **Ajout au panier échoue**
   - Testez manuellement d'abord
   - Structure de page possiblement modifiée

### Debug

Pour diagnostiquer les problèmes :

1. **Ouvrir les outils développeur** (F12)
2. **Console** : vérifier les messages de log
3. **Extensions** : recharger l'extension si nécessaire

## 🔄 Mises à jour

### Version actuelle : 0.1.0

**Fonctionnalités :**
- ✅ Monitoring de base
- ✅ Filtres prix et mots-clés
- ✅ Ajout automatique au panier
- ✅ Interface utilisateur complète
- ✅ Notifications

**Prochaines versions :**
- 🔄 Amélioration des sélecteurs
- 🔄 Historique des tickets
- 🔄 Statistiques avancées
- 🔄 Support multi-onglets

## 📞 Support

En cas de problème :

1. **Vérifiez** cette documentation
2. **Testez** en mode incognito
3. **Rechargez** l'extension
4. **Contactez** pour support technique

## ⚖️ Disclaimer

Cette extension est fournie "en l'état" à des fins éducatives. L'utilisation doit respecter les conditions d'utilisation de Fansale.fr. L'automatisation intensive peut violer les termes de service du site.

**Utilisez de façon responsable** et respectez les règles du site web.

---

**Version :** 0.1.0  
**Dernière mise à jour :** Octobre 2025  
**Compatibilité :** Chrome, Edge, Brave (Manifest V3)