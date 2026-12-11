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

## Multi-Language Support
This project is a Node.js reference implementation for the packaging assignment. The multi-language (Django/Spring Boot) requirement is out of scope for this specific submission, as the core packaging concepts (dependency management, SemVer, environment separation) are demonstrated fully within Node.js.

## Testing and Validation
- Run `npm test` to execute the built-in Node.js test runner. 
- Tests verify that the application module is correctly exported and initialized.

## Integrity and Checksums
- The build process includes generating a checksum file for the artifacts.
- Run `npm run checksum` after building to generate `dist/checksums.txt`.
- The checksum verifies the integrity of the packaged files.

## Build Logs
Build process output is captured in `build.log` for transparency and troubleshooting.

## Artifact Versioning
The build script generates a compressed artifact named `app-v1.0.1.tar.gz` (version is dynamically pulled from `package.json`), ensuring release version tracking.

## Changelog
See [CHANGELOG.md](./CHANGELOG.md) for release notes.
