export interface Video {
  id: string;
  username: string;
  userAvatar: string;
  videoUrl: string;
  description: string;
  likes: number;
  comments: number;
  shares: number;
  isChallengeVideo: boolean;
  challengeName?: string;
  challengePrize?: number;
}

export const videos: Video[] = [
  {
    id: '1',
    username: 'aya_afrique',
    userAvatar: 'https://images.unsplash.com/photo-1523824921871-d6f1a15151f1?q=80&w=100&auto=format&fit=crop',
    videoUrl: 'https://images.unsplash.com/photo-1574158622682-e40e69881006?q=80&w=1280&auto=format&fit=crop',
    description: 'Ma nouvelle danse traditionnelle! 🌍 #DanseAfricaine #Culture',
    likes: 15420,
    comments: 283,
    shares: 547,
    isChallengeVideo: true,
    challengeName: 'DanseCulturelle',
    challengePrize: 5000
  },
  {
    id: '2',
    username: 'chef_paolo',
    userAvatar: 'https://images.unsplash.com/photo-1531384441138-2736e62e0919?q=80&w=100&auto=format&fit=crop',
    videoUrl: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1280&auto=format&fit=crop',
    description: 'Recette du jour : Jollof Rice comme chez maman! 🍚 #Cuisine #JollofRice',
    likes: 9872,
    comments: 342,
    shares: 287,
    isChallengeVideo: false
  },
  {
    id: '3',
    username: 'tech_lagos',
    userAvatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=100&auto=format&fit=crop',
    videoUrl: 'https://images.unsplash.com/photo-1531297484001-80022131f5a1?q=80&w=1280&auto=format&fit=crop',
    description: 'Découvrez les nouvelles technologies qui transforment l\'Afrique! 💻 #TechAfrique #Innovation',
    likes: 7651,
    comments: 129,
    shares: 431,
    isChallengeVideo: false
  },
  {
    id: '4',
    username: 'mode_africaine',
    userAvatar: 'https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?q=80&w=100&auto=format&fit=crop',
    videoUrl: 'https://images.unsplash.com/photo-1544441892-794166f1e3be?q=80&w=1280&auto=format&fit=crop',
    description: 'Collection printemps 2025 - Fusion de styles modernes et traditionnels 👗 #ModeAfricaine',
    likes: 12540,
    comments: 462,
    shares: 873,
    isChallengeVideo: true,
    challengeName: 'StyleAfricain',
    challengePrize: 3000
  },
  {
    id: '5',
    username: 'voyage_afrique',
    userAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=100&auto=format&fit=crop',
    videoUrl: 'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?q=80&w=1280&auto=format&fit=crop',
    description: 'Safari au Kenya - Une expérience inoubliable! 🦁 #Voyage #Safari #Kenya',
    likes: 18743,
    comments: 521,
    shares: 1245,
    isChallengeVideo: false
  }
];

export const challenges = [
  {
    id: 'c1',
    name: 'DanseCulturelle',
    description: 'Montrez votre danse traditionnelle et gagnez jusqu\'à 5000 €!',
    prize: 5000,
    participants: 3450,
    endDate: '2025-09-15',
    sponsor: 'AfriCulture'
  },
  {
    id: 'c2',
    name: 'StyleAfricain',
    description: 'Présentez votre tenue africaine moderne et gagnez 3000 €!',
    prize: 3000,
    participants: 2180,
    endDate: '2025-09-20',
    sponsor: 'AfriMode'
  },
  {
    id: 'c3',
    name: 'CuisineLocale',
    description: 'Partagez votre recette traditionnelle pour gagner 2000 €!',
    prize: 2000,
    participants: 1570,
    endDate: '2025-09-25',
    sponsor: 'Saveurs d\'Afrique'
  }
];

export const users = [
  {
    id: 'u1',
    username: 'aya_afrique',
    fullName: 'Aya Diallo',
    avatar: 'https://images.unsplash.com/photo-1523824921871-d6f1a15151f1?q=80&w=100&auto=format&fit=crop',
    followers: 125000,
    following: 350,
    totalLikes: 2500000,
    bio: 'Danseuse & Créatrice de contenu | Passionnée de culture africaine',
    earnings: 12500,
    videos: 87
  },
  {
    id: 'u2',
    username: 'chef_paolo',
    fullName: 'Paul Ndaye',
    avatar: 'https://images.unsplash.com/photo-1531384441138-2736e62e0919?q=80&w=100&auto=format&fit=crop',
    followers: 78000,
    following: 245,
    totalLikes: 1200000,
    bio: 'Chef cuisinier | Fusion cuisine africaine | Ateliers culinaires',
    earnings: 8200,
    videos: 64
  },
  {
    id: 'u3',
    username: 'tech_lagos',
    fullName: 'Emmanuel Osei',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=100&auto=format&fit=crop',
    followers: 95000,
    following: 420,
    totalLikes: 1850000,
    bio: 'Tech enthusiast | Entrepreneur | Passionné d\'innovation africaine',
    earnings: 9800,
    videos: 76
  }
];

export interface Notification {
  id: string;
  type: 'like' | 'comment' | 'follow' | 'challenge' | 'earning';
  username: string;
  avatar: string;
  content: string;
  time: string;
}

export const notifications: Notification[] = [
  {
    id: 'n1',
    type: 'like',
    username: 'chef_paolo',
    avatar: 'https://images.unsplash.com/photo-1531384441138-2736e62e0919?q=80&w=100&auto=format&fit=crop',
    content: 'a aimé votre vidéo',
    time: '2 min'
  },
  {
    id: 'n2',
    type: 'comment',
    username: 'tech_lagos',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=100&auto=format&fit=crop',
    content: 'a commenté: "Super contenu!"',
    time: '15 min'
  },
  {
    id: 'n3',
    type: 'follow',
    username: 'mode_africaine',
    avatar: 'https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?q=80&w=100&auto=format&fit=crop',
    content: 'vous suit maintenant',
    time: '1h'
  },
  {
    id: 'n4',
    type: 'challenge',
    username: 'AfriCulture',
    avatar: 'https://images.unsplash.com/photo-1617071807924-46274437c6d6?q=80&w=100&auto=format&fit=crop',
    content: 'vous invite au défi DanseCulturelle',
    time: '3h'
  },
  {
    id: 'n5',
    type: 'earning',
    username: 'TikAfrik',
    avatar: '',
    content: 'Vous avez gagné 500€ avec votre dernière vidéo!',
    time: '1j'
  }
];

export const earnings = {
  total: 12500,
  thisMonth: 2800,
  pending: 750,
  history: [
    { month: 'Jan', amount: 1200 },
    { month: 'Fév', amount: 1500 },
    { month: 'Mar', amount: 1350 },
    { month: 'Avr', amount: 1800 },
    { month: 'Mai', amount: 2100 },
    { month: 'Juin', amount: 1950 },
    { month: 'Juil', amount: 2300 },
    { month: 'Août', amount: 2800 }
  ],
  paymentMethods: ['Orange Money', 'Wave', 'MTN Mobile Money']
};
