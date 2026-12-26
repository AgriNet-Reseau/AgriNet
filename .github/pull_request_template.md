## Objet

<!-- Ce que fait cette PR, en une ou deux phrases. -->

- **Cellule / binôme** : <!-- ex. cellule-01 (A) -->
- **UC concerné(s)** : <!-- ex. SUV-03, CNX-06, ou "transverse" -->
- **Issue / tâche liée** : <!-- #12, ou lien -->

## Changements

-
-

## Comment tester

<!-- Commandes, URL, compte de test, données à créer... -->

```bash

```

## Vérifications

- [ ] La branche cible est la bonne (`develop`, ou la branche de ma cellule)
- [ ] La CI est verte (`ci-ok`)
- [ ] Tests ajoutés ou mis à jour pour les contrôleurs et services applicatifs touchés
- [ ] Aucun secret, `.env` ou clé API dans le diff
- [ ] Backend : pas d'appel direct à un client Kernel depuis un contrôleur
- [ ] Backend : `Idempotency-Key` présente sur toute écriture Payment / Sales / Notification
- [ ] Frontend : textes via next-intl, appels BFF via React Query, formulaires validés avec Zod
- [ ] Contrat d'API (OpenAPI) mis à jour si un endpoint change, et binômes concernés prévenus
- [ ] Migration Liquibase ajoutée si le schéma change (jamais modifier un changeSet déjà fusionné)

## Revue croisée

<!-- Un membre d'un AUTRE binôme doit approuver. Le mentionner ici. -->
Relecteur demandé :
