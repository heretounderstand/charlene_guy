# Mariage Charlène & Guy — site d'invitation

Site statique (HTML / CSS / JS, sans dépendance ni compilation) pour le mariage
des 4 & 5 février 2027 à Melong.

## Parcours

1. **Accueil** : enveloppe à ouvrir (cachet de cire « C&G »).
2. **Invitation** : collage façon scrapbook, avec la carte, la date, les photos et les accès aux pages.
3. **Les Détails** (`#/details`) : compte à rebours, programme, dress code, guide cadeaux, infos pratiques, hôtels et FAQ.
4. **Confirmer** (`#/rsvp`) : formulaire de présence avec le choix *une place / deux places*.
5. **Love Story** (`#/histoire`) : enveloppe animée, citation et photos du couple.
6. **Liste de mariage** (`#/cadeaux`).

Chaque page a sa propre adresse : on peut par exemple envoyer directement
`https://…/#/rsvp` aux invités.

## Structure

```
index.html                  structure des pages
css/style.css               mise en forme (palette pêche / sauge)
js/config.js                TOUT le contenu modifiable (textes, programme, contacts…)
js/main.js                  logique (navigation, animations, RSVP…)
assets/images/galerie/      photos du couple
assets/images/cadeaux/      images de la liste de mariage
assets/images/og-image.jpg  aperçu affiché quand le lien est partagé (WhatsApp…)
outils/google-apps-script.gs  (facultatif) réception des RSVP dans Google Sheets
```

## Modifier le contenu

Tout se fait dans **`js/config.js`** : numéros WhatsApp, programme, horaires,
lieux (coordonnées GPS des boutons « S'y rendre »), dress code, hôtels, FAQ,
photos, cadeaux, etc.

## Réception des confirmations (RSVP)

- **Par défaut (WhatsApp)** : quand l'invité valide, WhatsApp s'ouvre avec un
  message déjà rédigé pour le numéro `contact.whatsapp`. Il n'a plus qu'à
  appuyer sur « Envoyer ».
- **Option Google Sheets** : suivez les instructions en tête de
  `outils/google-apps-script.gs`, puis collez l'URL du script dans
  `rsvp.endpoint`. Les réponses arrivent alors dans un tableau, et WhatsApp
  reste proposé en complément.

## Musique (facultatif)

Déposez un fichier, par exemple `assets/audio/musique.mp3`, puis renseignez
`musique: "assets/audio/musique.mp3"` dans `config.js`. La musique démarre à
l'ouverture de l'enveloppe et un bouton permet de la couper.

## Tester en local

Ouvrez simplement `index.html` dans un navigateur, ou lancez un petit serveur :

```
npx serve .
# ou
python -m http.server 8000
```

## Mise en ligne

Déposez tout le dossier chez n'importe quel hébergeur statique : Netlify, Vercel,
GitHub Pages, OVH, Hostinger, etc.
Si le domaine change, mettez à jour les balises `og:url` et `og:image` dans
`index.html`. Elles doivent contenir des adresses complètes pour que l'aperçu
WhatsApp fonctionne.
