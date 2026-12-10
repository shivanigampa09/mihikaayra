import React from 'react';
import { SectorLiveCatalogView, LiveCategoryCardItem } from '../components/sections/SectorLiveCatalogView';
import { SectorFaqSection, SectorFaqItem } from '../components/sections/SectorFaqSection';
import { SectorMoreImagesSection, SectorGalleryPhoto } from '../components/sections/SectorMoreImagesSection';

import bannerImg from '../assets/images/fabrics_exports_banner.webp';

import galleryUpholstery from '../assets/images/fabrics_gallery_upholstery.webp';
import gallerySilkVelvet from '../assets/images/fabrics_gallery_silk_velvet.webp';
import galleryWeavingMill from '../assets/images/fabrics_gallery_weaving_mill.webp';
import galleryCottonLinen from '../assets/images/fabrics_gallery_cotton_linen.webp';

const FABRICS_FAQS: SectorFaqItem[] = [
  {
    question: '1. What types of fabrics are available in India?',
    paragraphs: [
      'India offers a wide range of fabrics, including cotton, silk, polyester, rayon, linen, wool, denim, knitted fabrics, woven fabrics, blended textiles and specialty fabrics. These materials are widely used in garments, home furnishings, fashion accessories and industrial applications.',
    ],
  },
  {
    question: '2. Which are the major fabric manufacturing regions in India?',
    paragraphs: [
      'India has several important textile manufacturing hubs, including Surat, Ahmedabad, Mumbai, Tiruppur, Coimbatore, Erode, Ludhiana, Panipat and Bengaluru. These regions specialize in different textile products, including cotton fabrics, synthetic textiles, silk, knitted fabrics, denim and home textiles.',
    ],
  },
  {
    question: '3. What are the major applications of fabrics and textiles?',
    paragraphs: [
      'Fabrics and textiles are used in apparel manufacturing, fashion garments, home furnishings, upholstery, curtains, bedsheets, industrial applications, automotive interiors, healthcare textiles and technical textile products.',
    ],
  },
  {
    question: '4. Does India export fabrics and textiles to international markets?',
    paragraphs: [
      'Yes. India is a major textile and fabric exporting country, supplying a wide range of cotton, silk, synthetic, knitted, woven and blended fabrics to international markets. Indian textile exporters serve buyers across the Middle East, Europe, North America, Africa and Asia.',
    ],
  },
  {
    question: '5. What factors should international buyers consider when purchasing fabrics?',
    paragraphs: [
      'International buyers should consider fabric composition, GSM, thread count, width, colour, texture, durability, shrinkage, colour fastness, finishing, quality certifications, pricing and packaging. Buyers should also evaluate fabric samples and technical specifications before confirming bulk orders.',
    ],
  },
  {
    question: '6. Which fabrics have strong demand in international markets?',
    paragraphs: [
      'Cotton fabrics, polyester fabrics, denim, silk, linen, knitted fabrics, woven textiles, blended fabrics and home furnishing textiles have demand across international markets. Demand varies according to fashion trends, seasonal requirements, garment manufacturing and consumer preferences.',
    ],
  },
  {
    question: '7. What are the future opportunities in the global fabrics and textiles industry?',
    paragraphs: [
      'The global textile industry offers significant opportunities through sustainable fabrics, organic cotton, recycled textiles, technical textiles, performance fabrics, smart textiles and innovative fabric manufacturing technologies. Growing demand for eco-friendly materials and customized textile solutions creates opportunities for international sourcing, wholesale trading and export partnerships.',
    ],
  },
];

const FABRICS_CATEGORIES: LiveCategoryCardItem[] = [
  {
    title: 'Cotton Fabrics',
    image: 'https://live.staticflickr.com/2436/3833521523_6071eb4ed5_b.jpg',
    items: ['Cotton Fabric', 'Organic Cotton Fabric', 'Cotton Poplin', 'Cotton Canvas', 'Cotton Denim', 'Cotton Voile', 'Cotton Jersey'],
  },
  {
    title: 'Silk Fabrics',
    image: 'https://live.staticflickr.com/200/459972363_7e87ca8b41.jpg',
    items: ['Pure Silk', 'Raw Silk', 'Mulberry Silk', 'Tussar Silk', 'Art Silk', 'Silk Blended Fabric'],
  },
  {
    title: 'Polyester Fabrics',
    image: 'https://live.staticflickr.com/7154/6460365411_bfebfc201f_b.jpg',
    items: ['Polyester Fabric', 'Polyester Satin', 'Polyester Chiffon', 'Polyester Georgette', 'Microfiber Fabric', 'Polyester Blended Fabric'],
  },
  {
    title: 'Linen Fabrics',
    image: 'https://images.unsplash.com/photo-1791598639058-ec16e4eb34a9?auto=format&fit=crop&w=640&q=75',
    items: ['Pure Linen', 'Cotton Linen', 'Linen Blended Fabric', 'Linen Canvas', 'Linen Shirting Fabric'],
  },
  {
    title: 'Denim & Jeans Fabrics',
    image: 'https://live.staticflickr.com/31/42800967_bcf2d761ab_b.jpg',
    items: ['Denim Fabric', 'Stretch Denim', 'Cotton Denim', 'Raw Denim', 'Lightweight Denim', 'Heavyweight Denim'],
  },
  {
    title: 'Knitted Fabrics',
    image: 'https://live.staticflickr.com/138/403952583_9979198e51_b.jpg',
    items: ['Cotton Knitted Fabric', 'Single Jersey Fabric', 'Rib Fabric', 'Fleece Fabric', 'Interlock Fabric', 'Lycra Fabric'],
  },
  {
    title: 'Traditional Indian Fabrics',
    image: 'https://live.staticflickr.com/2753/4299592897_ffa64ea900_b.jpg',
    items: ['Ikat Fabric', 'Kalamkari Fabric', 'Khadi Fabric', 'Chanderi Fabric', 'Banarasi Fabric', 'Pochampally Fabric', 'Handloom Fabrics'],
  },
  {
    title: 'Home Textile Fabrics',
    image: 'https://images.unsplash.com/photo-1638256049277-d405173a560b?auto=format&fit=crop&w=640&q=75',
    items: ['Curtain Fabrics', 'Upholstery Fabrics', 'Sofa Fabrics', 'Bedsheet Fabrics', 'Cushion Fabrics', 'Table Linen', 'Towel Fabrics'],
  },
  {
    title: 'Garment Fabrics',
    image: 'https://live.staticflickr.com/5490/11874970786_856ab7f4e4_b.jpg',
    items: ['Shirting Fabrics', 'Suiting Fabrics', 'Dress Materials', 'Uniform Fabrics', 'T-Shirt Fabrics', 'Sportswear Fabrics', 'School Uniform Fabrics'],
  },
  {
    title: 'Industrial & Technical Textiles',
    image: 'https://live.staticflickr.com/4147/5178721758_d0d4ab7511_b.jpg',
    items: ['Industrial Fabrics', 'Non-Woven Fabrics', 'Filter Fabrics', 'Geotextiles', 'Medical Textiles', 'Fire-Resistant Fabrics', 'Waterproof Fabrics'],
  },
  {
    title: 'Wool & Other Natural Fabrics',
    image: 'https://live.staticflickr.com/5065/5565636699_9b9940bf5a_b.jpg',
    items: ['Pure Wool Fabric', 'Merino Wool', 'Cashmere Fabric', 'Jute Fabric', 'Hemp Fabric', 'Bamboo Fabric'],
  },
  {
    title: 'Textile Products',
    image: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=640&q=75',
    items: ['Ready-Made Garments', 'Sarees', 'Dress Materials', 'Bedsheets', 'Blankets', 'Towels', 'Curtains', 'Textile Accessories'],
  },
];

const MORE_IMAGES: SectorGalleryPhoto[] = [
  { src: galleryUpholstery, caption: 'Jacquard Upholstery Brocades & Interior Swatches' },
  { src: gallerySilkVelvet, caption: 'Embroidered Zari Silks, Velvets & Festive Textiles' },
  { src: galleryWeavingMill, caption: 'Automated High-Speed Weaving Looms & Yarn Mill' },
  { src: galleryCottonLinen, caption: 'Fine Cotton, Linen Bolts & Traditional Weaves' },
];

export const FabricsPage: React.FC = () => (
  <SectorLiveCatalogView
    pageTitle="Fabrics & Textiles"
    heroBannerImage={bannerImg}
    heroBannerAlt="Mihika Ayra Traders Fabrics Exports — High-Quality Fabrics for Global Markets"
    categories={FABRICS_CATEGORIES}
    faqSlot={
      <SectorFaqSection
        title="Frequently Asked Questions – Fabrics & Textiles"
        items={FABRICS_FAQS}
      />
    }
    moreImagesSlot={
      <SectorMoreImagesSection
        subtitle="Cotton, Silk, Velvet Brocades, Upholstery Textiles & Automated Weaving Facilities"
        images={MORE_IMAGES}
      />
    }
  />
);
