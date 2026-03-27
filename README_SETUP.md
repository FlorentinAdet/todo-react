# Setup rapide de l'application

Ce guide explique comment lancer l'API Mockoon et le frontend React.

## 1. Prérequis

- Node.js 20+ (ou 18+ minimum)
- npm
- Mockoon installé

## 2. Cloner et installer

Depuis la racine du projet :

```bash
cd todo-app
npm install
```

## 3. Lancer l'API Mockoon

1. Ouvrir Mockoon
2. Importer le fichier mockoon.json (à la racine du projet)
3. Vérifier que l'API tourne sur http://localhost:3000
4. Cliquer sur Play

Important : redémarrer Mockoon réinitialise les données.

## 4. Configurer les variables d'environnement

Dans le dossier todo-app, créer un fichier .env.local si besoin :

```env
VITE_API_URL=http://localhost:3000
```

## 5. Lancer l'application

```bash
cd todo-app
npm run dev
```

Puis ouvrir l'URL affichée par Vite (généralement http://localhost:5173).

## 6. Vérifications utiles

Build production :

```bash
npm run build
```

Tests :

```bash
npm test -- --run
```

## 7. Problèmes fréquents

- Si la liste est vide ou en erreur : vérifier que Mockoon tourne bien sur le bon port.
- Si l'API URL est incorrecte : vérifier .env.local et relancer npm run dev.
- Si npm install échoue : vérifier la version de Node.js.
