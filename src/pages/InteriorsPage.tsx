import React from 'react';
import { SectorLiveCatalogView, LiveCategoryCardItem } from '../components/sections/SectorLiveCatalogView';
import { SectorFaqSection, SectorFaqItem } from '../components/sections/SectorFaqSection';
import { SectorMoreImagesSection, SectorGalleryPhoto } from '../components/sections/SectorMoreImagesSection';

import bannerImg from '../assets/images/interiors_exports_banner.webp';

import galleryKitchenBath from '../assets/images/interiors_gallery_kitchen_bath.webp';
import galleryHotelLounge from '../assets/images/interiors_gallery_hotel_lounge.webp';
import galleryCorporateOffice from '../assets/images/interiors_gallery_corporate_office.webp';
import galleryLuxuryLiving from '../assets/images/interiors_gallery_luxury_living.webp';

const INTERIORS_FAQS: SectorFaqItem[] = [
  {
    question: '1. What types of home and commercial interior products are available in India?',
    paragraphs: [
      'India offers a wide range of home and commercial interior products, including furniture, modular kitchens, wardrobes, lighting solutions, flooring materials, wall panels, decorative products, office furniture, doors, windows, sanitary fittings and interior accessories. These products cater to residential, commercial, hospitality and corporate projects.',
    ],
  },
  {
    question: '2. Which are the major home and commercial interior products exported from India?',
    paragraphs: [
      'India exports various interior products, including wooden furniture, modular furniture, home décor, decorative lighting, marble and granite, tiles, flooring materials, handicrafts, office furniture, doors, architectural fittings and customized interior solutions. Indian suppliers offer products in different designs, materials and specifications for international markets.',
    ],
  },
  {
    question: '3. What are the major applications of home and commercial interior products?',
    paragraphs: [
      'Interior products are widely used in residential homes, apartments, villas, hotels, restaurants, offices, shopping malls, retail stores, hospitals, educational institutions and commercial buildings. They enhance functionality, comfort, aesthetics and space utilization.',
    ],
  },
  {
    question: '4. Does India export home and commercial interior products to international markets?',
    paragraphs: [
      'Yes. India is an important sourcing destination for furniture, home décor, architectural materials and interior products. Indian manufacturers and exporters supply international buyers across the Middle East, Europe, North America, Africa and Asia through customized orders, wholesale supplies and bulk export shipments.',
    ],
  },
  {
    question: '5. What factors should international buyers consider when purchasing interior products?',
    paragraphs: [
      'International buyers should consider product design, material quality, dimensions, durability, finishing, customization options, manufacturing standards, certifications, pricing, packaging and shipping arrangements. Buyers should also review product samples and technical specifications before confirming bulk orders.',
    ],
  },
  {
    question: '6. Which home and commercial interior products have strong demand in international markets?',
    paragraphs: [
      'Furniture, modular kitchens, office furniture, decorative lighting, wooden products, flooring materials, wall panels, home décor accessories, bathroom fittings, doors, windows and customized interior solutions have demand across international markets. Demand varies depending on construction activities, real estate development and interior design trends.',
    ],
  },
  {
    question: '7. What are the future opportunities in the home and commercial interiors industry?',
    paragraphs: [
      'The industry offers significant opportunities through modern residential developments, luxury housing, hospitality projects, commercial infrastructure, smart homes, sustainable materials, modular furniture and customized interior solutions. Growing global demand creates opportunities for international sourcing, bulk trading, furniture exports and long-term business partnerships.',
    ],
  },
];

const INTERIORS_CATEGORIES: LiveCategoryCardItem[] = [
  {
    title: 'Home Furniture',
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=640&q=75',
    items: ['Sofas', 'Beds', 'Dining Tables', 'Chairs', 'Wardrobes', 'Coffee Tables', 'TV Units', 'Bookshelves'],
  },
  {
    title: 'Office Furniture',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=640&q=75',
    items: ['Office Desks', 'Executive Chairs', 'Conference Tables', 'Workstations', 'Reception Desks', 'Filing Cabinets', 'Office Storage Units'],
  },
  {
    title: 'Kitchen Interiors',
    image: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=640&q=75',
    items: ['Modular Kitchens', 'Kitchen Cabinets', 'Kitchen Countertops', 'Kitchen Island Units', 'Pantry Storage Units', 'Kitchen Accessories'],
  },
  {
    title: 'Bedroom Interiors',
    image: 'https://live.staticflickr.com/3767/9053899485_5d4250ba59.jpg',
    items: ['Bedroom Furniture', 'Bedside Tables', 'Dressing Tables', 'Wardrobes', 'Headboards', 'Storage Cabinets'],
  },
  {
    title: 'Living Room Interiors',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=640&q=75',
    items: ['Sofa Sets', 'TV Cabinets', 'Wall Panels', 'Display Units', 'Centre Tables', 'Decorative Shelves'],
  },
  {
    title: 'Flooring Materials',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=640&q=75',
    items: ['Wooden Flooring', 'Laminate Flooring', 'Vinyl Flooring', 'Marble Flooring', 'Granite Flooring', 'Ceramic Tiles', 'Porcelain Tiles'],
  },
  {
    title: 'Doors & Windows',
    image: 'https://live.staticflickr.com/6161/6186043233_fd476cbcf4_b.jpg',
    items: ['Wooden Doors', 'Aluminium Doors', 'Glass Doors', 'UPVC Windows', 'Aluminium Windows', 'Sliding Doors', 'Interior Partitions'],
  },
  {
    title: 'Lighting & Electrical Interiors',
    image: 'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=640&q=75',
    items: ['LED Lights', 'Chandeliers', 'Pendant Lights', 'Wall Lights', 'Ceiling Lights', 'Decorative Lamps', 'Smart Lighting Systems'],
  },
  {
    title: 'Wall & Ceiling Materials',
    image: 'https://live.staticflickr.com/3307/4596152014_447bed5573_b.jpg',
    items: ['Wall Panels', 'PVC Wall Panels', 'Wooden Wall Panels', 'Gypsum Boards', 'False Ceiling Materials', 'Wallpaper', 'Decorative Laminates'],
  },
  {
    title: 'Bathroom & Sanitary Interiors',
    image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=640&q=75',
    items: ['Wash Basins', 'Bathroom Cabinets', 'Bathtubs', 'Shower Panels', 'Bathroom Mirrors', 'Faucets & Taps', 'Sanitary Ware'],
  },
  {
    title: 'Hotel & Restaurant Interiors',
    image: 'https://live.staticflickr.com/3176/2603179299_b70ed1f4dd_b.jpg',
    items: ['Hotel Furniture', 'Restaurant Furniture', 'Reception Counters', 'Banquet Furniture', 'Restaurant Tables', 'Decorative Lighting', 'Hotel Room Furniture'],
  },
  {
    title: 'Commercial Interior Products',
    image: 'https://live.staticflickr.com/65535/47955063506_9ee4337660_b.jpg',
    items: ['Retail Store Furniture', 'Display Racks', 'Showroom Furniture', 'Shopping Mall Fixtures', 'Office Partitions', 'Commercial Shelving', 'Exhibition Stands'],
  },
  {
    title: 'Home Décor & Accessories',
    image: 'https://images.unsplash.com/photo-1638256049277-d405173a560b?auto=format&fit=crop&w=640&q=75',
    items: ['Curtains', 'Carpets', 'Rugs', 'Decorative Mirrors', 'Wall Art', 'Vases', 'Decorative Items', 'Cushion Covers'],
  },
  {
    title: 'Outdoor & Garden Furniture',
    image: 'https://live.staticflickr.com/8124/8708405117_2b654e5bb6_b.jpg',
    items: ['Outdoor Sofas', 'Garden Chairs', 'Patio Tables', 'Balcony Furniture', 'Outdoor Lighting', 'Garden Décor'],
  },
];

const MORE_IMAGES: SectorGalleryPhoto[] = [
  { src: galleryKitchenBath, caption: 'Modular Marble Kitchens & Luxury Bathroom Suites' },
  { src: galleryHotelLounge, caption: 'Hospitality Lobby Interiors & Bespoke Chandeliers' },
  { src: galleryCorporateOffice, caption: 'Corporate Office Workstations & Architectural Partitions' },
  { src: galleryLuxuryLiving, caption: 'Luxury Residential Living Spaces & Custom Furnishings' },
];

export const InteriorsPage: React.FC = () => {
  return (
    <SectorLiveCatalogView
      pageTitle="Home & Commercial Interiors"
      heroBannerImage={bannerImg}
      heroBannerAlt="Mihika Ayra Traders Home and Commercial Interiors Exports — Premium Interior Products for Homes, Offices, Hotels and Commercial Spaces Worldwide"
      faqSlot={
        <SectorFaqSection
          title="Frequently Asked Questions – Home & Commercial Interiors"
          items={INTERIORS_FAQS}
        />
      }
      categories={INTERIORS_CATEGORIES}
      moreImagesSlot={
        <SectorMoreImagesSection
          subtitle="Modular Kitchens, Hospitality Lounges, Corporate Offices & Luxury Living Spaces"
          images={MORE_IMAGES}
        />
      }
    />
  );
};
