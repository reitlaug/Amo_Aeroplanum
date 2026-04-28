# ✈️ Amo Aeroplanum

Bienvenue dans **Amo Aeroplanum**, une application moderne orientée microservices permettant de découvrir des modèles d'avions, de voter pour ses favoris (façon "Swipe"), de consulter un classement en temps réel et de suivre le trafic aérien sur une carte interactive.

## 🏗️ Architecture du Projet

Le projet repose sur une architecture **Microservices** encapsulée dans un monorepo et entièrement conteneurisée via **Docker**.

### 1. Frontend (React / Vite)
- Interface utilisateur interactive (Swipe de cartes, Tableau de bord, Carte Leaflet).
- Communique **uniquement** avec l'API Gateway via des requêtes **GraphQL** (Queries, Mutations et Subscriptions pour le temps réel).

### 2. API Gateway (NestJS)
- Point d'entrée unique de l'application (exposé sur le port `3000`).
- Ne contient aucune logique métier.
- Dispatche les requêtes du Frontend vers les bons microservices internes en utilisant le protocole **gRPC**.

### 3. Microservices Métiers (NestJS)
Les microservices communiquent de manière synchrone via **gRPC** (depuis la Gateway) et de manière asynchrone via **Redis Pub/Sub** :

- 🛩️ **`svc-models`** : Gère le catalogue des modèles d'avions (récupérés via l'API externe AviationStack). Utilise **Redis** comme système de cache pour limiter les appels externes. Agit comme *Publisher* lors d'un "Like".
- 🏆 **`svc-ranking`** : Gère le classement des avions préférés. Écoute les événements de "Like" (Subscriber Redis) et stocke les scores de façon persistante dans **PostgreSQL**.
- 📡 **`svc-flights`** : Gère le trafic aérien en direct. Récupère les données de vols via AviationStack. Intègre un mécanisme de **Fallback/Mock** avancé générant des vols aléatoires en Europe en cas d'indisponibilité ou de dépassement de quota de l'API externe.
- 📊 **`svc-analytics`** : Gère les statistiques globales (total des likes, avions uniques, etc.) de manière asynchrone en écoutant le courtier de messages Redis.

---

## 🚀 Prérequis

- **Docker** et **Docker Compose** (ou Docker Desktop) installés sur votre machine.
- *(Optionnel)* **Node.js** (v18+) si vous souhaitez faire tourner le Frontend en mode développement (Hot Reload).

---

## 🛠️ Comment lancer l'application (Mode Production / Évaluation)

La méthode la plus simple pour évaluer le projet est de tout lancer via Docker. L'infrastructure complète (Bases de données, Gateway, Microservices, Frontend sous Nginx) se configurera automatiquement.

1. Ouvrez un terminal à la racine du projet (dossier `amo-aeroplanum`).
2. Lancez la commande suivante :
   ```bash
   docker-compose up --build
   ```
3. Attendez que tous les services affichent qu'ils sont "prêts" dans les logs.
4. **Ouvrez votre navigateur :**
   - 🌐 **Frontend** : http://localhost (ou http://localhost:80)
   - ⚙️ **Playground GraphQL (Gateway)** : http://localhost:3000/graphql

Pour arrêter proprement l'application, utilisez `Ctrl+C` dans le terminal, puis tapez :
```bash
docker-compose down
```

---

## 💻 Comment lancer l'application (Mode Développement Frontend)

Si vous souhaitez modifier le code du Frontend et voir les changements en temps réel (Hot-Reload) :

1. **Lancez le backend via Docker :**
   ```bash
   docker-compose up
   ```
   *(Note : Vous pouvez laisser le conteneur frontend tourner, il ne gênera pas).*

2. **Lancez le Frontend en local :**
   Ouvrez un *second* terminal, puis naviguez dans le dossier du frontend :
   ```bash
   cd apps/frontend
   npm install
   npm run dev
   ```
3. Ouvrez votre navigateur sur l'URL fournie par Vite (généralement **http://localhost:5173**).

---

## 📝 Notes techniques

- **Quotas d'API Externes :** Le projet utilise la version gratuite de l'API *AviationStack*. Cette version ne renvoie que très rarement les coordonnées GPS exactes des vols (`live: null`) et a un quota mensuel strict.
- **Résilience :** Pour pallier ces limites, le microservice `svc-flights` implémente un système de secours (Fallback). S'il manque des données GPS ou si l'API est bloquée, le service génère automatiquement des positions de vol réalistes conservées en cache en mémoire, garantissant que l'interface (carte Radar) reste 100% fonctionnelle en toute circonstance.# Amo_Aeroplanum
