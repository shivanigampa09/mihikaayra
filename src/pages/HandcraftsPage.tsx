import React from 'react';
import { SectorLiveCatalogView, LiveCategoryCardItem } from '../components/sections/SectorLiveCatalogView';
import { SectorFaqSection, SectorFaqItem } from '../components/sections/SectorFaqSection';
import { SectorMoreImagesSection, SectorGalleryPhoto } from '../components/sections/SectorMoreImagesSection';

import bannerImg from '../assets/images/handcrafts_exports_banner.webp';

import galleryShowroom from '../assets/images/handcrafts_gallery_showroom.webp';
import galleryTextilesPottery from '../assets/images/handcrafts_gallery_textiles_pottery.webp';
import galleryArtisans from '../assets/images/handcrafts_gallery_artisans.webp';
import galleryBrassPottery from '../assets/images/handcrafts_gallery_brass_pottery.webp';

const HANDCRAFTS_FAQS: SectorFaqItem[] = [
  {
    question: '1. What types of handicraft products are available in India?',
    paragraphs: [
      "India offers a diverse range of traditional and contemporary handicraft products, including wooden handicrafts, metal crafts, stone carvings, pottery, ceramic products, handmade textiles, bamboo crafts, jute products, decorative items, handmade jewellery, paintings and home décor accessories. These products reflect India's rich cultural heritage and skilled craftsmanship.",
    ],
  },
  {
    question: '2. Which are the major handicraft manufacturing regions in India?',
    paragraphs: [
      'India has several prominent handicraft manufacturing regions, including Jaipur, Moradabad, Saharanpur, Jodhpur, Varanasi, Kashmir, Kutch, Channapatna, Kondapalli and Khurja. These regions are known for their unique craftsmanship, traditional art forms, wooden products, metalwork, textiles, pottery and decorative items.',
    ],
  },
  {
    question: '3. What are the major applications of handicraft products?',
    paragraphs: [
      'Handicraft products are widely used for home decoration, interior design, gifting, lifestyle accessories, fashion, hospitality décor, cultural collections and retail merchandising. They are also popular among hotels, resorts, boutique stores and international gift retailers.',
    ],
  },
  {
    question: '4. Does India export handicraft products to international markets?',
    paragraphs: [
      'Yes. India is a major exporter of handicraft products, supplying handmade decorative items, wooden crafts, metal products, textiles, pottery, handmade jewellery and home décor products to international markets. Indian handicrafts are popular across the USA, Europe, Middle East, Africa and Asia.',
    ],
  },
  {
    question: '5. What factors should international buyers consider when purchasing handicraft products?',
    paragraphs: [
      'International buyers should consider craftsmanship, raw materials, product design, finishing, dimensions, durability, quality consistency, customization options, packaging and export documentation. Buyers should also evaluate product samples and confirm specifications before placing bulk orders.',
    ],
  },
  {
    question: '6. Which handicraft products have strong demand in international markets?',
    paragraphs: [
      'Wooden handicrafts, handmade home décor, metal crafts, ceramic products, bamboo and jute products, handmade textiles, decorative lighting, handmade jewellery and traditional art products have demand across international markets. Demand varies according to consumer preferences, interior design trends and cultural interests.',
    ],
  },
  {
    question: '7. What are the future opportunities in the global handicrafts industry?',
    paragraphs: [
      'The global handicrafts industry offers significant opportunities through sustainable handmade products, eco-friendly materials, customized home décor, traditional art collections, handmade lifestyle accessories and premium gifting products. Growing international interest in authentic craftsmanship and sustainable products creates opportunities for global sourcing, wholesale trading and export partnerships.',
    ],
  },
];

const HANDICRAFTS_CATEGORIES: LiveCategoryCardItem[] = [
  {
    title: 'Wooden Handicrafts',
    image: 'https://images.unsplash.com/photo-1669687769369-383d3d562445?auto=format&fit=crop&w=640&q=75',
    items: ['Wooden Sculptures', 'Wooden Carvings', 'Wooden Toys', 'Wooden Furniture', 'Wooden Photo Frames', 'Decorative Wooden Items', 'Handcrafted Wooden Boxes'],
  },
  {
    title: 'Metal Handicrafts',
    image: 'https://images.unsplash.com/photo-1452860606245-08befc0ff44b?auto=format&fit=crop&w=640&q=75',
    items: ['Brass Handicrafts', 'Copper Handicrafts', 'Bronze Statues', 'Metal Sculptures', 'Brass Lamps', 'Metal Decorative Items', 'Metal Wall Hangings'],
  },
  {
    title: 'Indian Handicrafts',
    image: 'https://live.staticflickr.com/200/459972363_7e87ca8b41.jpg',
    items: ['Pochampally Handloom Products', 'Kalamkari Handicrafts', 'Kondapalli Toys', 'Cheriyal Paintings', 'Etikoppaka Wooden Toys', 'Bidriware Products', 'Dhokra Art Products'],
  },
  {
    title: 'Home Décor Handicrafts',
    image: 'https://images.unsplash.com/photo-1638256049277-d405173a560b?auto=format&fit=crop&w=640&q=75',
    items: ['Handmade Wall Hangings', 'Decorative Showpieces', 'Handmade Vases', 'Candle Holders', 'Decorative Mirrors', 'Handmade Clocks', 'Table Décor Items'],
  },
  {
    title: 'Handmade Textiles',
    image: 'https://images.rawpixel.com/editor_1024/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDIzLTA0L25nYTE0ODMwLWltYWdlLmpwZw.jpg',
    items: ['Handwoven Fabrics', 'Embroidered Fabrics', 'Handmade Rugs', 'Carpets', 'Cushion Covers', 'Handmade Curtains', 'Traditional Tapestries'],
  },
  {
    title: 'Pottery & Ceramic Handicrafts',
    image: 'https://images.unsplash.com/photo-1557644978-f61037cfbe49?auto=format&fit=crop&w=640&q=75',
    items: ['Handmade Pottery', 'Ceramic Vases', 'Clay Pots', 'Terracotta Products', 'Ceramic Decorative Items', 'Handmade Plates', 'Ceramic Sculptures'],
  },
  {
    title: 'Stone Handicrafts',
    image: 'https://live.staticflickr.com/2219/2260861237_d499d9d1fd_b.jpg',
    items: ['Marble Handicrafts', 'Granite Sculptures', 'Stone Carvings', 'Marble Statues', 'Stone Decorative Items', 'Handmade Stone Lamps'],
  },
  {
    title: 'Bamboo & Cane Handicrafts',
    image: 'https://images.unsplash.com/photo-1788869519818-55b35a8fcc20?auto=format&fit=crop&w=640&q=75',
    items: ['Bamboo Baskets', 'Cane Furniture', 'Bamboo Lamps', 'Bamboo Home Décor', 'Handmade Bamboo Products', 'Wicker Baskets'],
  },
  {
    title: 'Handmade Jewellery & Accessories',
    image: 'https://images.unsplash.com/photo-1777846800324-0cbb1124fb9a?auto=format&fit=crop&w=640&q=75',
    items: ['Beaded Jewellery', 'Terracotta Jewellery', 'Handmade Necklaces', 'Handmade Earrings', 'Wooden Jewellery', 'Traditional Accessories'],
  },
  {
    title: 'Leather Handicrafts',
    image: 'https://images.unsplash.com/photo-1680229892024-442bd681bbd1?auto=format&fit=crop&w=640&q=75',
    items: ['Handmade Leather Bags', 'Leather Wallets', 'Leather Belts', 'Leather Footwear', 'Leather Decorative Items'],
  },
  {
    title: 'Paper & Eco-Friendly Handicrafts',
    image: 'https://images.unsplash.com/photo-1795016479665-fd30c2f11e16?auto=format&fit=crop&w=640&q=75',
    items: ['Handmade Paper Products', 'Paper Bags', 'Paper Decorations', 'Recycled Paper Products', 'Jute Bags', 'Eco-Friendly Gift Items'],
  },
  {
    title: 'Traditional Paintings & Artwork',
    image: 'https://images.unsplash.com/photo-1769720205501-6da2da716884?auto=format&fit=crop&w=640&q=75',
    items: ['Madhubani Paintings', 'Warli Paintings', 'Kalamkari Paintings', 'Tanjore Paintings', 'Miniature Paintings', 'Handmade Canvas Art'],
  },
  {
    title: 'Handmade Toys & Gifts',
    image: 'https://live.staticflickr.com/7302/12763400754_bcdac9d344_b.jpg',
    items: ['Wooden Toys', 'Soft Toys', 'Traditional Indian Toys', 'Handmade Dolls', 'Decorative Gift Items', 'Handcrafted Souvenirs'],
  },
  {
    title: 'Festive & Religious Handicrafts',
    image: 'https://live.staticflickr.com/6056/6269624763_5f86c8d5fa_b.jpg',
    items: ['Brass Diyas', 'Decorative Pooja Items', 'Handmade Idols', 'Festival Decorations', 'Traditional Lamps', 'Religious Wall Hangings'],
  },
];

const MORE_IMAGES: SectorGalleryPhoto[] = [
  { src: galleryShowroom, caption: 'Carved Wood Sculptures, Brass Vessels & Ceramic Art' },
  { src: galleryTextilesPottery, caption: 'Handloom Cushions, Terracotta Pottery & Tribal Jewelry' },
  { src: galleryArtisans, caption: 'Master Indian Artisans — Woodwork, Pottery & Handloom' },
  { src: galleryBrassPottery, caption: 'Brass Lanterns, Painted Ceramics & Woven Jute Baskets' },
];

export const HandcraftsPage: React.FC = () => {
  return (
    <SectorLiveCatalogView
      pageTitle="Hand Crafts"
      heroBannerImage={bannerImg}
      heroBannerAlt="Mihika Ayra Traders Hand Crafts Exports — Authentic Indian Handcrafts for Global Markets"
      faqSlot={
        <SectorFaqSection
          title="Frequently Asked Questions – Handicrafts & Handcrafted Products"
          items={HANDCRAFTS_FAQS}
        />
      }
      categories={HANDICRAFTS_CATEGORIES}
      moreImagesSlot={
        <SectorMoreImagesSection
          subtitle="Traditional Wood Carvings, Brass Metalwork, Terracotta Pottery & Artisan Textiles"
          images={MORE_IMAGES}
        />
      }
    />
  );
};
