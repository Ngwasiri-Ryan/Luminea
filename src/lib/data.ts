export type Product = {
  id: number;
  name: string;
  category: 'Cleansers' | 'Serums' | 'Moisturizers' | 'Sunscreens';
  concern: 'Acne' | 'Dryness' | 'Aging' | 'Pigmentation';
  finish: 'Matte' | 'Dewy' | 'Natural';
  price: number;
  rating: number;
  reviewCount: number;
  image: string;
  description: string;
  shortDescription: string;
};

export type Testimonial = {
  id: number;
  name: string;
  avatar: string;
  rating: number;
  quote: string;
};

const products: Product[] = [
  {
    id: 1,
    name: 'AuraCleanse Gentle Gel',
    category: 'Cleansers',
    concern: 'Dryness',
    finish: 'Natural',
    price: 38.00,
    rating: 4.8,
    reviewCount: 124,
    image: 'https://picsum.photos/600/600',
    shortDescription: 'A pH-balanced cleanser for a soft, supple feel.',
    description: 'Experience a sublime cleanse with our AuraCleanse Gentle Gel. Formulated with pearl extract and hyaluronic acid, it effortlessly removes impurities while hydrating the skin, leaving it feeling soft, supple, and refreshed. Perfect for all skin types, especially those with sensitive or dry skin.',
  },
  {
    id: 2,
    name: 'Starlight Radiance Serum',
    category: 'Serums',
    concern: 'Aging',
    finish: 'Dewy',
    price: 75.00,
    rating: 4.9,
    reviewCount: 230,
    image: 'https://picsum.photos/600/600',
    shortDescription: 'Visibly reduces fine lines and boosts luminosity.',
    description: 'Unlock timeless radiance. Our Starlight Serum is a potent blend of peptides and Vitamin C, designed to visibly reduce fine lines, firm skin, and boost luminosity. The lightweight, silky texture absorbs instantly for a lit-from-within glow.',
  },
  {
    id: 3,
    name: 'CloudCover Day Cream',
    category: 'Moisturizers',
    concern: 'Dryness',
    finish: 'Natural',
    price: 55.00,
    rating: 4.7,
    reviewCount: 189,
    image: 'https://picsum.photos/600/600',
    shortDescription: 'Lightweight hydration with a velvety finish.',
    description: 'Wrap your skin in a comforting embrace. CloudCover Day Cream provides lasting hydration without feeling heavy. Its whipped texture, infused with ceramides and orchid stem cells, fortifies the skin barrier and provides a smooth, velvety canvas for makeup or a fresh-faced day.',
  },
  {
    id: 4,
    name: 'SunGuard Sheer Protect SPF 50',
    category: 'Sunscreens',
    concern: 'Pigmentation',
    finish: 'Natural',
    price: 42.00,
    rating: 4.9,
    reviewCount: 312,
    image: 'https://picsum.photos/600/600',
    shortDescription: 'Invisible, broad-spectrum protection.',
    description: 'Your essential final step. SunGuard Sheer Protect offers broad-spectrum SPF 50 protection in a weightless, invisible formula. It defends against UVA/UVB rays and environmental aggressors, preventing premature aging and pigmentation without leaving a white cast.',
  },
  {
    id: 5,
    name: 'Midnight Renewal Oil',
    category: 'Serums',
    concern: 'Aging',
    finish: 'Dewy',
    price: 82.00,
    rating: 4.8,
    reviewCount: 155,
    image: 'https://picsum.photos/600/600',
    shortDescription: 'A restorative overnight treatment.',
    description: 'Wake up to revitalized skin. This luxurious facial oil works overnight to repair and regenerate. A blend of bakuchiol, squalane, and precious oils deeply nourishes, improves elasticity, and restores a youthful glow by morning.',
  },
  {
    id: 6,
    name: 'PoreRefine Clarifying Toner',
    category: 'Cleansers',
    concern: 'Acne',
    finish: 'Matte',
    price: 32.00,
    rating: 4.6,
    reviewCount: 98,
    image: 'https://picsum.photos/600/600',
    shortDescription: 'Minimizes pores and controls excess oil.',
    description: 'Achieve perfect balance. Our PoreRefine Clarifying Toner uses a gentle BHA and witch hazel blend to exfoliate within the pores, reducing congestion and controlling shine. Skin is left feeling clean, refreshed, and perfectly prepped for subsequent treatments.',
  },
  {
    id: 7,
    name: 'HydraBloom Essence',
    category: 'Moisturizers',
    concern: 'Dryness',
    finish: 'Dewy',
    price: 48.00,
    rating: 4.9,
    reviewCount: 210,
    image: 'https://picsum.photos/600/600',
    shortDescription: 'A splash of intense, watery hydration.',
    description: 'Quench thirsty skin instantly. This featherlight essence floods skin with moisture from rosewater and sodium PCA. It plumps fine lines, enhances the absorption of your serum, and leaves a dewy, glass-skin finish.',
  },
  {
    id: 8,
    name: 'EvenGlow Brightening Serum',
    category: 'Serums',
    concern: 'Pigmentation',
    finish: 'Natural',
    price: 78.00,
    rating: 4.7,
    reviewCount: 180,
    image: 'https://picsum.photos/600/600',
    shortDescription: 'Targets dark spots and evens skin tone.',
    description: 'Reveal a more even, luminous complexion. Our EvenGlow serum features niacinamide and tranexamic acid to effectively target discoloration and stubborn dark spots. With consistent use, skin appears brighter, clearer, and beautifully uniform.',
  },
];

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: 'Olivia R.',
    avatar: 'OR',
    rating: 5,
    quote: 'The Starlight Radiance Serum is my holy grail. My skin has never looked so bright and felt so firm. It’s worth every penny!',
  },
  {
    id: 2,
    name: 'Ben Carter',
    avatar: 'BC',
    rating: 5,
    quote: 'I have sensitive skin and the AuraCleanse gel is a dream. It cleanses thoroughly without any irritation or tightness. Highly recommend.',
  },
  {
    id: 3,
    name: 'Sophia L.',
    avatar: 'SL',
    rating: 4,
    quote: 'CloudCover Day Cream is wonderfully light yet very moisturizing. My makeup applies so much smoother on top of it. I just wish it came in a larger size!',
  },
  {
    id: 4,
    name: 'James P.',
    avatar: 'JP',
    rating: 5,
    quote: 'Finally, a sunscreen that doesn’t feel like sunscreen! SunGuard is completely invisible and feels amazing on the skin. An everyday essential.',
  },
  {
    id: 5,
    name: 'Isabella M.',
    avatar: 'IM',
    rating: 5,
    quote: 'The Midnight Renewal Oil is pure luxury. I wake up and my skin is so soft and glowing. The scent is also incredibly relaxing.',
  },
];

export const getProducts = () => products;

export const getFeaturedProducts = () => products.slice(0, 4);

export const getProductById = (id: number) => products.find(p => p.id === id);

export const getTestimonials = () => testimonials;

export const getProductCategories = () => Array.from(new Set(products.map(p => p.category)));
export const getProductConcerns = () => Array.from(new Set(products.map(p => p.concern)));
export const getProductFinishes = () => Array.from(new Set(products.map(p => p.finish)));
