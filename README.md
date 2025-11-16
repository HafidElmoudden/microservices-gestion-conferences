# Gestion des Conférences - Microservices Application

## Architecture
Cette application utilise une architecture microservices avec les composants suivants:

- **Discovery Service** (Eureka) - Port 8761
- **Config Service** - Port 9999
- **Gateway Service** - Port 8888
- **Keynote Service** - Port 8081
- **Conference Service** - Port 8082
- **Frontend Application** - Port 4200
- **Keycloak** (Authentication) - Port 8080

## Prérequis

- Java 17 ou supérieur
- Maven 3.6+
- Docker et Docker Compose
- Git

## Configuration Keycloak

### Accès Keycloak Admin Console
- URL: http://localhost:8080
- Username: `admin`
- Password: `admin`

### Configuration Manuelle (Première utilisation)

1. **Accéder à Keycloak Admin Console**
   - Ouvrir http://localhost:8080
   - Se connecter avec admin/admin

2. **Créer un Realm**
   - Cliquer sur le menu déroulant à côté de "master"
   - Cliquer sur "Create Realm"
   - Name: `conferences-realm`
   - Cliquer sur "Create"

3. **Créer un Client**
   - Aller dans "Clients" dans le menu de gauche
   - Cliquer sur "Create client"
   - Client ID: `conferences-client`
   - Client type: OpenID Connect
   - Cliquer sur "Next"
   - Client authentication: OFF
   - Authorization: OFF
   - Standard flow: ON
   - Direct access grants: ON
   - Valid redirect URIs: 
     - `http://localhost:4200/*`
     - `http://localhost:8888/*`
   - Valid post logout redirect URIs: `http://localhost:4200/*`
   - Web origins: `*`
   - Cliquer sur "Save"

4. **Créer des Utilisateurs**
   - Aller dans "Users" dans le menu de gauche
   - Cliquer sur "Add user"
   - Username: `user1`
   - Email: `user1@example.com`
   - First name: `Test`
   - Last name: `User`
   - Email verified: ON
   - Cliquer sur "Create"
   - Aller dans l'onglet "Credentials"
   - Cliquer sur "Set password"
   - Password: `password`
   - Temporary: OFF
   - Cliquer sur "Save"

5. **Créer des Rôles (Optionnel)**
   - Aller dans "Realm roles"
   - Créer des rôles: `ADMIN`, `USER`
   - Assigner les rôles aux utilisateurs dans "Users" > "Role mapping"

## Déploiement avec Docker

### Étape 1: Compiler les services
```bash
# Compiler tous les services Maven
cd discovery-service
mvn clean package -DskipTests
cd ..

cd config-service
mvn clean package -DskipTests
cd ..

cd gateway-service
mvn clean package -DskipTests
cd ..

cd keynote-service
mvn clean package -DskipTests
cd ..

cd conference-service
mvn clean package -DskipTests
cd ..
```

### Étape 2: Démarrer l'application avec Docker Compose
```bash
# Démarrer tous les services
docker-compose up -d

# Vérifier le statut des services
docker-compose ps

# Voir les logs
docker-compose logs -f

# Voir les logs d'un service spécifique
docker-compose logs -f keycloak
docker-compose logs -f gateway-service
```

### Étape 3: Attendre le démarrage complet
Les services peuvent prendre 2-3 minutes pour démarrer complètement. Vérifier les URLs suivantes:

- Keycloak: http://localhost:8080
- Eureka Dashboard: http://localhost:8761
- Gateway: http://localhost:8888
- Frontend: http://localhost:4200

### Étape 4: Configurer Keycloak
Suivre les instructions de "Configuration Manuelle" ci-dessus pour configurer Keycloak.

### Étape 5: Tester l'application
1. Ouvrir http://localhost:4200
2. Cliquer sur "Se connecter"
3. Se connecter avec `user1` / `password`
4. Tester les fonctionnalités de gestion des keynotes et conférences

## Arrêter l'application
```bash
# Arrêter tous les services
docker-compose down

# Arrêter et supprimer les volumes
docker-compose down -v
```

## URLs Importantes

| Service | URL |
|---------|-----|
| Frontend | http://localhost:4200 |
| Gateway | http://localhost:8888 |
| Keycloak | http://localhost:8080 |
| Eureka | http://localhost:8761 |
| Config Service | http://localhost:9999 |
| Keynote Service | http://localhost:8081 |
| Conference Service | http://localhost:8082 |

## API Endpoints (via Gateway)

### Keynotes
- GET /keynote-service/api/keynotes - Liste tous les keynotes
- POST /keynote-service/api/keynotes - Créer un keynote
- GET /keynote-service/api/keynotes/{id} - Obtenir un keynote
- PUT /keynote-service/api/keynotes/{id} - Modifier un keynote
- DELETE /keynote-service/api/keynotes/{id} - Supprimer un keynote

### Conférences
- GET /conference-service/api/conferences - Liste toutes les conférences
- POST /conference-service/api/conferences - Créer une conférence
- GET /conference-service/api/conferences/{id} - Obtenir une conférence
- PUT /conference-service/api/conferences/{id} - Modifier une conférence
- DELETE /conference-service/api/conferences/{id} - Supprimer une conférence

## Dépannage

### Les services ne démarrent pas
- Vérifier que les ports ne sont pas déjà utilisés
- Vérifier les logs: `docker-compose logs -f [service-name]`
- Redémarrer Docker

### Erreur d'authentification
- Vérifier que Keycloak est bien démarré: http://localhost:8080
- Vérifier que le realm et le client sont correctement configurés
- Vérifier que l'utilisateur existe avec les bonnes credentials

### Les services ne se voient pas
- Vérifier qu'ils sont sur le même réseau Docker
- Vérifier Eureka Dashboard: http://localhost:8761

## Structure du Projet
```
microservices-gestion-conferences/
├── discovery-service/
├── config-service/
├── gateway-service/
├── keynote-service/
├── conference-service/
├── frontend-app/
├── docker-compose.yml
└── README.md
```

## Technologies Utilisées
- Spring Boot 3.5+
- Spring Cloud (Eureka, Gateway, Config)
- Spring Security OAuth2
- Keycloak 23.0
- H2 Database
- Docker & Docker Compose
- Bootstrap 5
- Keycloak JS Adapter

## Sécurité
L'application utilise OAuth2 et OpenID Connect avec Keycloak:
- Authentification centralisée via Keycloak
- JWT tokens pour l'authentification
- Resource Server sur chaque microservice
- Gateway comme point d'entrée sécurisé

## Auteur
Hafid ELMOUDDEN - II-BDCC 3

