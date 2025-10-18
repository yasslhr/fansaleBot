# Tests pour Fansale Ticket Monitor

## ✅ Checklist de test

### Installation
- [ ] Extension se charge sans erreur dans Chrome
- [ ] Icône apparaît dans la barre d'outils  
- [ ] Popup s'ouvre au clic sur l'icône
- [ ] Pas d'erreurs dans la console des extensions

### Interface utilisateur
- [ ] Popup affiche tous les éléments correctement
- [ ] Champs de saisie fonctionnent
- [ ] Boutons réagissent au clic
- [ ] CSS s'applique correctement
- [ ] Responsive sur différentes tailles

### Fonctionnalités de base
- [ ] Démarrage/arrêt du monitoring
- [ ] Sauvegarde des paramètres
- [ ] Affichage des statistiques
- [ ] Bouton flottant apparaît sur Fansale
- [ ] Changement d'état visuel du monitoring

### Détection de tickets
- [ ] Scripts détectent les éléments sur Fansale
- [ ] Prix extraits correctement
- [ ] Titres des tickets récupérés
- [ ] Filtrage par prix fonctionne
- [ ] Filtrage par mots-clés fonctionne

### Notifications
- [ ] Permissions demandées correctement
- [ ] Notifications système affichées
- [ ] Notifications in-page fonctionnent
- [ ] Messages d'erreur appropriés

### Ajout au panier
- [ ] Boutons d'ajout détectés
- [ ] Clics simulés fonctionnent
- [ ] Gestion des erreurs d'ajout
- [ ] Statistiques mises à jour

## 🧪 Scénarios de test

### Test 1 : Installation basique
1. Charger l'extension en mode développeur
2. Vérifier qu'aucune erreur n'apparaît
3. Cliquer sur l'icône → popup doit s'ouvrir
4. **Résultat attendu** : Interface complète visible

### Test 2 : Configuration
1. Saisir prix maximum : 100
2. Ajouter mots-clés : "test, demo"
3. Cliquer "Sauvegarder"
4. **Résultat attendu** : Message de confirmation

### Test 3 : Monitoring sur Fansale
1. Aller sur fansale.fr
2. Démarrer le monitoring
3. Observer le bouton flottant
4. **Résultat attendu** : Bouton vert qui pulse

### Test 4 : Détection de tickets
1. Monitoring actif sur page avec tickets
2. Vérifier les logs de la console
3. Observer les notifications
4. **Résultat attendu** : Tickets détectés et affichés

### Test 5 : Filtres
1. Configurer prix max à 50€
2. Ajouter mots-clés spécifiques
3. Relancer le monitoring
4. **Résultat attendu** : Seuls les tickets correspondants

## 🐛 Tests d'erreur

### Scénarios d'échec
- [ ] Monitoring sans être sur Fansale
- [ ] Permissions notifications refusées
- [ ] Page Fansale modifiée (structure différente)
- [ ] Réseau lent/coupé
- [ ] Multiple onglets Fansale ouverts

### Gestion d'erreurs
- [ ] Messages d'erreur clairs
- [ ] Récupération automatique possible
- [ ] Pas de plantage de l'extension
- [ ] Logs d'erreur dans la console

## 📊 Tests de performance

### Métriques à surveiller
- [ ] Temps de réponse < 2 secondes
- [ ] Utilisation mémoire raisonnable
- [ ] Pas de ralentissement de la page
- [ ] Monitoring stable sur longue durée

### Tests de charge
- [ ] Monitoring pendant 1 heure
- [ ] Multiple tickets détectés rapidement
- [ ] Fréquence de vérification respectée
- [ ] Stabilité sur différents types de pages

## 🔧 Debug et optimisation

### Outils de debug
1. **Console navigateur** (F12) : vérifier les logs
2. **Extensions page** : recharger si nécessaire
3. **Network tab** : surveiller les requêtes
4. **Performance tab** : analyser l'utilisation

### Optimisations possibles
- [ ] Réduire la fréquence si performance dégradée
- [ ] Améliorer les sélecteurs CSS
- [ ] Optimiser les regex de prix
- [ ] Cacher les éléments debug en production

## 📝 Rapport de test

### Environnement de test
- **Navigateur** : Chrome [Version]
- **OS** : Windows [Version]
- **Date** : [Date du test]
- **Version extension** : 0.1.0

### Résultats
- **Tests passés** : __ / __
- **Tests échoués** : __ / __
- **Problèmes critiques** : __
- **Améliorations suggérées** : __

### Notes
[Ajouter des observations spécifiques, problèmes rencontrés, suggestions d'amélioration]

---

**Utilisez cette checklist pour valider que l'extension fonctionne correctement avant utilisation en production !**