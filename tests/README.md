# Tests automatisés E2E et API – Playwright (TypeScript)

![Tests Playwright](https://github.com/nihelsaid/tests-ecommerce-playwright/actions/workflows/playwright.yml/badge.svg)

Projet d'automatisation de tests sur le site de démonstration e-commerce [SauceDemo](https://www.saucedemo.com/) et sur l'API REST [JSONPlaceholder](https://jsonplaceholder.typicode.com/).

## Objectifs
- Automatiser les parcours critiques d'un site e-commerce (connexion, panier, commande)
- Tester une API REST (GET, POST, PUT, DELETE, cas d'erreur)
- Exécuter les tests sur plusieurs navigateurs et en intégration continue

## Stack technique
- **Playwright** + **TypeScript**
- **Page Object Model** (POM)
- Navigateurs : **Chromium, Firefox, WebKit**
- **GitHub Actions** (CI/CD) + rapport HTML

## Couverture des tests
| Fichier | Fonctionnalité | Tests |
|---|---|---|
| `login.spec.ts` | Connexion | Login valide, mot de passe incorrect, utilisateur bloqué |
| `panier.spec.ts` | Panier & commande | Ajout, suppression, commande complète (E2E), erreur formulaire |
| `api.spec.ts` | API REST | GET liste / par id, POST, PUT, DELETE, 404 |

**27 tests** au total (UI sur 3 navigateurs + API).

## Structure
```
tests/
├── pages/
│   └── LoginPage.ts      # Page Object de la page de connexion
├── login.spec.ts
├── panier.spec.ts
└── api.spec.ts
playwright.config.ts      # Configuration (navigateurs, rapport)
.github/workflows/        # Pipeline CI GitHub Actions
```

## Lancer le projet
```bash
npm install
npx playwright install
npx playwright test                 # tous les tests
npx playwright test api             # tests API uniquement
npx playwright test --ui            # mode visuel
npx playwright show-report          # rapport HTML
```

## Auteure
**Nihel Said** – Master 2 Informatique (INSA Hauts-de-France)
[LinkedIn](https://linkedin.com/in/said-nihel)