import type { Localized } from './editorial';

export const prioritySeo: Record<string, Localized<{ title: string; description: string }>> = {
  '': {
    fr: {
      title: 'Production audiovisuelle internationale',
      description: 'Unmissabl produit des films, des photographies et des contenus de marque pour l’hôtellerie, le tourisme et les marques, dans le monde entier.',
    },
    en: {
      title: 'International film and photography production',
      description: 'Unmissabl produces films, photography and branded content for hotels, tourism organisations and brands worldwide.',
    },
  },
  work: {
    fr: {
      title: 'Réalisations vidéo et photo du collectif',
      description: 'Explorez les films et séries photo de nos talents par secteur, format et lieu de tournage. Chaque projet présente ses images et ses crédits.',
    },
    en: {
      title: 'Selected film and photography work',
      description: 'Explore our filmmakers’ films and photography by industry, format and location. Each project includes its images and credits.',
    },
  },
  'sectors/hospitality': {
    fr: {
      title: 'Production vidéo pour hôtels de luxe',
      description: 'Films de marque, vidéos courtes et photographie pour hôtels de luxe, resorts et groupes hôteliers. Découvrez le film Elewana Collection.',
    },
    en: {
      title: 'Luxury hotel video production',
      description: 'Brand films, short videos and photography for luxury hotels, resorts and hotel groups. Explore the Elewana Collection film.',
    },
  },
  'sectors/travel': {
    fr: {
      title: 'Films et photographie pour le tourisme',
      description: 'Production de films de destination, vidéos courtes et séries photo pour les offices de tourisme et les acteurs du voyage. Découvrez le film des Charentes.',
    },
    en: {
      title: 'Destination films and tourism photography',
      description: 'Destination films, short videos and photography for tourism boards and travel brands. Explore the Charentes destination film.',
    },
  },
  'projects/elewana-collection': {
    fr: {
      title: 'Elewana Collection, film et photos d’hôtellerie',
      description: 'Film et photographies pour Elewana Collection. Découvrez quatre lodges, camps et hôtels en Tanzanie et à Zanzibar, les images et les crédits du projet.',
    },
    en: {
      title: 'Elewana Collection hotel film and photography',
      description: 'A film and photography for Elewana Collection. Explore four lodges, camps and hotels across Tanzania and Zanzibar, with project imagery and credits.',
    },
  },
  contact: {
    fr: {
      title: 'Contact et devis de production audiovisuelle',
      description: 'Échangez avec Matthieu sur votre projet de film ou de photographie. Présentez votre marque, vos besoins, le lieu et la période de tournage.',
    },
    en: {
      title: 'Contact and film production enquiries',
      description: 'Talk to Matthieu about your film or photography project. Share your brand, goals, location and preferred shoot dates.',
    },
  },
};

const offerReferences: Record<string, { projectId: string; label: Localized }> = {
  hospitality: {
    projectId: 'elewana-collection',
    label: { fr: 'Voir le film réalisé pour Elewana Collection', en: 'See the film for Elewana Collection' },
  },
  travel: {
    projectId: 'tom-charentestourism',
    label: { fr: 'Voir le film de destination des Charentes', en: 'See the Charentes destination film' },
  },
};

export function offerReference(sectorId: string) {
  return offerReferences[sectorId];
}
