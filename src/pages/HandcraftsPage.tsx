import React from 'react';
import { SectorCatalogView } from '../components/sections/SectorCatalogView';
import { SectorFaqSection, SectorFaqItem } from '../components/sections/SectorFaqSection';
import { SectorExportRangeSection, ExportCategoryGroup } from '../components/sections/SectorExportRangeSection';
import { SectorMoreImagesSection, SectorGalleryPhoto } from '../components/sections/SectorMoreImagesSection';

import bannerImg from '../assets/images/handcrafts_exports_banner.webp';
import imgWooden from '../assets/images/wooden_handicrafts_1785757750067.webp';
import imgBrass from '../assets/images/brass_metal_crafts_1785757769226.webp';
import imgTerracotta from '../assets/images/terracotta_items_1785757784239.webp';
import imgBamboo from '../assets/images/bamboo_products_1785757801080.webp';
import imgLamps from '../assets/images/decorative_lamps_1785757828733.webp';
import imgClay from '../assets/images/clay_pots_1785757898575.webp';
import imgGift from '../assets/images/gift_items_1785757932694.webp';
import imgJewelry from '../assets/images/handmade_jewelry_1786176061475.webp';
import imgWall from '../assets/images/wall_hangings_1786176199615.webp';

import galleryShowroom from '../assets/images/handcrafts_gallery_showroom.webp';
import galleryTextilesPottery from '../assets/images/handcrafts_gallery_textiles_pottery.webp';
import galleryArtisans from '../assets/images/handcrafts_gallery_artisans.webp';
import galleryBrassPottery from '../assets/images/handcrafts_gallery_brass_pottery.webp';

interface HandcraftItem {
  id: string;
  name: string;
  image: string;
  manufacturingProcess: string;
  specifications: string[];
  craftsmanship: string;
}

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

const EXPORT_PRODUCTS_RANGE: ExportCategoryGroup[] = [
  {
    title: 'Wooden Handicrafts',
    items: ['Wooden Sculptures', 'Wooden Carvings', 'Wooden Toys', 'Wooden Furniture', 'Wooden Photo Frames', 'Decorative Wooden Items', 'Handcrafted Wooden Boxes'],
  },
  {
    title: 'Metal Handicrafts',
    items: ['Brass Handicrafts', 'Copper Handicrafts', 'Bronze Statues', 'Metal Sculptures', 'Brass Lamps', 'Metal Decorative Items', 'Metal Wall Hangings'],
  },
  {
    title: 'Indian Handicrafts',
    items: ['Pochampally Handloom Products', 'Kalamkari Handicrafts', 'Kondapalli Toys', 'Cheriyal Paintings', 'Etikoppaka Wooden Toys', 'Bidriware Products', 'Dhokra Art Products'],
  },
  {
    title: 'Home Décor Handicrafts',
    items: ['Handmade Wall Hangings', 'Decorative Showpieces', 'Handmade Vases', 'Candle Holders', 'Decorative Mirrors', 'Handmade Clocks', 'Table Décor Items'],
  },
  {
    title: 'Handmade Textiles',
    items: ['Handwoven Fabrics', 'Embroidered Fabrics', 'Handmade Rugs', 'Carpets', 'Cushion Covers', 'Handmade Curtains', 'Traditional Tapestries'],
  },
  {
    title: 'Pottery & Ceramic Handicrafts',
    items: ['Handmade Pottery', 'Ceramic Vases', 'Clay Pots', 'Terracotta Products', 'Ceramic Decorative Items', 'Handmade Plates', 'Ceramic Sculptures'],
  },
  {
    title: 'Stone Handicrafts',
    items: ['Marble Handicrafts', 'Granite Sculptures', 'Stone Carvings', 'Marble Statues', 'Stone Decorative Items', 'Handmade Stone Lamps'],
  },
  {
    title: 'Bamboo & Cane Handicrafts',
    items: ['Bamboo Baskets', 'Cane Furniture', 'Bamboo Lamps', 'Bamboo Home Décor', 'Handmade Bamboo Products', 'Wicker Baskets'],
  },
  {
    title: 'Handmade Jewellery & Accessories',
    items: ['Beaded Jewellery', 'Terracotta Jewellery', 'Handmade Necklaces', 'Handmade Earrings', 'Wooden Jewellery', 'Traditional Accessories'],
  },
  {
    title: 'Leather Handicrafts',
    items: ['Handmade Leather Bags', 'Leather Wallets', 'Leather Belts', 'Leather Footwear', 'Leather Decorative Items'],
  },
  {
    title: 'Paper & Eco-Friendly Handicrafts',
    items: ['Handmade Paper Products', 'Paper Bags', 'Paper Decorations', 'Recycled Paper Products', 'Jute Bags', 'Eco-Friendly Gift Items'],
  },
  {
    title: 'Traditional Paintings & Artwork',
    items: ['Madhubani Paintings', 'Warli Paintings', 'Kalamkari Paintings', 'Tanjore Paintings', 'Miniature Paintings', 'Handmade Canvas Art'],
  },
  {
    title: 'Handmade Toys & Gifts',
    items: ['Wooden Toys', 'Soft Toys', 'Traditional Indian Toys', 'Handmade Dolls', 'Decorative Gift Items', 'Handcrafted Souvenirs'],
  },
  {
    title: 'Festive & Religious Handicrafts',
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
  const handcraftsList: HandcraftItem[] = [
    {
      id: 'wooden-handicrafts',
      name: 'Wooden Handicrafts',
      image: imgWooden,
      manufacturingProcess: 'Seasoned regional hardwoods are hand-chiseled and lathe-turned by generational artisans. Intricate geometric and floral motifs are carved with precision tools, followed by extensive hand-sanding, natural oil polishing, and lacquer sealing to preserve the wood grain.',
      specifications: ['Seasoned Teak/Mango Wood', 'Natural Resin Lacquer', 'Organic Oils'],
      craftsmanship: 'Hardwoods offer lasting durability and rich textures, while natural resins protect the carvings and enhance the timeless aesthetic of the artifacts.'
    },
    {
      id: 'brass-metal-crafts',
      name: 'Brass & Metal Crafts',
      image: imgBrass,
      manufacturingProcess: 'Traditional sand-casting and lost-wax metal casting techniques are employed to mold molten brass and copper alloys. The raw cast is then hand-engraved, polished, and finished with an antique patina or clear varnish to prevent oxidation.',
      specifications: ['Solid Brass', 'Copper Alloys', 'Protective Varnish'],
      craftsmanship: 'Brass provides weight, structural integrity, and a classic golden hue that signifies cultural heritage and longevity.'
    },
    {
      id: 'terracotta-items',
      name: 'Terracotta Items',
      image: imgTerracotta,
      manufacturingProcess: 'Locally sourced riverbed clay is purified, wedged, and wheel-thrown or hand-sculpted. The clay bodies are sun-dried and pit-fired at high temperatures to achieve the signature earthen reddish-brown color, sometimes finished with natural mineral slips.',
      specifications: ['Natural River Clay', 'Mineral Slips'],
      craftsmanship: 'Terracotta is porous and eco-friendly, offering a rustic aesthetic and breathability that honors traditional pottery.'
    },
    {
      id: 'bamboo-products',
      name: 'Bamboo Products',
      image: imgBamboo,
      manufacturingProcess: 'Mature bamboo stalks are harvested, treated to prevent pests, and split into fine slivers. These are then hand-woven into complex structural patterns to form baskets, mats, and decorative items.',
      specifications: ['Treated Bamboo Splints', 'Natural Cane'],
      craftsmanship: 'Bamboo is a highly sustainable, lightweight, and resilient material that allows for complex weaving and sturdy functional designs.'
    },
    {
      id: 'handmade-jewelry',
      name: 'Handmade Jewelry',
      image: imgJewelry,
      manufacturingProcess: 'Artisans hand-string and wire-wrap semi-precious stones, glass beads, and ethnic metallic charms. Each piece is meticulously assembled to ensure balance, durability, and a unique bohemian aesthetic.',
      specifications: ['Semi-Precious Stones', 'Glass Beads', 'Hypoallergenic Metals'],
      craftsmanship: 'Selected stones and metals provide unique textures and colors, creating statement pieces that reflect personal style and traditional craftsmanship.'
    },
    {
      id: 'decorative-lamps',
      name: 'Decorative Lamps',
      image: imgLamps,
      manufacturingProcess: 'Metal, wood, or hardened terracotta bases are combined with hand-painted or intricately cut lampshades. Electrical fittings are safely integrated to emit warm, ambient lighting through the crafted patterns.',
      specifications: ['Metal/Wood Base', 'Textured Lamp Shades', 'Electrical Fittings'],
      craftsmanship: 'Designed to cast beautiful shadows and warm light, enhancing the mood and decor of any interior space.'
    },
    {
      id: 'wall-hangings',
      name: 'Wall Hangings',
      image: imgWall,
      manufacturingProcess: 'A combination of macramé knotting, block printing, and embroidery on natural textiles, often adorned with mirrors, beads, and tassels to create rich, textured tapestries.',
      specifications: ['Cotton Cords', 'Printed Fabrics', 'Mirrors & Beads'],
      craftsmanship: 'These materials add vibrant colors, texture, and cultural storytelling to plain walls, creating an inviting atmosphere.'
    },
    {
      id: 'clay-pots',
      name: 'Clay Pots',
      image: imgClay,
      manufacturingProcess: 'Hand-thrown on a traditional potter\'s wheel, shaped with precision, and fired in a kiln. Often left unglazed to maintain natural cooling properties or decorated with simple geometric motifs.',
      specifications: ['Natural Potters Clay'],
      craftsmanship: 'Unglazed clay retains water naturally and provides an earthy, organic touch to gardens and kitchens.'
    },
    {
      id: 'gift-items',
      name: 'Gift Items',
      image: imgGift,
      manufacturingProcess: 'Curated sets of miniature crafts, hand-painted boxes, and artisanal novelties packaged in eco-friendly, aesthetically pleasing handcrafted boxes.',
      specifications: ['Mixed Artisanal Materials', 'Eco-Friendly Packaging'],
      craftsmanship: 'Thoughtfully assembled to provide a complete, premium gifting experience that supports local artisans.'
    }
  ];

  return (
    <SectorCatalogView
      pageTitle="Hand Crafts"
      breadcrumbText="Hand Crafts"
      heroBannerImage={bannerImg}
      heroBannerAlt="Mihika Ayra Traders Hand Crafts Exports — Authentic Indian Handcrafts for Global Markets"
      filterLabel={`Filter by Handcraft Category (${handcraftsList.length} Items):`}
      allFilterLabel={`All Handcrafts (${handcraftsList.length})`}
      imageVariant="compact-cover"
      processLabel="Crafting & Creation Technique:"
      tagsLabel="Materials & Raw Components:"
      highlightLabel="Purpose of Materials & Heritage Value:"
      afterFiltersSlot={
        <>
          <SectorFaqSection
            title="Frequently Asked Questions – Handicrafts & Handcrafted Products"
            items={HANDCRAFTS_FAQS}
          />
          <SectorExportRangeSection
            title="Handicrafts Export Products"
            subtitle="Complete range of Indian wooden, metal, pottery, bamboo, stone, leather, painting, and festive artisan crafts"
            groups={EXPORT_PRODUCTS_RANGE}
          />
        </>
      }
      afterProductsSlot={
        <SectorMoreImagesSection
          subtitle="Traditional Wood Carvings, Brass Metalwork, Terracotta Pottery & Artisan Textiles"
          images={MORE_IMAGES}
        />
      }
      items={handcraftsList.map((item) => ({
        id: item.id,
        name: item.name,
        image: item.image,
        process: item.manufacturingProcess,
        tags: item.specifications,
        highlightText: item.craftsmanship,
      }))}
    />
  );
};
