import React from 'react';
import { SectorLiveCatalogView, LiveCategoryCardItem } from '../components/sections/SectorLiveCatalogView';
import { SectorMoreImagesSection, SectorGalleryPhoto } from '../components/sections/SectorMoreImagesSection';

import bannerImg from '../assets/images/seafood_exports_banner.webp';

import galleryFreshCatch from '../assets/images/seafood_gallery_fresh_catch.webp';
import galleryFrozenExports from '../assets/images/seafood_gallery_frozen_exports.webp';
import galleryProcessing from '../assets/images/seafood_gallery_processing.webp';
import galleryPortDispatch from '../assets/images/seafood_gallery_port_dispatch.webp';

const SEAFOOD_CATEGORIES: LiveCategoryCardItem[] = [
  {
    title: 'Fresh Fish',
    image: 'https://images.unsplash.com/photo-1615141982883-c7ad0e69fd62?auto=format&fit=crop&w=640&q=75',
    items: ['Indian Pomfret', 'Black Pomfret', 'Silver Pomfret', 'Indian Mackerel', 'Tuna', 'Seer Fish', 'Ribbon Fish', 'Sardines', 'Rohu', 'Catla'],
  },
  {
    title: 'Frozen Fish',
    image: 'https://images.unsplash.com/photo-1654248568693-e20cec057b02?auto=format&fit=crop&w=640&q=75',
    items: ['Frozen Tuna', 'Frozen Mackerel', 'Frozen Pomfret', 'Frozen Sardines', 'Frozen Seer Fish', 'Frozen Ribbon Fish', 'Frozen Tilapia', 'Frozen Catfish'],
  },
  {
    title: 'Shrimp & Prawns',
    image: 'https://images.unsplash.com/photo-1681151837414-d25590a0f814?auto=format&fit=crop&w=640&q=75',
    items: ['Vannamei Shrimp', 'Black Tiger Prawns', 'White Prawns', 'Indian Prawns', 'Frozen Shrimp', 'Peeled & Deveined Shrimp', 'Headless Shrimp', 'Cooked Shrimp'],
  },
  {
    title: 'Crabs',
    image: 'https://images.unsplash.com/photo-1475905760530-a22eda0fb1b3?auto=format&fit=crop&w=640&q=75',
    items: ['Mud Crabs', 'Blue Swimming Crabs', 'Frozen Crab', 'Crab Meat', 'Soft-Shell Crabs', 'Crab Claws'],
  },
  {
    title: 'Squid & Cuttlefish',
    image: 'https://images.unsplash.com/photo-1654248568693-e20cec057b02?auto=format&fit=crop&w=640&q=75',
    items: ['Frozen Squid', 'Squid Rings', 'Squid Tubes', 'Squid Tentacles', 'Cuttlefish', 'Frozen Cuttlefish'],
  },
  {
    title: 'Lobsters',
    image: 'https://images.unsplash.com/photo-1615141982883-c7ad0e69fd62?auto=format&fit=crop&w=640&q=75',
    items: ['Live Lobsters', 'Frozen Lobsters', 'Lobster Tails', 'Lobster Meat'],
  },
  {
    title: 'Molluscs & Shellfish',
    image: 'https://live.staticflickr.com/65535/51688872640_676962a059_b.jpg',
    items: ['Mussels', 'Oysters', 'Clams', 'Scallops', 'Cockles', 'Abalone'],
  },
  {
    title: 'Dried & Processed Seafood',
    image: 'https://images.unsplash.com/photo-1681151837414-d25590a0f814?auto=format&fit=crop&w=640&q=75',
    items: ['Dried Fish', 'Dried Prawns', 'Dried Anchovies', 'Dried Squid', 'Salted Fish', 'Smoked Fish', 'Fish Fillets'],
  },
  {
    title: 'Seafood Value-Added Products',
    image: 'https://images.unsplash.com/photo-1615141982883-c7ad0e69fd62?auto=format&fit=crop&w=640&q=75',
    items: ['Breaded Shrimp', 'Fish Fingers', 'Fish Cutlets', 'Seafood Nuggets', 'Frozen Fish Fillets', 'Ready-to-Cook Seafood', 'Ready-to-Eat Seafood'],
  },
  {
    title: 'Fish Meal & Marine Products',
    image: 'https://live.staticflickr.com/65535/51688872640_676962a059_b.jpg',
    items: ['Fish Meal', 'Fish Oil', 'Fish Protein', 'Fish Scales', 'Fish Gelatin', 'Chitin & Chitosan'],
  },
  {
    title: 'Ornamental & Aquarium Products',
    image: 'https://live.staticflickr.com/4086/5177839152_a430da5622_b.jpg',
    items: ['Ornamental Fish', 'Aquarium Fish', 'Aquarium Plants', 'Aquarium Accessories'],
  },
  {
    title: 'Seafood Packaging & Bulk Supply',
    image: 'https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?auto=format&fit=crop&w=640&q=75',
    items: ['IQF Frozen Seafood', 'Individually Packed Seafood', 'Vacuum-Packed Seafood', 'Frozen Seafood Bulk Packs', 'Retail Seafood Packs'],
  },
];

const MORE_IMAGES: SectorGalleryPhoto[] = [
  { src: galleryFreshCatch, caption: 'Fresh Marine Fish, Tiger Prawns, Lobster & Shellfish' },
  { src: galleryFrozenExports, caption: '-18°C IQF Frozen Seafood Export Boxing & Cold Storage' },
  { src: galleryProcessing, caption: 'Hygienic Seafood Grading & Quality Inspection Facility' },
  { src: galleryPortDispatch, caption: 'Export-Grade Coastal Fish, Shrimp & Crabs Ready for Dispatch' },
];

export const FishesPage: React.FC = () => {
  return (
    <SectorLiveCatalogView
      pageTitle="Seafood and Eggs and Meat"
      heroBannerImage={bannerImg}
      heroBannerAlt="Mihika Ayra Traders Sea Food Exports — Premium Quality Seafood from India for Global Markets"
      categories={SEAFOOD_CATEGORIES}
      moreImagesSlot={
        <SectorMoreImagesSection
          subtitle="Fresh Marine Harvest, -18°C IQF Cold Storage & Hygienic Export Processing"
          images={MORE_IMAGES}
        />
      }
    />
  );
};
