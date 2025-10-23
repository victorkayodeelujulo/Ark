import { Product, User, Playlist, Reel, QuickLink, ChatUser, ChatMessage, Genre } from './types';

// This is a valid, clean data URI for the purple sunburst logo.
export const ARKAENIA_LOGO = "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjQiIGhlaWdodD0iNjQiIHZpZXdCb3g9IjAgMCA2NCA2NCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDA/c3ZnIj4KPGNpcmNsZSBjeD0iMzIiIGN5PSIzMiIgcj0iMTEuNSIgZmlsbD0iIzVDMkQ5MSIvPgo8cGF0aCBkPSJNMzIgMTZjMCAwIDQgMyA0IDhjMCA1LTMgOC0zIDh2MWMwIDAgMy0zIDMtOGMwLTUgNC04IDQtOHYtMWMwIDAgLTQgMy00IDhjMC01IDMtOCAzLTh2LTFjMCAwLTMgMy0zIDhjMC01LTQtOC00LTh2LTFaIiBmaWxsPSIjNUMyRDkxIi8+CjxwYXRoIGQ9Ik00OCAzMmMwIDAgLTMgNC04IDQgLTMgMC04LTMtOCAtdjFoMWMwIDAgMyAzIDggMyAzIDAgOC00IDgtNHYxSDRjMCAwIDMgMCA4IC00YzUtNCAzLTggMy04aC0xYzAgMCAzIDUgOCAxYzAgLTUgLTQgOC00IDhoLTFjMCAwIDAgLTUgMy04YzMgMCA4IDMgOCA0aC0xWiIgZmlsbD0iIzVDMkQ5MSIvPgo8cGF0aCBkPSJNMzIgNDhjMCAwLTQgLTMtNC04YzAtNSAzLTggMy04di0xYzAgMC0zIDMtMyA4YzAgNS00IDgtNCA4djFjMCAwIDQgLTMgNC04YzAgNS0zIDgtMyA4djFjMCAwIDMgLTMgMy04YzAgNSA0IDggNCA4djFaIiBmaWxsPSIjNUMyRDkxIi8+CjxwYXRoIGQ9Ik0xNiAzMmMwIDAgMy00IDgtNGMzIDAgOCAzIDggNHYtMWgtMWMwIDAtMy0zLTgtM2MtMyAwLTggNCAvLTQgNC00IDQgLTMgOC0zIDhoMWMwIDAtMy01LTgtMWMwIDUgNCAvLTggNCAvLTggNCAvLTggOCAzaDFjMCAwIDAtNS0zLThjLTMgMC04LTMtOCA0di0xWiIgZmlsbD0iIzVDMkQ5MSIvPgo8cGF0aCBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGNsaXAtcnVsZT0iZXZlbm9kZCIgZD0iTTMyIDQ0QzQyLjk0MTEgNDQgNTIgMzQuOTQxMSA1MiAzMkM1MiAyMS4wNTg5IDQyLjk0MTEgMTIgMzIgMTJDMjEuMDU4OSAxMiAxMiAyMS4wNTg5IDEyIDMyQzEyIDM0Ljk0MTEgMjEuMDU4OSANCjQ0IDMyIDQ0Wk0zMiA0NkM0NC4xNTAzIDQ2IDU0IDM2LjE1MDMgNTQgMzJDNTAgMjcuODM5NyA0NC4xNTAzIDI2IDMyIDI2QzE5LjgzOTcgMjYgMTQgMjcuODM5NyAxNCAzMkMxNCAzNi4xNTAzIDE5LjgzOTcgNDYgMzIgNDZaIiANCjZpbGw9IiM1QzJEOTEiLz4KPC9zdmc+";

export const PRODUCTS: Product[] = [
  { id: 'p1', name: 'Oversized Wool Blazer', brand: 'The Row', price: 450.00, imageUrl: 'https://images.unsplash.com/photo-1620799140408-edc6d5f96329?q=80&w=800' },
  { id: 'p2', name: 'Chunky Knit Cardigan', brand: 'A.P.C.', price: 280.50, imageUrl: 'https://images.unsplash.com/photo-1616258829379-2745a3a41595?q=80&w=800' },
  { id: 'p3', name: 'Minimalist Gold Hoops', brand: 'Mejuri', price: 95.00, imageUrl: 'https://images.unsplash.com/photo-1615211603504-a5e87d468944?q=80&w=800' },
  { id: 'p4', name: 'Leather Ankle Boots', brand: 'Dr. Martens', price: 180.75, imageUrl: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=800' },
  { id: 'p5', name: 'High-Waist Straight Jeans', brand: 'Levi\'s', price: 110.00, imageUrl: 'https://images.unsplash.com/photo-1604176354204-9268737828e4?q=80&w=800' },
  { id: 'p6', name: 'Silk Slip Dress', brand: 'Reformation', price: 220.25, imageUrl: 'https://images.unsplash.com/photo-1595304128015-84954b41a547?q=80&w=800' },
  { id: 'p7', name: 'Classic Trench Coat', brand: 'Burberry', price: 1250.00, imageUrl: 'https://images.unsplash.com/photo-1576722247133-7284bab5f4a6?q=80&w=800' },
  { id: 'p8', name: 'Cashmere Crewneck', brand: 'Everlane', price: 150.00, imageUrl: 'https://images.unsplash.com/photo-1586968032336-d86b7f363c4b?q=80&w=800' },
  { id: 'p9', name: 'Linen Button-Up Shirt', brand: 'J.Crew', price: 85.00, imageUrl: 'https://images.unsplash.com/photo-1607345366928-199ea26cfe3e?q=80&w=800' },
  { id: 'p10', name: 'Tailored Trousers', brand: 'Vince', price: 320.00, imageUrl: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?q=80&w=800' },
];

export const DEFAULT_USER: User = {
  name: 'Alex Doe',
  email: 'alex.doe@example.com',
  phone: '+1 (555) 123-4567',
  avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400',
};

export const STORIES: Reel[] = [
    { id: 's1', userName: 'stylemaven', thumbnailUrl: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=400' },
    { id: 's2', userName: 'urbanexplorer', thumbnailUrl: 'https://images.unsplash.com/photo-1545291730-faff8ca1d4b0?q=80&w=400' },
    { id: 's3', userName: 'cozycorner', thumbnailUrl: 'https://images.unsplash.com/photo-1619118399583-96b1cce0b8a1?q=80&w=400' },
    { id: 's4', userName: 'vintagevibes', thumbnailUrl: 'https://images.unsplash.com/photo-1541108564883-bec8126021f5?q=80&w=400' },
    { id: 's5', userName: 'beachlife', thumbnailUrl: 'https://images.unsplash.com/photo-1502759683299-cdcd6974244f?q=80&w=400' },
    { id: 's6', userName: 'nightoutfit', thumbnailUrl: 'https://images.unsplash.com/photo-1543108621-3d9a0496159e?q=80&w=400' },
];

export const QUICK_LINKS: QuickLink[] = [
    { id: 'ql1', title: 'Summer Cozy', productIds: ['p5', 'p9'], imageUrls: ['https://images.unsplash.com/photo-1568945283491-da2d80d2a84e?q=80&w=400', 'https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?q=80&w=400', 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?q=80&w=400', 'https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=400'] },
    { id: 'ql2', title: 'Date Night', productIds: ['p6', 'p3'], imageUrls: ['https://images.unsplash.com/photo-1612336343553-6a350172084c?q=80&w=400', 'https://images.unsplash.com/photo-1600411832986-5a347902507c?q=80&w=400', 'https://images.unsplash.com/photo-1590378393963-222c19e7a834?q=80&w=400', 'https://images.unsplash.com/photo-1611312449412-6cefac58c24f?q=80&w=400'] },
    { id: 'ql3', title: 'Work From Home', productIds: ['p2', 'p8'], imageUrls: ['https://images.unsplash.com/photo-1624385191483-e29126938210?q=80&w=400', 'https://images.unsplash.com/photo-1588117260148-b4782674e773?q=80&w=400', 'https://images.unsplash.com/photo-1495360010541-f48722b34f7d?q=80&w=400', 'https://images.unsplash.com/photo-1521119989659-a83eee488004?q=80&w=400'] },
    { id: 'ql4', title: 'Formal', productIds: ['p1', 'p7', 'p10'], imageUrls: ['https://images.unsplash.com/photo-1515622472312-786d01b8fd3c?q=80&w=400', 'https://images.unsplash.com/photo-1598449178711-3e4e1a1b41dc?q=80&w=400', 'https://images.unsplash.com/photo-1520854221256-17451cc331bf?q=80&w=400', 'https://images.unsplash.com/photo-1599370390197-2699a7407942?q=80&w=400'] },
];

export const PLAYLISTS: Playlist[] = [
  { id: 'pl1', title: 'Harmattan airy', description: 'Light, breezy, and effortlessly chic for the season.', coverUrl: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=400', productIds: ['p5', 'p6', 'p9'] },
  { id: 'pl2', title: 'Office Casual', description: 'Polished yet comfortable looks for the modern professional.', coverUrl: 'https://images.unsplash.com/photo-1552902251-a4e434f3b0b7?q=80&w=400', productIds: ['p1', 'p8', 'p10'] },
  { id: 'pl3', title: 'Weekend Getaway', description: 'Versatile pieces perfect for a quick escape.', coverUrl: 'https://images.unsplash.com/photo-1501555184143-6c1a1f0f9420?q=80&w=400', productIds: ['p2', 'p4', 'p5'] },
  { id: 'pl4', title: 'Bougee Lagos Vibes', description: 'Bold, confident, and ready for the city lights.', coverUrl: 'https://images.unsplash.com/photo-1617051393169-0708b58430f8?q=80&w=400', productIds: ['p3', 'p6', 'p7'] },
  { id: 'pl5', title: 'Minimalist Dreams', description: 'Clean lines, neutral tones, and timeless style.', coverUrl: 'https://images.unsplash.com/photo-1528991435120-e73e05a58824?q=80&w=400', productIds: ['p1', 'p3', 'p8', 'p10'] },
];

export const GENRES: Genre[] = [
    { id: 'g1', name: 'Streetwear', color: '#ff6347', imageUrl: 'https://images.unsplash.com/photo-1576053139958-e24873887267?q=80&w=200' },
    { id: 'g2', name: 'Minimalist', color: '#708090', imageUrl: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?q=80&w=200' },
    { id: 'g3', name: 'Vintage', color: '#8b4513', imageUrl: 'https://images.unsplash.com/photo-1565538142479-782fdd74a36f?q=80&w=200' },
    { id: 'g4', name: 'Formal', color: '#4682b4', imageUrl: 'https://images.unsplash.com/photo-1519892300165-cb5542fb47c7?q=80&w=200' },
    { id: 'g5', name: 'Bohemian', color: '#daa520', imageUrl: 'https://images.unsplash.com/photo-1598744046337-fd5f783b9944?q=80&w=200' },
];

export const CHAT_USERS: { [id: string]: ChatUser } = {
  'user-me': { id: 'user-me', name: 'You', avatarUrl: DEFAULT_USER.avatarUrl },
  'user-friend1': { id: 'user-friend1', name: 'Chloe', avatarUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=400' },
  'user-friend2': { id: 'user-friend2', name: 'Mark', avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400' },
};

export const INITIAL_MESSAGES: ChatMessage[] = [
  { id: 'msg1', senderId: 'user-friend1', text: "Hey! I found this amazing blazer. What do you think?", timestamp: "10:30 AM" },
  { id: 'msg2', senderId: 'user-me', text: "Ooh, I love that! It would look great with those trousers we saw last week.", timestamp: "10:31 AM" },
  { id: 'msg3', senderId: 'user-friend2', text: "Totally. Or maybe with some dark wash jeans for a more casual look?", timestamp: "10:31 AM" },
  { id: 'msg4', senderId: 'user-friend1', imageUrl: PRODUCTS[0].imageUrl, timestamp: "10:32 AM" },
];
