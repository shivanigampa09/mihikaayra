import React from 'react';
import { SectorCatalogView } from '../components/sections/SectorCatalogView';
import { SectorFaqSection, SectorFaqItem } from '../components/sections/SectorFaqSection';
import { SectorExportRangeSection, ExportCategoryGroup } from '../components/sections/SectorExportRangeSection';
import { SectorMoreImagesSection, SectorGalleryPhoto } from '../components/sections/SectorMoreImagesSection';

import bannerImg from '../assets/images/jute_bags_exports_banner.webp';
import juteShoppingBagsImg from '../assets/images/jute-shopping-bags.webp';
import juteJugBagsImg from '../assets/images/jute-jug-bags.webp';
import juteFoodCarrierImg from '../assets/images/jute-food-carrier.webp';

import galleryManufacturing from '../assets/images/jute_bags_gallery_manufacturing.webp';
import galleryHandcraftedTotes from '../assets/images/jute_bags_gallery_handcrafted_totes.webp';
import galleryBulkSacks from '../assets/images/jute_bags_gallery_bulk_sacks.webp';
import galleryEcoPouches from '../assets/images/jute_bags_gallery_eco_pouches.webp';

const JUTE_FAQS: SectorFaqItem[] = [
  {
    question: '1. What types of jute bags are available in India?',
    paragraphs: [
      'India offers a wide range of jute bags, including shopping bags, tote bags, promotional bags, corporate gift bags, grocery bags, wine bags, beach bags, drawstring bags, lunch bags and customized packaging bags. These products are available in different sizes, designs, colours and finishes to meet various customer requirements.',
    ],
  },
  {
    question: '2. Which are the major jute bag manufacturing regions in India?',
    paragraphs: [
      'India has several important jute manufacturing regions, particularly in West Bengal, including Kolkata, Howrah, Hooghly and surrounding industrial areas. Other regions also contribute to jute product manufacturing and trading. These centres support the production of jute bags, packaging materials and eco-friendly textile products.',
    ],
  },
  {
    question: '3. What are the major applications of jute bags?',
    paragraphs: [
      'Jute bags are widely used for shopping, grocery packaging, retail stores, promotional campaigns, corporate gifting, agricultural packaging, supermarkets, exhibitions and reusable packaging solutions. They are also popular among businesses looking for alternatives to conventional plastic packaging.',
    ],
  },
  {
    question: '4. Does India export jute bags to international markets?',
    paragraphs: [
      'Yes. India exports jute bags and various jute-based products to international markets, including Europe, the USA, the Middle East, Africa and Asia. Indian manufacturers and exporters supply standard and customized jute bags to international wholesalers, retailers, distributors and corporate buyers.',
    ],
  },
  {
    question: '5. What factors should international buyers consider when purchasing jute bags?',
    paragraphs: [
      'International buyers should consider fabric quality, jute weight, GSM, bag dimensions, stitching strength, handle type, printing quality, finishing, colour options, customization, packaging and pricing. Buyers should also review product samples and confirm specifications before placing bulk orders.',
    ],
  },
  {
    question: '6. Which types of jute bags have strong demand in international markets?',
    paragraphs: [
      'Jute shopping bags, reusable tote bags, promotional bags, corporate gift bags, grocery bags, wine bags, customized retail bags and eco-friendly packaging bags have demand across international markets. Demand varies according to retail requirements, sustainability preferences and packaging trends.',
    ],
  },
  {
    question: '7. What are the future opportunities in the global jute bag industry?',
    paragraphs: [
      'The global jute bag industry offers significant opportunities through reusable shopping bags, sustainable packaging, customized promotional products, organic textile products and innovative eco-friendly packaging solutions. Growing interest in reducing single-use plastic packaging creates opportunities for international sourcing, wholesale trading and export partnerships.',
    ],
  },
];

const EXPORT_PRODUCTS_RANGE: ExportCategoryGroup[] = [
  {
    title: 'Shopping Jute Bags',
    items: ['Plain Jute Shopping Bags', 'Printed Jute Bags', 'Laminated Jute Bags', 'Designer Jute Bags', 'Reusable Shopping Bags', 'Promotional Jute Bags'],
  },
  {
    title: 'Jute Carry Bags',
    items: ['Cotton Handle Jute Bags', 'Rope Handle Jute Bags', 'Zipper Jute Bags', 'Foldable Jute Bags', 'Fancy Jute Handbags', 'Eco-Friendly Carry Bags'],
  },
  {
    title: 'Jute Gift Bags',
    items: ['Wedding Gift Bags', 'Corporate Gift Bags', 'Festival Gift Bags', 'Jewellery Gift Bags', 'Bottle Gift Bags', 'Premium Gift Packaging Bags'],
  },
  {
    title: 'Jute Grocery Bags',
    items: ['Vegetable Shopping Bags', 'Grocery Carry Bags', 'Food Packaging Bags', 'Grain Storage Bags', 'Reusable Market Bags'],
  },
  {
    title: 'Jute Promotional Bags',
    items: ['Customized Logo Bags', 'Advertising Jute Bags', 'Corporate Branding Bags', 'Event Promotional Bags', 'Trade Show Bags', 'Custom Printed Bags'],
  },
  {
    title: 'Jute Fashion Accessories',
    items: ['Jute Handbags', 'Jute Sling Bags', 'Jute Shoulder Bags', 'Jute Clutches', 'Jute Wallets', 'Jute Backpacks'],
  },
  {
    title: 'Jute Industrial Bags',
    items: ['Jute Sacking Bags', 'Jute Gunny Bags', 'Jute Hessian Bags', 'Agricultural Storage Bags', 'Bulk Packaging Bags', 'Industrial Jute Sacks'],
  },
  {
    title: 'Jute Home & Lifestyle Products',
    items: ['Jute Storage Baskets', 'Jute Laundry Bags', 'Jute Organizers', 'Jute Cushion Covers', 'Jute Table Mats', 'Jute Rugs', 'Jute Door Mats'],
  },
  {
    title: 'Jute Bottle & Wine Bags',
    items: ['Single Bottle Jute Bags', 'Double Bottle Jute Bags', 'Wine Gift Bags', 'Water Bottle Bags', 'Customized Bottle Bags'],
  },
  {
    title: 'Jute Fabric & Raw Materials',
    items: ['Raw Jute Fibre', 'Jute Yarn', 'Jute Twine', 'Jute Hessian Cloth', 'Jute Canvas Fabric', 'Jute Webbing', 'Jute Rope'],
  },
  {
    title: 'Eco-Friendly Packaging Products',
    items: ['Biodegradable Jute Bags', 'Reusable Packaging Bags', 'Sustainable Shopping Bags', 'Organic Jute Bags', 'Customized Eco-Friendly Bags'],
  },
  {
    title: 'Customized & Wholesale Jute Products',
    items: ['Custom Size Jute Bags', 'Custom Printed Jute Bags', 'Private Label Jute Bags', 'Bulk Wholesale Jute Bags', 'Export Quality Jute Products'],
  },
];

const MORE_IMAGES: SectorGalleryPhoto[] = [
  { src: galleryManufacturing, caption: 'Jute Bag Manufacturing, Quality Inspection & Bulk Export' },
  { src: galleryHandcraftedTotes, caption: 'Handcrafted Shopping Bags, Gift Bags & Printed Totes' },
  { src: galleryBulkSacks, caption: 'Heavy-Duty Agricultural Jute Sacks & Packaging Bags' },
  { src: galleryEcoPouches, caption: 'Eco-Friendly Tote, Drawstring & Custom Retail Bags' },
];

interface JuteBagItem {
  id: string;
  name: string;
  image: string;
  manufacturingProcess: string;
  specifications: string[];
  durabilityFeatures: string;
}

export const JuteBagsPage: React.FC = () => {
  const juteBagsList: JuteBagItem[] = [
    {
      id: 'jute-tote-shopping',
      name: 'Eco Jute Tote & Shopping Bags',
      image: juteShoppingBagsImg,
      manufacturingProcess: `Sourced from premium 100% natural golden raw jute fibers. Retting and carding processes yield high-tensile weave jute yarn. The jute fabric is woven on heavy-duty looms and laminated with a thin moisture-proof barrier lining. Cut fabric panels are screen-printed with eco-friendly water-based pigments, then double-stitched with heavy thread and reinforced padded handles capable of sustaining loads up to 15 kg. Each bag undergoes quality inspection, thread trimming, and bundling.`,
      specifications: [
        '100% Natural Golden Jute Fabric',
        'Laminated LDPE Inner Lining',
        'Padded Cotton Handles',
        'Eco-Friendly Non-Toxic Inks',
        'Reinforced Nylon Stitching Thread'
      ],
      durabilityFeatures: `Golden Jute Yarn gives immense tensile strength and zero synthetic environmental impact. Laminated LDPE lining prevents liquid leaks and moisture accumulation. Padded cotton handles ensure comfort while carrying heavy items. Eco-friendly inks guarantee clear printing without chemical odors.`
    },
    {
      id: 'jute-water-bottle-jug',
      name: 'Jute Water Bottle & Jug Bags',
      image: juteJugBagsImg,
      manufacturingProcess: `Crafted specifically for carrying water bottles, thermos flasks, oil jugs, and liquid containers. High-density woven burlap jute fabric is cut into tall cylindrical and compartmented patterns. Internal padded foam dividers and waterproof lining are integrated to cushion glass or metal containers. Handles are triple-stitched around the base perimeter to distribute weight evenly and prevent handle tearing.`,
      specifications: [
        'Natural Burlap Jute Canvas',
        'Internal Thermal PE Foil Lamination',
        'Cushioning EPE Foam Dividers',
        'Heavy-Duty Cotton Webbing Straps',
        'Reinforced Base Plate Board'
      ],
      durabilityFeatures: `High-density jute outer canvas prevents abrasion and tearing. Internal PE foil and EPE foam protect jugs from impact damage. Reinforced base plate supports heavy liquid weights. Triple-stitched cotton handles ensure secure daily carrying.`
    },
    {
      id: 'jute-lunch-food-carrier',
      name: 'Insulated Jute Lunch & Food Carrier Bags',
      image: juteFoodCarrierImg,
      manufacturingProcess: `Specially engineered for office, school, and picnic meal transportation. High-grade natural jute fabric is combined with a 3mm thermal aluminum foil insulation inner liner to maintain hot or cold food temperatures for up to 4 hours. Fitted with smooth rust-resistant zippers, internal mesh pockets for cutlery, and padded soft handles. Precision edge-binding stitching prevents seam fraying.`,
      specifications: [
        '100% Laminated Natural Jute Shell',
        '3mm Thermal Aluminum Foil Insulation',
        'Internal Cutlery Netting Mesh',
        'Heavy-Duty Metal Zipper Closure',
        'Soft Cotton Padded Handles'
      ],
      durabilityFeatures: `Thermal aluminum lining keeps packed meals warm and fresh while providing leakproof protection. High-density jute shell presents a stylish eco-friendly aesthetic. Internal cutlery mesh keeps utensils organized. Rust-proof zipper secures contents safely.`
    }
  ];

  return (
    <SectorCatalogView
      pageTitle="Jute Bags"
      breadcrumbText="Jute Bags"
      heroBannerImage={bannerImg}
      heroBannerAlt="Mihika Ayra Traders Jute Bags Exports — Eco-Friendly, Durable and Sustainable Jute Bags"
      filterLabel={`Filter by Jute Bag Variety (${juteBagsList.length} Items):`}
      allFilterLabel={`All Jute Bags (${juteBagsList.length})`}
      imageVariant="compact-cover"
      processLabel="Manufacturing Process:"
      tagsLabel="Raw Materials:"
      highlightLabel="Purpose of Materials:"
      afterFiltersSlot={
        <>
          <SectorFaqSection
            title="Frequently Asked Questions – Jute Bags & Eco-Friendly Packaging Products"
            items={JUTE_FAQS}
          />
          <SectorExportRangeSection
            title="Jute Bags & Jute Products Export"
            subtitle="Complete export range of shopping totes, promotional bags, fashion accessories, industrial sacks, hessian cloth, and custom packaging"
            groups={EXPORT_PRODUCTS_RANGE}
          />
        </>
      }
      afterProductsSlot={
        <SectorMoreImagesSection
          subtitle="Biodegradable Shopping Totes, Drawstring Gift Pouches, Industrial Sacks & Custom Prints"
          images={MORE_IMAGES}
        />
      }
      items={juteBagsList.map((bag) => ({
        id: bag.id,
        name: bag.name,
        image: bag.image,
        process: bag.manufacturingProcess,
        tags: bag.specifications,
        highlightText: bag.durabilityFeatures,
      }))}
    />
  );
};
