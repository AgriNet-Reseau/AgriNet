# agrinet-backend

Projet généré par Yowyob Initializr.

## Stack

- Java 21
- Spring Boot 4.0.6
- Architecture hexagonale
- Web: webflux
- Persistence: r2dbc
- Features: postgresql,liquibase,openapi,actuator,kernel-client,docker,redis,kafka,elasticsearch,kernel-module

## Démarrer

Prérequis : Java 21 et Docker. Maven n'est pas nécessaire, le wrapper `./mvnw` le télécharge.

```bash
cp .env.example .env            # puis renseigner KERNEL_API_KEY (jamais commité)
docker compose up -d postgres   # PostgreSQL local sur le port DB_PORT
./mvnw test
set -a; . ./.env; set +a        # Spring Boot ne lit pas .env tout seul
./mvnw spring-boot:run
```

Vérification : `http://localhost:8080/actuator/health` doit répondre `UP`, Swagger est sur
`http://localhost:8080/swagger-ui.html`.

Si un PostgreSQL tourne déjà sur la machine (port 5432 occupé), mettre `DB_PORT=5433` dans `.env` :
le conteneur est alors exposé sur ce port et l'application s'y connecte.

## Kernel

Services consommés :

```text
organization,resource,notification,product,material-stock,storefront,auth,actor,administration,roles,addresses,file,ratings,dispute,payment,plan,platform,location_maps,sales,billing-sales,inventory,billing,forum
```

Renseigner les secrets réels dans l’environnement d’exécution, jamais dans Git.

## Production Yowyob

`docker-compose.yml` est réservé au développement local et peut lancer PostgreSQL. En production,
utiliser exclusivement `docker-compose.prod.yml`. Les choix effectifs sont consignés dans
`.yowyob/infrastructure.yaml` : `shared`, `dedicated`, `external` ou `disabled` indépendamment pour
PostgreSQL, Redis, Kafka, Elasticsearch et MinIO. Seuls les services marqués `dedicated` peuvent
être créés par ce Compose ; la CI refuse toute création non déclarée. Traefik reste partagé.

Le `.env` de production n'est jamais commité. Un DevOps le crée avec le playbook
`yowyob/deployment-platform/ansible/playbooks/provision-env.yml` à partir d'un Ansible Vault situé
hors du dépôt. Seul `.env.example`, sans secret, est versionné.
