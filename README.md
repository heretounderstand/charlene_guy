# Mariage Cyrille & Perreale — site d'invitation

Site statique (HTML / CSS / JS, sans dépendance ni compilation).
Samedi 23 janvier 2027, 14h très précises : mariage civil suivi du vin d'honneur
au même endroit, à O'Jourdain (Logpom, après le Carrefour Market, Douala).
Thème : Harmonie & Sobriété.

## Parcours

1. **Accueil** : enveloppe à ouvrir (cachet « C&P »).
2. **Invitation** : collage avec la carte, la date, le thème et des accès aux pages.
3. **Les Détails** (`#/details`) : compte à rebours, programme, lieu avec carte, dress code, guide cadeaux et FAQ.
4. **Confirmer** (`#/rsvp`) : présence, *une place / deux places*, régime alimentaire, petit mot.
5. **Love Story** (`#/histoire`) : enveloppe animée, citation et histoire du couple, puis photos dès qu'elles sont ajoutées.
6. **Album photo** (`#/photos`) : lien de dépôt des photos des invités.

## Structure

```
index.html                    structure des pages
css/style.css                 mise en forme (olive, abricot, pêche, blush)
js/config.js                  TOUT le contenu modifiable
js/main.js                    logique (navigation, animations, RSVP…)
assets/images/og-image.jpg    aperçu du lien partagé (WhatsApp…)
outils/google-apps-script.gs  (facultatif) réception des RSVP dans Google Sheets
```

## À compléter dans `js/config.js`

- **`contact.whatsapp`** : le numéro qui reçoit les confirmations, au format `2376XXXXXXXX`.
  Tant qu'il est vide, WhatsApp demande à l'invité de choisir lui-même le destinataire.
- **`rsvpDateLimite` et `rsvpDateLimiteTexte`** : date limite de réponse. Si elles sont vides, le site affiche « dès que possible ».
- **`lieu.lienMaps`** : le lien Google Maps exact d'O'Jourdain, quand vous l'aurez.
- **`photos`** (fin décembre) : déposez les photos dans `assets/images/`, puis indiquez leurs chemins :
  - `collage` : 3 photos pour les polaroïds de l'invitation (la 2ᵉ remplace la carte « Thème ») ;
  - `couverture` : l'en-tête de « Les Détails » ;
  - `enveloppe` : la photo qui sort de l'enveloppe de la Love Story ;
  - `galerie` : les photos de la Love Story.
- **`lienPhotos`** : le lien du dossier Google Drive partagé pour les photos des invités.
  Réglez-le sur « Tous les utilisateurs disposant du lien → Éditeur » pour que les invités puissent y déposer leurs photos.

## Réception des confirmations

- **Par défaut** : WhatsApp s'ouvre avec la réponse déjà rédigée.
- **Option Google Sheets** : suivez les instructions en tête de
  `outils/google-apps-script.gs`, puis collez l'URL du script dans `rsvp.endpoint`.

## Tester et mettre en ligne

Ouvrez `index.html` dans un navigateur. Pour mettre le site en ligne, déposez tout
le dossier chez un hébergeur statique (Netlify, Vercel, GitHub Pages…), puis
remplacez `VOTRE-DOMAINE` dans les balises `og:url` et `og:image` de
`index.html` par l'adresse réelle. Sans cela, il n'y aura pas d'aperçu dans WhatsApp.

Les fichiers `couleurs du site.jpeg` et `dresscode.jpeg` sont des références de
travail. Ils ne sont pas utilisés par le site et n'ont pas besoin d'être mis en ligne.
