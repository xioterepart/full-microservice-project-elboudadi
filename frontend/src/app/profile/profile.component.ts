import { Component } from '@angular/core';
import { NgForOf, NgIf } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [NgForOf, NgIf, RouterLink],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.css'
})
export class ProfileComponent {
  name = 'LINA EL BOUDADI';
  headline = 'Étudiante en ingénierie informatique & Master MIAGE IA²';
  summary = [
    "Étudiante en ingénierie informatique à l’EMSI et en Master MIAGE IA² – Intelligence Artificielle Appliquée (Université Côte d’Azur).",
    "À la recherche d’un stage de fin d’études (6 mois, dès février 2026) en Intelligence Artificielle, DevOps ou Développement Full-Stack. Passionnée par l’innovation technologique, je souhaite mettre à profit mes compétences en IA, développement web/mobile et automatisation pour contribuer à un projet performant et innovant."
  ];

  contact = {
    phone: '+212 674-550877',
    email: 'elboudadilina2@gmail.com',
    address: 'Casablanca, Maroc',
    portfolio: 'https://elboudadilina.netlify.app/',
    linkedin: 'https://www.linkedin.com/in/lina-elboudadi'
  };

  experiences = [
    {
      title: 'Développeuse Full-Stack MERN',
      company: 'Stage – Marsa Maroc',
      location: 'Casablanca, Morocco',
      period: 'Juillet 2025 - Septembre 2025',
      bullets: [
        'Développement d’une application web de gestion portuaire (prestations, pesées, tickets douaniers).',
        'Stack : MERN (MongoDB, Express.js, React, Node.js), JWT pour la sécurité, Azure + GitHub Actions pour le déploiement CI/CD.',
        'Intégration d’un module d’IA (YOLOv8) pour la reconnaissance automatique des plaques d’immatriculation.',
        'Réalisation de tests unitaires, fonctionnels et d’intégration pour assurer robustesse et conformité.'
      ]
    },
    {
      title: 'Développeuse Full-Stack PHP',
      company: 'Stage – SADAS Assurances',
      location: 'Casablanca, Morocco',
      period: 'Juillet 2024 - Septembre 2024',
      bullets: [
        "Développement d'un outil de simulation de devis d'assurance pour la gestion de flotte et d'un système de gestion des clients via une plateforme interne sécurisée.",
        'Intégration backend avec PHP et MySQL, mises à jour temps réel en JavaScript, génération de rapports PDF avec FPDF.',
        'Développement d’un système de gestion des clients via une plateforme interne sécurisée.'
      ]
    }
  ];

  skills = [
    {
      category: 'Langages',
      items: ['C', 'C++', 'Java', 'Python', 'PHP', 'JavaScript', 'Kotlin']
    },
    {
      category: 'Web & Mobile',
      items: ['React.js', 'React Native', 'Node.js', 'Express.js', 'Vite', 'Android Studio', 'Firebase', 'Flutter']
    },
    {
      category: 'Frameworks',
      items: ['Symfony', 'Django', 'Flask']
    },
    {
      category: 'Bases de données & Front',
      items: ['MongoDB', 'MySQL', 'Oracle', 'J2EE', 'Angular', 'Supabase']
    },
    {
      category: 'Cloud & DevOps',
      items: ['Git/GitHub', 'GitHub Actions (CI/CD)', 'Azure', 'Docker']
    },
    {
      category: 'IA & Data',
      items: ['Machine Learning', 'Deep Learning', 'YOLOv8 (OCR)', 'Pandas', 'NumPy', 'Prompt engineering', 'RAG', 'Fine tuning', 'Agentic AI']
    },
    {
      category: 'Méthodologies & Outils',
      items: ['Agile/Scrum', 'DevOps', 'ERP', 'Figma', 'Webflow', 'Canva', 'Marketing digital', 'Entrepreneuriat & management']
    }
  ];

  projects = [
    'Site web de bibliothèque en ligne avec Django',
    'Projet MindFlow – Application mobile de bien-être assistée par IA (PFA)',
    'Gestion de réservation de billets de cinéma en Java',
    'Gestion des sauvegardes automatiques en Bash sur Linux',
    "Implémentation de l'algorithme de Ford-Bellman en Java",
    'Thèse : Navigating the Ethical Landscape of Generative AI'
  ];

  education = [
    {
      program: 'Cycle d’ingénierie en Informatique et Réseaux – Spécialisation IA (5ᵉ année)',
      school: 'EMSI – École Marocaine des Sciences de l’Ingénieur',
      period: '2025 - En cours'
    },
    {
      program: 'Master MIAGE IA² – Intelligence Artificielle Appliquée (double diplomation)',
      school: 'EMSI – Université Côte d’Azur (Sophia Antipolis)',
      period: '2025 - En cours'
    },
    {
      program: 'Classe préparatoire intégrée – Filière ingénierie',
      school: 'EMSI – École Marocaine des Sciences de l’Ingénieur',
      period: '2021 - 2023'
    },
    {
      program: 'Baccalauréat en Sciences de la Vie et de la Terre (BIOF)',
      school: 'Groupe Scolaire le Cèdre',
      period: '2021'
    }
  ];

  engagements = [
    'Déléguée de classe (5 ans) : interface entre étudiants et administration.',
    'Ambassadrice de l’EMSI : représentation de l’école lors d’événements.',
    'Product Designer – SLTverse : conception d’expériences digitales immersives.'
  ];

  languages = [
    { name: 'Anglais', level: 'Intermédiaire avancé' },
    { name: 'Français', level: 'Intermédiaire' },
    { name: 'Arabe', level: 'Langue maternelle' }
  ];

  interests = [
    'Sports et activités physiques',
    'Arts et créativité (art numérique)',
    'Lecture et écriture',
    'Musique et spectacles'
  ];
}
