/* ==========================================================
   LE DATASHARD — Créateur de personnage (méthode Complete Package)
   ========================================================== */
(function () {
  'use strict';

  /* ------------------------------------------------ Données */
  const STATS = [
    ['INT', 'INT', 'Intelligence'], ['REF', 'REF', 'Réflexes'], ['DEX', 'DEX', 'Dextérité'],
    ['TECH', 'TECH', 'Technique'], ['COOL', 'PRES', 'Présence'], ['WILL', 'VOL', 'Volonté'],
    ['LUCK', 'CHA', 'Chance'], ['MOVE', 'MOUV', 'Mouvement'], ['BODY', 'COR', 'Corps'], ['EMP', 'EMP', 'Empathie'],
  ];
  // Résumés affichés au survol du sigle (étape Caractéristiques)
  const STAT_INFO = {
    INT: "Vivacité d'esprit, mémoire, culture et sens de l'observation. Sert à remarquer, savoir, déduire et enquêter.",
    REF: "Temps de réaction et coordination. Sert à toutes les armes à distance et au pilotage. À 8 ou plus, on peut tenter d'esquiver les balles.",
    DEX: "Agilité, équilibre et adresse du corps. Sert au corps à corps, à l'esquive, à l'athlétisme et à la discrétion.",
    TECH: "Aptitude technique : comprendre une machine, la réparer, la bricoler, la fabriquer ou l'améliorer. Du savoir-faire pratique et manuel, à ne pas confondre avec INT.",
    COOL: "Sang-froid et prestance : garder son calme sous la pression, impressionner, convaincre, intimider. Base de la plupart des compétences sociales.",
    WILL: "Détermination et résistance mentale : tenir face à la douleur, à la peur et à la fatigue. Entre dans le calcul des PV.",
    LUCK: "Une réserve de points à dépenser pendant la séance : chaque point dépensé ajoute +1 à un jet. Elle se recharge entièrement à chaque séance.",
    MOVE: "Vitesse de déplacement : MOUV × 2 mètres par action de mouvement. Compte pour courir, fuir ou se mettre à couvert à temps.",
    BODY: "Carrure, force et robustesse. Fait les PV, sert de seuil pour les jets de sauvegarde contre la mort et augmente les dégâts à mains nues.",
    EMP: "Capacité à comprendre les autres et à créer du lien. L'Humanité vaut EMP × 10 : chaque implant la ronge, et l'EMP baisse avec elle.",
  };

  const STAT_POINTS = 62, STAT_MIN = 2, STAT_MAX = 8;
  const SKILL_POINTS = 86, SKILL_MAX = 6;
  const BUDGET = 2550, FASHION = 800;

  const ROLES = [
    { id: 'rockerboy', name: 'Rockerboy', vf: 'Rockeur', ab: 'Impact charismatique', color: 'var(--magenta)',
      pitch: "Artiste rebelle qui soulève les foules.", stats: ['COOL', 'EMP', 'TECH', 'REF'],
      skills: ['Instrument', 'Persuasion', 'Perception humaine', 'Composition', 'Connaissance de la rue', 'Habillement et style', 'Pistolet', 'Bagarre'] },
    { id: 'solo', name: 'Solo', vf: 'Solo', ab: 'Conscience tactique', color: 'var(--red)',
      pitch: "Professionnel du combat, arme humaine à louer.", stats: ['REF', 'DEX', 'BODY', 'WILL'],
      skills: ['Pistolet', "Armes d'épaule", 'Esquive', 'Bagarre', 'Tir automatique', 'Arme de mêlée', 'Tactique', 'Perception'] },
    { id: 'netrunner', name: 'Netrunner', vf: 'Netrunner', ab: 'Interface', color: 'var(--magenta)',
      pitch: "Pirate qui plonge dans les architectures NET.", stats: ['INT', 'TECH', 'REF', 'WILL'],
      skills: ['Électronique / Sécurité', 'Cryptographie', 'Technique de base', 'Recherche en bibliothèque', 'Discrétion', 'Pistolet', 'Esquive', 'Contrefaçon'] },
    { id: 'tech', name: 'Tech', vf: 'Techie', ab: 'Bricoleur', color: 'var(--cyan)',
      pitch: "Génie qui répare, améliore et invente.", stats: ['TECH', 'INT', 'REF', 'DEX'],
      skills: ['Technique de base', 'Cybertech', 'Électronique / Sécurité', 'Armurerie', 'Terratech', 'Science', "Armes d'épaule", 'Explosifs'] },
    { id: 'medtech', name: 'Medtech', vf: 'Medtech', ab: 'Médecine', color: 'var(--green)',
      pitch: "Médecin de rue qui garde l'équipe en vie.", stats: ['TECH', 'INT', 'COOL', 'REF'],
      skills: ['Assistance médicale (Paramédic)', 'Premiers secours', 'Cybertech', 'Science', 'Perception humaine', 'Pistolet', 'Esquive', 'Déduction'] },
    { id: 'media', name: 'Media', vf: 'Média', ab: 'Crédibilité', color: 'var(--amber)',
      pitch: "Journaliste qui fait éclater la vérité.", stats: ['INT', 'COOL', 'EMP', 'REF'],
      skills: ['Composition', 'Persuasion', 'Recherche en bibliothèque', 'Perception humaine', 'Photos et films', 'Déduction', 'Connaissance de la rue', 'Pistolet'] },
    { id: 'exec', name: 'Exec', vf: 'Corpo', ab: "Travail d'équipe", color: '#9aa8ff',
      pitch: "Cadre qui bâtit son empire avec son équipe.", stats: ['INT', 'COOL', 'EMP', 'WILL'],
      skills: ['Bureaucratie', "Gestion d'affaires", 'Persuasion', 'Corruption', 'Perception humaine', 'Comptabilité', 'Habillement et style', 'Pistolet'] },
    { id: 'lawman', name: 'Lawman', vf: 'Justicier', ab: 'Renforts', color: '#5fa8ff',
      pitch: "Flic, shérif ou chasseur de primes.", stats: ['REF', 'COOL', 'WILL', 'BODY'],
      skills: ["Armes d'épaule", 'Pistolet', 'Interrogatoire', 'Criminologie', 'Pistage', 'Conduite de véhicule terrestre', 'Esquive', 'Déduction'] },
    { id: 'fixer', name: 'Fixer', vf: 'Fixer', ab: 'Intermédiaire', color: 'var(--cyan)',
      pitch: "Négociant qui connaît tout le monde.", stats: ['COOL', 'INT', 'EMP', 'REF'],
      skills: ['Négoce', 'Connaissance de la rue', 'Persuasion', 'Corruption', 'Perception humaine', "Gestion d'affaires", 'Pistolet', 'Esquive'] },
    { id: 'nomad', name: 'Nomad', vf: 'Nomade', ab: 'Moto', color: 'var(--amber)',
      pitch: "Membre d'un clan itinérant, as du volant.", stats: ['REF', 'DEX', 'TECH', 'BODY'],
      skills: ['Conduite de véhicule terrestre', 'Terratech', 'Survie en milieu hostile', "Armes d'épaule", 'Bagarre', 'Pistage', 'Esquive', 'Pilotage de véhicule aérien'] },
  ];

  // [catégorie, nom, caractéristique, base, ×2]
  const SKILLS = [
    ['Vigilance', 'Concentration', 'WILL', 1, 0], ['Vigilance', "Dissimulation / Révélation d'objet", 'INT', 0, 0],
    ['Vigilance', 'Lecture sur les lèvres', 'INT', 0, 0], ['Vigilance', 'Perception', 'INT', 1, 0], ['Vigilance', 'Pistage', 'INT', 0, 0],
    ['Corps', 'Athlétisme', 'DEX', 1, 0], ['Corps', 'Contorsion', 'DEX', 0, 0], ['Corps', 'Danse', 'DEX', 0, 0],
    ['Corps', 'Endurance', 'WILL', 0, 0], ['Corps', 'Résistance torture / drogues', 'WILL', 0, 0], ['Corps', 'Discrétion', 'DEX', 1, 0],
    ['Pilotage', 'Conduite de véhicule terrestre', 'REF', 0, 0], ['Pilotage', 'Pilotage de véhicule aérien', 'REF', 0, 1],
    ['Pilotage', 'Pilotage de véhicule marin', 'REF', 0, 0], ['Pilotage', 'Équitation', 'REF', 0, 0],
    ['Éducation', 'Comptabilité', 'INT', 0, 0], ['Éducation', 'Dressage', 'INT', 0, 0], ['Éducation', 'Bureaucratie', 'INT', 0, 0],
    ['Éducation', "Gestion d'affaires", 'INT', 0, 0], ['Éducation', 'Composition', 'INT', 0, 0], ['Éducation', 'Criminologie', 'INT', 0, 0],
    ['Éducation', 'Cryptographie', 'INT', 0, 0], ['Éducation', 'Déduction', 'INT', 0, 0], ['Éducation', 'Éducation', 'INT', 1, 0],
    ['Éducation', 'Jeux de hasard', 'INT', 0, 0], ['Éducation', 'Langue (argot de la rue)', 'INT', 1, 0],
    ['Éducation', 'Recherche en bibliothèque', 'INT', 0, 0], ['Éducation', 'Guide local (votre quartier)', 'INT', 1, 0],
    ['Éducation', 'Science', 'INT', 0, 0], ['Éducation', 'Tactique', 'INT', 0, 0], ['Éducation', 'Survie en milieu hostile', 'INT', 0, 0],
    ['Combat', 'Bagarre', 'DEX', 1, 0], ['Combat', 'Esquive', 'DEX', 1, 0], ['Combat', 'Arts martiaux', 'DEX', 0, 1], ['Combat', 'Arme de mêlée', 'DEX', 0, 0],
    ['Spectacle', "Jeu d'acteur", 'COOL', 0, 0], ['Spectacle', 'Instrument', 'TECH', 0, 0],
    ['Distance', "Tir à l'arc", 'REF', 0, 0], ['Distance', 'Tir automatique', 'REF', 0, 1], ['Distance', 'Pistolet', 'REF', 0, 0],
    ['Distance', 'Armes lourdes', 'REF', 0, 1], ['Distance', "Armes d'épaule", 'REF', 0, 0],
    ['Social', 'Corruption', 'COOL', 0, 0], ['Social', 'Conversation', 'EMP', 1, 0], ['Social', 'Perception humaine', 'EMP', 1, 0],
    ['Social', 'Interrogatoire', 'COOL', 0, 0], ['Social', 'Persuasion', 'COOL', 1, 0], ['Social', 'Look', 'COOL', 0, 0],
    ['Social', 'Connaissance de la rue', 'COOL', 0, 0], ['Social', 'Négoce', 'COOL', 0, 0], ['Social', 'Habillement et style', 'COOL', 0, 0],
    ['Technique', 'Aérotech', 'TECH', 0, 0], ['Technique', 'Technique de base', 'TECH', 0, 0], ['Technique', 'Cybertech', 'TECH', 0, 0],
    ['Technique', 'Explosifs', 'TECH', 0, 1], ['Technique', 'Électronique / Sécurité', 'TECH', 0, 1], ['Technique', 'Premiers secours', 'TECH', 1, 0],
    ['Technique', 'Contrefaçon', 'TECH', 0, 0], ['Technique', 'Terratech', 'TECH', 0, 0], ['Technique', 'Arts plastiques', 'TECH', 0, 0],
    ['Technique', 'Assistance médicale (Paramédic)', 'TECH', 0, 1], ['Technique', 'Photos et films', 'TECH', 0, 0],
    ['Technique', 'Crochetage', 'TECH', 0, 0], ['Technique', 'Pickpocket', 'TECH', 0, 0], ['Technique', 'Maritech', 'TECH', 0, 0],
    ['Technique', 'Armurerie', 'TECH', 0, 0],
  ];
  // Résumés affichés au survol du nom d'une compétence (étape Compétences)
  const SKILL_INFO = {
    // Vigilance
    'Concentration': "Garder sa concentration malgré le bruit, la douleur ou la pression, et se souvenir avec précision de ce qu'on a vu ou entendu.",
    "Dissimulation / Révélation d'objet": "Cacher une arme ou un objet sur soi ou dans une pièce, et à l'inverse trouver ce que d'autres ont caché (fouille, contrôle).",
    'Lecture sur les lèvres': "Comprendre ce que dit quelqu'un à distance ou dans le vacarme, rien qu'en observant ses lèvres.",
    'Perception': "Repérer ce qui est caché ou discret : embuscade, indice, piège, détail qui cloche. L'une des compétences les plus utilisées.",
    'Pistage': "Suivre une piste : traces, indices laissés en route, trajet d'une personne en ville comme dans la nature.",
    // Corps
    'Athlétisme': "Courir, sauter, grimper, nager et lancer. Sert aussi pour les armes de jet (grenades, couteaux lancés).",
    'Contorsion': "Se glisser dans un passage étroit, se défaire de liens ou de menottes, se tordre dans des positions impossibles.",
    'Danse': "Danser avec talent, en club comme sur scène. Utile pour se fondre dans une foule ou briller en soirée.",
    'Endurance': "Tenir dans la durée face à la fatigue, la faim, la soif, le froid ou la chaleur.",
    'Résistance torture / drogues': "Résister à l'interrogatoire, à la douleur infligée, aux drogues, aux poisons et aux sérums de vérité.",
    'Discrétion': "Se déplacer sans être vu ni entendu, se cacher, filer quelqu'un sans se faire repérer.",
    // Pilotage
    'Conduite de véhicule terrestre': "Conduire voitures, motos et camions, y compris en poursuite ou sous le feu.",
    'Pilotage de véhicule aérien': "Piloter AV, hélicoptères, avions et drones volants. Compétence coûteuse (×2).",
    'Pilotage de véhicule marin': "Piloter bateaux, hors-bords, jet-skis et autres engins nautiques.",
    'Équitation': "Monter et diriger un animal (cheval, etc.). Rare en ville, mais utile hors de Night City.",
    // Éducation
    'Comptabilité': "Tenir des comptes, équilibrer un budget, repérer une fraude ou de l'argent blanchi dans des livres comptables.",
    'Dressage': "Dresser, calmer et diriger des animaux, cyberpets compris.",
    'Bureaucratie': "Naviguer dans l'administration : obtenir un document, trouver le bon interlocuteur, contourner la paperasse.",
    "Gestion d'affaires": "Connaître le monde de l'entreprise : diriger une affaire, lire un contrat, comprendre le fonctionnement d'une corpo.",
    'Composition': "Écrire des chansons, des articles, des discours ou des histoires qui touchent leur public.",
    'Criminologie': "Connaître les méthodes de police et la criminalistique : consulter les fichiers, analyser une scène de crime.",
    'Cryptographie': "Chiffrer et déchiffrer des messages et des codes.",
    'Déduction': "Relier les indices pour en tirer une conclusion que les autres n'ont pas vue.",
    'Éducation': "Culture générale et niveau d'instruction : lire, écrire, compter, connaître le monde.",
    'Jeux de hasard': "Connaître les jeux, calculer ses chances, repérer un tricheur… ou tricher soi-même.",
    'Langue (argot de la rue)': "La langue de base de la rue à Night City. Chaque autre langue apprise est une compétence Langue distincte.",
    'Recherche en bibliothèque': "Trouver une information dans les bases de données, archives et réseaux publics.",
    'Guide local (votre quartier)': "Connaître un quartier sur le bout des doigts : rues, raccourcis, commerces, qui est qui.",
    'Science': "Connaissances dans un domaine scientifique précis (chimie, biologie, physique…), à choisir à l'achat.",
    'Tactique': "Lire un champ de bataille, organiser une équipe, prévoir les mouvements adverses.",
    'Survie en milieu hostile': "Survivre hors des villes : trouver de l'eau et de quoi manger, s'abriter, s'orienter dans les Badlands.",
    // Combat
    'Bagarre': "Se battre à mains nues. Les dégâts dépendent du CORPS.",
    'Esquive': "Éviter les attaques de mêlée. Avec RÉF 8 ou plus, permet aussi d'esquiver les tirs.",
    'Arts martiaux': "Combat à mains nues codifié, avec des techniques spéciales selon le style choisi. Compétence coûteuse (×2).",
    'Arme de mêlée': "Se battre avec couteaux, épées, battes, haches et autres armes de corps à corps.",
    // Spectacle
    "Jeu d'acteur": "Jouer un rôle, prendre une fausse identité, mentir avec aplomb. Indispensable pour se faire passer pour quelqu'un d'autre.",
    'Instrument': "Jouer d'un instrument de musique (à choisir). La base du Rockeur.",
    // Distance
    "Tir à l'arc": "Tirer à l'arc et à l'arbalète.",
    'Tir automatique': "Tirer en rafale ou en arrosage avec mitraillettes et fusils d'assaut. Compétence coûteuse (×2).",
    'Pistolet': "Tirer au pistolet, du petit calibre au très gros calibre.",
    'Armes lourdes': "Utiliser lance-grenades, lance-roquettes et autres armes lourdes. Compétence coûteuse (×2).",
    "Armes d'épaule": "Tirer avec fusils, fusils de précision et fusils à pompe (en tir simple).",
    // Social
    'Corruption': "Savoir qui acheter, combien proposer et comment glisser le pot-de-vin sans vexer ni se faire prendre.",
    'Conversation': "Faire parler les gens sans qu'ils s'en rendent compte, en bavardant tranquillement.",
    'Perception humaine': "Lire les émotions et repérer les mensonges, les intentions cachées et les sous-entendus.",
    'Interrogatoire': "Arracher des informations à quelqu'un qui ne veut pas parler, par la pression ou l'intimidation.",
    'Persuasion': "Convaincre, négocier, rallier les gens à sa cause par la parole.",
    'Look': "Soin de son apparence : coiffure, maquillage, présentation. Fait bonne impression au premier regard.",
    'Connaissance de la rue': "Savoir comment marche la rue : trouver un dealer, un receleur, une arme ou un contact, et éviter les mauvais coins.",
    'Négoce': "Acheter, vendre, marchander et estimer la valeur d'une marchandise.",
    'Habillement et style': "S'habiller juste et avec style selon l'occasion. Compte beaucoup à Night City, où l'apparence fait le statut.",
    // Technique
    'Aérotech': "Réparer et entretenir les véhicules aériens : AV, hélicoptères, avions.",
    'Technique de base': "Réparations de tous les jours : électricité, mécanique simple, appareils courants.",
    'Cybertech': "Entretenir, réparer et améliorer le cyberware. Ne remplace pas la chirurgie pour poser un implant.",
    'Explosifs': "Poser, fabriquer et désamorcer des explosifs. Compétence coûteuse (×2).",
    'Électronique / Sécurité': "Électronique avancée et sécurité : pirater une serrure électronique, une caméra, une alarme. Compétence coûteuse (×2).",
    'Premiers secours': "Soigner les blessures légères et stabiliser un blessé grave en attendant mieux.",
    'Contrefaçon': "Fabriquer faux papiers, fausses identités et faux documents, et repérer ceux des autres.",
    'Terratech': "Réparer et entretenir les véhicules terrestres : voitures, motos, camions.",
    'Arts plastiques': "Peindre, dessiner, sculpter. Pour l'art, les portraits-robots ou les tags.",
    'Assistance médicale (Paramédic)': "Soins avancés : traiter les blessures graves et soigner un personnage mourant. Compétence coûteuse (×2).",
    'Photos et films': "Photographier et filmer avec talent, pour l'art, les médias ou la preuve.",
    'Crochetage': "Ouvrir les serrures mécaniques sans la clé.",
    'Pickpocket': "Voler dans les poches sans se faire repérer, ou y glisser discrètement quelque chose.",
    'Maritech': "Réparer et entretenir les véhicules marins.",
    'Armurerie': "Réparer, entretenir et améliorer les armes.",
  };

  const SK = Object.fromEntries(SKILLS.map(s => [s[1], { cat: s[0], stat: s[2], base: !!s[3], x2: !!s[4] }]));

  // Infobulle d'une compétence : résumé + caractéristique + coût + rôles qui la suggèrent
  const skillTip = (c, n, stat, b, x2, id) => {
    const [, vf, full] = STATS.find(s => s[0] === stat);
    const ro = ROLES.filter(r => r.skills.includes(n)).map(r => r.name);
    const notes = [b && 'compétence de base (niveau 2 minimum)', x2 && 'coûte double (×2)'].filter(Boolean);
    return `<div class="cc-tip" id="${id}" role="tooltip">
      <p class="cc-tip-h">${esc(n)} · ${esc(c)}</p>
      <p>${esc(SKILL_INFO[n] || '')}</p>
      <p class="cc-tip-l"><b>Caractéristique</b>${vf} (${full})${notes.length ? ' · ' + notes.join(' · ') : ''}</p>
      ${ro.length ? `<p class="cc-tip-l"><b>Rôles clés</b>${ro.join(', ')}</p>` : ''}
    </div>`;
  };

  // Infobulle d'une caractéristique : résumé + compétences liées + rôles qui la privilégient
  const statTip = (k, vf, full) => {
    const sk = SKILLS.filter(s => s[2] === k).map(s => s[1]);
    const ro = ROLES.filter(r => r.stats.includes(k)).map(r => r.name);
    return `<div class="cc-tip" id="tip-${k}" role="tooltip">
      <p class="cc-tip-h">${vf} · ${full}</p>
      <p>${STAT_INFO[k]}</p>
      <p class="cc-tip-l"><b>Compétences</b>${sk.length ? sk.join(', ') : 'aucune, elle agit directement'}</p>
      ${ro.length ? `<p class="cc-tip-l"><b>Rôles clés</b>${ro.join(', ')}</p>` : ''}
    </div>`;
  };

  // Suggestions de Lifepath (idées libres, à réécrire à volonté)
  const LIFEPATH = [
    ['origine', 'Origines culturelles', ['Nord-américaine', 'Sud-américaine', 'Centre-américaine', 'Europe de l\'Ouest', 'Europe de l\'Est', 'Moyen-Orient / Afrique du Nord', 'Afrique subsaharienne', 'Asie du Sud', 'Asie du Sud-Est', 'Asie de l\'Est', 'Océanie / îles du Pacifique']],
    ['personnalite', 'Personnalité', ['Timide et secret·e', 'Rebelle, antisystème', 'Arrogant·e et distant·e', 'Lunatique, imprévisible', 'Ordonné·e et sérieux·se', 'Bavard·e et sociable', 'Calculateur·rice', 'Rêveur·se idéaliste', 'Bagarreur·se, à cran', 'Pince-sans-rire']],
    ['look', 'Style vestimentaire', ['Corpo impeccable', 'Cuir et chrome de motard', 'Mode urbaine décontractée', 'Tenue de combat militaire', 'Haute couture néon', 'Fripes de récup', 'Gothique', 'Années 80 rétro', 'Techwear fonctionnel', 'Bohème']],
    ['signe', 'Signe distinctif', ['Tatouages lumineux', 'Cicatrice bien visible', 'Lunettes miroir en permanence', 'Bijoux voyants', 'Cyberbras apparent', 'Coiffure impossible', 'Odeur de tabac', 'Toujours un chewing-gum', 'Voix très grave', 'Rire inoubliable']],
    ['valeur', 'Ce qui compte le plus', ['L\'argent', 'L\'honneur', 'La parole donnée', 'La famille', 'La connaissance', 'La liberté', 'Le pouvoir', 'L\'amitié', 'La vengeance', 'La célébrité']],
    ['gens', 'Ce que je pense des gens', ['Chacun peut être sauvé', 'Personne n\'est fiable', 'Ce sont des outils', 'Ils méritent mieux que ce monde', 'Je préfère les machines', 'Ça dépend de leur prix', 'Les faibles doivent être protégés', 'Que le meilleur gagne']],
    ['personne', 'La personne la plus chère', ['Un parent', 'Un frère ou une sœur', 'Un ancien amour', 'Un mentor', 'Un ami d\'enfance', 'Personne', 'Une idole inaccessible', 'Un enfant que je protège']],
    ['objet', "L'objet le plus précieux", ['Une arme héritée', 'Une photo abîmée', 'Une puce de mémoire', 'Un bijou de famille', 'Un instrument de musique', 'Un véhicule', 'Une veste fétiche', 'Un vieux livre papier']],
    ['famille', 'Milieu familial', ['Famille corpo aisée', 'Famille corpo déchue', 'Clan nomade', 'Gang de rue', 'Famille de flics', 'Commerçants de quartier', 'Enfant des rues, sans famille', 'Artistes bohèmes', 'Ouvriers de la reconstruction', 'Réfugiés de guerre']],
    ['enfance', "Environnement d'enfance", ['Une tour corpo', 'Un camp nomade', 'Une Combat Zone', 'Un quartier en reconstruction', 'Les Badlands', 'Une petite ville hors de Night City', 'Une mégatour surpeuplée', 'Les égouts et les ruines']],
    ['crise', 'Crise familiale', ['Ruinés par une corpo', 'Tués dans une guerre de gangs', 'Disparus sans laisser de trace', 'Emprisonnés', 'Dispersés par la guerre', 'Victimes de la cyberpsychose d\'un proche', 'Endettés auprès de la mafia', 'Aucune : ils vont bien… pour l\'instant']],
    ['objectif', 'Objectif de vie', ['Me venger', 'Devenir une légende de la rue', 'Faire tomber une corpo', 'Mettre ma famille à l\'abri', 'Devenir riche', 'Découvrir la vérité sur mon passé', 'Quitter Night City', 'Protéger mon quartier']],
    ['amis', 'Amis', []],
    ['ennemis', 'Ennemis', []],
    ['amour', 'Amours tragiques', []],
  ];

  const PRESETS = [
    ['Pistolet moyen', 'Arme', 50, 0], ['Pistolet lourd', 'Arme', 100, 0], ['Pistolet très lourd', 'Arme', 100, 0],
    ['Pistolet-mitrailleur', 'Arme', 100, 0], ['Fusil à pompe', 'Arme', 500, 0], ['Fusil d\'assaut', 'Arme', 500, 0],
    ['Fusil de précision', 'Arme', 500, 0], ['Arc', 'Arme', 100, 0], ['Arme de mêlée légère', 'Arme', 50, 0],
    ['Arme de mêlée lourde', 'Arme', 100, 0], ['Munitions de base (×50)', 'Arme', 50, 0],
    ['Cuir (tête + corps)', 'Armure', 40, 0], ['Kevlar (tête + corps)', 'Armure', 100, 0], ['Armorjack léger (tête + corps)', 'Armure', 200, 0],
    ['Agent', 'Matériel', 100, 0], ['Kit de premiers secours', 'Matériel', 50, 0], ['Trousse à outils', 'Matériel', 100, 0],
    ['Cyberdeck', 'Matériel', 500, 0], ['Lunettes de virtualité', 'Matériel', 100, 0],
    ['Tatouage lumineux', 'Mode', 100, 0], ['Veste', 'Mode', 50, 0], ['Haut', 'Mode', 50, 0], ['Bas', 'Mode', 50, 0], ['Chaussures', 'Mode', 50, 0],
  ];


  /* ------------------------------------------------ Catalogue cyberware (valeurs indicatives, modifiables) */
  // id, nom, famille, lieu de pose, prix, perte fixe, dés, zone, options : {base:{slots,max}} ou {req, size}
  const FAMS = ['Fashionware', 'Neuralware', 'Cyberoptique', 'Cyberaudio', 'Interne', 'Externe', 'Membres', 'Borgware'];
  const CY = [
    ['biomon', 'Biomoniteur', 'Fashionware', 'Boutique', 100, 0, '', 'skin', "Pouls, tension et glycémie affichés sur la peau ou l'Agent."],
    ['chemskin', 'Chemskin', 'Fashionware', 'Boutique', 100, 0, '', 'skin', 'Peau teintée : couleurs, motifs, dégradés.'],
    ['empthread', 'EMP Threading', 'Fashionware', 'Boutique', 10, 0, '', 'skin', 'Fils argentés décoratifs sous la peau.'],
    ['lighttat', 'Tatouage lumineux', 'Fashionware', 'Boutique', 100, 0, '', 'skin', 'Tatouage animé et lumineux.'],
    ['shift', 'Shift Tacts', 'Fashionware', 'Boutique', 100, 0, '', 'eyes', 'Lentilles qui changent la couleur des yeux.'],
    ['skinwatch', 'Skinwatch', 'Fashionware', 'Boutique', 100, 0, '', 'skin', "Montre affichée sous la peau du poignet."],
    ['techhair', 'Techhair', 'Fashionware', 'Boutique', 100, 0, '', 'head', 'Cheveux lumineux qui changent de couleur.'],

    ['neural', 'Neural link', 'Neuralware', 'Clinique', 500, 7, '2d6', 'head', "Le support de tout le neuralware. Indispensable aux Netrunners.", { base: { slots: 5, max: 1 } }],
    ['plugs', "Prises d'interface", 'Neuralware', 'Clinique', 500, 7, '2d6', 'head', 'Se brancher à un cyberdeck, une arme intelligente ou un véhicule.', { req: 'neural' }],
    ['chipsock', 'Prise de chipware', 'Neuralware', 'Clinique', 500, 7, '2d6', 'head', 'Accueille une puce de compétence ou un éditeur de douleur.', { req: 'neural' }],
    ['bdrec', 'Enregistreur de braindance', 'Neuralware', 'Clinique', 500, 7, '2d6', 'head', 'Enregistre vos expériences en braindance.', { req: 'neural' }],
    ['kerenz', 'Kerenzikov', 'Neuralware', 'Clinique', 500, 14, '4d6', 'head', "Booster de réflexes : bonus à l'initiative.", { req: 'neural' }],
    ['sande', 'Sandevistan', 'Neuralware', 'Clinique', 500, 7, '2d6', 'head', "Accélérateur activable : gros bonus d'initiative pour un temps.", { req: 'neural' }],

    ['eye', 'Cyberœil', 'Cyberoptique', 'Clinique', 100, 7, '2d6', 'eyes', 'Remplace un œil. Trois emplacements d\'options par œil.', { base: { slots: 3, max: 2 } }],
    ['antidaz', 'Anti-éblouissement', 'Cyberoptique', 'Clinique', 100, 3, '1d6', 'eyes', 'Protège des flashs et lumières vives.', { req: 'eye' }],
    ['lowlight', 'Vision nocturne / IR / UV', 'Cyberoptique', 'Clinique', 500, 3, '1d6', 'eyes', 'Voir dans le noir et à travers la fumée.', { req: 'eye' }],
    ['scope', 'Lunette de visée', 'Cyberoptique', 'Clinique', 500, 3, '1d6', 'eyes', 'Aide au tir visé.', { req: 'eye' }],
    ['tele', 'Téléoptique', 'Cyberoptique', 'Clinique', 500, 3, '1d6', 'eyes', 'Zoom longue distance.', { req: 'eye' }],
    ['cam', 'Caméra photo / vidéo', 'Cyberoptique', 'Clinique', 500, 3, '1d6', 'eyes', 'Enregistre tout ce que vous voyez.', { req: 'eye' }],
    ['imgenh', "Amélioration d'image", 'Cyberoptique', 'Clinique', 500, 3, '1d6', 'eyes', 'Bonus aux tests de perception visuelle.', { req: 'eye' }],
    ['raddet', 'Détecteur de radiations', 'Cyberoptique', 'Clinique', 1000, 3, '1d6', 'eyes', 'Signale les zones irradiées.', { req: 'eye' }],

    ['audio', 'Kit cyberaudio', 'Cyberaudio', 'Clinique', 500, 7, '2d6', 'ears', "Le support des options auditives. Trois emplacements.", { base: { slots: 3, max: 1 } }],
    ['agentint', 'Agent interne', 'Cyberaudio', 'Clinique', 100, 3, '1d6', 'ears', 'Un Agent dans la tête, commandé à la voix.', { req: 'audio' }],
    ['amphear', 'Audition amplifiée', 'Cyberaudio', 'Clinique', 100, 3, '1d6', 'ears', 'Bonus pour entendre ce qui se dit.', { req: 'audio' }],
    ['audrec', 'Enregistreur audio', 'Cyberaudio', 'Clinique', 100, 3, '1d6', 'ears', 'Enregistre tout ce que vous entendez.', { req: 'audio' }],
    ['bugdet', 'Détecteur de micros', 'Cyberaudio', 'Clinique', 100, 3, '1d6', 'ears', 'Repère les micros espions à proximité.', { req: 'audio' }],
    ['radio', 'Scanner radio', 'Cyberaudio', 'Clinique', 500, 3, '1d6', 'ears', 'Capte les fréquences radio.', { req: 'audio' }],
    ['stress', 'Analyseur de stress vocal', 'Cyberaudio', 'Clinique', 500, 3, '1d6', 'ears', 'Détecte le mensonge dans la voix.', { req: 'audio' }],
    ['tracer', 'Traceur de signal', 'Cyberaudio', 'Clinique', 500, 3, '1d6', 'ears', 'Suit une balise à distance.', { req: 'audio' }],

    ['contra', 'Implant contraceptif', 'Interne', 'Boutique', 10, 0, '', 'torso', 'Contraception de longue durée.'],
    ['nasal', 'Filtres nasaux', 'Interne', 'Clinique', 100, 3, '1d6', 'torso', 'Protègent des gaz et des fumées toxiques.'],
    ['toxin', 'Liants de toxines', 'Interne', 'Clinique', 100, 7, '2d6', 'torso', 'Bonus contre les poisons et drogues.'],
    ['antibod', 'Anticorps renforcés', 'Interne', 'Clinique', 500, 7, '2d6', 'torso', 'Guérison plus rapide.'],
    ['vamp', 'Vampyres', 'Interne', 'Clinique', 500, 14, '4d6', 'torso', 'Crocs implantés, chargeables en poison.'],
    ['gills', 'Branchies', 'Interne', 'Hôpital', 1000, 7, '2d6', 'torso', "Respirer sous l'eau."],
    ['air', "Réserve d'air autonome", 'Interne', 'Hôpital', 1000, 7, '2d6', 'torso', "Quelques minutes d'air en toutes circonstances."],
    ['musbone', 'Muscles et os renforcés', 'Interne', 'Hôpital', 1000, 14, '4d6', 'torso', 'Augmente le BODY.'],

    ['pocket', 'Poche sous-cutanée', 'Externe', 'Clinique', 100, 3, '1d6', 'skin', 'Cachette sous la peau pour un petit objet.'],
    ['skinweave', 'Peau tissée', 'Externe', 'Clinique', 500, 7, '2d6', 'skin', 'Armure légère sous la peau, sur tout le corps.'],
    ['holster', 'Étui dissimulé', 'Externe', 'Hôpital', 500, 7, '2d6', 'skin', 'Une arme de poing cachée dans le corps.'],
    ['subarmor', 'Armure sous-cutanée', 'Externe', 'Hôpital', 1000, 14, '4d6', 'skin', 'Plaques de protection sous la peau du torse.'],

    ['arm', 'Cyberbras', 'Membres', 'Hôpital', 500, 7, '2d6', 'arms', 'Remplace un bras. Quatre emplacements d\'options.', { base: { slots: 4, max: 2 } }],
    ['leg', 'Cyberjambe', 'Membres', 'Hôpital', 100, 3, '1d6', 'legs', 'Remplace une jambe. Trois emplacements d\'options.', { base: { slots: 3, max: 2 } }],
    ['knucks', 'Big Knucks', 'Membres', 'Clinique', 100, 3, '1d6', 'arms', 'Poings renforcés : frappes plus lourdes.', { req: 'arm' }],
    ['scratch', 'Scratchers', 'Membres', 'Clinique', 100, 3, '1d6', 'arms', 'Griffes courtes au bout des doigts.', { req: 'arm' }],
    ['rippers', 'Rippers', 'Membres', 'Clinique', 500, 3, '1d6', 'arms', 'Griffes rétractables tranchantes.', { req: 'arm' }],
    ['wolvers', 'Wolvers', 'Membres', 'Clinique', 500, 3, '1d6', 'arms', 'Longues lames qui sortent des phalanges.', { req: 'arm' }],
    ['popup', 'Arme escamotable', 'Membres', 'Clinique', 500, 7, '2d6', 'arms', "Une arme cachée dans l'avant-bras (2 emplacements).", { req: 'arm', size: 2 }],
    ['grapple', 'Main-grappin', 'Membres', 'Clinique', 100, 3, '1d6', 'arms', 'Grappin à câble tiré depuis la main.', { req: 'arm' }],
    ['toolhand', 'Main-outil', 'Membres', 'Clinique', 100, 3, '1d6', 'arms', 'Outils intégrés aux doigts : parfait pour un Tech.', { req: 'arm' }],
    ['jump', 'Propulseurs de saut', 'Membres', 'Clinique', 500, 3, '1d6', 'legs', 'Sauts bien plus hauts et plus longs.', { req: 'leg' }],
    ['talon', 'Pieds-griffes', 'Membres', 'Clinique', 100, 3, '1d6', 'legs', 'Griffes aux pieds pour grimper ou frapper.', { req: 'leg' }],
    ['skatefeet', 'Pieds-patins', 'Membres', 'Clinique', 500, 3, '1d6', 'legs', 'Rollers intégrés aux pieds.', { req: 'leg' }],

    ['multiopt', 'Support multi-optique', 'Borgware', 'Hôpital', 1000, 7, '2d6', 'back', 'Plusieurs cyberyeux en un seul support.'],
    ['shoulder', "Support d'épaule (bras supp.)", 'Borgware', 'Hôpital', 1000, 14, '4d6', 'back', 'Une paire de bras en plus.'],
    ['sensor', 'Réseau de capteurs', 'Borgware', 'Hôpital', 1000, 14, '4d6', 'back', 'Capteurs implantés sur tout le corps.'],
    ['frameS', 'Exosquelette implanté Sigma', 'Borgware', 'Hôpital', 1000, 14, '4d6', 'back', 'Squelette renforcé : BODY augmenté.'],
    ['frameB', 'Exosquelette implanté Beta', 'Borgware', 'Hôpital', 5000, 14, '4d6', 'back', 'La version lourde : BODY encore plus élevé.'],
  ].map(([id, n, fam, loc, price, hl, dice, zone, desc, o = {}]) => ({ id, n, fam, loc, price, hl, dice, zone, desc, ...o }));
  const CYB = Object.fromEntries(CY.map(c => [c.id, c]));
  const KITS = {
    rockerboy: ['techhair', 'lighttat', 'chemskin'], solo: ['neural', 'kerenz', 'eye', 'scope'],
    netrunner: ['neural', 'plugs'], tech: ['arm', 'toolhand'], medtech: ['biomon', 'nasal', 'toxin'],
    media: ['eye', 'cam', 'audio', 'audrec'], exec: ['biomon', 'audio', 'agentint'], lawman: ['eye', 'lowlight', 'audio', 'radio'],
    fixer: ['audio', 'agentint', 'stress'], nomad: ['neural', 'plugs', 'audio', 'radio'],
  };
  const rollDice = d => { const m = /(\d+)d(\d+)/.exec(d || ''); if (!m) return 0; let t = 0; for (let i = 0; i < +m[1]; i++) t += 1 + Math.floor(Math.random() * +m[2]); return t; };

  const NAMES1 = ['Neon', 'Static', 'Ghost', 'Razor', 'Chrome', 'Vex', 'Echo', 'Blitz', 'Jinx', 'Rook', 'Nova', 'Cipher', 'Hex', 'Saint', 'Rust', 'Kitsune', 'Volt', 'Sable'];
  const NAMES2 = ['', 'Kid', 'Queen', 'Jack', 'Wire', 'Fang', 'Doll', 'Dog', 'Zero', '-9', 'Byte', 'Heart'];

  /* ------------------------------------------------ État */
  const KEY = 'datashard-createur-v1';
  const blank = () => ({
    handle: '', name: '', pronoms: '', role: null,
    stats: Object.fromEntries(STATS.map(s => [s[0], 6])),
    skills: Object.fromEntries(SKILLS.map(s => [s[1], s[3] ? 2 : 0])),
    life: {}, gear: [], notes: '', hlMode: 'fixe',
  });
  let st = blank();
  try { const saved = JSON.parse(localStorage.getItem(KEY) || 'null'); if (saved && saved.stats) st = Object.assign(blank(), saved); } catch (e) {}
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} };

  /* ------------------------------------------------ Calculs */
  const sum = o => Object.values(o).reduce((a, b) => a + b, 0);
  const statSpent = () => sum(st.stats);
  const skillCost = (n, lvl) => lvl * (SK[n].x2 ? 2 : 1);
  const skillSpent = () => Object.entries(st.skills).reduce((a, [n, l]) => a + skillCost(n, l), 0);
  const money = cat => st.gear.filter(g => (cat === 'Mode') === (g.cat === 'Mode')).reduce((a, g) => a + (+g.price || 0), 0);
  const humanityLoss = () => st.gear.reduce((a, g) => a + (+g.hl || 0), 0);
  function derived() {
    const s = st.stats;
    const hp = 10 + 5 * Math.ceil((s.BODY + s.WILL) / 2);
    const hum = Math.max(0, s.EMP * 10 - humanityLoss());
    return { hp, sw: Math.ceil(hp / 2), ds: s.BODY, humMax: s.EMP * 10, hum, empNow: Math.floor(hum / 10) };
  }
  const role = () => ROLES.find(r => r.id === st.role);
  const cyCount = id => st.gear.filter(g => g.cid === id).length;
  const cyCap = base => (CYB[base].base.slots) * cyCount(base);
  const cyUsed = base => st.gear.filter(g => g.cid && CYB[g.cid] && CYB[g.cid].req === base).reduce((a, g) => a + (CYB[g.cid].size || 1), 0);
  function cyBlock(c) {
    if (c.base) return cyCount(c.id) >= c.base.max ? (c.base.max > 1 ? 'Déjà installé deux fois' : 'Déjà installé') : '';
    if (c.req) {
      if (!cyCount(c.req)) return 'Nécessite : ' + CYB[c.req].n;
      if (cyUsed(c.req) + (c.size || 1) > cyCap(c.req)) return 'Plus d\'emplacement libre';
      return '';
    }
    return cyCount(c.id) ? 'Déjà installé' : '';
  }
  function cyAdd(id) {
    const c = CYB[id]; if (!c || cyBlock(c)) return false;
    st.gear.push({ name: c.n, cat: 'Cyberware', price: c.price, hl: st.hlMode === 'des' && c.dice ? rollDice(c.dice) : c.hl, cid: id, dice: c.dice, loc: c.loc });
    return true;
  }
  function cyPrune() {
    CY.filter(c => c.base).forEach(b => {
      while (cyUsed(b.id) > cyCap(b.id)) {
        const i = st.gear.map(g => g.cid && CYB[g.cid] && CYB[g.cid].req === b.id).lastIndexOf(true);
        if (i < 0) break; st.gear.splice(i, 1);
      }
    });
  }

  /* ------------------------------------------------ Utilitaires DOM */

  function bodySvg(zones, cls = '') {
    return `<svg viewBox="0 0 160 300" class="cy-svg ${cls}" aria-label="Silhouette : zones chromées">
            <g class="z ${zones.has('back') ? 'on' : ''}"><path d="M44 78 L116 78 L124 170 L36 170 Z" class="back"/></g>
            <g class="z ${zones.has('skin') ? 'on' : ''}"><path d="M80 8 C98 8 104 22 104 38 C104 56 96 66 80 66 C64 66 56 56 56 38 C56 22 62 8 80 8 Z M50 74 L110 74 L118 168 L42 168 Z" class="skin"/></g>
            <g class="z ${zones.has('head') ? 'on' : ''}"><circle cx="80" cy="36" r="22"/></g>
            <g class="z ${zones.has('eyes') ? 'on' : ''}"><rect x="66" y="31" width="10" height="5" rx="1"/><rect x="84" y="31" width="10" height="5" rx="1"/></g>
            <g class="z ${zones.has('ears') ? 'on' : ''}"><rect x="54" y="32" width="5" height="12" rx="2"/><rect x="101" y="32" width="5" height="12" rx="2"/></g>
            <g class="z ${zones.has('torso') ? 'on' : ''}"><rect x="58" y="84" width="44" height="74" rx="4"/></g>
            <g class="z ${zones.has('arms') ? 'on' : ''}"><rect x="24" y="78" width="16" height="96" rx="7"/><rect x="120" y="78" width="16" height="96" rx="7"/></g>
            <g class="z ${zones.has('legs') ? 'on' : ''}"><rect x="50" y="176" width="24" height="112" rx="9"/><rect x="86" y="176" width="24" height="112" rx="9"/></g>
            <line x1="80" y1="58" x2="80" y2="80" class="neck"/>
          </svg>`;
  }
  const zonesOf = () => new Set(st.gear.filter(g => g.cat === 'Cyberware').map(g => (CYB[g.cid] || {}).zone || 'skin'));
  const hashId = () => Math.abs([...(st.handle || 'x') + (st.name || '')].reduce((a, c) => a * 31 + c.charCodeAt(0) | 0, 7));
  function barcode(seed, w = 220, h = 34) {
    let x = 0, out = '', n = seed || 1;
    while (x < w - 4) { n = (n * 1103515245 + 12345) & 0x7fffffff; const bw = 1 + (n >> 8) % 3, gap = 1 + (n >> 12) % 3; out += `<rect x="${x}" y="0" width="${bw}" height="${h}"/>`; x += bw + gap; }
    return `<svg class="cs-bar" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" aria-hidden="true">${out}</svg>`;
  }
  // Armes et armures : compétence utilisée, dégâts et PA usuels du livre de base
  const WEAP = [[/mitrailleur/i, 'Pistolet', '2d6'], [/très lourd/i, 'Pistolet', '4d6'], [/pistolet lourd/i, 'Pistolet', '3d6'], [/pistolet/i, 'Pistolet', '2d6'],
    [/pompe/i, "Armes d'épaule", '5d6'], [/assaut/i, "Armes d'épaule", '5d6'], [/précision/i, "Armes d'épaule", '5d6'], [/fusil/i, "Armes d'épaule", '5d6'],
    [/arc\b/i, "Tir à l'arc", '4d6'], [/mêlée lourde/i, 'Arme de mêlée', '3d6'], [/mêlée légère/i, 'Arme de mêlée', '1d6'], [/mêlée|lame|katana|couteau/i, 'Arme de mêlée', '2d6']];
  const ARM = [[/cuir/i, 4], [/kevlar/i, 7], [/armorjack léger/i, 11], [/armorjack moyen/i, 12], [/armorjack lourd/i, 13], [/flak/i, 15], [/metalgear/i, 18], [/sous-cutanée/i, 11], [/peau tissée/i, 7]];
  const weapInfo = n => { const w = WEAP.find(([re]) => re.test(n)); return w ? { sk: w[1], dmg: w[2] } : null; };
  const armSP = n => { const a = ARM.find(([re]) => re.test(n)); return a ? a[1] : null; };
  const skillTot = n => (st.skills[n] || 0) + (SK[n] ? st.stats[SK[n].stat] : 0);
  const ROMAN = ['I', 'II', 'III', 'IV', 'V'];

  const $ = (s, el = document) => el.querySelector(s);
  const esc = v => String(v ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const root = $('#cc');
  let step = 0;

  const STEPS = [
    ['Identité', 'identite'], ['Rôle', 'role'], ['Caractéristiques', 'stats'], ['Compétences', 'skills'],
    ['Lifepath', 'life'], ['Équipement', 'gear'], ['Chrome', 'chrome'], ['Fiche', 'sheet'],
  ];
  function stepOk(i) {
    switch (STEPS[i][1]) {
      case 'identite': return !!st.handle.trim();
      case 'role': return !!st.role;
      case 'stats': return statSpent() === STAT_POINTS;
      case 'skills': return skillSpent() === SKILL_POINTS;
      case 'life': return LIFEPATH.slice(0, 12).filter(l => (st.life[l[0]] || '').trim()).length >= 6;
      case 'gear': return money('x') <= BUDGET && money('Mode') <= FASHION && st.gear.some(g => g.cat !== 'Cyberware');
      case 'chrome': return money('x') <= BUDGET && derived().hum > 0;
      default: return STEPS.slice(0, -1).every((_, j) => stepOk(j));
    }
  }

  /* ------------------------------------------------ Rendu */
  function render() {
    root.innerHTML = `
      <ol class="cc-steps" role="tablist">${STEPS.map((s, i) => `
        <li><button role="tab" aria-selected="${i === step}" class="${i === step ? 'on' : ''} ${stepOk(i) ? 'done' : ''}" data-go="${i}">
          <span class="n">${stepOk(i) ? '✓' : String(i + 1).padStart(2, '0')}</span><span class="l">${s[0]}</span></button></li>`).join('')}
      </ol>
      <div class="cc-body">
        <div class="cc-main">${views[STEPS[step][1]]()}
          <div class="cc-nav">
            ${step > 0 ? `<button class="btn ghost" data-go="${step - 1}">◂ ${STEPS[step - 1][0]}</button>` : '<span></span>'}
            ${step < STEPS.length - 1 ? `<button class="btn" data-go="${step + 1}">${STEPS[step + 1][0]} ▸</button>` : ''}
          </div>
        </div>
        <aside class="cc-side">${summary()}</aside>
      </div>`;
  }

  function bar(val, max, cls = '') {
    const p = Math.max(0, Math.min(100, (val / max) * 100));
    return `<div class="cc-bar ${cls}"><i style="width:${p}%"></i></div>`;
  }

  function summary() {
    const d = derived(), r = role();
    const top = Object.entries(st.skills).filter(([, l]) => l > 0)
      .map(([n, l]) => [n, l + st.stats[SK[n].stat]]).sort((a, b) => b[1] - a[1]).slice(0, 5);
    return `
      <div class="cc-id" style="--rc:${r ? r.color : 'var(--muted)'}">
        <div class="cc-avatar">${esc((st.handle || '?').slice(0, 2).toUpperCase())}</div>
        <div><div class="cc-handle">${esc(st.handle || 'Sans nom')}</div>
        <div class="cc-role">${r ? `${r.name} · ${r.ab} 4` : 'Rôle à choisir'}</div></div>
      </div>
      <div class="cc-mini">${STATS.map(([k, vf]) => `<div><span>${vf}</span><b>${st.stats[k]}</b></div>`).join('')}</div>
      <div class="cc-der">
        <div><span>PV</span><b>${d.hp}</b></div><div><span>Grave</span><b>${d.sw}</b></div>
        <div><span>JdS</span><b>${d.ds}</b></div><div><span>Humanité</span><b>${d.hum}</b></div>
      </div>
      <div class="cc-meter"><label>Caractéristiques <b class="${statSpent() > STAT_POINTS ? 'ko' : statSpent() === STAT_POINTS ? 'ok' : ''}">${statSpent()}/${STAT_POINTS}</b></label>${bar(statSpent(), STAT_POINTS, statSpent() > STAT_POINTS ? 'over' : '')}</div>
      <div class="cc-meter"><label>Compétences <b class="${skillSpent() > SKILL_POINTS ? 'ko' : skillSpent() === SKILL_POINTS ? 'ok' : ''}">${skillSpent()}/${SKILL_POINTS}</b></label>${bar(skillSpent(), SKILL_POINTS, skillSpent() > SKILL_POINTS ? 'over' : '')}</div>
      <div class="cc-meter"><label>Équipement <b class="${money('x') > BUDGET ? 'ko' : ''}">${money('x')}/${BUDGET} eb</b></label>${bar(money('x'), BUDGET, money('x') > BUDGET ? 'over' : '')}</div>
      <div class="cc-meter"><label>Humanité <b class="${derived().hum <= 20 ? 'ko' : ''}">${derived().hum}/${derived().humMax}</b></label>${bar(derived().hum, Math.max(1, derived().humMax), 'hum ' + (derived().hum <= 20 ? 'over' : ''))}</div>
      <div class="cc-meter"><label>Mode <b class="${money('Mode') > FASHION ? 'ko' : ''}">${money('Mode')}/${FASHION} eb</b></label>${bar(money('Mode'), FASHION, money('Mode') > FASHION ? 'over' : '')}</div>
      ${top.length ? `<div class="cc-top"><div class="cc-k">// meilleurs jets</div>${top.map(([n, v]) => `<div><span>${esc(n)}</span><b>+${v}</b></div>`).join('')}</div>` : ''}
      <p class="cc-save">● sauvegarde automatique dans ce navigateur</p>`;
  }

  const views = {
    identite: () => `
      <h2 class="cc-h">Identité</h2>
      <p class="cc-p">Qui êtes-vous dans la rue ? Le <em>handle</em> est le nom sous lequel tout Night City vous connaît.</p>
      <div class="cc-form">
        <label>Handle <span class="req">*</span>
          <div class="cc-inline"><input data-f="handle" value="${esc(st.handle)}" placeholder="ex. Kitsune" maxlength="40">
          <button class="chip-btn" data-act="name">🎲 Au hasard</button></div></label>
        <label>Nom civil<input data-f="name" value="${esc(st.name)}" placeholder="facultatif"></label>
        <label>Pronoms<input data-f="pronoms" value="${esc(st.pronoms)}" placeholder="facultatif"></label>
        <label>Notes / apparence<textarea data-f="notes" rows="4" placeholder="Silhouette, voix, chrome visible…">${esc(st.notes)}</textarea></label>
      </div>
      <div class="callout cyan"><span class="label">// MÉTHODE</span>Ce créateur suit la méthode <strong>Complete Package</strong> : ${STAT_POINTS} points de caractéristiques, ${SKILL_POINTS} points de compétences, ${BUDGET} eb d'équipement et ${FASHION} eb de mode. Voir le <a href="creation.html">module Création</a> pour les autres méthodes.</div>`,

    role: () => `
      <h2 class="cc-h">Choisir un rôle</h2>
      <p class="cc-p">Votre rôle donne une capacité unique, au rang 4 à la création. Les compétences conseillées seront mises en avant à l'étape suivante.</p>
      <div class="cc-roles">${ROLES.map(r => `
        <button class="cc-rcard ${st.role === r.id ? 'on' : ''}" data-role="${r.id}" style="--rc:${r.color}">
          <span class="nm">${r.name}${r.vf !== r.name ? ` <small>VF : ${r.vf}</small>` : ''}</span>
          <span class="ab">${r.ab}</span>
          <span class="pt">${r.pitch}</span>
        </button>`).join('')}
      </div>
      <p class="cc-p"><a href="roles.html">▸ Détail des rôles</a></p>`,

    stats: () => {
      const r = role(), left = STAT_POINTS - statSpent();
      return `
      <h2 class="cc-h">Caractéristiques</h2>
      <p class="cc-p">Répartissez <strong>${STAT_POINTS} points</strong>, de ${STAT_MIN} à ${STAT_MAX} par caractéristique. Il reste <b class="${left < 0 ? 'ko' : left === 0 ? 'ok' : 'crit'}">${left}</b> point${Math.abs(left) > 1 ? 's' : ''}.</p>
      <div class="cc-tools">
        ${r ? `<button class="chip-btn" data-act="statsRole">⚡ Répartition conseillée (${r.name})</button>` : ''}
        <button class="chip-btn" data-act="statsRand">🎲 Aléatoire</button>
        <button class="chip-btn" data-act="statsReset">↺ Tout à 6</button>
      </div>
      <div class="cc-stats">${STATS.map(([k, vf, full]) => {
        const v = st.stats[k], prio = r && r.stats.includes(k);
        return `<div class="cc-stat ${prio ? 'prio' : ''}">
          <div class="cc-sl"><b class="tip-t" tabindex="0" aria-describedby="tip-${k}">${vf}</b><span>${full}</span>${prio ? '<i title="Importante pour ce rôle">★</i>' : ''}${statTip(k, vf, full)}</div>
          <div class="cc-pips">${Array.from({ length: 10 }, (_, i) => `<button class="pip ${i < v ? 'f' : ''} ${i + 1 < STAT_MIN || i + 1 > STAT_MAX ? 'x' : ''}" data-stat="${k}" data-v="${i + 1}" aria-label="${full} ${i + 1}"></button>`).join('')}</div>
          <div class="cc-step"><button data-sd="${k}" aria-label="moins">−</button><output>${v}</output><button data-su="${k}" aria-label="plus">+</button></div>
        </div>`;
      }).join('')}</div>
      <div class="callout"><span class="label">// À SAVOIR</span>BODY et WILL font les PV, BODY la sauvegarde contre la mort, EMP l'Humanité (×10). LUCK est une réserve à dépenser à chaque séance.</div>`;
    },

    skills: () => {
      const r = role(), left = SKILL_POINTS - skillSpent();
      const q = (window.__ccq || '').toLowerCase(), f = window.__ccf || 'all';
      const cats = [...new Set(SKILLS.map(s => s[0]))];
      const rows = SKILLS.filter(([c, n, , b]) =>
        (f === 'all' || (f === 'role' ? r && r.skills.includes(n) : f === 'used' ? st.skills[n] > 0 : c === f)) &&
        (!q || n.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').includes(q.normalize('NFD').replace(/[̀-ͯ]/g, ''))));
      return `
      <h2 class="cc-h">Compétences</h2>
      <p class="cc-p"><strong>${SKILL_POINTS} points</strong>, niveau ${SKILL_MAX} maximum. Les compétences de base sont à 2 minimum ; les <span class="tag amber">×2</span> coûtent double. Il reste <b class="${left < 0 ? 'ko' : left === 0 ? 'ok' : 'crit'}">${left}</b> point${Math.abs(left) > 1 ? 's' : ''}.</p>
      <div class="cc-tools">
        ${r ? `<button class="chip-btn" data-act="skillsRole">⚡ Suggestion (${r.name})</button>` : ''}
        <button class="chip-btn" data-act="skillsReset">↺ Réinitialiser</button>
      </div>
      <div class="filterbar">
        <input class="search" id="ccq" type="search" placeholder="> chercher une compétence…" value="${esc(window.__ccq || '')}">
        ${[['all', 'Toutes'], ...(r ? [['role', '★ ' + r.name]] : []), ['used', 'Choisies'], ...cats.map(c => [c, c])].map(([k, l]) =>
          `<button class="chip-btn ${f === k ? 'on' : ''}" data-filt="${k}">${l}</button>`).join('')}
      </div>
      <div class="cc-skills">${rows.map(([c, n, stat, b, x2], i) => {
        const l = st.skills[n], star = r && r.skills.includes(n);
        const vf = STATS.find(s => s[0] === stat)[1];
        return `<div class="cc-sk ${l > 0 ? 'has' : ''} ${star ? 'prio' : ''}">
          <div class="nm">${star ? '<i>★</i>' : ''}<span class="tip-t" tabindex="0" aria-describedby="sktip-${i}">${esc(n)}</span> ${b ? '<span class="tag cyan">base</span>' : ''}${x2 ? '<span class="tag amber">×2</span>' : ''}${skillTip(c, n, stat, b, x2, 'sktip-' + i)}</div>
          <div class="st">${vf} ${st.stats[stat]}</div>
          <div class="cc-step"><button data-kd="${esc(n)}" ${l <= (b ? 2 : 0) ? 'disabled' : ''}>−</button><output>${l}</output><button data-ku="${esc(n)}" ${l >= SKILL_MAX ? 'disabled' : ''}>+</button></div>
          <div class="tot" title="Caractéristique + compétence">${l > 0 ? '+' + (l + st.stats[stat]) : '—'}</div>
        </div>`;
      }).join('') || '<p class="empty-msg">// aucune compétence</p>'}</div>`;
    },

    life: () => `
      <h2 class="cc-h">Lifepath</h2>
      <p class="cc-p">Donnez une histoire à votre edgerunner. Écrivez librement, ou lancez les dés 🎲 pour une idée (suggestions maison, à adapter). Remplissez-en au moins six.</p>
      <div class="cc-tools"><button class="chip-btn" data-act="lifeAll">🎲 Tout tirer (cases vides)</button></div>
      <div class="cc-life">${LIFEPATH.map(([k, label, opts]) => `
        <label class="${opts.length ? '' : 'wide'}">${label}
          <div class="cc-inline">
            ${opts.length ? `<input data-l="${k}" value="${esc(st.life[k] || '')}" list="ll-${k}"><datalist id="ll-${k}">${opts.map(o => `<option value="${esc(o)}">`).join('')}</datalist>
            <button class="chip-btn" data-roll="${k}" aria-label="Tirer">🎲</button>`
            : `<textarea data-l="${k}" rows="2" placeholder="Qui ? Pourquoi ? Que peuvent-ils faire pour (ou contre) vous ?">${esc(st.life[k] || '')}</textarea>`}
          </div></label>`).join('')}
      </div>
      <div class="callout cyan"><span class="label">// POUR LE MJ</span>Amis et ennemis sont des PNJ prêts à l'emploi. Les tables officielles complètes sont dans le livre de base.</div>`,

    gear: () => {
      const d = derived();
      return `
      <h2 class="cc-h">Équipement</h2>
      <p class="cc-p">${BUDGET} eb pour l'équipement <em>et</em> le cyberware, plus ${FASHION} eb réservés à la mode. Les prix proposés sont <em>indicatifs</em> : modifiez-les selon votre livre. Le cyberware se pose dans l'onglet suivant, <button class="cc-link" data-go="${STEPS.findIndex(x => x[1] === 'chrome')}">Chrome ▸</button></p>
      <div class="cc-add">
        <select id="ccpreset"><option value="">+ Ajouter un objet courant…</option>${['Arme', 'Armure', 'Matériel', 'Mode'].map(c =>
          `<optgroup label="${c}">${PRESETS.map((p, i) => p[1] === c ? `<option value="${i}">${esc(p[0])} — ${p[2]} eb</option>` : '').join('')}</optgroup>`).join('')}</select>
        <button class="chip-btn" data-act="gearCustom">+ Objet personnalisé</button>
      </div>
      <div class="cc-gear">
        <div class="cc-gh"><span>Objet</span><span>Catégorie</span><span>Prix</span><span></span></div>
        ${st.gear.map((g, i) => g.cat === 'Cyberware' ? '' : `<div class="cc-gr">
          <input data-g="${i}" data-k="name" value="${esc(g.name)}" aria-label="Nom">
          <select data-g="${i}" data-k="cat">${['Arme', 'Armure', 'Matériel', 'Mode'].map(c => `<option ${g.cat === c ? 'selected' : ''}>${c}</option>`).join('')}</select>
          <input data-g="${i}" data-k="price" type="number" min="0" value="${+g.price || 0}" aria-label="Prix">
          <button class="cc-del" data-del="${i}" aria-label="Supprimer">✕</button></div>`).join('') || '<p class="empty-msg">// inventaire vide</p>'}
        ${st.gear.some(g => g.cat === 'Cyberware') ? `<p class="cc-p" style="margin:8px 0 0"><small>+ ${st.gear.filter(g => g.cat === 'Cyberware').length} implant(s) pour ${money('x') - st.gear.filter(g => g.cat !== 'Cyberware' && g.cat !== 'Mode').reduce((a, g) => a + (+g.price || 0), 0)} eb, gérés dans l'onglet Chrome.</small></p>` : ''}
      </div>
      <div class="cc-totals">
        <div>Équipement : <b class="${money('x') > BUDGET ? 'ko' : 'ok'}">${money('x')} / ${BUDGET} eb</b> · reste ${BUDGET - money('x')} eb</div>
        <div>Mode : <b class="${money('Mode') > FASHION ? 'ko' : 'ok'}">${money('Mode')} / ${FASHION} eb</b></div>
        <div>Humanité : <b>${d.hum} / ${d.humMax}</b> → EMP actuelle <b>${d.empNow}</b>${d.empNow < st.stats.EMP ? ' <span class="ko">(baisse)</span>' : ''}</div>
      </div>`;
    },

    chrome: () => {
      const d = derived(), r = role(), fam = window.__ccfam || 'Neuralware';
      const installed = st.gear.map((g, i) => [g, i]).filter(([g]) => g.cat === 'Cyberware');
      const zones = new Set(installed.map(([g]) => (CYB[g.cid] || {}).zone || 'skin'));
      const kit = r && KITS[r.id];
      const segs = Math.max(1, st.stats.EMP);
      const empLoss = st.stats.EMP - d.empNow;
      return `
      <h2 class="cc-h">Chrome</h2>
      <p class="cc-p">Chaque implant coûte de l'argent (pris sur les ${BUDGET} eb d'équipement) et de l'<strong>Humanité</strong>. Toutes les 10 points perdus, l'EMP baisse de 1. Les options demandent leur support (un cyberœil pour une lunette de visée, un neural link pour des prises d'interface…). Prix et pertes <em>indicatifs</em>, modifiables dans la liste.</p>
      <div class="cc-tools">
        <span class="cc-seg">Perte d'Humanité :
          <button class="chip-btn ${st.hlMode !== 'des' ? 'on' : ''}" data-hlmode="fixe">Valeur fixe</button>
          <button class="chip-btn ${st.hlMode === 'des' ? 'on' : ''}" data-hlmode="des">🎲 Jet de dés</button></span>
        ${st.hlMode === 'des' && installed.length ? '<button class="chip-btn" data-act="cyReroll">🎲 Relancer tout</button>' : ''}
        ${kit ? `<button class="chip-btn" data-act="cyKit">⚡ Chrome conseillé (${r.name})</button>` : ''}
        ${installed.length ? '<button class="chip-btn" data-act="cyClear">↺ Tout retirer</button>' : ''}
      </div>
      <div class="cy-wrap">
        <div class="cy-cat">
          <div class="cy-fams">${FAMS.map(f => `<button class="chip-btn ${f === fam ? 'on' : ''}" data-fam="${f}">${f}</button>`).join('')}</div>
          <div class="cy-list">${CY.filter(c => c.fam === fam).map(c => {
            const why = cyBlock(c), n = cyCount(c.id);
            const slot = c.base && n ? `<span class="tag cyan">${cyUsed(c.id)}/${cyCap(c.id)} emplacements</span>` : '';
            return `<div class="cy-item ${n ? 'has' : ''} ${c.req ? 'opt' : ''} ${c.req && !cyCount(c.req) ? 'lock' : ''}">
              <div class="cy-top"><b>${c.req ? '↳ ' : ''}${esc(c.n)}</b>${n ? `<span class="tag cyan">×${n}</span>` : ''}${slot}</div>
              <p>${esc(c.desc)}</p>
              <div class="cy-meta"><span class="tag">${c.loc}</span><span class="num">${c.price} eb</span><span class="cy-hl">−${c.hl}${c.dice ? ` <small>(${c.dice})</small>` : ''} HUM</span>
                <span class="cy-btns">${n ? `<button class="chip-btn cy-rm" data-uncy="${c.id}" title="Retirer ${esc(c.n)}${c.base ? ' (et les options qui n\'ont plus de place)' : ''}">✕ Retirer</button>` : ''}
                ${n && why ? '' : `<button class="chip-btn cy-add" data-cy="${c.id}" ${why ? 'disabled' : ''} title="${esc(why)}">${why ? esc(why) : '+ Installer'}</button>`}</span></div>
            </div>`;
          }).join('')}</div>
        </div>
        <div class="cy-body">
          ${bodySvg(zones)}
          <div class="cy-hum">
            <div class="cy-hum-h"><span>Humanité</span><b class="${d.hum <= 20 ? 'ko' : ''}">${d.hum}<small>/${d.humMax}</small></b></div>
            <div class="cy-segs">${Array.from({ length: segs }, (_, i) => {
              const lo = i * 10, fill = Math.max(0, Math.min(10, d.hum - lo)) * 10;
              return `<i class="${lo < 20 ? 'red' : ''}"><b style="width:${fill}%"></b></i>`; }).join('')}</div>
            <div class="cy-emp">EMP <b>${st.stats.EMP}</b> → <b class="${empLoss ? 'crit' : 'ok'}">${d.empNow}</b>${empLoss ? ` <span class="crit">(−${empLoss})</span>` : ''}</div>
            ${d.hum <= 20 ? '<div class="callout red" style="margin:10px 0 0"><span class="label">// ZONE ROUGE</span>Humanité très basse : le personnage frôle la cyberpsychose.</div>' : ''}
          </div>
        </div>
      </div>
      <h3 class="cy-h3">Implants installés <small>${installed.length} · ${installed.reduce((a, [g]) => a + (+g.price || 0), 0)} eb · −${installed.reduce((a, [g]) => a + (+g.hl || 0), 0)} HUM</small></h3>
      <div class="cy-inst">${installed.map(([g, i]) => `<div class="cy-row">
          <input data-g="${i}" data-k="name" value="${esc(g.name)}" aria-label="Nom">
          <span class="tag">${esc(g.loc || '—')}</span>
          <label class="cy-num">eb<input data-g="${i}" data-k="price" type="number" min="0" value="${+g.price || 0}"></label>
          <label class="cy-num">HUM<input data-g="${i}" data-k="hl" type="number" min="0" value="${+g.hl || 0}"></label>
          <button class="cc-del" data-reroll="${i}" ${g.dice ? '' : 'disabled'} title="Relancer ${esc(g.dice || '')}">🎲</button>
          <button class="cy-minus" data-del="${i}" title="Retirer ${esc(g.name)}" aria-label="Retirer ${esc(g.name)}">−</button></div>`).join('') || '<p class="empty-msg">// aucun implant : 100 % chair et os</p>'}
        <button class="chip-btn" data-act="cyCustom" style="margin-top:8px">+ Implant personnalisé</button>
      </div>
      <div class="cc-totals">
        <div>Équipement + cyberware : <b class="${money('x') > BUDGET ? 'ko' : 'ok'}">${money('x')} / ${BUDGET} eb</b> · reste ${BUDGET - money('x')} eb</div>
      </div>
      <p class="cc-p"><a href="cyberware.html">▸ Module Cyberware &amp; Humanité</a> (familles, cyberpsychose, implants des DLC)</p>`;
    },

    sheet: () => {
      const r = role(), d = derived();
      const missing = STEPS.slice(0, -1).filter((_, i) => !stepOk(i)).map(x => x[0]);
      const id = hashId(), idHex = id.toString(16).toUpperCase().padStart(8, '0').slice(0, 8);
      const rs = r ? r.skills : [];
      const weap = st.gear.filter(g => g.cat === 'Arme' && !/munition/i.test(g.name));
      const ammo = st.gear.filter(g => g.cat === 'Arme' && /munition/i.test(g.name));
      const armor = st.gear.filter(g => g.cat === 'Armure' || (g.cat === 'Cyberware' && armSP(g.name)));
      const cyber = st.gear.filter(g => g.cat === 'Cyberware');
      const other = st.gear.filter(g => g.cat === 'Matériel'), mode = st.gear.filter(g => g.cat === 'Mode');
      const bestSP = Math.max(0, ...armor.map(g => armSP(g.name) || 0));
      const threat = Math.max(1, Math.min(5, Math.round((st.stats.REF + st.stats.DEX + Math.max(0, ...['Pistolet', "Armes d'épaule", 'Bagarre', 'Arme de mêlée', 'Tir automatique', 'Arts martiaux'].map(n => st.skills[n] || 0)) + bestSP / 3) / 4.5)));
      const cats = [...new Set(SKILLS.map(x => x[0]))];
      const empLoss = st.stats.EMP - d.empNow;
      const boxes = (n, mark = -1, cls = '') => Array.from({ length: n }, (_, i) => `<i class="${cls} ${i + 1 === mark ? 'mk' : ''}"></i>`).join('');
      const life = LIFEPATH.filter(([k]) => (st.life[k] || '').trim());
      const now = new Date(), date = `${String(now.getDate()).padStart(2, '0')}.${String(now.getMonth() + 1).padStart(2, '0')}.2045`;
      return `
      <div class="cc-sheet-head">
        <h2 class="cc-h">Fiche</h2>
        <div class="cc-tools">
          <button class="chip-btn" data-act="print">⎙ Imprimer / PDF</button>
          <button class="chip-btn" data-act="png">▣ Image PNG</button>
          <button class="chip-btn" data-act="export">⇩ Exporter (.json)</button>
          <label class="chip-btn cc-file">⇧ Importer<input type="file" accept=".json,application/json" id="ccimport"></label>
          <button class="chip-btn" data-act="copy">⧉ Copier en texte</button>
          <button class="chip-btn" data-act="new">✚ Nouveau</button>
        </div>
      </div>
      ${missing.length ? `<div class="callout red"><span class="label">// INCOMPLET</span>À finaliser : ${missing.join(', ')}.</div>` : '<div class="callout cyan"><span class="label">// PRÊT</span>Edgerunner prêt pour Night City. Bonne chance, choom.</div>'}
      <article class="cc-sheet" style="--rc:${r ? r.color : 'var(--red)'}">
        <div class="cs-band"><span>NIGHT CITY // DOSSIER EDGERUNNER</span><span>RÉF. ${idHex} · ÉMIS LE ${date} · ACCÈS : <b>RED</b></span></div>

        <header class="cs-id">
          <div class="cs-photo">
            <div class="cs-badge">${esc((st.handle || '?').slice(0, 2).toUpperCase())}</div>
            <div class="cs-scan"></div>
            <div class="cs-photo-lab">CAPTURE ${idHex.slice(0, 4)}</div>
          </div>
          <div class="cs-who">
            <div class="cs-k">ALIAS</div>
            <div class="cs-handle">${esc(st.handle || 'Sans nom')}</div>
            <div class="cs-sub"><span class="cs-k">IDENTITÉ CIVILE</span> ${esc(st.name || '[EFFACÉE]')}${st.pronoms ? ' · ' + esc(st.pronoms) : ''}</div>
            <div class="cs-role">${r ? `<b>${r.name.toUpperCase()}</b> <span>(${r.vf})</span> // ${r.ab.toUpperCase()} · RANG 4` : 'RÔLE NON DÉFINI'}</div>
            ${r ? `<div class="cs-pitch">${esc(r.pitch)}</div>` : ''}
          </div>
          <div class="cs-flags">
            <div class="cs-stamp">${missing.length ? 'BROUILLON' : 'CLASSIFIÉ'}</div>
            <div class="cs-threat"><span class="cs-k">NIVEAU DE MENACE</span><div>${[1, 2, 3, 4, 5].map(i => `<i class="${i <= threat ? 'on' : ''}"></i>`).join('')}</div><b>${['FAIBLE', 'MODÉRÉ', 'SÉRIEUX', 'ÉLEVÉ', 'EXTRÊME'][threat - 1]}</b></div>
            <div class="cs-k">STATUT : <b class="cs-ok">ACTIF</b></div>
          </div>
        </header>

        <section class="cs-bio">
          <h3><span>01</span>Biométrie</h3>
          <div class="cs-stats">${STATS.map(([k, vf]) => {
            const v = k === 'EMP' ? d.empNow : st.stats[k];
            return `<div class="${rs.length && r.stats.includes(k) ? 'key' : ''}"><span>${vf}${vf !== k ? `<em>${k}</em>` : ''}</span><b>${v}${k === 'EMP' && empLoss ? `<small>/${st.stats.EMP}</small>` : ''}</b><u>${Array.from({ length: 8 }, (_, i) => `<i class="${i < v ? 'on' : ''}"></i>`).join('')}</u></div>`; }).join('')}</div>
        </section>

        <section class="cs-vitals">
          <div class="cs-v cs-hp"><div class="cs-vh"><span>Points de vie</span><b>${d.hp}</b></div>
            <div class="cs-boxes">${boxes(d.hp, d.sw)}</div>
            <div class="cs-vf"><span>▲ Blessure grave à ${d.sw}</span><span>Sauvegarde contre la mort : ${d.ds}</span></div></div>
          <div class="cs-v cs-hum"><div class="cs-vh"><span>Humanité</span><b class="${d.hum <= 20 ? 'ko' : ''}">${d.hum}<small>/${d.humMax}</small></b></div>
            <div class="cs-segs">${Array.from({ length: Math.max(1, st.stats.EMP) }, (_, i) => `<i class="${i * 10 < 20 ? 'red' : ''}"><b style="width:${Math.max(0, Math.min(10, d.hum - i * 10)) * 10}%"></b></i>`).join('')}</div>
            <div class="cs-vf"><span>EMP ${st.stats.EMP} → ${d.empNow}${empLoss ? ` (−${empLoss})` : ''}</span><span>${d.hum <= 20 ? '⚠ ZONE ROUGE' : 'Stable'}</span></div></div>
          <div class="cs-v cs-small">
            <div><span>Chance</span><div class="cs-boxes sm">${boxes(st.stats.LUCK)}</div></div>
            <div><span>Initiative</span><b>REF ${st.stats.REF} + 1d10</b></div>
            <div><span>Esquive</span><b>+${skillTot('Esquive')}</b>${st.stats.REF >= 8 ? '<em>peut esquiver les balles</em>' : ''}</div>
            <div><span>Mouvement</span><b>${st.stats.MOVE * 2} m / action</b></div>
            <div class="cs-blank"><span>Eurodollars</span><b>${Math.max(0, BUDGET - money('x'))} eb</b></div>
            <div class="cs-blank"><span>PA (amélioration)</span><b>&nbsp;</b></div>
          </div>
        </section>

        <section class="cs-arsenal">
          <h3><span>02</span>Arsenal &amp; protection</h3>
          <div class="cs-tbl">
            <div class="th"><span>Arme</span><span>Compétence</span><span>Attaque</span><span>Dégâts</span></div>
            ${weap.map(g => { const w = weapInfo(g.name); return `<div><span>${esc(g.name)}</span><span>${w ? esc(w.sk) : '—'}</span><b>${w ? '+' + skillTot(w.sk) : '—'}</b><b>${w ? w.dmg : '—'}</b></div>`; }).join('') || '<div class="muted"><span>Aucune arme</span></div>'}
            <div><span>Mains nues</span><span>Bagarre</span><b>+${skillTot('Bagarre')}</b><b>${st.stats.BODY >= 11 ? '4d6' : st.stats.BODY >= 7 ? '3d6' : st.stats.BODY >= 5 ? '2d6' : '1d6'}</b></div>
          </div>
          ${ammo.length ? `<p class="cs-note">Munitions : ${ammo.map(g => esc(g.name)).join(', ')}</p>` : ''}
          <div class="cs-armor">${armor.length ? armor.map(g => { const sp = armSP(g.name); return `<div><span>${esc(g.name)}</span><b>${sp ? 'PA ' + sp : 'PA —'}</b><span class="cs-boxes sm">${sp ? boxes(sp) : ''}</span></div>`; }).join('') : '<div class="muted"><span>Aucune armure</span></div>'}</div>
        </section>

        <div class="cs-cols">
          <section>
            <h3><span>03</span>Compétences <small>◆ compétence de rôle · total = niveau + carac.</small></h3>
            <div class="cs-skills">${cats.map(c => {
              const list = SKILLS.filter(x => x[0] === c && st.skills[x[1]] > 0);
              return list.length ? `<div class="cs-cat">${c}</div>` + list.map(([, n, stat]) => `<div class="${rs.includes(n) ? 'rs' : ''}"><span>${rs.includes(n) ? '◆ ' : ''}${esc(n)} <em>${(STATS.find(x => x[0] === stat) || [, stat])[1]}</em></span><i>${st.skills[n]}</i><b>+${skillTot(n)}</b></div>`).join('') : ''; }).join('')}</div>
          </section>
          <section>
            <h3><span>04</span>Chrome installé</h3>
            <div class="cs-chrome">
              ${bodySvg(zonesOf(), 'cs-body')}
              <div>${cyber.length ? cyber.map(g => `<div class="cs-line">${esc(g.name)}<small>−${+g.hl || 0} HUM${g.dice ? ' · ' + g.dice : ''}</small></div>`).join('') : '<div class="cs-line muted">100 % chair et os</div>'}</div>
            </div>
            <h3><span>05</span>Matériel</h3>
            ${other.length ? other.map(g => `<div class="cs-line">${esc(g.name)}</div>`).join('') : '<div class="cs-line muted">—</div>'}
            ${mode.length ? `<div class="cs-line"><small>Garde-robe : ${mode.map(g => esc(g.name)).join(', ')}</small></div>` : ''}
          </section>
        </div>

        <section class="cs-life">
          <h3><span>06</span>Antécédents connus</h3>
          <dl>${life.map(([k, l]) => `<dt>${l}</dt><dd>${esc(st.life[k])}</dd>`).join('') || '<dt>Dossier</dt><dd><span class="cs-redact">██████████ ███████ ████</span></dd>'}</dl>
          ${st.notes ? `<p class="cs-notes">« ${esc(st.notes)} »</p>` : ''}
        </section>

        <footer class="cs-foot">
          ${barcode(id)}
          <div><span>${idHex}-${(st.role || 'XX').slice(0, 2).toUpperCase()}-2045</span><span>Toute falsification de ce dossier est passible de flatline.</span><span>Datashard // Edgerunner · fiche fan-made pour Cyberpunk RED, non officielle</span></div>
        </footer>
      </article>`;
    },
  };

  /* ------------------------------------------------ Actions */
  function setStat(k, v) { st.stats[k] = Math.max(STAT_MIN, Math.min(STAT_MAX, v)); }
  const actions = {
    name: () => { st.handle = pick(NAMES1) + (Math.random() < .55 ? '' : ' ' + pick(NAMES2.filter(Boolean))); },
    statsReset: () => STATS.forEach(([k]) => (st.stats[k] = 6)),
    statsRole: () => {
      const r = role(); const vals = [8, 8, 7, 7]; const rest = [6, 6, 5, 5, 5, 5];
      const others = STATS.map(s => s[0]).filter(k => !r.stats.includes(k));
      r.stats.forEach((k, i) => (st.stats[k] = vals[i]));
      others.forEach((k, i) => (st.stats[k] = rest[i]));
    },
    statsRand: () => {
      STATS.forEach(([k]) => (st.stats[k] = STAT_MIN));
      let left = STAT_POINTS - STAT_MIN * STATS.length;
      while (left > 0) { const k = pick(STATS)[0]; if (st.stats[k] < STAT_MAX) { st.stats[k]++; left--; } }
    },
    skillsReset: () => SKILLS.forEach(s => (st.skills[s[1]] = s[3] ? 2 : 0)),
    skillsRole: () => {
      actions.skillsReset();
      const r = role();
      // monte les compétences du rôle par tours, sans dépasser le budget
      let changed = true;
      while (changed) {
        changed = false;
        for (const n of r.skills) {
          if (st.skills[n] < SKILL_MAX && skillSpent() + (SK[n].x2 ? 2 : 1) <= SKILL_POINTS) { st.skills[n]++; changed = true; }
        }
      }
      // complète les bases avec le reste
      const bases = SKILLS.filter(s => s[3]).map(s => s[1]);
      changed = true;
      while (changed && skillSpent() < SKILL_POINTS) {
        changed = false;
        for (const n of bases) if (st.skills[n] < 4 && skillSpent() < SKILL_POINTS) { st.skills[n]++; changed = true; }
      }
    },
    lifeAll: () => LIFEPATH.forEach(([k, , o]) => { if (o.length && !(st.life[k] || '').trim()) st.life[k] = pick(o); }),
    gearCustom: () => st.gear.push({ name: 'Nouvel objet', cat: 'Matériel', price: 0, hl: 0 }),
    cyCustom: () => st.gear.push({ name: 'Implant personnalisé', cat: 'Cyberware', price: 0, hl: 0, loc: 'Clinique' }),
    cyKit: () => { const k = KITS[st.role] || []; let n = 0; k.forEach(id => { if (cyAdd(id)) n++; }); toast(n ? `${n} implant(s) installé(s)` : 'Rien à ajouter'); },
    cyClear: () => { st.gear = st.gear.filter(g => g.cat !== 'Cyberware'); },
    cyReroll: () => st.gear.forEach(g => { if (g.cat === 'Cyberware' && g.dice) g.hl = rollDice(g.dice); }),
    print: () => window.print(),
    png: () => {
      const el = $('.cc-sheet', root);
      const name = (st.handle || 'edgerunner').replace(/[^\w-]+/g, '_') + '_dossier.png';
      const save = url => { const a = document.createElement('a'); a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove(); toast('Image téléchargée'); };
      const opts = { pixelRatio: 2, backgroundColor: '#07090d', cacheBust: true };
      const go = () => {
        toast('Rendu de l\'image…');
        window.htmlToImage.toPng(el, opts)
          .catch(() => window.htmlToImage.toPng(el, { ...opts, skipFonts: true }))
          .then(save)
          .catch(() => toast('Échec du rendu : utilisez Imprimer › PDF'));
      };
      if (window.htmlToImage) { go(); return false; }
      const sc = document.createElement('script');
      sc.src = 'https://cdn.jsdelivr.net/npm/html-to-image@1.11.11/dist/html-to-image.js';
      sc.onload = go; sc.onerror = () => toast('Hors ligne : utilisez Imprimer › PDF');
      document.head.appendChild(sc);
      return false;
    },
    export: () => {
      const blob = new Blob([JSON.stringify(st, null, 2)], { type: 'application/json' });
      const a = document.createElement('a'); a.href = URL.createObjectURL(blob);
      a.download = (st.handle || 'edgerunner').replace(/[^\w-]+/g, '_') + '.json'; a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    },
    copy: () => {
      const r = role(), d = derived();
      const txt = [`${st.handle} — ${r ? r.name + ' (' + r.ab + ' 4)' : ''}`,
        STATS.map(([k, vf]) => `${vf} ${st.stats[k]}`).join(' · '),
        `PV ${d.hp} · Grave ${d.sw} · JdS ${d.ds} · Humanité ${d.hum}/${d.humMax}`,
        'Compétences : ' + SKILLS.filter(s => st.skills[s[1]] > 0).map(s => `${s[1]} ${st.skills[s[1]]} (+${st.skills[s[1]] + st.stats[s[2]]})`).join(', '),
        'Équipement : ' + st.gear.map(g => g.name).join(', ')].join('\n');
      (navigator.clipboard ? navigator.clipboard.writeText(txt) : Promise.reject()).then(
        () => toast('Fiche copiée dans le presse-papiers'), () => toast('Copie impossible dans ce navigateur'));
    },
    new: () => { if (confirmNew()) { st = blank(); step = 0; } },
  };
  let armed = false;
  function confirmNew() {
    if (armed) { armed = false; return true; }
    armed = true; toast('Cliquez encore sur « Nouveau » pour tout effacer'); setTimeout(() => (armed = false), 3000); return false;
  }
  function toast(msg) {
    let t = $('.cc-toast'); if (!t) { t = document.createElement('div'); t.className = 'cc-toast'; document.body.appendChild(t); }
    t.textContent = msg; t.classList.add('on'); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('on'), 2400);
  }

  function refreshSide() { $('.cc-side', root).innerHTML = summary(); }
  function update(full = true) { save(); if (full) { const y = window.scrollY; render(); window.scrollTo(0, y); } else refreshSide(); }

  root.addEventListener('click', e => {
    const t = e.target.closest('button, [data-go]'); if (!t) return;
    const ds = t.dataset;
    if (ds.go !== undefined) { step = +ds.go; render(); root.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
    if (ds.act) { if (actions[ds.act]() === false) return; return update(); }
    if (ds.role) { st.role = ds.role; return update(); }
    if (ds.stat) { setStat(ds.stat, +ds.v); return update(); }
    if (ds.su) { setStat(ds.su, st.stats[ds.su] + 1); return update(); }
    if (ds.sd) { setStat(ds.sd, st.stats[ds.sd] - 1); return update(); }
    if (ds.ku) { const n = ds.ku; if (st.skills[n] < SKILL_MAX) st.skills[n]++; return update(); }
    if (ds.kd) { const n = ds.kd; if (st.skills[n] > (SK[n].base ? 2 : 0)) st.skills[n]--; return update(); }
    if (ds.filt) { window.__ccf = ds.filt; return update(); }
    if (ds.roll) { const l = LIFEPATH.find(x => x[0] === ds.roll); st.life[ds.roll] = pick(l[2]); return update(); }
    if (ds.del !== undefined) { st.gear.splice(+ds.del, 1); cyPrune(); return update(); }
    if (ds.uncy) {
      const i = st.gear.map(g => g.cid).lastIndexOf(ds.uncy);
      if (i >= 0) { const nm = st.gear[i].name; st.gear.splice(i, 1); cyPrune(); toast(nm + ' retiré'); }
      return update();
    }
    if (ds.cy) { if (!cyAdd(ds.cy)) toast(cyBlock(CYB[ds.cy])); return update(); }
    if (ds.fam) { window.__ccfam = ds.fam; return update(); }
    if (ds.hlmode) {
      st.hlMode = ds.hlmode;
      st.gear.forEach(g => { if (g.cid && CYB[g.cid]) g.hl = ds.hlmode === 'des' ? rollDice(g.dice) : CYB[g.cid].hl; });
      return update();
    }
    if (ds.reroll !== undefined) { const g = st.gear[+ds.reroll]; g.hl = rollDice(g.dice); toast(`${g.name} : −${g.hl} Humanité`); return update(); }
  });

  root.addEventListener('input', e => {
    const t = e.target, ds = t.dataset;
    if (ds.f) { st[ds.f] = t.value; return update(false); }
    if (ds.l) { st.life[ds.l] = t.value; return update(false); }
    if (t.id === 'ccq') {
      window.__ccq = t.value; const pos = t.selectionStart; update();
      const n = $('#ccq', root); n.focus(); n.setSelectionRange(pos, pos); return;
    }
    if (ds.g !== undefined) {
      const g = st.gear[+ds.g]; g[ds.k] = (ds.k === 'price' || ds.k === 'hl') ? Math.max(0, +t.value || 0) : t.value;
      if (ds.k === 'cat') { if (g.cat !== 'Cyberware') g.hl = 0; return update(); }
      return update(false);
    }
  });

  root.addEventListener('change', e => {
    const t = e.target;
    if (t.id === 'ccpreset' && t.value !== '') {
      const p = PRESETS[+t.value]; st.gear.push({ name: p[0], cat: p[1], price: p[2], hl: p[3] }); return update();
    }
    if (t.id === 'ccimport' && t.files[0]) {
      const fr = new FileReader();
      fr.onload = () => {
        try { const o = JSON.parse(fr.result); if (!o.stats || !o.skills) throw 0; st = Object.assign(blank(), o); update(); toast('Personnage importé'); }
        catch (err) { toast('Fichier invalide'); }
      };
      fr.readAsText(t.files[0]);
    }
  });

  // Rendu initial : reprendre où on en était
  if (st.role) step = 1;

  // Prétiré passé dans l'adresse : createur.html?pregen=david (voir assets/pregens.js)
  (function loadPregen() {
    let id = null; try { id = new URLSearchParams(location.search).get('pregen'); } catch (e) {}
    const P = id && (window.PREGENS || []).find(p => p.id === id);
    if (!P) return;
    try { history.replaceState(null, '', location.pathname); } catch (e) {}
    if (st.handle && st.handle !== P.handle && !confirm(`Remplacer « ${st.handle} » par le prétiré ${P.handle} ?`)) return;
    st = blank();
    Object.assign(st, { handle: P.handle, name: P.name, role: P.role, stats: { ...P.stats }, skills: { ...st.skills, ...P.skills }, life: { ...P.life }, notes: P.notes });
    P.gear.forEach(n => { const p = PRESETS.find(x => x[0] === n); if (p) st.gear.push({ name: p[0], cat: p[1], price: p[2], hl: p[3] }); });
    P.cyber.forEach(cid => cyAdd(cid));
    P.ccustom.forEach(([name, price, hl, cat]) => st.gear.push({ name, cat: cat || 'Cyberware', price, hl, loc: 'Clinique' }));
    save(); step = STEPS.length - 1;
    setTimeout(() => toast(`Prétiré chargé : ${P.handle}`), 300);
  })();
  render();
})();
