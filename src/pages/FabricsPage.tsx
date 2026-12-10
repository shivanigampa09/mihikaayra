import React from 'react';
import { SectorCatalogView } from '../components/sections/SectorCatalogView';
import { SectorFaqSection, SectorFaqItem } from '../components/sections/SectorFaqSection';
import { SectorExportRangeSection, ExportCategoryGroup } from '../components/sections/SectorExportRangeSection';
import { SectorMoreImagesSection, SectorGalleryPhoto } from '../components/sections/SectorMoreImagesSection';

import bannerImg from '../assets/images/fabrics_exports_banner.webp';
import cottonFabricImg from '../assets/images/cotton_fabric.webp';
import banarasiSilkImg from '../assets/images/banarasi_silk.webp';
import chanderiFabricImg from '../assets/images/chanderi_fabric.webp';
import silkFabricImg from '../assets/images/silk_fabric.webp';
import linenFabricImg from '../assets/images/linen_fabric.webp';
import rayonFabricImg from '../assets/images/rayon_fabric.webp';
import khadiFabricImg from '../assets/images/khadi_fabric.webp';
import polyesterFabricImg from '../assets/images/polyester_fabric.webp';
import denimFabricImg from '../assets/images/denim_fabric.webp';
import woolFabricImg from '../assets/images/wool_fabric.webp';

import galleryUpholstery from '../assets/images/fabrics_gallery_upholstery.webp';
import gallerySilkVelvet from '../assets/images/fabrics_gallery_silk_velvet.webp';
import galleryWeavingMill from '../assets/images/fabrics_gallery_weaving_mill.webp';
import galleryCottonLinen from '../assets/images/fabrics_gallery_cotton_linen.webp';

const kalamkariFabricImg = chanderiFabricImg;
const velvetFabricImg = rayonFabricImg;
const viscoseFabricImg = polyesterFabricImg;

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

const EXPORT_PRODUCTS_RANGE: ExportCategoryGroup[] = [
  {
    title: 'Cotton Fabrics',
    items: ['Cotton Fabric', 'Organic Cotton Fabric', 'Cotton Poplin', 'Cotton Canvas', 'Cotton Denim', 'Cotton Voile', 'Cotton Jersey'],
  },
  {
    title: 'Silk Fabrics',
    items: ['Pure Silk', 'Raw Silk', 'Mulberry Silk', 'Tussar Silk', 'Art Silk', 'Silk Blended Fabric'],
  },
  {
    title: 'Polyester Fabrics',
    items: ['Polyester Fabric', 'Polyester Satin', 'Polyester Chiffon', 'Polyester Georgette', 'Microfiber Fabric', 'Polyester Blended Fabric'],
  },
  {
    title: 'Linen Fabrics',
    items: ['Pure Linen', 'Cotton Linen', 'Linen Blended Fabric', 'Linen Canvas', 'Linen Shirting Fabric'],
  },
  {
    title: 'Denim & Jeans Fabrics',
    items: ['Denim Fabric', 'Stretch Denim', 'Cotton Denim', 'Raw Denim', 'Lightweight Denim', 'Heavyweight Denim'],
  },
  {
    title: 'Knitted Fabrics',
    items: ['Cotton Knitted Fabric', 'Single Jersey Fabric', 'Rib Fabric', 'Fleece Fabric', 'Interlock Fabric', 'Lycra Fabric'],
  },
  {
    title: 'Traditional Indian Fabrics',
    items: ['Ikat Fabric', 'Kalamkari Fabric', 'Khadi Fabric', 'Chanderi Fabric', 'Banarasi Fabric', 'Pochampally Fabric', 'Handloom Fabrics'],
  },
  {
    title: 'Home Textile Fabrics',
    items: ['Curtain Fabrics', 'Upholstery Fabrics', 'Sofa Fabrics', 'Bedsheet Fabrics', 'Cushion Fabrics', 'Table Linen', 'Towel Fabrics'],
  },
  {
    title: 'Garment Fabrics',
    items: ['Shirting Fabrics', 'Suiting Fabrics', 'Dress Materials', 'Uniform Fabrics', 'T-Shirt Fabrics', 'Sportswear Fabrics', 'School Uniform Fabrics'],
  },
  {
    title: 'Industrial & Technical Textiles',
    items: ['Industrial Fabrics', 'Non-Woven Fabrics', 'Filter Fabrics', 'Geotextiles', 'Medical Textiles', 'Fire-Resistant Fabrics', 'Waterproof Fabrics'],
  },
  {
    title: 'Wool & Other Natural Fabrics',
    items: ['Pure Wool Fabric', 'Merino Wool', 'Cashmere Fabric', 'Jute Fabric', 'Hemp Fabric', 'Bamboo Fabric'],
  },
  {
    title: 'Textile Products',
    items: ['Ready-Made Garments', 'Sarees', 'Dress Materials', 'Bedsheets', 'Blankets', 'Towels', 'Curtains', 'Textile Accessories'],
  },
];

const MORE_IMAGES: SectorGalleryPhoto[] = [
  { src: galleryUpholstery, caption: 'Jacquard Upholstery Brocades & Interior Swatches' },
  { src: gallerySilkVelvet, caption: 'Embroidered Zari Silks, Velvets & Festive Textiles' },
  { src: galleryWeavingMill, caption: 'Automated High-Speed Weaving Looms & Yarn Mill' },
  { src: galleryCottonLinen, caption: 'Fine Cotton, Linen Bolts & Traditional Weaves' },
];

interface FabricItem {
  id: string;
  name: string;
  image: string;
  manufacturingProcess: string;
  specifications: string[];
  fabricFeatures: string;
}

export const FabricsPage: React.FC = () => {
  const fabricsList: FabricItem[] = [
    {
      id: 'cotton-fabric',
      name: 'Cotton Fabric',
      image: cottonFabricImg,
      manufacturingProcess: 'Harvested raw long-staple cotton fibers gin-processed, carded, combed, and spun into fine counts (60s, 80s, 100s). Loom-woven in plain, twill, or satin weaves, mercerized for silky strength, and dyed with color-fast reactive dyes.',
      specifications: ['100% Pure Organic Cotton Fiber', 'Eco Mercerizing Agents', 'Reactive Non-Toxic Dyes'],
      fabricFeatures: '100% natural breathable fiber allows maximal airflow, skin-friendly moisture absorption, and all-season daily wearing comfort.'
    },
    {
      id: 'banarasi-silk',
      name: 'Banarasi Silk Fabric',
      image: banarasiSilkImg,
      manufacturingProcess: 'Traditional handloom weaving in Varanasi using pure mulberry silk yarn intertwined with real silver or gold Zari threads. Intricate floral and paisley kadwa weaves crafted over weeks by master weavers.',
      specifications: ['100% Mulberry Raw Silk', 'Gold & Silver Metallic Zari Threads', 'Natural Botanical Dyes'],
      fabricFeatures: 'Renowned globally for opulent royal bridal sarees, ethnic celebration couture, rich heavy drape, and timeless regal elegance.'
    },
    {
      id: 'chanderi-fabric',
      name: 'Chanderi Fabric',
      image: chanderiFabricImg,
      manufacturingProcess: 'Traditional handloom weaving from Chanderi, Madhya Pradesh, producing a lightweight sheer fabric by interweaving fine silk yarn with extra-fine cotton yarn and zari accents.',
      specifications: ['Fine Mulberry Silk Yarn', 'Extra-Fine Cotton Count', 'Zari Brocade Accents'],
      fabricFeatures: 'Delivers a sheer glossy texture, featherlight airy comfort, elegant gold motifs, and sophisticated formal ethnic grace.'
    },
    {
      id: 'silk-fabric',
      name: 'Silk Fabric',
      image: silkFabricImg,
      manufacturingProcess: 'Cultivated Mulberry silkworm cocoons gently softened in hot spring water to unravel long continuous silk filaments. Spun into raw yarn, handloom or power-loom woven into Kanjeevaram and raw silk weaves, and degummed for royal sheen.',
      specifications: ['100% Mulberry Raw Silk Filament', 'Natural Plant Dyes', 'Degumming Protein Washes'],
      fabricFeatures: 'Pure silk delivers luxurious natural luster, smooth hypoallergenic drape, and thermoregulating warmth for festive bridal couture.'
    },
    {
      id: 'linen-fabric',
      name: 'Linen Fabric',
      image: linenFabricImg,
      manufacturingProcess: 'Extracted from natural Flax plant stalks through field retting, scutching, and hackling processes. The strong flax fibers are wet-spun into thick yarns and woven into crisp slub-textured linen fabrics.',
      specifications: ['100% European Flax Plant Fiber', 'Organic Natural Enzymes'],
      fabricFeatures: 'Flax linen is two to three times stronger than cotton, highly absorbent, bacterial-resistant, and becomes softer with every wash.'
    },
    {
      id: 'rayon-fabric',
      name: 'Rayon Fabric',
      image: rayonFabricImg,
      manufacturingProcess: 'Purified wood pulp cellulose regenerated into smooth continuous bio-fibers. Extruded through spinnerets, spun into fine counts, and woven into soft fluid drapes with vibrant color depth.',
      specifications: ['Regenerated Wood Pulp Cellulose', 'Eco Viscose Fibers'],
      fabricFeatures: 'Provides silk-like luxurious drape, soft cooling touch on skin, and superior fluid motion ideal for modern summer dresses.'
    },
    {
      id: 'khadi-fabric',
      name: 'Khadi Fabric',
      image: khadiFabricImg,
      manufacturingProcess: 'Hand-spun on traditional wooden charkhas and hand-woven on handlooms without power or chemicals, producing an organic breathable textile with natural thick and thin slub character.',
      specifications: ['100% Hand-Spun Organic Cotton / Silk Fiber', 'Natural Vegetable Dyes'],
      fabricFeatures: 'Eco-friendly, keeps warm in winter and cool in summer, hypoallergenic, supports artisan livelihoods, and offers authentic textured charm.'
    },
    {
      id: 'kalamkari-fabric',
      name: 'Kalamkari Fabric',
      image: kalamkariFabricImg,
      manufacturingProcess: 'Traditional ancient hand-block printing or hand-drawing using bamboo pens (kalam) with natural vegetable dyes like madder root, indigo, and myrobalan on unbleached cotton or silk fabric through 23 meticulous natural washing steps.',
      specifications: ['100% Organic Cotton / Silk Base', 'Indigo & Madder Root Dyes', 'Myrobalan Milk Mordants'],
      fabricFeatures: 'Features rich mythological and floral motif artwork, 100% organic vegetable colors safe on sensitive skin, and iconic cultural heritage appeal.'
    },
    {
      id: 'polyester-fabric',
      name: 'Polyester Fabric',
      image: polyesterFabricImg,
      manufacturingProcess: 'Polyethylene terephthalate (PET) polymers melt-spun into high-tenacity filament threads. Woven with textured interlock or plain weaves, heat-set for zero shrinkage, and treated with moisture-wicking coatings.',
      specifications: ['High-Tenacity PET Polymer Filament', 'Quick-Dry Finish'],
      fabricFeatures: 'Delivers exceptional wrinkle resistance, quick-dry performance, shape retention, and heavy-duty structural durability.'
    },
    {
      id: 'denim-fabric',
      name: 'Denim Fabric',
      image: denimFabricImg,
      manufacturingProcess: 'Ring-spun heavy cotton warp yarns dyed in indigo dye baths, keeping the core white. Shuttle loom-woven in a 3/1 right-hand twill weave structure with white filling weft yarns, stone-washed or laser-distressed.',
      specifications: ['Heavyweight Cotton Ring-Spun Yarn', 'Natural Indigo Dye', 'Trace Elastane for Stretch'],
      fabricFeatures: 'Sturdy twill construction withstands rugged daily wear and develops personalized aged fading whiskers over time.'
    },
    {
      id: 'velvet-fabric',
      name: 'Velvet Fabric',
      image: velvetFabricImg,
      manufacturingProcess: 'Woven on specialized double-cloth looms where two layers are woven simultaneously and cut apart by a traveling blade, creating short dense upright pile threads that catch ambient light.',
      specifications: ['Silk / Cotton Microfiber Blend', 'Dense Cut-Pile Warp Yarns'],
      fabricFeatures: 'Ultra-soft lush pile offers opulent visual depth, rich tactile warmth, and regal aesthetic for jackets, upholstery, and evening gowns.'
    },
    {
      id: 'wool-fabric',
      name: 'Wool Fabric',
      image: woolFabricImg,
      manufacturingProcess: 'Pure Merino sheep fleece shorn, scoured, carded, and worsted-spun into resilient crimped yarns. Woven into twill or herringbone suitings, fulled, and steam-pressed for thermal insulation.',
      specifications: ['100% Pure Australian Merino Fleece Wool'],
      fabricFeatures: 'Natural crimped keratin fibers trap micro air pockets providing unmatched thermal insulation, flame resistance, and moisture repellency.'
    },
    {
      id: 'viscose-fabric',
      name: 'Viscose Fabric',
      image: viscoseFabricImg,
      manufacturingProcess: 'Wood pulp cellulose derived from sustainable beech or eucalyptus trees dissolved, extruded into fine rayon filaments, and woven into silky smooth, breathable textiles.',
      specifications: ['Sustainable Beechwood Cellulose', 'Eco Viscose Filament'],
      fabricFeatures: 'Exceptional silk-like softness, high moisture absorption, elegant fluid drape, and lightweight skin comfort.'
    }
  ];

  return (
    <SectorCatalogView
      pageTitle="Fabrics & Textiles"
      breadcrumbText="Fabrics"
      heroBannerImage={bannerImg}
      heroBannerAlt="Mihika Ayra Traders Fabrics Exports — High-Quality Fabrics for Global Markets"
      filterLabel={`Filter by Fabric Type (${fabricsList.length} Varieties):`}
      allFilterLabel={`All Fabrics (${fabricsList.length})`}
      processLabel="Weaving & Textile Processing Method:"
      tagsLabel="Fiber Composition & Raw Yarns:"
      highlightLabel="Fabric Characteristics & Ideal Uses:"
      afterFiltersSlot={
        <>
          <SectorFaqSection
            title="Frequently Asked Questions – Fabrics & Textiles"
            items={FABRICS_FAQS}
          />
          <SectorExportRangeSection
            title="Fabrics & Textile Export Products"
            subtitle="Complete range of cotton, silk, linen, denim, knitted, traditional Indian, technical, wool, and garment textiles"
            groups={EXPORT_PRODUCTS_RANGE}
          />
        </>
      }
      afterProductsSlot={
        <SectorMoreImagesSection
          subtitle="Cotton, Silk, Velvet Brocades, Upholstery Textiles & Automated Weaving Facilities"
          images={MORE_IMAGES}
        />
      }
      items={fabricsList.map((item) => ({
        id: item.id,
        name: item.name,
        image: item.image,
        process: item.manufacturingProcess,
        tags: item.specifications,
        highlightText: item.fabricFeatures,
      }))}
    />
  );
};
