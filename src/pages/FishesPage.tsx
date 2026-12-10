import React from 'react';
import { SectorCatalogView } from '../components/sections/SectorCatalogView';
import { SectorExportRangeSection, ExportCategoryGroup } from '../components/sections/SectorExportRangeSection';
import { SectorMoreImagesSection, SectorGalleryPhoto } from '../components/sections/SectorMoreImagesSection';

import bannerImg from '../assets/images/seafood_exports_banner.webp';
import catlaImg from '../assets/images/catla.webp';
import crabsImg from '../assets/images/crabs.webp';
import hilsaImg from '../assets/images/hilsa.webp';
import lobsterImg from '../assets/images/lobster.webp';
import mackerelImg from '../assets/images/mackerel.webp';
import pomfretImg from '../assets/images/pomfret.webp';
import prawnsImg from '../assets/images/prawns.webp';
import rohuImg from '../assets/images/rohu.webp';
import salmonImg from '../assets/images/salmon.webp';
import sardineImg from '../assets/images/sardine.webp';
import tunaImg from '../assets/images/tuna.webp';
import eggsImg from '../assets/images/farm_fresh_eggs_1786091590788.webp';

import galleryFreshCatch from '../assets/images/seafood_gallery_fresh_catch.webp';
import galleryFrozenExports from '../assets/images/seafood_gallery_frozen_exports.webp';
import galleryProcessing from '../assets/images/seafood_gallery_processing.webp';
import galleryPortDispatch from '../assets/images/seafood_gallery_port_dispatch.webp';

const EXPORT_PRODUCTS_RANGE: ExportCategoryGroup[] = [
  {
    title: 'Fresh Fish',
    items: ['Indian Pomfret', 'Black Pomfret', 'Silver Pomfret', 'Indian Mackerel', 'Tuna', 'Seer Fish', 'Ribbon Fish', 'Sardines', 'Rohu', 'Catla'],
  },
  {
    title: 'Frozen Fish',
    items: ['Frozen Tuna', 'Frozen Mackerel', 'Frozen Pomfret', 'Frozen Sardines', 'Frozen Seer Fish', 'Frozen Ribbon Fish', 'Frozen Tilapia', 'Frozen Catfish'],
  },
  {
    title: 'Shrimp & Prawns',
    items: ['Vannamei Shrimp', 'Black Tiger Prawns', 'White Prawns', 'Indian Prawns', 'Frozen Shrimp', 'Peeled & Deveined Shrimp', 'Headless Shrimp', 'Cooked Shrimp'],
  },
  {
    title: 'Crabs',
    items: ['Mud Crabs', 'Blue Swimming Crabs', 'Frozen Crab', 'Crab Meat', 'Soft-Shell Crabs', 'Crab Claws'],
  },
  {
    title: 'Squid & Cuttlefish',
    items: ['Frozen Squid', 'Squid Rings', 'Squid Tubes', 'Squid Tentacles', 'Cuttlefish', 'Frozen Cuttlefish'],
  },
  {
    title: 'Lobsters',
    items: ['Live Lobsters', 'Frozen Lobsters', 'Lobster Tails', 'Lobster Meat'],
  },
  {
    title: 'Molluscs & Shellfish',
    items: ['Mussels', 'Oysters', 'Clams', 'Scallops', 'Cockles', 'Abalone'],
  },
  {
    title: 'Dried & Processed Seafood',
    items: ['Dried Fish', 'Dried Prawns', 'Dried Anchovies', 'Dried Squid', 'Salted Fish', 'Smoked Fish', 'Fish Fillets'],
  },
  {
    title: 'Seafood Value-Added Products',
    items: ['Breaded Shrimp', 'Fish Fingers', 'Fish Cutlets', 'Seafood Nuggets', 'Frozen Fish Fillets', 'Ready-to-Cook Seafood', 'Ready-to-Eat Seafood'],
  },
  {
    title: 'Fish Meal & Marine Products',
    items: ['Fish Meal', 'Fish Oil', 'Fish Protein', 'Fish Scales', 'Fish Gelatin', 'Chitin & Chitosan'],
  },
  {
    title: 'Ornamental & Aquarium Products',
    items: ['Ornamental Fish', 'Aquarium Fish', 'Aquarium Plants', 'Aquarium Accessories'],
  },
  {
    title: 'Seafood Packaging & Bulk Supply',
    items: ['IQF Frozen Seafood', 'Individually Packed Seafood', 'Vacuum-Packed Seafood', 'Frozen Seafood Bulk Packs', 'Retail Seafood Packs'],
  },
];

const MORE_IMAGES: SectorGalleryPhoto[] = [
  { src: galleryFreshCatch, caption: 'Fresh Marine Fish, Tiger Prawns, Lobster & Shellfish' },
  { src: galleryFrozenExports, caption: '-18°C IQF Frozen Seafood Export Boxing & Cold Storage' },
  { src: galleryProcessing, caption: 'Hygienic Seafood Grading & Quality Inspection Facility' },
  { src: galleryPortDispatch, caption: 'Export-Grade Coastal Fish, Shrimp & Crabs Ready for Dispatch' },
];

interface FishItem {
  id: string;
  name: string;
  category?: 'seafood' | 'eggs' | 'meat';
  image: string;
  manufacturingProcess: string;
  ingredients: string[];
  purposeOfIngredients: string;
}

export const FishesPage: React.FC = () => {
  const fishesList: FishItem[] = [
    {
      id: 'prawns',
      name: 'prawns',
      image: prawnsImg,
      manufacturingProcess: 'Harvested from pristine ocean coastal waters, peeled, deveined, washed in ozonated water, and individually quick-frozen (IQF) at -40°C to retain succulent crunch and fresh ocean flavor.',
      ingredients: ['100% Wild-Caught Cleaned Fresh Prawns'],
      purposeOfIngredients: 'Rich in astaxanthin antioxidants, zinc, selenium, and lean muscle-building protein.'
    },
    {
      id: 'crabs',
      name: 'crabs',
      image: crabsImg,
      manufacturingProcess: 'Fresh sea crabs selected for high meat density, cleaned, hand-processed into whole dressed or cut halves/quarters, and blast-frozen in protective export barrier casing.',
      ingredients: ['100% Wild Sea Crabs'],
      purposeOfIngredients: 'Abundant in Vitamin B12, phosphorus, and zinc; low in fat with authentic sweet marine flavor.'
    },
    {
      id: 'lobster',
      name: 'lobster',
      image: lobsterImg,
      manufacturingProcess: 'Sourced from deep reef beds, graded by size and weight, nitrogen blast-frozen whole or tail-only to lock in sweet tender lobster meat.',
      ingredients: ['100% Fresh Wild Rock Lobster'],
      purposeOfIngredients: 'Delivers essential Omega-3 fatty acids, copper, selenium, and high-grade protein for gourmet dining.'
    },
    {
      id: 'tuna',
      name: 'tuna',
      image: tunaImg,
      manufacturingProcess: 'Deep-sea yellowfin & skipjack tuna caught via sustainable hook-and-line, bled immediately, precision-filleted or loined, and frozen at sub-zero temperatures.',
      ingredients: ['100% Fresh Wild Yellowfin Tuna'],
      purposeOfIngredients: 'Exceptional source of lean protein, Vitamin B6, B12, and heart-healthy Omega-3 fatty acids.'
    },
    {
      id: 'salmon',
      name: 'salmon',
      image: salmonImg,
      manufacturingProcess: 'Sourced from cold pristine ocean waters, filleted under sterile cold-room conditions, skin-on or skinless potion-cut, and nitrogen-frozen to preserve deep pink color and omega oils.',
      ingredients: ['100% Premium Salmon Fillet'],
      purposeOfIngredients: 'Abundant in DHA and EPA Omega-3 fats; promotes brain function, cardiovascular health, and reduces inflammation.'
    },
    {
      id: 'mackerel',
      name: 'mackerel',
      image: mackerelImg,
      manufacturingProcess: 'Sustainably netted Indian ocean mackerel, weight-graded, flash-frozen in IQF blocks or loose pieces without any chemical glazing or preservatives.',
      ingredients: ['100% Fresh Wild Mackerel'],
      purposeOfIngredients: 'Rich in Coenzyme Q10, Vitamin D, and essential fatty acids for stamina and cellular energy.'
    },
    {
      id: 'sardine',
      name: 'sardine',
      image: sardineImg,
      manufacturingProcess: 'Ocean fresh oil-rich sardines, chilled immediately on flake ice, cleaned, and blast-frozen at sea to maintain delicate texture and high nutrient retention.',
      ingredients: ['100% Wild Fresh Sardines'],
      purposeOfIngredients: 'High density of calcium, Vitamin D, B12, and Omega-3 lipids supporting strong bone structure.'
    },
    {
      id: 'pomfret',
      name: 'pomfret',
      image: pomfretImg,
      manufacturingProcess: 'Direct dock harvest white pomfret, descaled, gutted, washed, and packed into insulated food-grade temperature-controlled containers for export.',
      ingredients: ['100% Fresh White Pomfret'],
      purposeOfIngredients: 'Butter-soft delicate meat high in iodine, niacin, and low-cholesterol easily digestible proteins.'
    },
    {
      id: 'rohu',
      name: 'rohu',
      image: rohuImg,
      manufacturingProcess: 'Freshwater Rohu harvested from clean aquaculture farms, scaled, gutted, cut into uniform steaks or kept whole, and blast-frozen.',
      ingredients: ['100% Fresh Farmed Rohu Fish'],
      purposeOfIngredients: 'Provides essential amino acids, Vitamin C, iron, and zinc with a traditional mild sweet taste.'
    },
    {
      id: 'catla',
      name: 'catla',
      image: catlaImg,
      manufacturingProcess: 'Freshwater Catla harvested at full maturity, expertly cleaned and dressed, chilled under sub-zero cold chain logistics, and vacuum-sealed.',
      ingredients: ['100% Fresh Catla Fish'],
      purposeOfIngredients: 'Low-fat, protein-dense fish rich in sulfur, potassium, and phosphorus for daily dietary wellness.'
    },
    {
      id: 'hilsa',
      name: 'hilsa',
      image: hilsaImg,
      manufacturingProcess: 'Pristine riverine Hilsa caught during season, chilled with flake ice, graded by weight, and blast-frozen to preserve its signature rich oily flavor and aroma.',
      ingredients: ['100% Wild Fresh Hilsa Fish'],
      purposeOfIngredients: 'Renowned for high natural oil content rich in Omega-3 fatty acids and distinct buttery flavor.'
    },
    {
      id: 'eggs',
      name: 'Farm Fresh Poultry Eggs',
      category: 'eggs',
      image: eggsImg,
      manufacturingProcess: 'Farm-fresh poultry eggs UV-sanitized, weight-graded, and shock-absorbent pulp tray packed for safe export delivery.',
      ingredients: ['100% Farm Fresh Poultry Eggs'],
      purposeOfIngredients: 'Complete protein source with all essential amino acids, choline for brain development, and lutein for vision.'
    }
  ];

  const seafoodCount = fishesList.filter((f) => (f.category || 'seafood') === 'seafood').length;
  const eggsCount = fishesList.filter((f) => f.category === 'eggs' || f.id === 'eggs').length;

  return (
    <SectorCatalogView
      pageTitle="Seafood and Eggs and Meat"
      breadcrumbText="Seafood and Eggs and Meat"
      heroBannerImage={bannerImg}
      heroBannerAlt="Mihika Ayra Traders Sea Food Exports — Premium Quality Seafood from India for Global Markets"
      filterLabel={`Filter Category & Items (${fishesList.length} Items):`}
      allFilterLabel={`All (${fishesList.length})`}
      extraFilterGroups={[
        { value: 'seafood', label: `Seafood Products (${seafoodCount})` },
        { value: 'eggs', label: `Eggs & Poultry (${eggsCount})` },
      ]}
      separateGroupButtons={true}
      imageVariant="compact-cover"
      processLabel="Catching & Processing:"
      tagsLabel="Natural Contents:"
      highlightLabel="Nutritional Benefits:"
      afterFiltersSlot={
        <SectorExportRangeSection
          title="Seafood & Marine Products Export"
          subtitle="Fresh and frozen marine fish, shrimp, crabs, squid, lobsters, value-added seafood, and IQF bulk packs"
          groups={EXPORT_PRODUCTS_RANGE}
        />
      }
      afterProductsSlot={
        <SectorMoreImagesSection
          subtitle="Fresh Marine Harvest, -18°C IQF Cold Storage & Hygienic Export Processing"
          images={MORE_IMAGES}
        />
      }
      items={fishesList.map((item) => ({
        id: item.id,
        name: item.name,
        image: item.image,
        filterGroup: item.category || (item.id === 'eggs' ? 'eggs' : 'seafood'),
        process: item.manufacturingProcess,
        tags: item.ingredients,
        highlightText: item.purposeOfIngredients,
      }))}
    />
  );
};
