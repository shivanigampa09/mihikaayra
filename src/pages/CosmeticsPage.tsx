import React from 'react';
import { SectorLiveCatalogView, LiveCategoryCardItem } from '../components/sections/SectorLiveCatalogView';
import { SectorFaqSection, SectorFaqItem } from '../components/sections/SectorFaqSection';
import { SectorMoreImagesSection, SectorGalleryPhoto } from '../components/sections/SectorMoreImagesSection';

import bannerImg from '../assets/images/cosmetics_exports_banner.webp';

import gallerySerumsOils from '../assets/images/cosmetics_gallery_serums_oils.webp';
import galleryManufacturing from '../assets/images/cosmetics_gallery_manufacturing.webp';
import galleryAyurvedicRange from '../assets/images/cosmetics_gallery_ayurvedic_range.webp';
import galleryNaturalSkincare from '../assets/images/cosmetics_gallery_natural_skincare.webp';

const COSMETICS_FAQS: SectorFaqItem[] = [
  {
    question: '1. What types of herbal cosmetic products are available in India?',
    paragraphs: [
      'India offers a wide range of herbal and natural cosmetic products, including herbal skincare creams, face washes, shampoos, conditioners, hair oils, body lotions, soaps, face masks, herbal serums, essential oils and natural beauty products. These products are developed using plant-based ingredients and traditional herbal formulations.',
    ],
  },
  {
    question: '2. Which are the major herbal cosmetic ingredients used in India?',
    paragraphs: [
      'India is known for its traditional herbal ingredients, including Aloe Vera, Neem, Turmeric, Sandalwood, Amla, Tulsi, Rose, Ashwagandha, Hibiscus, Coconut Oil and various botanical extracts. These ingredients are widely used in skincare, haircare and personal care formulations.',
    ],
  },
  {
    question: '3. What are the major applications of herbal cosmetic products?',
    paragraphs: [
      'Herbal cosmetics are used in skincare, haircare, personal hygiene, body care, beauty treatments and personal grooming. They are widely used in beauty salons, wellness centres, spas, retail stores and personal care product ranges.',
    ],
  },
  {
    question: '4. Does India export herbal cosmetics to international markets?',
    paragraphs: [
      'Yes. India exports a variety of herbal cosmetics, natural skincare products, haircare products, botanical extracts and personal care formulations to international markets. Indian manufacturers and exporters serve buyers across the Middle East, Europe, North America, Africa and Asia, subject to applicable destination-country regulations.',
    ],
  },
  {
    question: '5. What factors should international buyers consider when purchasing herbal cosmetics?',
    paragraphs: [
      'International buyers should consider product ingredients, formulation, product quality, safety assessments, manufacturing standards, shelf life, packaging, labeling, certifications and regulatory compliance. Buyers should also review product samples, technical specifications and applicable import requirements before confirming bulk orders.',
    ],
  },
  {
    question: '6. Which herbal cosmetic products have strong demand in international markets?',
    paragraphs: [
      'Herbal shampoos, natural soaps, Aloe Vera skincare products, herbal hair oils, botanical face creams, natural body lotions, herbal face masks, essential oils and plant-based personal care products have demand across international markets. Demand varies according to consumer preferences, beauty trends and regional market requirements.',
    ],
  },
  {
    question: '7. What are the future opportunities in the global herbal cosmetics industry?',
    paragraphs: [
      'The global herbal cosmetics industry offers significant opportunities through plant-based skincare, organic beauty products, natural haircare, botanical extracts, sustainable packaging, Ayurvedic-inspired formulations and eco-friendly personal care products. Growing consumer interest in natural beauty solutions creates opportunities for international sourcing, private-label manufacturing, wholesale trading and export partnerships.',
    ],
  },
];

const COSMETICS_CATEGORIES: LiveCategoryCardItem[] = [
  {
    title: 'Herbal Skin Care Products',
    image: 'https://images.unsplash.com/photo-1743927773510-cc1ad4f46217?auto=format&fit=crop&w=640&q=75',
    items: ['Aloe Vera Gel', 'Herbal Face Cream', 'Natural Moisturizers', 'Herbal Face Wash', 'Herbal Cleansers', 'Natural Sunscreen', 'Herbal Face Masks'],
  },
  {
    title: 'Herbal Hair Care Products',
    image: 'https://images.unsplash.com/photo-1660090455998-1395e8298f62?auto=format&fit=crop&w=640&q=75',
    items: ['Herbal Hair Oil', 'Amla Hair Oil', 'Bhringraj Hair Oil', 'Herbal Shampoo', 'Herbal Conditioner', 'Herbal Hair Masks', 'Natural Hair Serum'],
  },
  {
    title: 'Herbal Beauty Products',
    image: 'https://images.unsplash.com/photo-1631050165333-47295ef0744f?auto=format&fit=crop&w=640&q=75',
    items: ['Herbal Face Serums', 'Natural Beauty Creams', 'Herbal Night Creams', 'Herbal Day Creams', 'Natural Skin Toners', 'Herbal Scrubs', 'Herbal Beauty Kits'],
  },
  {
    title: 'Ayurvedic Products',
    image: 'https://live.staticflickr.com/2920/14509703708_27882ecb92_b.jpg',
    items: ['Ayurvedic Skin Care Oils', 'Herbal Massage Oils', 'Ayurvedic Face Packs', 'Herbal Bath Powders', 'Ayurvedic Hair Care Products', 'Natural Body Oils'],
  },
  {
    title: 'Natural Bath & Body Products',
    image: 'https://images.unsplash.com/photo-1636846528145-46195929433c?auto=format&fit=crop&w=640&q=75',
    items: ['Herbal Soaps', 'Handmade Soaps', 'Natural Body Wash', 'Herbal Body Lotions', 'Body Scrubs', 'Bath Salts', 'Natural Body Butters'],
  },
  {
    title: 'Herbal Ingredients & Extracts',
    image: 'https://live.staticflickr.com/7065/6832551706_376bc5db57_b.jpg',
    items: ['Aloe Vera Extract', 'Neem Extract', 'Amla Extract', 'Turmeric Extract', 'Sandalwood Extract', 'Tulsi Extract', 'Rose Extract', 'Hibiscus Extract'],
  },
  {
    title: 'Essential Oils',
    image: 'https://images.unsplash.com/photo-1671492247311-df094daedc5d?auto=format&fit=crop&w=640&q=75',
    items: ['Lavender Oil', 'Tea Tree Oil', 'Peppermint Oil', 'Eucalyptus Oil', 'Rosemary Oil', 'Lemongrass Oil', 'Sandalwood Oil'],
  },
  {
    title: 'Natural Makeup & Beauty Products',
    image: 'https://images.unsplash.com/photo-1602558618194-3037081afe0d?auto=format&fit=crop&w=640&q=75',
    items: ['Herbal Lip Balms', 'Natural Lipsticks', 'Herbal Kajal', 'Natural Face Powders', 'Herbal Foundation', 'Natural Makeup Removers'],
  },
  {
    title: 'Herbal Oral Care Products',
    image: 'https://live.staticflickr.com/65535/11693757123_3dae068266_b.jpg',
    items: ['Herbal Toothpaste', 'Neem Toothpaste', 'Herbal Mouthwash', 'Natural Tooth Powder', 'Herbal Dental Care Products'],
  },
  {
    title: 'Organic & Eco-Friendly Cosmetics',
    image: 'https://images.unsplash.com/photo-1777694037031-18460ee6c940?auto=format&fit=crop&w=640&q=75',
    items: ['Organic Skin Care Products', 'Organic Hair Care Products', 'Vegan Cosmetics', 'Cruelty-Free Beauty Products', 'Chemical-Free Formulations', 'Eco-Friendly Beauty Products'],
  },
  {
    title: 'Herbal Personal Care Products',
    image: 'https://images.unsplash.com/photo-1631646403365-51c191c57041?auto=format&fit=crop&w=640&q=75',
    items: ['Natural Deodorants', 'Herbal Hand Wash', 'Herbal Sanitizers', 'Natural Foot Creams', 'Herbal Talcum Powder', 'Natural Feminine Hygiene Products'],
  },
  {
    title: 'Herbal Cosmetic Raw Materials',
    image: 'https://live.staticflickr.com/229/471640323_3c7bfce66d_b.jpg',
    items: ['Aloe Vera Powder', 'Neem Powder', 'Amla Powder', 'Shikakai Powder', 'Reetha Powder', 'Multani Mitti', 'Rose Petal Powder', 'Herbal Cosmetic Blends'],
  },
];

const MORE_IMAGES: SectorGalleryPhoto[] = [
  { src: gallerySerumsOils, caption: 'Botanical Serums, Essential Oils & Handmade Soaps' },
  { src: galleryManufacturing, caption: 'Certified GMP Herbal Cosmetics Manufacturing Line' },
  { src: galleryAyurvedicRange, caption: 'Ayurvedic Aloe Vera, Turmeric, Neem & Amla Range' },
  { src: galleryNaturalSkincare, caption: 'Natural Cleansers, Night Creams & Herbal Hair Oils' },
];

export const CosmeticsPage: React.FC = () => {
  return (
    <SectorLiveCatalogView
      pageTitle="Herbal Cosmetics"
      heroBannerImage={bannerImg}
      heroBannerAlt="Mihika Ayra Traders Herbal Cosmetics Exports — Natural and Ayurvedic Beauty Care Products for Global Markets"
      faqSlot={
        <SectorFaqSection
          title="Frequently Asked Questions – Herbal Cosmetics"
          items={COSMETICS_FAQS}
        />
      }
      categories={COSMETICS_CATEGORIES}
      moreImagesSlot={
        <SectorMoreImagesSection
          subtitle="Ayurvedic Skincare, Botanical Serums, Pure Essential Oils & GMP Manufacturing"
          images={MORE_IMAGES}
        />
      }
    />
  );
};
