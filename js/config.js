/* =====================================================================
   Mariage Charlène & Guy — DONNÉES DU SITE
   ---------------------------------------------------------------------
   Tout le contenu modifiable est ici : textes, programme, lieux,
   hôtels, cadeaux, FAQ, photos, numéros de contact, envoi des RSVP.
   Pas besoin de toucher au HTML ni au JS pour mettre à jour le site.
   ===================================================================== */

window.MARIAGE = {
  couple: {
    mariee: "Charlène",
    marie: "Guy",
    initiales: "C&G",
  },

  // Date de référence du compte à rebours (heure du Cameroun, UTC+1)
  compteARebours: "2027-02-04T14:00:00+01:00",
  datesTexte: "4 & 5 février 2027",
  ville: "Melong",
  region: "Littoral, Cameroun",

  // Date limite de confirmation
  rsvpDateLimite: "2027-01-15T23:59:59+01:00",
  rsvpDateLimiteTexte: "15 janvier 2027",

  /* -------------------------------------------------------------------
     CONTACTS
     Numéros au format international, sans espaces ni « + ».
     ------------------------------------------------------------------- */
  contact: {
    whatsapp: "237659358028",            // réception des RSVP et questions
    whatsappAffiche: "+237 659 35 80 28",
    hebergement: "237682337626",         // comité d'accueil / hôtels
    hebergementAffiche: "+237 682 33 76 26",
  },

  /* -------------------------------------------------------------------
     ENVOI DES CONFIRMATIONS (RSVP)
     - Laissez `endpoint` vide : la réponse s'ouvre dans WhatsApp, déjà
       rédigée, et l'invité n'a plus qu'à appuyer sur « Envoyer ».
     - Pour recevoir les réponses dans un Google Sheet, déployez le script
       outils/google-apps-script.gs (voir README.md) et collez son URL ici.
       WhatsApp reste alors proposé en complément après l'envoi.
     ------------------------------------------------------------------- */
  rsvp: {
    endpoint: "",
    placesMax: 2,
  },

  // Musique d'ambiance (facultatif). Ex. : "assets/audio/musique.mp3"
  // Elle démarre à l'ouverture de l'enveloppe. Laissez vide pour désactiver.
  musique: "",

  /* -------------------------------------------------------------------
     PROGRAMME
     `duree` (en minutes) sert seulement pour l'ajout à l'agenda.
     ------------------------------------------------------------------- */
  programme: [
    {
      id: "civil",
      jour: "Jeudi 4 février 2027",
      date: "2027-02-04",
      heure: "14:00",
      duree: 120,
      icone: "ic-rings",
      titre: "Mariage civil",
      lieu: "Hôtel de Ville de Melong (Mairie)",
      adresse: "Centre administratif, Melong",
      repere: "À côté de la Sous-Préfecture de Melong, sur l'axe principal.",
      description:
        "Signature officielle de l'union civile en présence de l'officier d'état civil, des témoins et de nos familles.",
      tenue: "Tenue de ville élégante ou tenue traditionnelle",
      lat: 5.1202,
      lng: 9.9452,
    },
    {
      id: "traditionnel",
      jour: "Jeudi 4 février 2027",
      date: "2027-02-04",
      heure: "17:00",
      duree: 240,
      icone: "ic-drum",
      titre: "Mariage traditionnel & vin d'honneur",
      lieu: "Quartier Fonctionnaire",
      adresse: "Face à l'Hôpital Central, Quartier Fonctionnaire, Melong",
      repere:
        "Juste en face de l'entrée principale de l'hôpital : un chapiteau décoré et nos hôtesses vous accueilleront.",
      description:
        "Célébration des rites ancestraux, bénédiction des aînés, remise de la dot suivie du vin d'honneur festif.",
      tenue: "Tenue traditionnelle africaine",
      lat: 5.1186,
      lng: 9.9437,
    },
    {
      id: "religieux",
      jour: "Vendredi 5 février 2027",
      date: "2027-02-05",
      heure: "15:00",
      duree: 120,
      icone: "ic-church",
      titre: "Bénédiction nuptiale",
      lieu: "Paroisse Saint-Michel de Melong",
      adresse: "Route principale, Melong centre",
      repere:
        "Église en pierre dont le clocher surplombe la ville. Entrée par le grand portail vert. Merci d'être assis à 14h45 : les portes se ferment à 14h55 pour l'entrée de la mariée.",
      description:
        "Échange solennel des consentements et bénédiction devant Dieu et l'assemblée des fidèles.",
      tenue: "Tenue solennelle et élégante (épaules couvertes à l'église)",
      lat: 5.1227,
      lng: 9.9521,
    },
    {
      id: "soiree",
      jour: "Vendredi 5 février 2027",
      date: "2027-02-05",
      heure: "19:00",
      duree: 360,
      icone: "ic-glasses",
      titre: "Grande soirée & banquet nuptial",
      lieu: "Grande salle des fêtes, Hôtel de Ville",
      adresse: "Hôtel de Ville de Melong",
      repere: "Grand parking gardé sur l'esplanade municipale. Arrivée conseillée 20 min avant.",
      description:
        "Dîner, animations musicales, ouverture du bal, gâteau des mariés et fête jusqu'au bout de la nuit.",
      tenue: "Tenue de soirée & gala, dans les couleurs du mariage",
      lat: 5.1202,
      lng: 9.9452,
    },
  ],

  /* -------------------------------------------------------------------
     DRESS CODE
     ------------------------------------------------------------------- */
  dressCode: {
    intro: "Une tenue aux couleurs du mariage est souhaitée. Inspirez-vous librement de cette palette !",
    couleurs: [
      { nom: "Vert émeraude", hex: "#0D4838" },
      { nom: "Blanc pur", hex: "#FFFFFF" },
      { nom: "Saumon", hex: "#F27D68" },
    ],
    conseils: [
      "Tenues traditionnelles africaines (Kabba, Agbada, wax ou soie aux couleurs du mariage) ou tenues de soirée chic.",
      "Jeudi, pour le mariage traditionnel : tenues traditionnelles aux tons saumon et vert émeraude.",
      "Vendredi, pour la soirée : tenue de gala ou cocktail chic, dans le respect de la palette.",
    ],
  },

  /* -------------------------------------------------------------------
     INFOS PRATIQUES
     ------------------------------------------------------------------- */
  acces: [
    {
      depuis: "Depuis Douala",
      duree: "≈ 2h30 – 3h de route",
      detail: "Nationale N5 (Douala – Mbanga – Nkongsamba – Melong), entièrement bitumée.",
    },
    {
      depuis: "Depuis Bafoussam / l'Ouest",
      duree: "≈ 1h15 de route",
      detail: "Descente directe vers Melong par Bafang et la falaise : de magnifiques paysages.",
    },
    {
      depuis: "Depuis Yaoundé",
      duree: "≈ 5h de route",
      detail: "Par Bafia – Bafoussam, ou par Douala puis Nkongsamba.",
    },
  ],

  meteo:
    "En février, c'est la saison sèche à Melong : journées ensoleillées et chaudes (27 – 30 °C), soirées plus fraîches grâce à l'altitude. Prévoyez une petite étole ou une veste légère pour la soirée.",

  hotels: [
    {
      nom: "Hôtel Rond Point Palace",
      categorie: "Hôtel confort · Melong centre",
      distance: "3 min de l'Hôtel de Ville",
      prix: "≈ 12 000 – 35 000 FCFA / nuit",
      note: "Hôtel de référence au cœur de Melong : chambres standard, familiales et suites, Wi-Fi, réception 24h/24.",
      lat: 5.1249,
      lng: 9.9555,
    },
    {
      nom: "Motel de Melong",
      categorie: "Motel · Centre-ville",
      distance: "5 min de l'Hôtel de Ville",
      prix: "Tarif économique",
      note: "Pratique, en plein centre : idéal pour rejoindre rapidement la mairie, le Quartier Fonctionnaire et la paroisse.",
      lat: 5.1214,
      lng: 9.9468,
    },
    {
      nom: "La Villa Luciole",
      categorie: "Écolodge de charme · Manengouba",
      distance: "15 – 20 min de Melong",
      prix: "Vue sur le mont Manengouba",
      note: "Écolodge à 1 400 m d'altitude : boukarous, piscine, restaurant et vue imprenable sur le mont Manengouba.",
      lat: 5.0711,
      lng: 9.886,
    },
    {
      nom: "Hôtel du Moungo",
      categorie: "Ville voisine · Nkongsamba",
      distance: "25 – 30 min par la N5",
      prix: "Alternative à Nkongsamba",
      note: "Établissement historique de Nkongsamba, accès direct par la N5 bitumée.",
      lat: 4.9656,
      lng: 9.9406,
    },
  ],

  nuits: [
    "Jeudi 4 & vendredi 5 février (2 nuits)",
    "Nuit du jeudi 4 février uniquement",
    "Nuit du vendredi 5 février uniquement",
  ],

  /* -------------------------------------------------------------------
     FOIRE AUX QUESTIONS
     ------------------------------------------------------------------- */
  faq: [
    {
      q: "Je viens accompagné(e) : quelle option choisir ?",
      r: "Choisissez l'option « Deux places » dans le formulaire de confirmation. Si vous venez seul(e), choisissez « Une place ». Chaque invitation est valable pour deux personnes au maximum, vous inclus.",
    },
    {
      q: "Dois-je imprimer mon carton d'invitation ?",
      r: "Non ! Votre invitation est 100 % numérique : gardez simplement ce lien sur votre téléphone. Nos hôtesses vérifieront votre nom à l'entrée.",
    },
    {
      q: "Les enfants sont-ils conviés ?",
      r: "Les enfants sont les bienvenus au mariage civil, à la bénédiction nuptiale et au vin d'honneur traditionnel. Pour la soirée du vendredi, le nombre de places assises étant limité, nous privilégions la présence des adultes, sauf mention spéciale sur votre invitation.",
    },
    {
      q: "Y aura-t-il des parkings ?",
      r: "Oui. Un grand parking gardé est disponible sur l'esplanade de l'Hôtel de Ville. Nous vous conseillons d'arriver 20 minutes avant chaque cérémonie.",
    },
    {
      q: "Comment fonctionne la liste de mariage ?",
      r: "Votre présence est notre plus beau cadeau, aucune obligation ! Si vous souhaitez nous gâter, choisissez un cadeau dans la liste : vous pouvez l'offrir entièrement ou y participer avec le montant de votre choix (Mobile Money ou en main propre). Écrivez-nous sur WhatsApp et nous vous expliquerons tout.",
    },
    {
      q: "Qui contacter en cas de question ou d'imprévu le jour J ?",
      r: "Notre équipe d'accueil est joignable sur WhatsApp au +237 659 35 80 28 pour vous guider en direct.",
    },
  ],

  /* -------------------------------------------------------------------
     LOVE STORY
     `histoire` : paragraphes optionnels racontant votre rencontre.
     Laissez le tableau vide pour ne pas afficher ce bloc.
     ------------------------------------------------------------------- */
  citation: "Deux vies, un chemin, une même promesse sous le regard de Dieu et de nos familles.",
  histoire: [],

  galerie: [
    {
      src: "assets/images/galerie/01-ndop-devotion.jpg",
      etiquette: "Série I · Héritage",
      titre: "Complicité en Ndop",
      legende: "Front contre front, unis dans la fierté culturelle et la douceur d'un regard partagé.",
      position: "50% 12%",
    },
    {
      src: "assets/images/galerie/02-ndop-gaze.jpg",
      etiquette: "Série II · Tradition",
      titre: "Noblesse & sérénité",
      legende: "Étoffes royales Ndop, couronne de perles et calme assurance vers demain.",
      position: "50% 12%",
    },
    {
      src: "assets/images/galerie/03-ndop-embrace.jpg",
      etiquette: "Série III · Alliance",
      titre: "L'étreinte royale",
      legende: "Enlacés en tenue traditionnelle, prêts à accueillir nos familles pour le grand jour à Melong.",
      position: "50% 10%",
    },
    {
      src: "assets/images/galerie/04-rose-embrace.jpg",
      etiquette: "Fiançailles · Chapitre I",
      titre: "La rose de la promesse",
      legende: "Une rose rouge et une étreinte apaisée, symbole d'un amour sincère et durable.",
      position: "50% 15%",
    },
    {
      src: "assets/images/galerie/05-rose-closeup.jpg",
      etiquette: "Fiançailles · Chapitre II",
      titre: "Douceur & regard tendre",
      legende: "Un instant de grâce baigné de lumière, porté par la promesse de notre avenir ensemble.",
      position: "50% 18%",
    },
    {
      src: "assets/images/galerie/06-golden-evening.jpg",
      etiquette: "Fiançailles · Chapitre III",
      titre: "Éclats d'or & joie partagée",
      legende: "En blanc et or, célébrant la beauté de notre engagement et l'éclat de la bague.",
      position: "50% 20%",
    },
    {
      src: "assets/images/galerie/07-golden-smile.jpg",
      etiquette: "Fiançailles · Chapitre IV",
      titre: "Sourires de fête",
      legende: "Côte à côte dans la lumière d'une soirée mémorable, le cœur rempli de gratitude.",
      position: "50% 20%",
    },
    {
      src: "assets/images/galerie/08-tender-kiss.jpg",
      etiquette: "Fiançailles · Chapitre V",
      titre: "Doux baiser",
      legende: "Un moment spontané de tendresse et de complicité au naturel.",
      position: "50% 25%",
    },
    {
      src: "assets/images/galerie/09-warm-embrace.jpg",
      etiquette: "Fiançailles · Chapitre VI",
      titre: "Dans tes bras",
      legende: "Mains enlacées et sourires radieux : le bonheur simple d'être ensemble.",
      position: "50% 18%",
    },
  ],

  /* -------------------------------------------------------------------
     LISTE DE MARIAGE
     `valeur` en FCFA (indicative). Mettez 0 pour ne pas l'afficher.
     ------------------------------------------------------------------- */
  cadeaux: [
    { titre: "Réfrigérateur double porte", valeur: 300000, image: "assets/images/cadeaux/01-refrigerateur.jpg",
      description: "Pour garder nos provisions fraîches et accueillir nos familles avec de l'eau glacée et des jus naturels à toute heure." },
    { titre: "Cuisinière à gaz & grand four inox", valeur: 250000, image: "assets/images/cadeaux/03-cuisiniere.jpg",
      description: "L'âme de la cuisine camerounaise : de quoi mijoter ndolé, poulet DG et pâtisseries maison." },
    { titre: "Four micro-ondes avec grill (25 L)", valeur: 60000, image: "assets/images/cadeaux/02-micro-ondes.jpg",
      description: "Pratique au quotidien pour réchauffer les bons petits plats et simplifier les matins pressés." },
    { titre: "Ensemble salle à manger 6 places", valeur: 300000, image: "assets/images/cadeaux/04-salle-a-manger.jpg",
      description: "Une grande table conviviale pour partager nos repas de famille et honorer la visite des aînés et des amis." },
    { titre: "Machine à laver automatique (8 kg)", valeur: 250000, image: "assets/images/cadeaux/05-machine-a-laver.jpg",
      description: "Un précieux gain de temps pour préserver l'éclat de nos tenues traditionnelles et du linge de maison." },
    { titre: "Smart TV 4K (50 pouces)", valeur: 200000, image: "assets/images/cadeaux/06-smart-tv.jpg",
      description: "Pour nos soirées cinéma en amoureux, les grands matchs des Lions Indomptables et les moments en famille." },
    { titre: "Robot mixeur multifonction", valeur: 120000, image: "assets/images/cadeaux/07-robot-mixeur.jpg",
      description: "Indispensable pour écraser condiments, njansang, gingembre, piment et préparer jus de foléré et pâtes à beignets." },
    { titre: "Classeur de rangement & coffre", valeur: 100000, image: "assets/images/cadeaux/08-classeur.jpg",
      description: "Pour garder en sécurité notre acte de mariage, nos titres, passeports et archives de famille." },
    { titre: "Meuble TV bois & LED", valeur: 100000, image: "assets/images/cadeaux/09-meuble-tv.jpg",
      description: "Un meuble élégant en bois chaleureux avec éclairage d'ambiance pour sublimer notre salon." },
    { titre: "Fauteuil de salon en velours", valeur: 135000, image: "assets/images/cadeaux/10-fauteuil.jpg",
      description: "Une pièce maîtresse pour offrir une assise d'honneur à nos invités dans notre salon." },
    { titre: "Range-vaisselle inox 2 niveaux", valeur: 35000, image: "assets/images/cadeaux/11-range-vaisselle.jpg",
      description: "Robuste et antirouille, pour garder assiettes, verres et ustensiles bien rangés près de l'évier." },
    { titre: "Congélateur coffre (200 L)", valeur: 185000, image: "assets/images/cadeaux/12-congelateur.jpg",
      description: "Un pilier de l'hospitalité : idéal pour conserver viandes, poissons et récoltes du village lors des réceptions." },
    { titre: "Climatiseur split inverter (1,5 CV)", valeur: 210000, image: "assets/images/cadeaux/13-climatiseur.jpg",
      description: "Pour des nuits paisibles et une fraîcheur douce et économique tout au long de l'année." },
    { titre: "Friteuse sans huile XXL (10 L)", valeur: 55000, image: "assets/images/cadeaux/14-air-fryer.jpg",
      description: "Pour dorer plantains mûrs, poulet et poissons braisés avec un minimum d'huile et un maximum de saveur." },
    { titre: "Batterie de marmites (10 pièces)", valeur: 45000, image: "assets/images/cadeaux/15-marmites-inox.jpg",
      description: "Des marmites solides de toutes tailles pour les grands plats quand toute la famille nous rend visite." },
    { titre: "Service de table en porcelaine", valeur: 50000, image: "assets/images/cadeaux/16-service-table.jpg",
      description: "Assiettes, plats et tasses pour dresser une table digne des grands jours." },
    { titre: "Matelas orthopédique 2 places & oreillers", valeur: 120000, image: "assets/images/cadeaux/17-matelas-parure.jpg",
      description: "Un matelas haute densité et deux oreillers moelleux pour bénir notre repos." },
    { titre: "Station solaire & onduleur (500 W)", valeur: 180000, image: "assets/images/cadeaux/18-station-solaire.jpg",
      description: "Garder lumière, Wi-Fi, ordinateurs et téléphones alimentés, même en cas de coupure." },
    { titre: "Photo, vidéo & album souvenir", valeur: 250000, image: "assets/images/cadeaux/19-album-photo.jpg",
      description: "Un album et un film pour immortaliser la dot, l'église et la soirée de gala." },
    { titre: "Voyage de noces : Ekom Nkam & Kribi", valeur: 450000, image: "assets/images/cadeaux/20-honeymoon-kribi.jpg",
      description: "Notre escapade d'époux : séjour face à l'océan à Kribi et excursion aux chutes d'Ekom Nkam." },
  ],
};
