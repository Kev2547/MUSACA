import { Post, Project, Partner, Category, Dirigeant } from "@/types/database";

export const MOCK_CATEGORIES: Category[] = [
  { id: "cat-1", name: "Santé & Nutrition", slug: "sante-nutrition", description: "Assurance santé communautaire, soins de santé et nutrition", created_at: "2026-01-15T00:00:00Z" },
  { id: "cat-2", name: "Eau, Hygiène & WASH", slug: "eau-hygiene-wash", description: "Lutte contre les maladies hydriques, accès à l'eau et assainissement", created_at: "2026-01-15T00:00:00Z" },
  { id: "cat-3", name: "Mobilisation & Protection", slug: "mobilisation-protection", description: "Plaidoyer institutionnel, voix des sans-voix et protection sociale", created_at: "2026-01-15T00:00:00Z" },
  { id: "cat-4", name: "Actualités", slug: "actualites", description: "Communiqués officiels et nouvelles de la mutuelle à Bunia et Beni", created_at: "2026-01-15T00:00:00Z" },
];

export const MOCK_POSTS: Post[] = [
  {
    id: "post-1",
    title: "17+ Années d'engagement : La MUSACA poursuit l'extension de l'assurance maladie en Ituri et Nord-Kivu",
    slug: "17-ans-engagement-assurance-maladie-ituri-nord-kivu",
    summary: "Créée le 2 avril 2008 à Bunia, la MUSACA continue de promouvoir l'accessibilité financière aux soins de santé de qualité pour toutes les familles.",
    content: `
      <h2>Un modèle pionnier de mutualité de santé en RDC</h2>
      <p>Née de l'initiative du Centre Médical Évangélique de Nyankunde en partenariat avec la Zone de Santé de Bunia et la communauté locale, la MUSACA célèbre plus de 17 ans d'engagement ininterrompu.</p>
      <p>Sous la Direction Exécutive de Mme Meda M'PIANA et la présidence du Conseil d'Administration assuré par M. PEKE ZABA JUSTIN, l'organisation soutient des milliers de ménages face aux risques financiers liés à la maladie.</p>
      <h3>Une extension stratégique de Bunia à Beni</h3>
      <p>Grâce à ses antennes régionales et à la coordination de la Fédération des Mutuelles de Santé de l'Ituri (FEMUSI), la MUSACA garantit le remboursement effectif des soins auprès des structures sanitaires conventionnées.</p>
    `,
    cover_image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=1200&auto=format&fit=crop",
    category_id: "cat-1",
    author_id: "auth-1",
    status: "published",
    is_featured: true,
    views_count: 512,
    published_at: "2026-08-28T10:00:00Z",
    created_at: "2026-08-28T10:00:00Z",
    updated_at: "2026-08-28T10:00:00Z",
    category: MOCK_CATEGORIES[0],
    author: { id: "auth-1", email: "medampianag@gmail.com", full_name: "Direction Exécutive MUSACA", role: "admin", created_at: "2008-04-02T00:00:00Z" }
  },
  {
    id: "post-2",
    title: "Gouvernance inclusive : 53% de représentation féminine au sein du Comité Exécutif",
    slug: "gouvernance-inclusive-parite-femmes-comite-executif",
    summary: "La MUSACA fait de l'intégration du genre un pilier de son efficacité opérationnelle dans la province de l'Ituri et au Nord-Kivu.",
    content: `
      <h2>Une équipe proactive et paritaire</h2>
      <p>Sur les 15 membres composant le Comité Exécutif opérationnel de la MUSACA, 8 sont des femmes (53%), illustrant une gouvernance inclusive et représentative des communautés servies.</p>
      <p>Avec le relais de Mme Judith ZAWADI (Chef d'Antenne Beni), les équipes sur le terrain assurent un coaching de proximité et un suivi de qualité.</p>
    `,
    cover_image: "https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8?q=80&w=1200&auto=format&fit=crop",
    category_id: "cat-3",
    author_id: "auth-1",
    status: "published",
    is_featured: false,
    views_count: 340,
    published_at: "2026-08-22T14:30:00Z",
    created_at: "2026-08-22T14:30:00Z",
    updated_at: "2026-08-22T14:30:00Z",
    category: MOCK_CATEGORIES[2],
    author: { id: "auth-1", email: "medampianag@gmail.com", full_name: "Direction Exécutive MUSACA", role: "admin", created_at: "2008-04-02T00:00:00Z" }
  },
  {
    id: "post-3",
    title: "Campagne WASH & Prévention des maladies hydriques dans la région de Beni",
    slug: "campagne-wash-prevention-maladies-hydriques-beni",
    summary: "Renforcement des capacités communautaires contre les épidémies hydriques, les IST et le VIH/SIDA.",
    content: `
      <h2>Sensibiliser et protéger les ménages vulnérables</h2>
      <p>Parallèlement à la couverture assurance santé, la MUSACA déploie des actions prioritaires de prévention et de santé publique pour réduire la morbidité liée à l'eau insalubre.</p>
      <p>Des ateliers de formation et des distributions de kits d'assainissement sont organisés avec l'appui des partenaires techniques.</p>
    `,
    cover_image: "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?q=80&w=1200&auto=format&fit=crop",
    category_id: "cat-2",
    author_id: "auth-1",
    status: "published",
    is_featured: false,
    views_count: 290,
    published_at: "2026-08-15T09:15:00Z",
    created_at: "2026-08-15T09:15:00Z",
    updated_at: "2026-08-15T09:15:00Z",
    category: MOCK_CATEGORIES[1],
    author: { id: "auth-1", email: "medampianag@gmail.com", full_name: "Direction Exécutive MUSACA", role: "admin", created_at: "2008-04-02T00:00:00Z" }
  }
];

export const MOCK_PROJECTS: Project[] = [
  {
    id: "proj-1",
    title: "Caisse d'Assistance Mutuelle & Assurance Santé",
    slug: "caisse-assistance-mutuelle-assurance-sante",
    summary: "Implantation d'un système pérenne de couverture santé pour les familles en Ituri et Nord-Kivu.",
    content: "Mécanismes de mutualisation des coûts médicaux, prise en charge des soins et remboursement effectif aux prestataires partenaires.",
    cover_image: "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?q=80&w=1200&auto=format&fit=crop",
    domain: "Santé & Nutrition",
    location: "Bunia & Beni, RDC",
    period: "2008 - Présent",
    status: "ongoing",
    is_featured: true,
    created_at: "2026-01-01T00:00:00Z",
    updated_at: "2026-01-01T00:00:00Z"
  },
  {
    id: "proj-2",
    title: "Programme WASH & Santé Publique Préventive",
    slug: "programme-wash-sante-publique",
    summary: "Lutte contre les maladies d'origine hydrique, sensibilisation IST/VIH et kits d'hygiène.",
    content: "Actions de prévention sanitaire, éducation à l'eau potable et assainissement dans les communautés de Bunia et de Beni.",
    cover_image: "https://images.unsplash.com/photo-1541888946425-d0fbb186a5b3?q=80&w=1200&auto=format&fit=crop",
    domain: "Eau, Hygiène & WASH",
    location: "Province de l'Ituri",
    period: "En cours",
    status: "ongoing",
    is_featured: true,
    created_at: "2026-01-01T00:00:00Z",
    updated_at: "2026-01-01T00:00:00Z"
  },
  {
    id: "proj-3",
    title: "Plaidoyer & Voix des Sans-Voix",
    slug: "plaidoyer-voix-des-sans-voix",
    summary: "Défense de l'accès prioritaire des populations vulnérables aux services sociaux de base.",
    content: "Plaidoyer auprès de l'État RDC, des bailleurs et des partenaires pour la protection sociale des familles défavorisées.",
    cover_image: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=1200&auto=format&fit=crop",
    domain: "Mobilisation & Protection",
    location: "Ituri & Nord-Kivu",
    period: "2025 - 2026",
    status: "ongoing",
    is_featured: true,
    created_at: "2026-01-01T00:00:00Z",
    updated_at: "2026-01-01T00:00:00Z"
  }
];

export const MOCK_PARTNERS: Partner[] = [
  {
    id: "part-1",
    name: "Pain pour le Monde",
    description: "Partenaire financier et institutionnel (Appui 2025).",
    logo_url: "/partners/pain-pour-le-monde.svg",
    status: "active",
    display_order: 1,
    created_at: "2025-01-01T00:00:00Z"
  },
  {
    id: "part-2",
    name: "Fonds Humanitaires & UNICEF",
    description: "Réponse d'urgence humanitaire et résilience (2022-2025).",
    logo_url: "/partners/fonds-humanitaires-unicef.svg",
    status: "active",
    display_order: 2,
    created_at: "2022-01-01T00:00:00Z"
  },
  {
    id: "part-3",
    name: "USAID / SLR",
    description: "Appui continu et santé locale (2019+).",
    logo_url: "/partners/usaid-slr.svg",
    status: "active",
    display_order: 3,
    created_at: "2019-01-01T00:00:00Z"
  },
  {
    id: "part-4",
    name: "DIFAEM",
    description: "Institut Médical Allemand (Partenariat 2014).",
    logo_url: "/partners/difaem.svg",
    status: "active",
    display_order: 4,
    created_at: "2014-01-01T00:00:00Z"
  },
  {
    id: "part-5",
    name: "EUPFASS PO",
    description: "Partenariat stratégique de santé (2011-2023).",
    logo_url: "/partners/eupfass-po.svg",
    status: "active",
    display_order: 5,
    created_at: "2011-01-01T00:00:00Z"
  },
  {
    id: "part-6",
    name: "TEAR HOLLAND",
    description: "Premiers appuis institutionnels (2010).",
    logo_url: "/partners/tear-holland.svg",
    status: "active",
    display_order: 6,
    created_at: "2010-01-01T00:00:00Z"
  }
];

export const MOCK_DIRIGEANTS: Dirigeant[] = [
  {
    id: "dir-1",
    name: "Meda M'PIANA",
    role: "Directrice Exécutive & Interlocutrice Principale",
    highlight: "Direction Exécutive",
    description: "Gestion stratégique, plaidoyer institutionnel et suivi opérationnel des programmes en Ituri et au Nord-Kivu.",
    image: "/image1.jpg",
    order_index: 1,
  },
  {
    id: "dir-2",
    name: "PEKE ZABA JUSTIN",
    role: "Président du Conseil d'Administration (PCA)",
    highlight: "Présidence PCA",
    description: "Supervision institutionnelle, orientations stratégiques et gouvernance générale de la Mutuelle.",
    image: "/image2.jpg",
    order_index: 2,
  },
  {
    id: "dir-3",
    name: "Judith ZAWADI",
    role: "Chef d'Antenne Beni",
    highlight: "Antenne Beni",
    description: "Relais opérationnel, coordination des activités de terrain et développement de l'antenne de Beni.",
    image: "/image3.jpg",
    order_index: 3,
  },
];
