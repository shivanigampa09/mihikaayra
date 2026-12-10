import React from 'react';
import { SectorLiveCatalogView, LiveCategoryCardItem } from '../components/sections/SectorLiveCatalogView';
import { SectorFaqSection, SectorFaqItem } from '../components/sections/SectorFaqSection';
import { SectorMoreImagesSection, SectorGalleryPhoto } from '../components/sections/SectorMoreImagesSection';

import bannerImg from '../assets/images/dry_fruits_exports_banner.webp';

import galleryBowls from '../assets/images/dry_fruits_gallery_bowls.webp';
import galleryPackaging from '../assets/images/dry_fruits_gallery_packaging.webp';
import galleryWholesale from '../assets/images/dry_fruits_gallery_wholesale.webp';
import galleryBrassBowls from '../assets/images/dry_fruits_gallery_brass_bowls.webp';

const DRY_FRUITS_FAQS: SectorFaqItem[] = [
  {
    question: '1. What types of dry fruits and nuts are available in India?',
    paragraphs: [
      'India offers a wide range of dry fruits and nuts, including almonds, cashews, pistachios, walnuts, raisins, dates, figs, dried apricots, prunes, macadamia nuts and other dried fruit products. These products are available in different varieties, grades, sizes and packaging options.',
    ],
  },
  {
    question: '2. Which are the major dry fruit producing and trading regions in India?',
    paragraphs: [
      'India has several important dry fruit production and trading centres, including Kashmir, Himachal Pradesh, Maharashtra, Gujarat, Rajasthan, Kerala and Karnataka. These regions are known for different varieties of walnuts, almonds, cashews, raisins and other dried fruit products. India also imports and distributes several international dry fruit varieties.',
    ],
  },
  {
    question: '3. What are the major applications of dry fruits and nuts?',
    paragraphs: [
      'Dry fruits and nuts are widely used in food processing, bakery products, confectionery, chocolates, snacks, breakfast cereals, dairy products, desserts, traditional sweets and packaged food manufacturing. They are also popular as retail food products and premium gifting items.',
    ],
  },
  {
    question: '4. Does India export dry fruits and nuts to international markets?',
    paragraphs: [
      'Yes. India exports various dry fruits, nuts and processed fruit products to international markets. Indian exporters supply products to buyers across the Middle East, Europe, North America, Africa and Asia. Export opportunities include bulk supplies, wholesale distribution and customized retail packaging.',
    ],
  },
  {
    question: '5. What factors should international buyers consider when purchasing dry fruits?',
    paragraphs: [
      'International buyers should consider product variety, grade, size, moisture content, freshness, taste, quality standards, packaging, shelf life, storage conditions and pricing. Buyers should also verify food safety certifications, laboratory test reports, allergen information and applicable import regulations before confirming bulk orders.',
    ],
  },
  {
    question: '6. Which dry fruits and nuts have strong demand in international markets?',
    paragraphs: [
      'Almonds, cashews, pistachios, walnuts, raisins, dates, figs, dried apricots and mixed dry fruit products have demand across international markets. Demand varies depending on consumer preferences, food processing requirements, retail trends and seasonal consumption.',
    ],
  },
  {
    question: '7. What are the future opportunities in the global dry fruits industry?',
    paragraphs: [
      'The global dry fruits industry offers significant opportunities through premium nuts, organic dried fruits, healthy snack products, mixed nut combinations, value-added food products, private-label packaging and bulk food supplies. Growing international demand for convenient and nutritious food products creates opportunities for global sourcing, wholesale trading and export partnerships.',
    ],
  },
];

const DRY_FRUITS_CATEGORIES: LiveCategoryCardItem[] = [
  {
    title: 'Premium Dry Fruits',
    image: 'https://images.unsplash.com/photo-1543158181-1274e5362710?auto=format&fit=crop&w=640&q=75',
    items: ['Almonds', 'Cashew Nuts', 'Pistachios', 'Walnuts', 'Hazelnuts', 'Pecans', 'Macadamia Nuts', 'Brazil Nuts'],
  },
  {
    title: 'Dried Fruits',
    image: 'https://images.unsplash.com/photo-1516100970402-530cfdf696d8?auto=format&fit=crop&w=640&q=75',
    items: ['Raisins', 'Dates', 'Dried Figs', 'Dried Apricots', 'Dried Cranberries', 'Dried Blueberries', 'Dried Strawberries', 'Dried Mango', 'Dried Pineapple', 'Dried Papaya'],
  },
  {
    title: 'Indian Dry Fruits',
    image: 'https://live.staticflickr.com/2432/3602288203_f9b43b1e55_b.jpg',
    items: ['Indian Cashew Nuts', 'Indian Almonds', 'Indian Raisins', 'Dried Indian Dates', 'Dried Coconut', 'Dried Banana', 'Dried Jackfruit', 'Dried Amla'],
  },
  {
    title: 'Seeds & Healthy Nuts',
    image: 'https://images.unsplash.com/photo-1693812879565-c0cf703dd7b6?auto=format&fit=crop&w=640&q=75',
    items: ['Pumpkin Seeds', 'Sunflower Seeds', 'Chia Seeds', 'Flax Seeds', 'Sesame Seeds', 'Watermelon Seeds', 'Melon Seeds'],
  },
  {
    title: 'Premium Dates',
    image: 'https://images.unsplash.com/photo-1769255484888-e2c82fc1238c?auto=format&fit=crop&w=640&q=75',
    items: ['Medjool Dates', 'Ajwa Dates', 'Safawi Dates', 'Mabroom Dates', 'Kimia Dates', 'Deglet Noor Dates'],
  },
  {
    title: 'Dried Berries',
    image: 'https://images.unsplash.com/photo-1598371624473-4d95aca694e3?auto=format&fit=crop&w=640&q=75',
    items: ['Dried Goji Berries', 'Dried Cranberries', 'Dried Blueberries', 'Dried Mulberries', 'Dried Blackberries', 'Dried Strawberries'],
  },
  {
    title: 'Coconut Products',
    image: 'https://images.unsplash.com/photo-1604495772376-9657f0035eb5?auto=format&fit=crop&w=640&q=75',
    items: ['Dried Coconut', 'Desiccated Coconut', 'Coconut Chips', 'Coconut Flakes', 'Coconut Powder'],
  },
  {
    title: 'Dry Fruit Processing Products',
    image: 'https://live.staticflickr.com/65535/51994480044_7ea351ca9c_b.jpg',
    items: ['Roasted Almonds', 'Salted Cashews', 'Roasted Pistachios', 'Flavoured Nuts', 'Mixed Dry Fruits', 'Dry Fruit Powder', 'Dry Fruit Gift Packs'],
  },
  {
    title: 'Premium Gift & Retail Packs',
    image: 'https://images.unsplash.com/photo-1543158181-1274e5362710?auto=format&fit=crop&w=640&q=75',
    items: ['Mixed Dry Fruit Boxes', 'Premium Nut Gift Hampers', 'Assorted Dry Fruit Packs', 'Organic Dry Fruit Packs', 'Vacuum-Packed Dry Fruits', 'Bulk Wholesale Dry Fruits'],
  },
  {
    title: 'Makhana & Fox Nuts',
    image: 'https://images.unsplash.com/photo-1516100970402-530cfdf696d8?auto=format&fit=crop&w=640&q=75',
    items: ['Raw Makhana', 'Roasted Makhana', 'Flavoured Makhana', 'Organic Makhana', 'Premium Fox Nuts'],
  },
];

const MORE_IMAGES: SectorGalleryPhoto[] = [
  { src: galleryBowls, caption: 'Premium Graded Almonds, Cashews, Pistachios, Figs & Walnuts' },
  { src: galleryPackaging, caption: 'Hygienic Export Sorting & Vacuum Pouch Packaging Line' },
  { src: galleryWholesale, caption: 'Bulk Wholesale Dry Fruits & Nuts Export Collection' },
  { src: galleryBrassBowls, caption: 'Hand-Sorted Kashmiri Walnuts, Raisins, Dates & Nuts' },
];

export const DryFruitsPage: React.FC = () => {
  return (
    <SectorLiveCatalogView
      pageTitle="Premium Dry Fruits & Nuts"
      heroBannerImage={bannerImg}
      heroBannerAlt="Mihika Ayra Traders Dry Fruits Exports — Premium Quality Dry Fruits and Nuts for Global Markets"
      faqSlot={
        <SectorFaqSection
          title="Frequently Asked Questions – Dry Fruits & Nuts"
          items={DRY_FRUITS_FAQS}
        />
      }
      categories={DRY_FRUITS_CATEGORIES}
      moreImagesSlot={
        <SectorMoreImagesSection
          subtitle="Premium Almonds, Cashews, Pistachios, Walnuts, Dates & Hygienic Export Packaging"
          images={MORE_IMAGES}
        />
      }
    />
  );
};
