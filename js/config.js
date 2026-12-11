/* =====================================================================
   Mariage Cyrille & Perreale — DONNÉES DU SITE
   ---------------------------------------------------------------------
   Tout le contenu modifiable est ici : textes, programme, lieu,
   dress code, FAQ, histoire, photos, contacts, envoi des RSVP.
   ===================================================================== */

window.MARIAGE = {
  couple: {
    marie: "Cyrille",
    mariee: "Perreale",
    initiales: "C&P",
  },

  theme: "Harmonie & Sobriété",

  // Date et heure de la cérémonie (heure du Cameroun, UTC+1)
  compteARebours: "2027-01-23T14:00:00+01:00",
  datesTexte: "23 janvier 2027",

  // Date limite de confirmation. Laissez vide pour afficher « dès que possible ».
  rsvpDateLimite: "",          // ex. "2027-01-10T23:59:59+01:00"
  rsvpDateLimiteTexte: "",     // ex. "10 janvier 2027"

  /* -------------------------------------------------------------------
     CONTACTS — À COMPLÉTER
     Numéro WhatsApp au format international, sans espaces ni « + ».
     Ex. : "2376XXXXXXXX". Tant qu'il est vide, WhatsApp demandera à
     l'invité de choisir lui-même le destinataire.
     ------------------------------------------------------------------- */
  contact: {
    whatsapp: "",
    whatsappAffiche: "",
  },

  /* -------------------------------------------------------------------
     ENVOI DES CONFIRMATIONS (RSVP)
     Vide : la réponse s'ouvre dans WhatsApp, déjà rédigée.
     Pour un Google Sheet : voir outils/google-apps-script.gs et README.md.
     ------------------------------------------------------------------- */
  rsvp: {
    endpoint: "",
  },

  // Musique d'ambiance (facultatif), ex. "assets/audio/musique.mp3"
  musique: "",

  /* -------------------------------------------------------------------
     LIEU
     O'Jourdain n'est pas (encore) référencé sur Google Maps : la carte et
     le bouton pointent donc sur le repère, le Carrefour Market de Logpom.
     Dès que vous avez le lien exact (bouton « Partager » dans Google Maps),
     collez-le dans `lienMaps`, mettez à jour `rechercheCarte` et videz
     `noteCarte`.
     ------------------------------------------------------------------- */
  lieu: {
    nom: "O'Jourdain",
    adresse: "Logpom, après le Carrefour Market — Douala",
    lienMaps: "https://www.google.com/maps/search/?api=1&query=Carrefour%20Market%20Logpom%20Douala",
    rechercheCarte: "Carrefour Market Logpom, Douala, Cameroun",
    noteCarte: "Repère : le Carrefour Market de Logpom. O'Jourdain se trouve juste après.",
  },

  /* -------------------------------------------------------------------
     PROGRAMME
     `duree` (minutes) sert seulement pour l'ajout à l'agenda.
     ------------------------------------------------------------------- */
  programme: [
    {
      id: "civil",
      jour: "Samedi 23 janvier 2027",
      date: "2027-01-23",
      heure: "14:00",
      precision: "Très précises",
      duree: 300,
      icone: "ic-rings",
      titre: "Mariage civil",
      description:
        "Célébration officielle de notre union en présence de l'officier d'état civil, de nos témoins et de nos familles. Merci d'arriver en avance : la cérémonie débutera à l'heure.",
    },
    {
      id: "vin",
      jour: "Samedi 23 janvier 2027",
      heureTexte: "Juste après",
      icone: "ic-glasses",
      titre: "Vin d'honneur",
      description:
        "Directement sur place, pour trinquer, partager et célébrer ensemble ce beau moment.",
    },
  ],

  /* -------------------------------------------------------------------
     DRESS CODE
     ------------------------------------------------------------------- */
  dressCode: {
    titre: "Chic & Sobre",
    intro:
      "Pour harmoniser cette journée avec notre décor, nous vous invitons à privilégier des tenues élégantes dans des tons doux et naturels.",
    couleurs: [
      { nom: "Pêche pastel", hex: "#DEBCA9" },
      { nom: "Champagne", hex: "#BD9579" },
      { nom: "Nude", hex: "#E7DEDA" },
      { nom: "Beige sauge", hex: "#BDAD92" },
    ],
    conseils: [
      "Beige, champagne, vert sauge, pêche pastel ou teintes neutres.",
      "Le blanc et l'ivoire restent réservés à la mariée.",
      "Le marié sera en costume champagne / beige.",
    ],
  },

  /* -------------------------------------------------------------------
     FOIRE AUX QUESTIONS
     ------------------------------------------------------------------- */
  faq: [
    {
      q: "Je viens accompagné(e) : quelle option choisir ?",
      r: "Choisissez l'option « Deux places » dans le formulaire de confirmation. Si vous venez seul(e), choisissez « Une place ».",
    },
    {
      q: "À quelle heure dois-je arriver ?",
      r: "La cérémonie débutera à 14h très précises. Nous vous conseillons d'arriver au moins 20 à 30 minutes en avance pour vous installer sereinement.",
    },
    {
      q: "Puis-je porter du blanc ?",
      r: "Le blanc et l'ivoire sont réservés à la mariée. Privilégiez des tons doux et naturels : beige, champagne, vert sauge, pêche pastel ou teintes neutres.",
    },
    {
      q: "Comment trouver le lieu ?",
      r: "La cérémonie et le vin d'honneur ont lieu au même endroit : O'Jourdain, à Logpom, juste après le Carrefour Market. Le bouton « Ouvrir dans Google Maps » vous y guide.",
    },
    {
      q: "Dois-je imprimer mon invitation ?",
      r: "Non, votre invitation est 100 % numérique : gardez simplement ce lien sur votre téléphone.",
    },
    {
      q: "Comment partager mes photos de la journée ?",
      r: "Rendez-vous dans la rubrique « Album photo » de ce site : un lien vous permettra d'y déposer vos plus beaux clichés.",
    },
  ],

  /* -------------------------------------------------------------------
     LOVE STORY
     ------------------------------------------------------------------- */
  citation: "Deux chemins qui se croisent chaque jour, et un jour, une évidence.",
  histoire: [
    "Tout a commencé au travail. Collègues avant tout, nous nous sommes d'abord croisés entre deux réunions, deux dossiers, deux pauses café.",
    "Au fil des journées, les échanges professionnels ont laissé place aux conversations sincères, aux fous rires partagés et à une complicité que ni l'un ni l'autre n'avait vue venir.",
    "Nous avons appris à nous connaître dans le quotidien, sans artifice : dans les moments de pression comme dans les petites victoires. C'est là, simplement, que l'amitié est devenue amour.",
    "Aujourd'hui, après avoir partagé tant de journées de travail, nous choisissons de partager toute une vie. Et nous serions heureux que vous soyez à nos côtés pour ce nouveau chapitre.",
  ],

  /* -------------------------------------------------------------------
     PHOTOS (à ajouter fin décembre)
     - `collage` : 3 photos pour les polaroïds de l'invitation
     - `couverture` : photo d'en-tête de la page « Les Détails »
     - `enveloppe` : photo qui sort de l'enveloppe de la Love Story
     - `galerie` : photos de la Love Story ({ src, titre, legende })
     Déposez les fichiers dans assets/images/ puis indiquez leur chemin.
     Tant que c'est vide, des illustrations florales s'affichent.
     ------------------------------------------------------------------- */
  photos: {
    collage: [],      // ex. ["assets/images/photo-1.jpg", "assets/images/photo-2.jpg", "assets/images/photo-3.jpg"]
    couverture: "",
    enveloppe: "",
    galerie: [],      // ex. [{ src: "assets/images/photo-1.jpg", titre: "Notre rencontre", legende: "…" }]
  },

  // Lien de partage des photos des invités (dossier Google Drive en
  // « Tous les utilisateurs disposant du lien peuvent modifier »).
  lienPhotos: "",
};
