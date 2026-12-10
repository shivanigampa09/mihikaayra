import React from 'react';
import { SectorCatalogView } from '../components/sections/SectorCatalogView';
import { SectorFaqSection, SectorFaqItem } from '../components/sections/SectorFaqSection';
import { SectorExportRangeSection, ExportCategoryGroup } from '../components/sections/SectorExportRangeSection';
import { SectorMoreImagesSection, SectorGalleryPhoto } from '../components/sections/SectorMoreImagesSection';

import bannerImg from '../assets/images/interiors_exports_banner.webp';
import designerCurtainsImg from '../assets/images/designer_curtains_1786177444367.webp';
import sofaFabricsImg from '../assets/images/sofa_fabrics_1786177456216.webp';
import cushionCoversImg from '../assets/images/cushion_covers_1786177471013.webp';
import woolSilkCarpetsImg from '../assets/images/wool_silk_carpets_1786177484586.webp';
import metallicWallpapersImg from '../assets/images/metallic_wallpapers_1786177502087.webp';
import brassWallDecorImg from '../assets/images/brass_wall_decor_1786177659965.webp';
import pendantLightsImg from '../assets/images/pendant_lights_1786177676027.webp';
import teakMarbleFurnitureImg from '../assets/images/teak_marble_furniture_1786177688274.webp';
import goldAccentMirrorsImg from '../assets/images/gold_accent_mirrors_1786177700405.webp';
import ceramicBrassVasesImg from '../assets/images/ceramic_brass_vases_1786177714793.webp';

import galleryKitchenBath from '../assets/images/interiors_gallery_kitchen_bath.webp';
import galleryHotelLounge from '../assets/images/interiors_gallery_hotel_lounge.webp';
import galleryCorporateOffice from '../assets/images/interiors_gallery_corporate_office.webp';
import galleryLuxuryLiving from '../assets/images/interiors_gallery_luxury_living.webp';

interface InteriorItem {
  id: string;
  name: string;
  image: string;
  manufacturingProcess: string;
  specifications: string[];
  designHighlights: string;
}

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

const EXPORT_PRODUCTS_RANGE: ExportCategoryGroup[] = [
  {
    title: 'Home Furniture',
    items: ['Sofas', 'Beds', 'Dining Tables', 'Chairs', 'Wardrobes', 'Coffee Tables', 'TV Units', 'Bookshelves'],
  },
  {
    title: 'Office Furniture',
    items: ['Office Desks', 'Executive Chairs', 'Conference Tables', 'Workstations', 'Reception Desks', 'Filing Cabinets', 'Office Storage Units'],
  },
  {
    title: 'Kitchen Interiors',
    items: ['Modular Kitchens', 'Kitchen Cabinets', 'Kitchen Countertops', 'Kitchen Island Units', 'Pantry Storage Units', 'Kitchen Accessories'],
  },
  {
    title: 'Bedroom Interiors',
    items: ['Bedroom Furniture', 'Bedside Tables', 'Dressing Tables', 'Wardrobes', 'Headboards', 'Storage Cabinets'],
  },
  {
    title: 'Living Room Interiors',
    items: ['Sofa Sets', 'TV Cabinets', 'Wall Panels', 'Display Units', 'Centre Tables', 'Decorative Shelves'],
  },
  {
    title: 'Flooring Materials',
    items: ['Wooden Flooring', 'Laminate Flooring', 'Vinyl Flooring', 'Marble Flooring', 'Granite Flooring', 'Ceramic Tiles', 'Porcelain Tiles'],
  },
  {
    title: 'Doors & Windows',
    items: ['Wooden Doors', 'Aluminium Doors', 'Glass Doors', 'UPVC Windows', 'Aluminium Windows', 'Sliding Doors', 'Interior Partitions'],
  },
  {
    title: 'Lighting & Electrical Interiors',
    items: ['LED Lights', 'Chandeliers', 'Pendant Lights', 'Wall Lights', 'Ceiling Lights', 'Decorative Lamps', 'Smart Lighting Systems'],
  },
  {
    title: 'Wall & Ceiling Materials',
    items: ['Wall Panels', 'PVC Wall Panels', 'Wooden Wall Panels', 'Gypsum Boards', 'False Ceiling Materials', 'Wallpaper', 'Decorative Laminates'],
  },
  {
    title: 'Bathroom & Sanitary Interiors',
    items: ['Wash Basins', 'Bathroom Cabinets', 'Bathtubs', 'Shower Panels', 'Bathroom Mirrors', 'Faucets & Taps', 'Sanitary Ware'],
  },
  {
    title: 'Hotel & Restaurant Interiors',
    items: ['Hotel Furniture', 'Restaurant Furniture', 'Reception Counters', 'Banquet Furniture', 'Restaurant Tables', 'Decorative Lighting', 'Hotel Room Furniture'],
  },
  {
    title: 'Commercial Interior Products',
    items: ['Retail Store Furniture', 'Display Racks', 'Showroom Furniture', 'Shopping Mall Fixtures', 'Office Partitions', 'Commercial Shelving', 'Exhibition Stands'],
  },
  {
    title: 'Home Décor & Accessories',
    items: ['Curtains', 'Carpets', 'Rugs', 'Decorative Mirrors', 'Wall Art', 'Vases', 'Decorative Items', 'Cushion Covers'],
  },
  {
    title: 'Outdoor & Garden Furniture',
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
  const interiorsList: InteriorItem[] = [
    {
      id: 'curtains',
      name: 'Designer Blackout & Sheer Curtains',
      image: designerCurtainsImg,
      manufacturingProcess:
        'Precision triple-weave polyester black yarn interlayer technology providing 99% light blockage and thermal insulation. Combined with delicate linen-blend sheer drapery, stainless steel grommet rings, and tailored pinch-pleat tailoring.',
      specifications: ['Triple-Weave Blackout Polyester', 'Organic Linen Blend Sheer', 'Rust-Proof Stainless Steel Eyelets'],
      designHighlights:
        'Provides complete room darkening, thermal temperature regulation, UV solar protection, and elegant window framing for homes and luxury hotels.',
    },
    {
      id: 'sofa-fabrics',
      name: 'Premium Velvet & Chenille Sofa Upholstery Fabrics',
      image: sofaFabricsImg,
      manufacturingProcess:
        'High-rub count (50,000+ Martindale) dense cut-pile velvet and textured chenille Jacquard weaving. Treated with nano stain-resistant coatings and fire-retardant backing suitable for heavy commercial lounge seating.',
      specifications: ['High-Density Cotton Velvet Blend', 'Stain-Resistant Nano Finish', 'Fire-Retardant Commercial Backing'],
      designHighlights:
        'Offers opulent tactile softness, long-lasting spill resistance, and luxurious color retention for residential living rooms and commercial lobbies.',
    },
    {
      id: 'cushions-pillow-covers',
      name: 'Hand-Embroidered Velvet & Silk Cushion Covers',
      image: cushionCoversImg,
      manufacturingProcess:
        'Crafted from silk organza, linen, and plush velvet adorned with intricate Zardozi metallic threadwork, tassel trim, and hidden brass zipper closures. Stuffed with hypoallergenic micro-fiber fill inserts.',
      specifications: [
        'Raw Silk & Velvet Base',
        'Zardozi Metallic Threading',
        'Hypoallergenic Virgin Microfiber Fill',
        'Concealed Zipper',
      ],
      designHighlights:
        'Adds instant pop of color, plush physical comfort, and rich cultural artisanal texture to sofas, armchairs, and beddings.',
    },
    {
      id: 'carpets-rugs',
      name: 'Hand-Tufted Wool & Silk Area Carpets & Rugs',
      image: woolSilkCarpetsImg,
      manufacturingProcess:
        'Hand-tufted by skilled weavers using 100% New Zealand wool and viscose silk highlights on a heavy cotton canvas backing. Carved multi-level pile creates 3D dimensional floral and geometric motifs.',
      specifications: ['100% New Zealand Fleece Wool', 'Bamboo Viscose Silk Accent Yarns', 'Natural Latex & Cotton Canvas Backing'],
      designHighlights:
        'Insulates hard flooring against cold, absorbs acoustic reverberation, and anchors living room and board room seating zones.',
    },
    {
      id: 'wallpapers',
      name: 'Luxury Textured Non-Woven & Metallic Wallpapers',
      image: metallicWallpapersImg,
      manufacturingProcess:
        'Printed on breathable eco-friendly non-woven fiber substrates using water-based non-toxic inks. Embossed with subtle fabric textures, metallic gold foil accents, and scrubbable vinyl protective topcoats.',
      specifications: ['Breathable Non-Woven Wood Pulp Base', 'Water-Based Eco Ink Pigments', 'Metallic Gold Leaf Detailing'],
      designHighlights:
        'Creates dramatic accent feature walls, conceals minor wall imperfections, and brings tactile warmth to master suites and reception areas.',
    },
    {
      id: 'wall-decor',
      name: 'Artisanal Brass & Carved Wooden Wall Decor',
      image: brassWallDecorImg,
      manufacturingProcess:
        'Hand-chiseled reclaimed Sheesham wood panels combined with antique hand-hammered brass leaf motifs and geometric metal art frames finished in weather-sealed electroplated coats.',
      specifications: ['Seasoned Teak / Sheesham Wood', 'Electroplated Brass Metalwork', 'Protective Clear Lacquer'],
      designHighlights:
        'Elevates plain wall spaces with dimensional sculpture, artistic storytelling, and timeless handcrafted elegance.',
    },
    {
      id: 'lighting-fixtures',
      name: 'Hand-Blown Glass & Brass Pendant Lighting Fixtures',
      image: pendantLightsImg,
      manufacturingProcess:
        'Artisan hand-blown amber glass globes mounted on solid brushed brass stems. Fitted with dimmable warm LED filament bulbs and heat-resistant ceramic E27 socket hardware.',
      specifications: ['Artisanal Hand-Blown Amber Glass', 'Solid Brushed Brass Fittings', 'Dimmable Warm LED Filament Light'],
      designHighlights:
        'Disperses warm, glare-free ambient illumination, serving as a captivating architectural centerpiece above dining tables and kitchen islands.',
    },
    {
      id: 'furniture',
      name: 'Bespoke Teak & Marble Living Room Furniture',
      image: teakMarbleFurnitureImg,
      manufacturingProcess:
        'Kiln-dried solid Teak wood frame joinery paired with polished Italian Carrara marble tops. Precision CNC cut, hand-sanded, and sealed with anti-scratch matte polyurethane lacquer.',
      specifications: ['Kiln-Dried Solid Teak Wood', 'Natural Italian Carrara Marble', 'Polyurethane Protective Coat'],
      designHighlights:
        'Delivers structural heirloom durability, ergonomic dining/lounge utility, and sophisticated organic beauty to residential and commercial spaces.',
    },
    {
      id: 'decorative-mirrors',
      name: 'Hand-Carved Gold Leaf Accent Decorative Mirrors',
      image: goldAccentMirrorsImg,
      manufacturingProcess:
        '5mm HD copper-free silver mirror glass housed in intricately carved wooden frames overlaid with antiqued gold leaf foil and shatter-resistant safety backing film.',
      specifications: ['5mm HD Copper-Free Silver Mirror Glass', 'Carved Solid Wood Frame', 'Antique Gold Leaf Foiling'],
      designHighlights:
        'Reflects natural room light, visually expands small rooms, and functions as a stunning focal wall art piece in foyers and vanity dressing areas.',
    },
    {
      id: 'home-decor-accessories',
      name: 'Luxury Ceramic Vases, Brass Artifacts & Home Décor Accessories',
      image: ceramicBrassVasesImg,
      manufacturingProcess:
        'High-fired stoneware ceramic vases dipped in reactive glazes, paired with hand-cast solid brass bowls, marble coaster sets, and scented soy wax candles.',
      specifications: ['High-Fired Stoneware Clay', 'Cast Solid Brass Alloys', 'Natural White Italian Marble'],
      designHighlights:
        'Provides subtle finishing touches, tabletop styling, and curated sophisticated ambiance across coffee tables, consoles, and shelves.',
    },
  ];

  return (
    <SectorCatalogView
      pageTitle="Home & Commercial Interiors"
      breadcrumbText="Interiors"
      heroBannerImage={bannerImg}
      heroBannerAlt="Mihika Ayra Traders Home and Commercial Interiors Exports — Premium Interior Products for Homes, Offices, Hotels and Commercial Spaces Worldwide"
      filterLabel={`Filter by Interior Decor Element (${interiorsList.length} Categories):`}
      allFilterLabel={`All Interior Items (${interiorsList.length})`}
      imageVariant="compact-cover"
      processLabel="Crafting & Fabrication Technique:"
      tagsLabel="Materials & Raw Components:"
      highlightLabel="Interior Function & Aesthetic Value:"
      afterFiltersSlot={
        <>
          <SectorFaqSection
            title="Frequently Asked Questions – Home & Commercial Interiors"
            items={INTERIORS_FAQS}
          />
          <SectorExportRangeSection
            title="Home & Commercial Interiors Export Products"
            subtitle="Comprehensive residential, corporate, hospitality, flooring, lighting, architectural, and outdoor interior export range"
            groups={EXPORT_PRODUCTS_RANGE}
          />
        </>
      }
      afterProductsSlot={
        <SectorMoreImagesSection
          subtitle="Modular Kitchens, Hospitality Lounges, Corporate Offices & Luxury Living Spaces"
          images={MORE_IMAGES}
        />
      }
      items={interiorsList.map((item) => ({
        id: item.id,
        name: item.name,
        image: item.image,
        process: item.manufacturingProcess,
        tags: item.specifications,
        highlightText: item.designHighlights,
      }))}
    />
  );
};
