import React from 'react';
import { Leaf } from 'lucide-react';
import { SectorCatalogView } from '../components/sections/SectorCatalogView';
import { SectorFaqSection, SectorFaqItem } from '../components/sections/SectorFaqSection';
import { SectorExportRangeSection, ExportCategoryGroup } from '../components/sections/SectorExportRangeSection';
import { SectorMoreImagesSection, SectorGalleryPhoto } from '../components/sections/SectorMoreImagesSection';

import bannerImg from '../assets/images/millets_exports_banner.webp';
import milletProsoImg from '../assets/images/proso_millet.webp';
import milletSorghumImg from '../assets/images/sorghum_millet.webp';
import milletFoxtailImg from '../assets/images/foxtail-millet.webp';
import milletFingerImg from '../assets/images/finger-millet.webp';
import milletPearlImg from '../assets/images/pearl-millet.webp';
import milletKodoImg from '../assets/images/kodo-millet.webp';
import milletLittleImg from '../assets/images/little-millet.webp';
import milletBarnyardImg from '../assets/images/barnyard-millet.webp';

import galleryFarmBowls from '../assets/images/millets_gallery_farm_bowls.webp';
import galleryNutritiousGrains from '../assets/images/millets_gallery_nutritious_grains.webp';
import gallerySustainableBenefits from '../assets/images/millets_gallery_sustainable_benefits.webp';
import gallerySuperfoodVarieties from '../assets/images/millets_gallery_superfood_varieties.webp';

const MILLETS_FAQS: SectorFaqItem[] = [
  {
    question: '1. What types of millets are available in India?',
    paragraphs: [
      'India offers a wide range of millets, including Pearl Millet (Bajra), Finger Millet (Ragi), Foxtail Millet, Little Millet, Kodo Millet, Barnyard Millet, Proso Millet and Sorghum (Jowar). These grains are available in whole, cleaned, dehulled, processed and flour forms to meet different domestic and international market requirements.',
    ],
  },
  {
    question: '2. Which are the major millet-producing regions in India?',
    paragraphs: [
      'India has several major millet-producing states, including Rajasthan, Maharashtra, Karnataka, Andhra Pradesh, Telangana, Gujarat, Uttar Pradesh, Madhya Pradesh and Tamil Nadu. These regions cultivate different millet varieties depending on climatic conditions, soil types and agricultural practices.',
    ],
  },
  {
    question: '3. What are the major applications of millets?',
    paragraphs: [
      'Millets are widely used in food processing, bakery products, breakfast cereals, health foods, snacks, traditional foods, ready-to-cook products, millet flour and animal feed. They are also used in the manufacturing of gluten-free food products and various value-added grain-based products.',
    ],
  },
  {
    question: '4. Does India export millets to international markets?',
    paragraphs: [
      'Yes. India exports various millet varieties and millet-based products to international markets, including the Middle East, Europe, North America, Africa and Asia. Indian millet exporters supply whole grains, cleaned millets, millet flour and processed millet products to international buyers.',
    ],
  },
  {
    question: '5. What factors should international buyers consider when purchasing millets?',
    paragraphs: [
      'International buyers should consider millet variety, grain size, purity, moisture content, foreign matter, quality grade, processing method, packaging, shelf life and pricing. Buyers should also verify laboratory test reports, food safety certifications, pesticide residue compliance and applicable destination-country import regulations.',
    ],
  },
  {
    question: '6. Which millet varieties have strong demand in international markets?',
    paragraphs: [
      'Pearl Millet, Finger Millet, Foxtail Millet, Little Millet, Kodo Millet, Barnyard Millet and Proso Millet have growing demand across international markets. Demand varies according to consumer preferences, food manufacturing requirements and the popularity of healthy and alternative grain-based foods.',
    ],
  },
  {
    question: '7. What are the future opportunities in the global millet industry?',
    paragraphs: [
      'The global millet industry offers significant opportunities through organic millets, gluten-free food products, millet-based snacks, breakfast cereals, ready-to-cook foods, millet flour and value-added grain products. Growing interest in diverse grains, sustainable agriculture and nutritious food options creates opportunities for international sourcing, bulk trading and export partnerships.',
    ],
  },
];

const EXPORT_PRODUCTS_RANGE: ExportCategoryGroup[] = [
  {
    title: 'Major Millets',
    items: ['Pearl Millet (Bajra)', 'Sorghum (Jowar)', 'Finger Millet (Ragi)', 'Foxtail Millet', 'Proso Millet', 'Barnyard Millet', 'Kodo Millet', 'Little Millet'],
  },
  {
    title: 'Organic Millets',
    items: ['Organic Pearl Millet', 'Organic Finger Millet', 'Organic Foxtail Millet', 'Organic Sorghum', 'Organic Little Millet', 'Organic Barnyard Millet'],
  },
  {
    title: 'Millet Grains',
    items: ['Whole Millet Grains', 'Dehulled Millets', 'Cleaned Millets', 'Graded Millets', 'Hulled Millets', 'Broken Millets'],
  },
  {
    title: 'Millet Flours',
    items: ['Ragi Flour', 'Jowar Flour', 'Bajra Flour', 'Foxtail Millet Flour', 'Kodo Millet Flour', 'Little Millet Flour', 'Multi-Millet Flour'],
  },
  {
    title: 'Millet-Based Food Products',
    items: ['Millet Rice', 'Millet Noodles', 'Millet Pasta', 'Millet Biscuits', 'Millet Cookies', 'Millet Bread', 'Millet Breakfast Cereals'],
  },
  {
    title: 'Ready-to-Cook Millet Products',
    items: ['Millet Dosa Mix', 'Millet Idli Mix', 'Millet Upma Mix', 'Millet Porridge Mix', 'Millet Khichdi Mix', 'Instant Millet Meals'],
  },
  {
    title: 'Millet Snacks',
    items: ['Millet Chips', 'Millet Puffs', 'Millet Namkeen', 'Roasted Millet Snacks', 'Millet Energy Bars', 'Millet Crackers'],
  },
  {
    title: 'Millet Ingredients & Processed Products',
    items: ['Millet Bran', 'Millet Starch', 'Millet Protein', 'Millet Malt', 'Millet Flakes', 'Popped Millets', 'Millet Semolina (Rava)'],
  },
  {
    title: 'Traditional Indian Millet Products',
    items: ['Ragi Malt', 'Ragi Balls', 'Jowar Puffs', 'Bajra Khakhra', 'Millet Papad', 'Traditional Millet Mixes'],
  },
  {
    title: 'Millet Seeds & Agricultural Products',
    items: ['Millet Seeds', 'Pearl Millet Seeds', 'Finger Millet Seeds', 'Foxtail Millet Seeds', 'Sorghum Seeds', 'Certified Millet Seeds'],
  },
  {
    title: 'Bulk & Wholesale Millet Supply',
    items: ['Bulk Millet Grains', 'Organic Millet Supply', 'Processed Millet Bulk Packs', 'Millet Flour Bulk Supply', 'Export-Quality Millet Packaging'],
  },
];

const MORE_IMAGES: SectorGalleryPhoto[] = [
  { src: galleryFarmBowls, caption: 'Finger, Pearl, Foxtail, Little, Kodo, Barnyard & Proso Millets' },
  { src: galleryNutritiousGrains, caption: 'Unpolished Whole Millets & Burlap Export Grains' },
  { src: gallerySustainableBenefits, caption: 'Gluten-Free High-Fiber Millets & Sorghum (Jowar)' },
  { src: gallerySuperfoodVarieties, caption: 'Naturally Grown Unpolished Millet Export Varieties' },
];

interface MilletItem {
  id: string;
  name: string;
  image: string;
  manufacturingProcess: string;
  nutritionalBenefits: string[];
  keyHighlights: string[];
}

export const MilletsPage: React.FC = () => {
  const milletsList: MilletItem[] = [
    {
      id: 'foxtail-millet',
      name: 'Foxtail Millet (Korra)',
      image: milletFoxtailImg,
      manufacturingProcess: `Harvested from certified premium rainfed farms, the Foxtail millet undergoes a meticulous cleaning process. It is first sun-dried to remove excess moisture. Then, it passes through advanced destoners and gravity separators to ensure 99.5% purity. The millet is strictly unpolished, retaining its nutrient-dense bran layer. It is finally packed in nitrogen-flushed, vacuum-sealed pouches to preserve freshness, prevent oxidation, and ensure a long export shelf life.`,
      nutritionalBenefits: [
        'Rich in Vitamin B12 and essential amino acids',
        'Smart carbohydrate source with a low glycemic index',
        'High in dietary fiber for prolonged energy'
      ],
      keyHighlights: ['100% Unpolished & Premium', 'Heart friendly grain', 'Zero artificial treatments', 'Export-grade packaging']
    },
    {
      id: 'finger-millet',
      name: 'Finger Millet (Ragi)',
      image: milletFingerImg,
      manufacturingProcess: `Ragi is sourced directly from cooperative farming clusters known for ancient grain cultivation. The grains are triple-cleaned using pneumatic aspirators to remove dust, chaff, and impurities. Kept 100% unpolished to protect its high calcium content, the grain is then hygienically packed into moisture-barrier pouches. Every batch undergoes strict quality control for moisture and purity before being sealed for distribution.`,
      nutritionalBenefits: [
        'Highest calcium content among all cereals',
        'Excellent source of natural iron',
        'Rich in antioxidants and amino acids'
      ],
      keyHighlights: ['Bone health superfood', 'Ideal for infant foods and porridge', 'Naturally gluten-free', 'Certified premium']
    },
    {
      id: 'pearl-millet',
      name: 'Pearl Millet (Bajra)',
      image: milletPearlImg,
      manufacturingProcess: `Pearl Millet (Bajra) is carefully selected for its plump grain size. The processing involves rigorous mechanical cleaning to ensure no stones or husks remain. It is stored under controlled temperatures to maintain its high protein and energy content without spoilage. The unpolished grain is then packaged in high-grade export pouches ensuring protection from humidity and pests during transit.`,
      nutritionalBenefits: [
        'High protein and energy density',
        'Rich in magnesium, iron, and zinc',
        'Contains insoluble fiber for better digestion'
      ],
      keyHighlights: ['Perfect winter grain', 'Heart health support', 'Sustainably farmed', 'Vacuum-sealed freshness']
    },
    {
      id: 'kodo-millet',
      name: 'Kodo Millet (Arikelu)',
      image: milletKodoImg,
      manufacturingProcess: `Procured from arid regions where it thrives naturally, Kodo millet is cleaned using state-of-the-art grading machines. We ensure that the outer bran remains completely intact, avoiding any chemical polishing. The natural reddish-brown hue of the grain is preserved. It is then packed in specialized nitrogen-flushed packaging to guarantee that its potent antioxidants and dietary fiber remain fresh for global consumers.`,
      nutritionalBenefits: [
        'Exceptionally low glycemic index (diabetic friendly)',
        'Rich in powerful antioxidants and polyphenols',
        'High dietary fiber content for weight management'
      ],
      keyHighlights: ['Ideal rice substitute', 'Supports blood sugar management', 'Unpolished whole grain', 'Premium export quality']
    },
    {
      id: 'little-millet',
      name: 'Little Millet (Samalu)',
      image: milletLittleImg,
      manufacturingProcess: `Little Millet is meticulously sorted to separate the tiny grains from any foreign matter. Utilizing gentle air-blowing and gravity separation, the grains are cleaned without losing their delicate bran layer. After passing quality checks for moisture and purity, the unpolished Little Millet is packed into stand-up pouches and bulk export cartons, ensuring the grain retains its high mineral content and easy digestibility.`,
      nutritionalBenefits: [
        'Easily digestible and gentle on the stomach',
        'Rich in iron, magnesium, and essential fats',
        'Contains complex carbohydrates for sustained energy'
      ],
      keyHighlights: ['Perfect for Upma and Pongal', 'Quick cooking whole grain', 'Highly nutritious', '100% Gluten-free']
    },
    {
      id: 'barnyard-millet',
      name: 'Barnyard Millet (Oodalu)',
      image: milletBarnyardImg,
      manufacturingProcess: `Harvested fast-growing Barnyard millet is cleaned using a multi-step mechanical process to remove the tough outer husk while keeping the nutritious bran intact. The grains are visually and mechanically inspected to ensure uniform size and color. Finally, the millet is packaged in airtight, moisture-proof export bags that protect its delicate flavor and low-calorie nutritional profile during international shipping.`,
      nutritionalBenefits: [
        'Very low in calories and high in dietary fiber',
        'Excellent source of iron and calcium',
        'Highly beneficial for fasting and weight loss diets'
      ],
      keyHighlights: ['Fasting (Vrat) friendly', 'Low carbohydrate density', 'Unpolished purity', 'Export standard packing']
    },
    {
      id: 'proso-millet',
      name: 'Proso Millet (Varigalu)',
      image: milletProsoImg,
      manufacturingProcess: `Proso Millet is sourced and processed to maintain its distinct golden-yellow color. The cleaning process removes impurities while preserving its soft texture. Since it is completely unpolished, it retains its vital B-complex vitamins. The grain is then carefully packed into premium sealed bags that prevent oxidation, ensuring that the nutty flavor and health benefits reach our global customers intact.`,
      nutritionalBenefits: [
        'Rich source of Niacin (Vitamin B3)',
        'Contains essential amino acids for tissue repair',
        'Supports nervous system health'
      ],
      keyHighlights: ['Golden nutty flavor', 'High quality complex carbs', 'Unpolished premium grain', 'Vacuum sealed']
    },
    {
      id: 'sorghum-millet',
      name: 'Sorghum (Jowar)',
      image: milletSorghumImg,
      manufacturingProcess: `Sorghum (Jowar) grains are carefully harvested and sun-dried. The processing involves heavy-duty destoners and graders to select only the most premium, uniform grains. To protect its high antioxidant profile, the grain undergoes zero chemical polishing. It is then securely packed in moisture-resistant, nitrogen-flushed export packaging, ensuring that this versatile superfood maintains its nutritional integrity.`,
      nutritionalBenefits: [
        'High in antioxidants and phytochemicals',
        'Excellent source of magnesium for bone health',
        'Rich in dietary fiber that aids in digestion'
      ],
      keyHighlights: ['Versatile gluten-free superfood', 'Great for flatbreads (Rotis)', 'Supports digestive health', 'Export grade quality']
    }
  ];

  return (
    <SectorCatalogView
      pageTitle="Ancient Superfood Millets"
      breadcrumbText="Millets"
      heroBannerImage={bannerImg}
      heroBannerAlt="Mihika Ayra Traders Millets Exports — Nutritious Indian Millets for Global Markets"
      filterLabel={`Filter by Millet Variety (${milletsList.length} Items):`}
      allFilterLabel={`All Millets (${milletsList.length})`}
      getFilterButtonLabel={(item) => item.name.replace(' Unpolished', '')}
      processLabel="Harvesting & Processing:"
      processIcon={<Leaf className="w-4 h-4 text-[#0077B6]" />}
      highlightLabel="Nutritional Benefits:"
      afterFiltersSlot={
        <>
          <SectorFaqSection
            title="Frequently Asked Questions – Millets & Natural Grains"
            items={MILLETS_FAQS}
          />
          <SectorExportRangeSection
            title="Millets & Millet Products Export"
            subtitle="Complete range of whole millets, organic grains, flours, ready-to-cook mixes, snacks, seeds, and bulk export supply"
            groups={EXPORT_PRODUCTS_RANGE}
          />
        </>
      }
      afterProductsSlot={
        <SectorMoreImagesSection
          subtitle="Unpolished Foxtail, Finger (Ragi), Pearl (Bajra), Kodo, Little, Barnyard & Proso Millets"
          images={MORE_IMAGES}
        />
      }
      items={milletsList.map((millet) => ({
        id: millet.id,
        name: millet.name,
        image: millet.image,
        process: millet.manufacturingProcess,
        highlightBullets: millet.nutritionalBenefits,
        keyHighlights: millet.keyHighlights,
      }))}
    />
  );
};
