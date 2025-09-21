# 🌤️ Weather App - Application Météo Moderne

Une application météo complète développée avec **React.js + Vite** pour le frontend et **Express.js** pour le backend, reproduisant le design moderne de l'interface utilisateur fournie.

## 📋 Table des matières

- [Fonctionnalités](#-fonctionnalités)
- [Architecture](#-architecture)
- [Prérequis](#-prérequis)
- [Installation](#-installation)
- [Configuration](#-configuration)
- [Utilisation](#-utilisation)
- [Structure du projet](#-structure-du-projet)
- [API Endpoints](#-api-endpoints)
- [Technologies utilisées](#-technologies-utilisées)
- [Auteur](#-auteur)

## ✨ Fonctionnalités

- **Interface moderne** : Design élégant avec cartes ombrées et typographie soignée
- **Données météo en temps réel** : Température, conditions, humidité, pression, vent, etc.
- **Design responsive** : Optimisé pour mobile, tablette et desktop
- **Animations fluides** : Transitions et animations CSS modernes
- **Gestion d'erreurs** : Messages d'erreur clairs et boutons de retry
- **Sécurité** : Clé API cachée côté serveur

## 🏗️ Architecture

```
┌─────────────────┐    HTTP Request    ┌─────────────────┐    API Call    ┌─────────────────┐
│   Frontend      │ ──────────────────► │   Backend       │ ──────────────► │   WeatherAPI    │
│   (React + Vite)│                    │   (Express.js)  │                │   (External)    │
│   Port: 5173    │◄────────────────── │   Port: 5000    │◄────────────── │                 │
└─────────────────┘    JSON Response   └─────────────────┘    Weather Data └─────────────────┘
```

## 📋 Prérequis

Avant de commencer, assurez-vous d'avoir installé :

- **Node.js** (version 16 ou supérieure)
- **npm** ou **yarn**
- Une clé API **WeatherAPI** (gratuite sur [weatherapi.com](https://www.weatherapi.com/))

## 🚀 Installation

### 1. Cloner le projet

```bash
git clone <votre-repo-url>
cd Jean_ReginaSerreraAbigaelle_dev3
```

### 2. Installer les dépendances du backend

```bash
cd backend
npm install
```

### 3. Installer les dépendances du frontend

```bash
cd ../frontend
npm install
```

## ⚙️ Configuration

### 1. Configuration du backend

1. Copiez le fichier d'exemple d'environnement :
```bash
cd backend
cp env.example .env
```

2. Éditez le fichier `.env` et ajoutez votre clé API WeatherAPI :
```env
WEATHER_API_KEY=votre_cle_api_weatherapi_ici
PORT=5000
```

### 2. Obtenir une clé API WeatherAPI

1. Rendez-vous sur [weatherapi.com](https://www.weatherapi.com/)
2. Créez un compte gratuit
3. Copiez votre clé API
4. Collez-la dans le fichier `.env`

## 🎯 Utilisation

### 1. Démarrer le backend

```bash
cd backend
npm run dev
```

Le serveur Express démarrera sur `http://localhost:5000`

### 2. Démarrer le frontend

Dans un nouveau terminal :

```bash
cd frontend
npm run dev
```

L'application React s'ouvrira automatiquement sur `http://localhost:5173`

### 3. Tester l'application

1. Ouvrez votre navigateur sur `http://localhost:5173`
2. L'application chargera automatiquement la météo de Port-au-Prince
3. Utilisez la barre de recherche pour chercher d'autres villes
4. Cliquez sur le bouton de rafraîchissement pour actualiser les données

## 📁 Structure du projet

```
Jean_ReginaSerreraAbigaelle_dev3/
├── backend/                    # Serveur Express.js
│   ├── package.json           # Dépendances backend
│   ├── server.js              # Serveur principal
│   ├── env.example            # Exemple de configuration
│   └── .env                   # Configuration (à créer)
├── frontend/                   # Application React + Vite
│   ├── public/                # Fichiers statiques
│   ├── src/                   # Code source React
│   │   ├── components/        # Composants React
│   │   │   ├── WeatherCard.jsx
│   │   │   ├── WeatherIcon.jsx
│   │   │   ├── WeatherDetails.jsx
│   │   │   ├── LoadingSpinner.jsx
│   │   │   └── ErrorMessage.jsx
│   │   ├── App.jsx            # Composant principal
│   │   ├── main.jsx           # Point d'entrée
│   │   └── index.html         # Template HTML
│   ├── package.json           # Dépendances frontend
│   └── vite.config.js         # Configuration Vite
└── README.md                  # Documentation
```

## 🔌 API Endpoints

### Backend (Express.js)

| Méthode | Endpoint | Description | Paramètres |
|---------|----------|-------------|------------|
| `GET` | `/api/weather` | Récupère les données météo | `city` (requis) |
| `GET` | `/api/health` | Vérifie l'état du serveur | Aucun |

### Exemples d'utilisation

```bash
# Récupérer la météo de Port-au-Prince
curl "http://localhost:5000/api/weather?city=Port-au-Prince"

# Récupérer la météo de Paris
curl "http://localhost:5000/api/weather?city=Paris"

# Vérifier l'état du serveur
curl "http://localhost:5000/api/health"
```

### Format de réponse

```json
{
  "location": {
    "name": "Port-au-Prince",
    "region": "Ouest",
    "country": "Haiti",
    "localtime": "2024-01-15 17:30"
  },
  "current": {
    "temp_c": 28,
    "temp_f": 82,
    "condition": {
      "text": "Partly cloudy",
      "icon": "//cdn.weatherapi.com/weather/64x64/day/116.png"
    },
    "feelslike_c": 30,
    "feelslike_f": 86,
    "humidity": 75,
    "pressure_in": 29.92,
    "pressure_mb": 1013,
    "vis_km": 10,
    "vis_miles": 6,
    "wind_mph": 8,
    "wind_kph": 13,
    "wind_dir": "NE",
    "uv": 6
  }
}
```

## 🛠️ Technologies utilisées

### Backend
- **Node.js** - Runtime JavaScript
- **Express.js** - Framework web
- **Axios** - Client HTTP
- **CORS** - Gestion des CORS
- **dotenv** - Gestion des variables d'environnement

### Frontend
- **React 18** - Bibliothèque UI
- **Vite** - Build tool et serveur de développement
- **CSS3** - Styles et animations
- **JavaScript ES6+** - Langage de programmation

### API Externe
- **WeatherAPI** - Service de données météo

## 🎨 Design et UI

L'application reproduit fidèlement le design fourni avec :

- **Carte principale** : Fond sombre avec gradient, température en gros, icône météo
- **Carte détaillée** : Fond blanc avec métriques organisées en grille
- **Typographie** : Police moderne et hiérarchie claire
- **Couleurs** : Palette cohérente avec accents orange
- **Animations** : Transitions fluides et micro-interactions
- **Responsive** : Adaptation mobile et tablette

## 🐛 Dépannage

### Problèmes courants

1. **Erreur "API key not configured"**
   - Vérifiez que le fichier `.env` existe dans le dossier `backend/`
   - Assurez-vous que `WEATHER_API_KEY` est correctement défini

2. **Erreur CORS**
   - Vérifiez que le backend tourne sur le port 5000
   - Vérifiez que le frontend tourne sur le port 5173

3. **Erreur "City not found"**
   - Vérifiez l'orthographe du nom de ville
   - Essayez avec le nom en anglais

4. **Problème de connexion**
   - Vérifiez votre connexion internet
   - Vérifiez que WeatherAPI est accessible

### Logs utiles

```bash
# Backend
cd backend && npm run dev

# Frontend
cd frontend && npm run dev
```

## 📝 Scripts disponibles

### Backend
```bash
npm start          # Démarrer en production
npm run dev        # Démarrer en développement avec nodemon
```

### Frontend
```bash
npm run dev        # Serveur de développement
npm run build      # Build de production
npm run preview    # Prévisualiser le build
npm run lint       # Linter le code
```

## 🔒 Sécurité

- ✅ Clé API cachée côté serveur
- ✅ Validation des paramètres d'entrée
- ✅ Gestion des erreurs sécurisée
- ✅ CORS configuré correctement
- ✅ Pas d'exposition de données sensibles

## 🚀 Déploiement

### Backend (Heroku, Railway, etc.)
1. Configurez les variables d'environnement
2. Déployez le code
3. Assurez-vous que le port est configuré dynamiquement

### Frontend (Vercel, Netlify, etc.)
1. Build l'application : `npm run build`
2. Déployez le dossier `dist/`
3. Configurez les variables d'environnement si nécessaire

## 📄 Licence

Ce projet est sous licence MIT. Voir le fichier `LICENSE` pour plus de détails.

## 👨‍💻 Auteur

**Jean Regina Serrera Abigaelle**
- Développeur Full-Stack
- Spécialisé en React.js et Node.js

---

## 🙏 Remerciements

- **WeatherAPI** pour les données météo
- **React** et **Vite** pour l'écosystème frontend
- **Express.js** pour le backend robuste
- **Communauté open source** pour les outils et bibliothèques

---

*Fait avec ❤️ et beaucoup de ☕*
