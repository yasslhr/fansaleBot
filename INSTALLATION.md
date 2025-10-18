# Guide d'installation - Fansale Ticket Monitor

## 🎯 Installation étape par étape

### Prérequis
- Navigateur Chrome, Edge, ou Brave
- Connexion internet
- Accès à Fansale.fr

### 📥 Étape 1 : Télécharger l'extension
1. Téléchargez le dossier `extFansale0.1` sur votre ordinateur
2. Décompressez si nécessaire
3. Notez l'emplacement du dossier

### 🔧 Étape 2 : Activer le mode développeur
1. **Ouvrez Chrome** (ou votre navigateur compatible)
2. **Tapez dans la barre d'adresse** : `chrome://extensions/`
3. **Activez le "Mode développeur"** en haut à droite de la page
   - Le bouton doit devenir bleu/vert selon votre thème

### 📂 Étape 3 : Charger l'extension
1. **Cliquez sur "Charger l'extension non empaquetée"**
2. **Naviguez vers le dossier** `extFansale0.1`
3. **Sélectionnez le dossier** (pas un fichier à l'intérieur)
4. **Cliquez "Sélectionner un dossier"**

### ✅ Étape 4 : Vérifier l'installation
1. **L'extension apparaît** dans la liste avec l'icône 🎫
2. **Épinglez l'extension** : cliquez sur l'icône puzzle en haut à droite, puis l'épingle à côté de "Fansale Monitor"
3. **Testez** : l'icône 🎫 doit être visible dans la barre d'outils

### 🎪 Étape 5 : Premier test
1. **Ouvrez Fansale.fr** dans un nouvel onglet
2. **Cliquez sur l'icône** 🎫 de l'extension
3. **Le popup s'ouvre** avec l'interface de configuration
4. **Un bouton flottant** 🎫 apparaît sur la page Fansale

## 🚀 Configuration initiale

### Paramètres recommandés pour débuter

1. **Prix maximum** : 200€ (ajustez selon votre budget)
2. **Mots-clés** : Laissez vide pour le premier test
3. **Ajout automatique** : ❌ Désactivé (pour tester d'abord)
4. **Notifications** : ✅ Activé
5. **Intervalle** : 10 secondes (pour débuter)

### Test de fonctionnement

1. **Cliquez "Démarrer le monitoring"**
2. **Vérifiez que le statut** passe à "Actif" 
3. **Le bouton flottant** devient vert et pulse
4. **Naviguez sur Fansale** pour voir si des tickets sont détectés

## 🔍 Que faire si ça ne marche pas

### Problème : Extension non visible
**Solution :**
- Vérifiez que le mode développeur est activé
- Rechargez la page des extensions (F5)
- Réinstallez l'extension

### Problème : "Manifest file is missing"
**Solution :**
- Vérifiez que vous sélectionnez le bon dossier
- Le dossier doit contenir `manifest.json`
- Ne sélectionnez pas un fichier individuel

### Problème : Popup ne s'ouvre pas
**Solution :**
- Rechargez l'extension depuis chrome://extensions/
- Vérifiez qu'il n'y a pas d'erreurs dans la console
- Redémarrez le navigateur

### Problème : Monitoring ne démarre pas
**Solution :**
- Vérifiez que vous êtes sur fansale.fr
- Rechargez la page Fansale
- Autorisez les notifications si demandé

## 🎛️ Configuration avancée

### Mots-clés efficaces
```
Exemples :
- "PSG, Paris Saint-Germain"
- "Real Madrid, Bernabeu"
- "Finale, Final"
- "VIP, Carré d'or"
```

### Prix optimaux
- **Tickets populaires** : 50-150€
- **Événements premium** : 200-500€
- **Occasions rares** : 500€+

### Intervalles recommandés
- **Événements très demandés** : 3-5 secondes
- **Événements moyens** : 5-10 secondes
- **Surveillance continue** : 10-30 secondes

## 📱 Utilisation quotidienne

### Routine recommandée

1. **Matin** : Ouvrir Fansale, configurer les filtres du jour
2. **Lancer le monitoring** avec ajout automatique désactivé
3. **Surveiller les notifications** tout au long de la journée
4. **Activer l'ajout automatique** quand vous trouvez des tickets intéressants
5. **Soir** : Arrêter le monitoring, vérifier les statistiques

### Bonnes pratiques

- ✅ **Testez d'abord** sans ajout automatique
- ✅ **Surveillez** votre usage pour respecter Fansale
- ✅ **Ajustez** les paramètres selon vos résultats
- ❌ **Évitez** les intervalles trop courts (< 3 secondes)
- ❌ **Ne laissez pas** l'extension tourner 24h/24

## 🛡️ Sécurité et respect

### Permissions accordées
L'extension demande seulement :
- Accès à fansale.fr (pour fonctionner)
- Stockage local (pour vos paramètres)
- Notifications (pour vous alerter)

### Utilisation éthique
- Respectez les limites de fréquence
- N'abusez pas de l'automatisation
- Suivez les règles de Fansale.fr

---

**Vous êtes maintenant prêt à utiliser Fansale Ticket Monitor !** 🎫

Si vous rencontrez des problèmes, consultez le README.md pour plus de détails techniques.