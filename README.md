# Portfolio Chauffeur Poids Lourd & Super Lourd (EC / TIR)

Portfolio professionnel multilingue (**FR / EN / AR**) conçu pour les chauffeurs routiers poids lourd et super lourd (semi-remorque / remorque), prêt à être hébergé gratuitement sur **GitHub + Vercel**.

## Fonctionnalités
- **Design Dark Industrial Pro** (palette asphalte / ambre inspirée des constructeurs européens Scania & Volvo).
- **Multilingue complet (FR / EN / AR)** avec bascule automatique **RTL** pour l'arabe.
- **Configuration centralisée** dans [`data.js`](./data.js) pour modifier facilement votre nom, téléphone, WhatsApp, email, expérience et permis.
- **Onglets Flotte & Équipements** (Tracteurs, Semi-Remorques, Systèmes & Sécurité).
- **Carte Interactive des Corridors** (Maroc ↔ Espagne ↔ France & axes nationaux/portuaires).
- **Export CV PDF** intégré via le bouton *CV PDF* (`@media print`).
- **Contact direct WhatsApp & Email** sans backend requis.

## 1. Personnaliser vos informations
Ouvrez [`data.js`](./data.js) et modifiez l'objet `window.DRIVER_PROFILE` en haut du fichier :
- `fullName` : Votre nom complet
- `contact.phoneDisplay` & `contact.phoneRaw` : Votre numéro de téléphone et WhatsApp
- `contact.email` : Votre adresse email
- `location` : Votre ville / base
- `stats` : Vos années d'expérience et kilomètres parcourus

## 2. Mettre en ligne sur GitHub + Vercel
```bash
# 1. Créer un dépôt sur GitHub (ex: driver-portfolio) puis lier le dossier :
git remote add origin https://github.com/VOTRE_USERNAME/driver-portfolio.git
git branch -M main
git push -u origin main
```
Ensuite sur [vercel.com](https://vercel.com) :
1. Cliquez sur **Add New… → Project**.
2. Importez votre dépôt GitHub `driver-portfolio`.
3. Laissez **Framework Preset: Other** (aucun build requis) et cliquez sur **Deploy**.
