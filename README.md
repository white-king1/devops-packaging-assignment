# Packaging Assignment — Node.js

## Overview
This project demonstrates software packaging fundamentals using Node.js: dependency management, semantic versioning, environment separation, build automation, and security auditing.

## Packaging Commands Used
- `npm install` — installs dependencies from package.json
- `npm install --save-dev nodemon` — installs dev-only dependency
- `npm run build` — creates dist/ folder with bundled application
- `npm start` — runs the application

## Versioning Strategy
Semantic versioning (MAJOR.MINOR.PATCH) is applied. Current version: 1.0.1.
- MAJOR: breaking API changes (e.g., 1.0.0 -> 2.0.0)
- MINOR: backward-compatible features (e.g., 1.0.0 -> 1.1.0)
- PATCH: bug fixes (e.g., 1.0.0 -> 1.0.1)

## Dependency Audit Summary
Ran `npm audit`. Result: 0 vulnerabilities found.

## Environment Configuration
Separate `.env.development` and `.env.staging` files control PORT and NODE_ENV. The application reads these at startup via dotenv. `.env.example` is committed to show required variables without exposing secrets.

## Verification
- Development: port 3000, NODE_ENV=development — verified via /health endpoint
- Staging: port 4000, NODE_ENV=staging — verified via /health endpoint

## Artifact
The build step produces a `dist/` folder containing the application source, package.json, and package-lock.json — a portable, reproducible bundle.
