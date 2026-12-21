// Toutes les informations du portfolio se modifient ici.
export const PROFIL = {
  prenom: 'Zakaria',
  nom: 'Traoré Zakaria Abdoul Faride',
  titre: 'Licencié en Génie Logiciel',
  diplome: 'Licence en Génie Logiciel',
  pays: 'Burkina Faso',
  telephone: '+226 75 51 67 22',
  email: 'traore33faride@gmail.com',
  github: 'https://github.com/faride33tra',
}

export const ROLES = ['logiciels de gestion', 'applications web', 'solutions ERP', 'applications en réseau local']

export const PROJETS = [
  { id: 'gare', n: '01', nom: 'GARE', type: 'Logiciel de gestion de gare routière', cat: 'Transport',
    desc: 'Une solution complète pour une entreprise de transport : de la vente du billet à l’archivage, sur plusieurs stations.',
    points: ['Billets et réservations', 'QR codes et codes-barres', 'Colis et reçus', 'Agents et rôles', 'Dépenses et recettes', 'Plusieurs stations', 'Archivage des opérations'] },
  { id: 'aschool', n: '02', nom: 'A-SCHOOL', type: 'Logiciel de gestion scolaire', cat: 'Éducation',
    desc: 'La vie d’un établissement réunie dans une application, de la salle de classe au bulletin.',
    points: ['Élèves, enseignants et classes', 'Matières et notes', 'Calcul des résultats', 'Bulletins et documents administratifs'] },
  { id: 'dreamix', n: '03', nom: 'Dreamix', type: 'Plateforme de vote événementiel', cat: 'Web',
    desc: 'Une plateforme de vote en ligne pour les événements.',
    points: ['Système de votes', 'Gestion des participants', 'Gestion des lots', 'Paiement simulé'] },
  { id: 'metiers', n: '04', nom: 'Solutions métiers', type: 'Outils sur mesure', cat: 'Entreprise',
    desc: 'Des solutions adaptées à l’activité de chaque entreprise.',
    points: ['Gestion commerciale et stock', 'Alimentations et commerces', 'Gestion de résidences', 'Télécommunications', 'ERP transit et anacarde'] },
]

export const COMPETENCES = {
  Langages: ['JavaScript', 'TypeScript', 'PHP', 'Python', 'C', 'C++'],
  Frontend: ['HTML5', 'CSS3', 'React.js', 'Tailwind CSS', 'Vite'],
  Backend: ['Node.js', 'NestJS', 'Laravel', 'PHP'],
  'Bases de données': ['MySQL', 'PostgreSQL', 'SQLite'],
  Outils: ['Git et GitHub', 'Docker', 'Tauri', 'Qt Creator', 'XAMPP / WAMP', 'Linux', 'VS Code / Cursor'],
}

export const RESEAUX = [
  { titre: 'Réseaux locaux', texte: 'Mise en place et configuration de postes en réseau, adressage IP et partage de ressources.' },
  { titre: 'Applications multi-postes', texte: 'Développement de logiciels client-serveur fonctionnant sur un réseau local.' },
  { titre: 'Systèmes et équipements', texte: 'Installation et configuration des ordinateurs, des équipements et des systèmes.' },
  { titre: 'Diagnostic et assistance', texte: 'Recherche de pannes, résolution de problèmes et accompagnement des utilisateurs.' },
]

export const AUTRES = ['Analyse UML et Merise', 'Conception et administration de bases de données', 'Développement ERP', 'Logiciels de gestion', 'Maintenance informatique']

export const INTERETS = ['Génie logiciel et web', 'Systèmes d’information et ERP', 'Systèmes et réseaux', 'Cloud et DevOps', 'Cybersécurité', 'Informatique industrielle et minière']

export const PARCOURS = [
  { quand: 'Depuis l’enfance', titre: 'La découverte', texte: 'Une passion née auprès de mon père, informaticien.' },
  { quand: '2022 – 2024', titre: 'Sur le terrain', texte: 'Prestations aux côtés de mon père dans des structures publiques et privées : maintenance, configuration, installation de logiciels, diagnostic et assistance.' },
  { quand: 'Diplôme', titre: 'Licence en Génie Logiciel', texte: 'Conception et développement de logiciels, modélisation et bases de données.' },
  { quand: 'Et maintenant', titre: 'Nouveaux défis', texte: 'Participer à des projets technologiques concrets et répondre aux besoins des entreprises.' },
]
