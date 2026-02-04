# Site Web Farida's Fashion

Site web professionnel pour une couturière - Design élégant, responsive et optimisé.

## 📋 Contenu du Projet

### Structure des fichiers
```
site-couture/
├── index.html          # Page d'accueil
├── about.html          # Page à propos
├── services.html       # Page services et tarifs
├── portfolio.html      # Galerie de réalisations
├── contact.html        # Page de contact
├── css/
│   └── style.css      # Tous les styles
├── js/
│   └── script.js      # Toutes les fonctionnalités
├── images/            # Vos photos ici
└── README.md          # Ce fichier

```

## 🎨 Charte Graphique

**Couleurs :**
- Primaire : #F8EDEB (Beige rosé)
- Secondaire : #2A2D34 (Noir charbon)
- Accent : #B5838D (Rose poudré)
- Texte : #333333 (Gris foncé)

**Polices :**
- Titres : Playfair Display
- Corps : Montserrat

## 📸 Ajout de Vos Photos

### Étape 1 : Nommer vos photos

Pour que le site fonctionne correctement, nommez vos photos comme suit :

**Pour la page d'accueil :**
- `hero-bg.jpg` - Image de fond principale (grande taille, 1920x1080 recommandé)
- `portfolio1.jpg`, `portfolio2.jpg`, `portfolio3.jpg` - Aperçu portfolio

**Pour la page À propos :**
- `profile.jpg` - Photo de profil (carré, 500x500)

**Pour la page Services :**
- `service-custom.jpg` - Création sur mesure
- `service-wedding.jpg` - Robe de mariée
- `service-retouches.jpg` - Retouches
- `service-professional.jpg` - Tenues professionnelles

**Pour la page Portfolio :**
- `portfolio-wedding-1.jpg`, `portfolio-wedding-2.jpg`, `portfolio-wedding-3.jpg`
- `portfolio-evening-1.jpg`, `portfolio-evening-2.jpg`, `portfolio-evening-3.jpg`
- `portfolio-custom-1.jpg`, `portfolio-custom-2.jpg`
- `portfolio-pro-1.jpg`, `portfolio-pro-2.jpg`
- `portfolio-trad-1.jpg`, `portfolio-trad-2.jpg`

### Étape 2 : Copier vos photos

1. Prenez vos photos
2. Renommez-les selon la liste ci-dessus
3. Copiez-les dans le dossier `images/`

**Format recommandé :**
- Format : JPG ou PNG
- Taille maximale : 1-2 MB par image (compressez-les si nécessaire)
- Dimensions : 1200x1600 pour les photos de portfolio

**Astuce :** Si vous n'avez pas encore toutes les photos, le site affichera automatiquement un placeholder avec "Image à venir".

## 🔧 Personnalisation

### Modifier les informations de contact

**Fichier à modifier :** Tous les fichiers HTML (footer)

Cherchez cette section dans chaque page :
```html
<p>📞 Téléphone : +228 XX XX XX XX</p>
<p>📧 Email : contact@exemple.com</p>
```

Remplacez par vos vraies coordonnées.

### Configurer WhatsApp

**Fichiers à modifier :** `contact.html`

Cherchez :
```html
https://wa.me/22800000000
```

Remplacez `22800000000` par votre numéro WhatsApp (format international sans le +).

Exemple : Si votre numéro est +228 90 12 34 56, mettez : `22890123456`

### Modifier le nom de l'atelier

Si "Atelier Couture" ne convient pas, cherchez et remplacez dans tous les fichiers HTML par "Farida's Fashion" :
```html
<h1>Atelier Couture</h1>
```

Par exemple :
```html
<h1>Couture Divine</h1>
```

### Ajuster les tarifs

**Fichier à modifier :** `services.html`

Cherchez les sections avec les prix et modifiez-les selon vos tarifs réels.

## 🚀 Mise en Ligne

### Option 1 : GitHub Pages (GRATUIT et simple)

1. **Créer un compte GitHub** (si vous n'en avez pas) : https://github.com
2. **Créer un nouveau repository**
   - Nom : `mon-site-couture` (ou autre)
   - Public
3. **Uploader tous les fichiers**
   - Glissez-déposez tous les fichiers du dossier `site-couture`
4. **Activer GitHub Pages**
   - Allez dans Settings > Pages
   - Source : Deploy from a branch
   - Branch : main
   - Cliquez sur Save
5. **Votre site sera disponible à :** `https://votrenom.github.io/mon-site-couture`

### Option 2 : Netlify (GRATUIT avec drag & drop)

1. Allez sur https://www.netlify.com
2. Créez un compte gratuit
3. Cliquez sur "Add new site" > "Deploy manually"
4. Glissez-déposez le dossier `site-couture` complet
5. Votre site sera en ligne en quelques secondes !
6. Vous recevrez une URL type : `nom-aleatoire.netlify.app`

### Option 3 : Hébergement traditionnel

1. Achetez un nom de domaine (exemple : `couture-divine.com`)
2. Souscrivez à un hébergement web (Hostinger, O2Switch, etc.)
3. Uploadez tous les fichiers via FTP
4. Votre site sera accessible via votre nom de domaine

## ✅ Liste de Vérification Avant Mise en Ligne

- [ ] Toutes les photos ajoutées dans le dossier `images/`
- [ ] Coordonnées de contact mises à jour (téléphone, email)
- [ ] Numéro WhatsApp configuré correctement
- [ ] Nom de l'atelier personnalisé (si nécessaire)
- [ ] Tarifs ajustés selon vos prix réels
- [ ] Testé sur mobile et desktop
- [ ] Vérifié tous les liens internes

## 📱 Fonctionnalités Incluses

✅ **Design responsive** - Parfait sur mobile, tablette et desktop
✅ **Navigation fluide** - Menu mobile hamburger
✅ **Galerie interactive** - Filtres par catégorie
✅ **Formulaire de contact** - Avec validation
✅ **Intégration WhatsApp** - Contact direct
✅ **Animations subtiles** - Au scroll et au survol
✅ **SEO optimisé** - Balises meta et structure sémantique
✅ **Performance** - Images lazy loading
✅ **Accessibilité** - Navigation au clavier

## 🎯 Prochaines Étapes Recommandées

1. **Ajouter Google Analytics** pour suivre les visiteurs
2. **Configurer un formulaire de contact backend** (EmailJS, Formspree, etc.)
3. **Obtenir un certificat SSL** (HTTPS) - automatique avec Netlify/GitHub Pages
4. **Créer des comptes réseaux sociaux** et les lier
5. **Optimiser pour les moteurs de recherche** (Google Search Console)
6. **Créer une page Google My Business**

## 🆘 Besoin d'Aide ?

### Problèmes courants

**Les images ne s'affichent pas :**
- Vérifiez que les noms correspondent exactement
- Vérifiez que les images sont dans le dossier `images/`
- Vérifiez l'extension (.jpg pas .JPG)

**WhatsApp ne fonctionne pas :**
- Vérifiez le numéro au format international sans espaces
- Exemple correct : 22890123456
- Exemple incorrect : +228 90 12 34 56

**Le site ne s'affiche pas correctement :**
- Assurez-vous que tous les fichiers sont uploadés
- Vérifiez que la structure des dossiers est respectée
- Videz le cache de votre navigateur (Ctrl+F5)

## 📄 Licence

Ce site est créé pour un usage personnel/professionnel. Vous êtes libre de le modifier selon vos besoins.

## 🎨 Crédits

Design et développement : Atelier Couture Website
Polices : Google Fonts (Playfair Display, Montserrat)

---

**Bonne chance avec votre site web ! 🎉**

Pour toute question, n'hésitez pas à demander de l'aide.
