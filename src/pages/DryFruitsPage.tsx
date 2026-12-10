import React from 'react';
import { SectorCatalogView } from '../components/sections/SectorCatalogView';
import { SectorFaqSection, SectorFaqItem } from '../components/sections/SectorFaqSection';
import { SectorExportRangeSection, ExportCategoryGroup } from '../components/sections/SectorExportRangeSection';
import { SectorMoreImagesSection, SectorGalleryPhoto } from '../components/sections/SectorMoreImagesSection';

import bannerImg from '../assets/images/dry_fruits_exports_banner.webp';
import imgAlmond from '../assets/images/almond_badam_1785757421240.webp';
import imgCashew from '../assets/images/cashew_kaju_1785757488672.webp';
import imgWalnut from '../assets/images/walnut_1785757500657.webp';
import imgSaltedPista from '../assets/images/salted_pista_1785757512618.webp';
import imgNormalPista from '../assets/images/normal_pista_1785757526199.webp';
import imgKishmish from '../assets/images/kishmish_raisins_1785757537929.webp';
import imgDates from '../assets/images/dates_khajur_1785757551389.webp';
import imgFigs from '../assets/images/figs_anjeer_1785757598949.webp';
import imgPumpkinSeeds from '../assets/images/pumpkin_seeds_1785757623611.webp';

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

const EXPORT_PRODUCTS_RANGE: ExportCategoryGroup[] = [
  {
    title: 'Premium Dry Fruits',
    items: ['Almonds', 'Cashew Nuts', 'Pistachios', 'Walnuts', 'Hazelnuts', 'Pecans', 'Macadamia Nuts', 'Brazil Nuts'],
  },
  {
    title: 'Dried Fruits',
    items: ['Raisins', 'Dates', 'Dried Figs', 'Dried Apricots', 'Dried Cranberries', 'Dried Blueberries', 'Dried Strawberries', 'Dried Mango', 'Dried Pineapple', 'Dried Papaya'],
  },
  {
    title: 'Indian Dry Fruits',
    items: ['Indian Cashew Nuts', 'Indian Almonds', 'Indian Raisins', 'Dried Indian Dates', 'Dried Coconut', 'Dried Banana', 'Dried Jackfruit', 'Dried Amla'],
  },
  {
    title: 'Seeds & Healthy Nuts',
    items: ['Pumpkin Seeds', 'Sunflower Seeds', 'Chia Seeds', 'Flax Seeds', 'Sesame Seeds', 'Watermelon Seeds', 'Melon Seeds'],
  },
  {
    title: 'Premium Dates',
    items: ['Medjool Dates', 'Ajwa Dates', 'Safawi Dates', 'Mabroom Dates', 'Kimia Dates', 'Deglet Noor Dates'],
  },
  {
    title: 'Dried Berries',
    items: ['Dried Goji Berries', 'Dried Cranberries', 'Dried Blueberries', 'Dried Mulberries', 'Dried Blackberries', 'Dried Strawberries'],
  },
  {
    title: 'Coconut Products',
    items: ['Dried Coconut', 'Desiccated Coconut', 'Coconut Chips', 'Coconut Flakes', 'Coconut Powder'],
  },
  {
    title: 'Dry Fruit Processing Products',
    items: ['Roasted Almonds', 'Salted Cashews', 'Roasted Pistachios', 'Flavoured Nuts', 'Mixed Dry Fruits', 'Dry Fruit Powder', 'Dry Fruit Gift Packs'],
  },
  {
    title: 'Premium Gift & Retail Packs',
    items: ['Mixed Dry Fruit Boxes', 'Premium Nut Gift Hampers', 'Assorted Dry Fruit Packs', 'Organic Dry Fruit Packs', 'Vacuum-Packed Dry Fruits', 'Bulk Wholesale Dry Fruits'],
  },
  {
    title: 'Makhana & Fox Nuts',
    items: ['Raw Makhana', 'Roasted Makhana', 'Flavoured Makhana', 'Organic Makhana', 'Premium Fox Nuts'],
  },
];

const MORE_IMAGES: SectorGalleryPhoto[] = [
  { src: galleryBowls, caption: 'Premium Graded Almonds, Cashews, Pistachios, Figs & Walnuts' },
  { src: galleryPackaging, caption: 'Hygienic Export Sorting & Vacuum Pouch Packaging Line' },
  { src: galleryWholesale, caption: 'Bulk Wholesale Dry Fruits & Nuts Export Collection' },
  { src: galleryBrassBowls, caption: 'Hand-Sorted Kashmiri Walnuts, Raisins, Dates & Nuts' },
];

interface DryFruitItem {
  id: string;
  name: string;
  image: string;
  manufacturingProcess: string;
  ingredients: string[];
  purposeOfIngredients: string;
}

export const DryFruitsPage: React.FC = () => {
  const dryFruitsList: DryFruitItem[] = [
    {
      id: 'almond-badam',
      name: 'Almond (Badam)',
      image: imgAlmond,
      manufacturingProcess: 'Harvested from sunny almond orchards, the outer hulls and hard shells are mechanically removed using soft-shell cracking machinery. The kernels are air-sorted by size grade (20-22 count per oz) and passed through double-pass optical sorters to eliminate chipped or cracked nuts. The raw almonds are steam-pasteurized without chemicals, moisture-tested under 6%, and nitrogen-flushed in multi-layer barrier foil pouches to preserve natural crunch and nutty oils.',
      ingredients: ['100% Pure Raw California Almond Kernels'],
      purposeOfIngredients: 'Almonds are rich in Vitamin E, plant protein, dietary fiber, and healthy monounsaturated fats that support brain health, skin radiance, and cholesterol management.'
    },
    {
      id: 'cashew-kaju',
      name: 'Cashew (Kaju)',
      image: imgCashew,
      manufacturingProcess: 'Sun-dried raw cashew nuts undergo controlled steam conditioning to loosen the outer CNSL shell without scorching the white kernel. Manual de-shelling and hand-peeling remove the inner testa skin. Kernels are sorted into W240/W320 size grades, oven-dried at 70°C for moisture reduction, vacuum-packed in nitrogen-flushed tins or foil pouches for export.',
      ingredients: ['100% Whole Roasted White Cashew Kernels (Grade W240)'],
      purposeOfIngredients: 'Cashews provide a rich creamy texture packed with copper, magnesium, and healthy fats essential for bone density, cardiovascular health, and sustained daily energy.'
    },
    {
      id: 'walnut',
      name: 'Walnut',
      image: imgWalnut,
      manufacturingProcess: 'Fresh walnuts harvested from mountain orchards are hulled, washed, and naturally shade-dried. Precision shell-cracking yields intact half-butterfly kernels. Kernels are hand-sorted into Extra Light amber color grades, nitrogen-flushed to avoid oil rancidity, and sealed in airtight vacuum pouches.',
      ingredients: ['100% Raw Extra Light Walnut Half Kernels'],
      purposeOfIngredients: 'Walnuts contain the highest plant-based Omega-3 ALA fatty acids among nuts, promoting cognitive memory, reducing brain inflammation, and supporting heart wellness.'
    },
    {
      id: 'salted-pista',
      name: 'Salted Pista',
      image: imgSaltedPista,
      manufacturingProcess: 'Naturally open-shelled pistachios are cleaned and dry-roasted in small batches with rock salt and a touch of saffron/turmeric water. The roasting develops a crisp texture and rich aroma. Cool-air blowing removes shell dust before automated weigh-filling in moisture-lock pouches.',
      ingredients: ['Naturally Opened Whole Pistachios', 'Himalayan Rock Salt'],
      purposeOfIngredients: 'Pistachios offer a rich source of lutein antioxidants, potassium, and fiber, making them an ideal low-calorie, gut-friendly snack.'
    },
    {
      id: 'normal-pista',
      name: 'Normal Pista',
      image: imgNormalPista,
      manufacturingProcess: 'Harvested pistachios are quickly hulled and dried to preserve their green color and delicate flavor. Sorted for naturally open shells and large size before packaging.',
      ingredients: ['100% Raw Unsalted Pistachios'],
      purposeOfIngredients: 'A perfect heart-healthy snack free of sodium, loaded with protein and healthy fats.'
    },
    {
      id: 'kishmish',
      name: 'Kishmish (Raisins)',
      image: imgKishmish,
      manufacturingProcess: 'Selected seedless grapes are shade-cured in traditional ventilated drying sheds to preserve natural amber sweetness and soft texture. Washing in purified water removes dust, followed by stem removal and centrifugal drying before food-grade oil polishing and vacuum pouch sealing.',
      ingredients: ['100% Sun-Cured Seedless Golden Grapes', 'Trace Edible Vegetable Oil'],
      purposeOfIngredients: 'Golden raisins supply quick natural energy, bio-available iron, and potassium to combat fatigue and improve digestive gut motility.'
    },
    {
      id: 'dates-khajur',
      name: 'Dates (Khajur)',
      image: imgDates,
      manufacturingProcess: 'Hand-picked from organic date palms at peak ripeness. The dates are sorted by plumpness, cleaned with soft air jets and food-grade water mist, and packed in protective thermoformed trays to prevent crushing and maintain natural caramel sweetness.',
      ingredients: ['100% Organic Whole Dates'],
      purposeOfIngredients: 'Dates are nature’s energy candy, brimming with natural dietary fiber, potassium, and antioxidants that regulate blood sugar levels and stamina.'
    },
    {
      id: 'figs-anjeer',
      name: 'Figs (Anjeer)',
      image: imgFigs,
      manufacturingProcess: 'Mature figs are naturally sun-dried on wooden racks until soft and chewy. They are washed, sorted, hand-strung or disc-pressed, and packed in food-grade protective boxes.',
      ingredients: ['100% Sun-Dried Organic Whole Figs'],
      purposeOfIngredients: 'Dried figs are an exceptional source of dietary calcium, fiber, and iron that strengthen bones and support smooth digestion.'
    },
    {
      id: 'pumpkin-seeds',
      name: 'Pumpkin Seeds',
      image: imgPumpkinSeeds,
      manufacturingProcess: 'Extracted from mature pumpkins, the seeds are washed, hulled to remove the white outer shell, and gently air-dried to preserve their green color and nutritional profile. They are packed in vacuum-sealed bags to maintain freshness.',
      ingredients: ['100% Raw Hulled Pumpkin Seeds (Pepitas)'],
      purposeOfIngredients: 'A nutritional powerhouse packed with magnesium, zinc, and healthy fats, supporting immune function and heart health.'
    }
  ];

  return (
    <SectorCatalogView
      pageTitle="Premium Dry Fruits & Nuts"
      breadcrumbText="Dry Fruits"
      heroBannerImage={bannerImg}
      heroBannerAlt="Mihika Ayra Traders Dry Fruits Exports — Premium Quality Dry Fruits and Nuts for Global Markets"
      filterLabel={`Filter by Dry Fruit Variety (${dryFruitsList.length} Items):`}
      allFilterLabel={`All Dry Fruits (${dryFruitsList.length})`}
      imageVariant="compact-cover"
      processLabel="Processing & Sorting Method:"
      tagsLabel="Raw Variety & Grade:"
      highlightLabel="Nutritional Benefits & Purpose:"
      afterFiltersSlot={
        <>
          <SectorFaqSection
            title="Frequently Asked Questions – Dry Fruits & Nuts"
            items={DRY_FRUITS_FAQS}
          />
          <SectorExportRangeSection
            title="Dry Fruits & Nuts Export Products"
            subtitle="Complete range of premium dry fruits, dried fruits, seeds, dates, coconut products, makhana, and retail gift packs"
            groups={EXPORT_PRODUCTS_RANGE}
          />
        </>
      }
      afterProductsSlot={
        <SectorMoreImagesSection
          subtitle="Premium Almonds, Cashews, Pistachios, Walnuts, Dates & Hygienic Export Packaging"
          images={MORE_IMAGES}
        />
      }
      items={dryFruitsList.map((item) => ({
        id: item.id,
        name: item.name,
        image: item.image,
        process: item.manufacturingProcess,
        tags: item.ingredients,
        highlightText: item.purposeOfIngredients,
      }))}
    />
  );
};
