# Contribuer à AgriNet

## Branches

| Branche | Rôle | Qui y pousse |
|---|---|---|
| `main` | Version livrée, validée en démo à chaque jalon | Personne en direct : PR depuis `develop` uniquement |
| `develop` | Intégration de toutes les cellules | Personne en direct : PR uniquement |
| `feature/cellule-0X-...` | Travail d'une cellule (un binôme) | Le binôme, par PR de préférence |
| `feature/cellule-0X-<ucid>` | Branche courte pour un UC ou une tâche | Un développeur |

Cellules : 01 infrastructure (A) · 02 identité et ressources (B) · 03 production (C) ·
04 marketplace et finance (D) · 05 communication et confiance (E).

## Cycle d'une contribution

```bash
git fetch origin
git switch feature/cellule-03-production           # branche de votre cellule
git pull
git switch -c feature/cellule-03-suv-02            # branche courte pour l'UC
# ... travail, commits ...
git push -u origin feature/cellule-03-suv-02
```

Puis sur GitHub :

1. **PR de la branche courte vers la branche de cellule** : relue par l'autre membre du binôme.
2. **PR de la branche de cellule vers `develop`** : relue par un membre d'un **autre** binôme
   (revue croisée obligatoire), CI verte.
3. **PR de `develop` vers `main`** : à chaque jalon (J3, J6, J9, J12, J15), après la démo.

Avant d'ouvrir la PR vers `develop`, remettre la branche à jour :

```bash
git fetch origin && git merge origin/develop   # résoudre les conflits localement
```

## Règles d'une PR

- Une PR = un sujet. Petite de préférence (moins de ~400 lignes hors fichiers générés).
- Remplir le modèle de description, en particulier « Comment tester ».
- La CI (`ci-ok`) doit être verte. Elle lance les tests backend et le typecheck + build frontend
  selon les parties modifiées.
- Les conversations de revue doivent être résolues avant la fusion.
- Fusion en **squash** vers `develop` (historique lisible), en **merge commit** de `develop` vers `main`.
- Ne jamais commiter `.env`, `.env.local` ou une clé Kernel. Le `.gitignore` les exclut ; ne pas forcer.

## Messages de commit

Format court, en français ou en anglais : `<type>(<portée>): <résumé>`

Types : `feat`, `fix`, `chore`, `docs`, `test`, `refactor`, `ci`.
Exemples : `feat(parcelle): délimitation GPS d'une parcelle`, `fix(payment): idempotence du retry`.

## Lancer le projet en local

- Backend : voir [Agrinet_backend/agrinet-backend/README.md](Agrinet_backend/agrinet-backend/README.md)
- Frontend : voir [Agrinet_frontend/agrinet-frontend/README.md](Agrinet_frontend/agrinet-frontend/README.md)
