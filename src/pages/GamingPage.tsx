import React from 'react';
import { SectorLiveCatalogView, LiveCategoryCardItem } from '../components/sections/SectorLiveCatalogView';
import { SectorFaqSection, SectorFaqItem } from '../components/sections/SectorFaqSection';
import { SectorMoreImagesSection, SectorGalleryPhoto } from '../components/sections/SectorMoreImagesSection';

import bannerImg from '../assets/images/gaming_exports_banner.webp';

import galleryConsolesVr from '../assets/images/gaming_gallery_consoles_vr.webp';
import galleryRacingRig from '../assets/images/gaming_gallery_racing_rig.webp';
import galleryEsportsStation from '../assets/images/gaming_gallery_esports_station.webp';
import galleryUltrawideSetup from '../assets/images/gaming_gallery_ultrawide_setup.webp';

const GAMING_FAQS: SectorFaqItem[] = [
  {
    question: '1. What types of gaming products are available in the international market?',
    paragraphs: [
      'The global gaming market offers a wide range of products, including gaming consoles, gaming PCs, laptops, monitors, keyboards, gaming mice, controllers, headsets, gaming chairs, accessories and virtual reality (VR) devices. These products cater to individual gamers, gaming centres, retailers and professional gaming businesses.',
    ],
  },
  {
    question: '2. Which are the leading gaming brands in the global market?',
    paragraphs: [
      'Some of the leading brands in the gaming industry include Sony PlayStation, Microsoft Xbox, Nintendo, ASUS ROG, MSI, Acer Predator, Lenovo Legion, Logitech G, Razer, Corsair and SteelSeries. These brands offer gaming hardware, accessories, consoles and advanced gaming technologies.',
    ],
  },
  {
    question: '3. What are the major applications of gaming products?',
    paragraphs: [
      'Gaming products are used for entertainment, professional esports, online multiplayer gaming, game development, gaming tournaments, streaming, virtual reality experiences and educational applications. Gaming equipment is also widely used in gaming centres and esports facilities.',
    ],
  },
  {
    question: '4. Does India participate in the international gaming market?',
    paragraphs: [
      'Yes. India is an emerging participant in the global gaming industry, with growing demand for gaming hardware, consoles, accessories and digital entertainment products. The country also has an expanding gaming development ecosystem and opportunities for international sourcing, distribution and trade.',
    ],
  },
  {
    question: '5. What factors should international buyers consider when purchasing gaming equipment?',
    paragraphs: [
      'International buyers should consider product specifications, brand authenticity, technical performance, compatibility, warranty, quality standards, certifications, packaging, pricing and shipping requirements. Buyers should also verify the authenticity of products and applicable import regulations.',
    ],
  },
  {
    question: '6. Which gaming products have strong demand in international markets?',
    paragraphs: [
      'Gaming consoles, high-performance gaming PCs, gaming laptops, graphics cards, gaming monitors, mechanical keyboards, gaming mice, headsets, controllers, gaming chairs and VR equipment have demand across international markets. Demand varies according to consumer preferences, technology trends and regional market conditions.',
    ],
  },
  {
    question: '7. What are the future opportunities in the global gaming industry?',
    paragraphs: [
      'The gaming industry offers significant opportunities through esports, cloud gaming, virtual reality, augmented reality, artificial intelligence, advanced gaming hardware, game development and next-generation gaming accessories. Growing international demand creates opportunities for global sourcing, product distribution, wholesale trading and international business partnerships.',
    ],
  },
];

const GAMING_CATEGORIES: LiveCategoryCardItem[] = [
  {
    title: 'Gaming Consoles',
    image: 'https://live.staticflickr.com/2917/14482782276_36c92ea5ed_b.jpg',
    items: ['PlayStation Consoles', 'Xbox Consoles', 'Nintendo Consoles', 'Handheld Gaming Consoles', 'Retro Gaming Consoles'],
  },
  {
    title: 'Gaming Accessories',
    image: 'https://live.staticflickr.com/3167/2295802559_49c7338099_b.jpg',
    items: ['Gaming Controllers', 'Wireless Controllers', 'Gaming Headsets', 'Gaming Keyboards', 'Gaming Mice', 'Gaming Mouse Pads', 'Controller Chargers'],
  },
  {
    title: 'Gaming PCs & Laptops',
    image: 'https://live.staticflickr.com/17/23508414_5e1b792609_b.jpg',
    items: ['Gaming Desktop PCs', 'Gaming Laptops', 'Gaming Monitors', 'Gaming Graphics Cards', 'Gaming Processors', 'RAM & Storage Devices'],
  },
  {
    title: 'Gaming Peripherals',
    image: 'https://live.staticflickr.com/8238/8456245466_49fd7fb092_b.jpg',
    items: ['Mechanical Keyboards', 'RGB Keyboards', 'Gaming Mice', 'Gaming Speakers', 'Gaming Microphones', 'Webcams', 'Streaming Equipment'],
  },
  {
    title: 'Virtual Reality (VR) & Augmented Reality (AR)',
    image: 'https://live.staticflickr.com/2083/2444155973_3a25ca4b72_b.jpg',
    items: ['VR Headsets', 'VR Controllers', 'AR Glasses', 'VR Gaming Accessories', 'Motion Tracking Devices'],
  },
  {
    title: 'Arcade Gaming Equipment',
    image: 'https://live.staticflickr.com/7166/6615944855_0b367f7559_b.jpg',
    items: ['Arcade Machines', 'Racing Simulator Machines', 'Gaming Cabinets', 'Air Hockey Tables', 'Electronic Gaming Machines'],
  },
  {
    title: 'Gaming Furniture',
    image: 'https://live.staticflickr.com/5301/5895210427_e912680d46_b.jpg',
    items: ['Gaming Chairs', 'Gaming Desks', 'Gaming Tables', 'Monitor Stands', 'Gaming Racks'],
  },
  {
    title: 'Mobile Gaming Accessories',
    image: 'https://live.staticflickr.com/7586/27809834480_3946f2644b_b.jpg',
    items: ['Mobile Game Controllers', 'Phone Cooling Fans', 'Gaming Triggers', 'Mobile Gaming Headsets', 'Gaming Finger Sleeves'],
  },
  {
    title: 'Gaming Components & Electronics',
    image: 'https://live.staticflickr.com/3558/3570060270_c3006717c3_b.jpg',
    items: ['Graphics Cards', 'Motherboards', 'Power Supply Units', 'Cooling Fans', 'SSD & HDD Storage', 'Gaming Cables & Adapters'],
  },
  {
    title: 'Esports & Streaming Equipment',
    image: 'https://live.staticflickr.com/3755/9496023536_3c25e29903_b.jpg',
    items: ['Streaming Capture Cards', 'Stream Decks', 'Gaming Cameras', 'Studio Microphones', 'Green Screens', 'Streaming Lights'],
  },
];

const MORE_IMAGES: SectorGalleryPhoto[] = [
  { src: galleryConsolesVr, caption: 'Gaming Consoles, RGB PCs & Handheld VR Systems' },
  { src: galleryRacingRig, caption: 'Sim Racing Wheels, Pedals & Ergonomic Chairs' },
  { src: galleryEsportsStation, caption: 'Esports Pro Monitors, Headsets & Wireless Controllers' },
  { src: galleryUltrawideSetup, caption: 'Ultrawide Displays, Keyboards & VR Gear' },
];

export const GamingPage: React.FC = () => (
  <SectorLiveCatalogView
    pageTitle="Gaming Gear & Esports Accessories"
    heroBannerImage={bannerImg}
    heroBannerAlt="Mihika Ayra Traders Gaming Exports — Gaming Consoles, Accessories and Equipment for Global Markets"
    categories={GAMING_CATEGORIES}
    faqSlot={
      <SectorFaqSection
        title="Frequently Asked Questions – Gaming Industry"
        items={GAMING_FAQS}
      />
    }
    moreImagesSlot={
      <SectorMoreImagesSection
        subtitle="Esports Hardware, Consoles, Sim Racing Rigs, VR Headsets & Peripherals"
        images={MORE_IMAGES}
      />
    }
  />
);
