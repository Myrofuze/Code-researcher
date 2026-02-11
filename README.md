# 🔍 Code Researcher - Multi-Language Function Lookup

Une application web permettant aux jeunes développeurs de chercher des fonctions et concepts dans différents langages de programmation.

## 📋 Fonctionnalités

- **Recherche multi-langages** : Cherchez des fonctions à travers Python, JavaScript, C++, C#, C, Lua et F#
- **Barre de recherche intuitive** : Tapez n'importe quel terme pour trouver des résultats
- **Filtrage par langage** : Limitez les résultats à un langage spécifique
- **Filtrage par catégorie** : Classez les résultats par Types, Fonctions, Boucles, Conditions, Structures, etc.
- **Tri personnalisable** : Triez les résultats A-Z ou Z-A
- **Base de données modifiable** : Modifiez `database.json` pour ajouter ou mettre à jour les entrées
- **Design responsif** : Fonctionne sur desktop, tablette et mobile

## 📁 Structure du projet

```
Code_researcher/
├── index.html          # Page HTML principale
├── styles.css          # Styles CSS
├── script.js           # Logique JavaScript
├── database.json       # Base de données des fonctions
└── README.md           # Ce fichier
```

## 🚀 Comment utiliser

### 1. Ouvrir l'application
- Ouvrez `index.html` dans votre navigateur (double-cliquez ou drag-drop)
- Ou utilisez un serveur local si vous en avez un

### 2. Chercher une fonction
- Tapez dans la barre de recherche (ex: "bool", "function", "print")
- Les résultats s'affichent instantanément
- Utilisez le ✕ pour effacer la recherche

### 3. Filtrer les résultats
- **Par langage** : Sélectionnez dans le dropdown "Filtrer par langage"
- **Par catégorie** : Sélectionnez dans le dropdown "Filtrer par catégorie"
- **Trier** : Cliquez sur "Trier: A-Z" pour inverser l'ordre

## 📝 Comment modifier la base de données

### Format d'une entrée JSON

```json
{
  "id": 1,
  "name": "bool",
  "language": "C++",
  "category": "Types",
  "description": "Type de données booléen (vrai/faux)",
  "syntax": "bool variable = true;",
  "example": "bool isValid = true;"
}
```

### Ajouter une nouvelle fonction

1. Ouvrez `database.json` dans votre éditeur de texte
2. Trouvez la section `"functions": [`
3. Ajoutez une nouvelle entrée avant la dernière fermeture:

```json
,{
  "id": 51,
  "name": "map",
  "language": "Python",
  "category": "Fonctions",
  "description": "Appliquer une fonction à chaque élément d'une liste",
  "syntax": "map(function, iterable)",
  "example": "list(map(str.upper, ['a', 'b', 'c']))"
}
```

### Champs obligatoires

- **id** : Numéro unique (incrémenter le dernier)
- **name** : Nom de la fonction/concept
- **language** : Python, JavaScript, C++, C#, C, Lua, F#
- **category** : Variables, Fonctions, Types, Boucles, Conditions, Structures
- **description** : Courte description de la fonction
- **syntax** : Syntaxe générale
- **example** : Exemple de code concret

## 🌐 Langages supportés

- 🐍 **Python**
- 📘 **JavaScript**
- 🔷 **C++**
- 🟦 **C#**
- 🔶 **C**
- 🌙 **Lua**
- 🟦 **F#**

## 📂 Catégories disponibles

- **Types** : int, bool, string, void, etc.
- **Fonctions** : Déclaration et utilisation de fonctions
- **Variables** : Déclaration de variables
- **Boucles** : for, while, foreach, etc.
- **Conditions** : if, switch, else, etc.
- **Structures** : class, struct, etc.

## 🎨 Personnalisations possibles

### Modifier les couleurs
Ouvrez `styles.css` et changez les couleurs:
```css
/* Gradient principal */
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
```

### Ajouter un nouveau langage
1. Modifiez `index.html` - ajoutez une option dans le select des langages
2. Ajoutez des entrées JSON pour ce langage dans `database.json`

### Ajouter une nouvelle catégorie
1. Modifiez `index.html` - ajoutez une option dans le select des catégories
2. Utilisez cette catégorie dans vos nouvelles entrées `database.json`

## 💡 Conseils d'utilisation

- Les termes de recherche sont insensibles à la casse (peu importe majuscules/minuscules)
- La recherche s'effectue sur le nom, la description ET l'exemple
- Vous pouvez combiner plusieurs filtres (langage + catégorie + recherche)
- Sauvegardez vos modifications de `database.json` pour les conserver

## 📦 Prérequis

Aucun! L'application fonctionne 100% en JavaScript côté client avec un simple navigateur moderne.

## 🐛 Dépannage

### L'application ne charge pas
- Vérifiez que `database.json` est dans le même dossier que `index.html`
- Vérifiez la console du navigateur (F12) pour les erreurs

### JSON invalide après modification
- Utilisez un validateur JSON: https://jsonlint.com/
- Vérifiez les virgules et guillemets

### Les résultats ne s'affichent pas
- Vérifiez que `database.json` a la bonne syntaxe
- Actualisez la page (Ctrl+R ou Cmd+R)
- Videz le cache du navigateur

## 📚 Ressources pour apprendre

- [MDN Web Docs](https://developer.mozilla.org/)
- [W3Schools](https://www.w3schools.com/)
- [Python.org](https://www.python.org/)
- [JavaScript.info](https://javascript.info/)

## 📄 Licence

Libre d'utilisation et de modification!

---

**Créé pour aider les jeunes développeurs à comprendre la syntaxe de différents langages! 🚀**
