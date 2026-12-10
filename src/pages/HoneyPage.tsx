import React from 'react';
import { SectorCatalogView } from '../components/sections/SectorCatalogView';
import { SectorFaqSection, SectorFaqItem } from '../components/sections/SectorFaqSection';
import { SectorExportRangeSection, ExportCategoryGroup } from '../components/sections/SectorExportRangeSection';
import { SectorMoreImagesSection, SectorGalleryPhoto } from '../components/sections/SectorMoreImagesSection';

import bannerImg from '../assets/images/honey_exports_banner.webp';
import honeyMainImg from '../assets/images/honey.webp';

import galleryExportJars from '../assets/images/honey_gallery_export_jars.webp';
import galleryProcessingUnit from '../assets/images/honey_gallery_processing_unit.webp';
import galleryRawHoneycomb from '../assets/images/honey_gallery_raw_honeycomb.webp';
import galleryVarieties from '../assets/images/honey_gallery_varieties.webp';

const HONEY_FAQS: SectorFaqItem[] = [
  {
    question: '1. What types of honey are available in India?',
    paragraphs: [
      'India offers a variety of honey products, including Multifloral Honey, Acacia Honey, Mustard Honey, Eucalyptus Honey, Forest Honey, Wildflower Honey, Himalayan Honey and other region-specific varieties. These products are available in different grades, flavours and packaging options to meet domestic and international market requirements.',
    ],
  },
  {
    question: '2. Which are the major honey-producing regions in India?',
    paragraphs: [
      'India has several important honey-producing regions, including Punjab, Haryana, Uttar Pradesh, Bihar, Rajasthan, Madhya Pradesh, West Bengal, Himachal Pradesh and Uttarakhand. These regions produce different varieties of honey depending on floral sources, climate and geographical conditions.',
    ],
  },
  {
    question: '3. What are the major applications of honey?',
    paragraphs: [
      'Honey is widely used in food and beverage manufacturing, bakery products, confectionery, breakfast cereals, nutritional food products, sauces, natural sweeteners, cosmetics and personal care formulations. It is also used as a natural sweetening ingredient in households and food processing industries.',
    ],
  },
  {
    question: '4. Does India export honey to international markets?',
    paragraphs: [
      'Yes. India exports natural honey and other honey-based products to various international markets, including the USA, UAE, Saudi Arabia, Europe and other Asian countries. Indian honey suppliers and exporters serve international buyers through bulk shipments, wholesale supplies and customized packaging solutions.',
    ],
  },
  {
    question: '5. What factors should international buyers consider when purchasing honey?',
    paragraphs: [
      'International buyers should consider honey variety, floral origin, colour, flavour, moisture content, purity, quality parameters, processing methods, packaging, shelf life and pricing. Buyers should also verify laboratory test reports, food safety certifications, residue compliance, traceability and destination-country import regulations.',
    ],
  },
  {
    question: '6. Which types of honey have strong demand in international markets?',
    paragraphs: [
      'Multifloral Honey, Acacia Honey, Forest Honey, Wildflower Honey, Eucalyptus Honey, Mustard Honey and premium specialty honey varieties have demand across international markets. Demand varies according to consumer preferences, food manufacturing requirements and regional market trends.',
    ],
  },
  {
    question: '7. What are the future opportunities in the global honey industry?',
    paragraphs: [
      'The global honey industry offers significant opportunities through organic honey, premium floral honey, raw honey, specialty honey varieties, private-label packaging, bulk honey supplies and natural sweetener products. Growing consumer interest in natural food ingredients and alternative sweeteners creates opportunities for international sourcing, wholesale trading and export partnerships.',
    ],
  },
];

const EXPORT_PRODUCTS_RANGE: ExportCategoryGroup[] = [
  {
    title: 'Natural Honey',
    items: ['Pure Natural Honey', 'Raw Honey', 'Organic Honey', 'Forest Honey', 'Wildflower Honey', 'Multifloral Honey', 'Monofloral Honey'],
  },
  {
    title: 'Indian Specialty Honey',
    items: ['Himalayan Honey', 'Acacia Honey', 'Neem Honey', 'Eucalyptus Honey', 'Mustard Honey', 'Jamun Honey', 'Tulsi Honey', 'Litchi Honey'],
  },
  {
    title: 'Premium Honey',
    items: ['Sidr Honey', 'Manuka Honey', 'Clover Honey', 'Sunflower Honey', 'Buckwheat Honey', 'Orange Blossom Honey'],
  },
  {
    title: 'Processed Honey Products',
    items: ['Filtered Honey', 'Unfiltered Honey', 'Creamed Honey', 'Comb Honey', 'Honey Blends', 'Infused Honey', 'Flavoured Honey'],
  },
  {
    title: 'Honeycomb Products',
    items: ['Natural Honeycomb', 'Raw Honeycomb', 'Cut Honeycomb', 'Honeycomb Gift Packs'],
  },
  {
    title: 'Bee Products',
    items: ['Beeswax', 'Royal Jelly', 'Bee Pollen', 'Propolis', 'Bee Venom', 'Bee Pollen Powder'],
  },
  {
    title: 'Honey-Based Food Products',
    items: ['Honey Syrup', 'Honey Spread', 'Honey Ginger Blend', 'Honey Lemon Blend', 'Honey Cinnamon Blend', 'Honey Nut Mix'],
  },
  {
    title: 'Honey Packaging & Bulk Supply',
    items: ['Glass Jar Honey', 'Plastic Bottle Honey', 'Squeeze Bottle Honey', 'Premium Gift Honey Boxes', 'Bulk Honey Drums', 'Industrial Honey Packs'],
  },
  {
    title: 'Organic & Specialty Honey Products',
    items: ['Certified Organic Honey', 'Raw Forest Honey', 'Natural Herbal Honey Blends', 'Premium Export-Quality Honey'],
  },
];

const MORE_IMAGES: SectorGalleryPhoto[] = [
  { src: galleryExportJars, caption: 'Export-Grade Glass Jars & Bulk Wholesale Cartons' },
  { src: galleryProcessingUnit, caption: 'Hygienic Honey Processing, Lab Testing & Bottling Line' },
  { src: galleryRawHoneycomb, caption: 'Pure Unheated Raw Honey & Natural Honeycomb' },
  { src: galleryVarieties, caption: 'Wildflower, Forest & Multifloral Specialty Varieties' },
];

export const HoneyPage: React.FC = () => {
  const honeyList = [
    {
      id: 'organic-honey',
      name: 'Organic Honey',
      image: honeyMainImg,
      process:
        'Harvested from diverse floral sources across organic farmlands and wild forest bee hives. Minimally processed and unheated to preserve the diverse blend of enzymes, vitamins, and minerals. Filtered using natural methods to ensure purity without losing beneficial pollen.',
      tags: ['100% Pure Organic Nectar', 'Natural Floral Pollen'],
      highlightText:
        'Provides a rich, complex flavor profile. Acts as an excellent natural energy booster, immunity builder, and antioxidant due to the diverse active compounds it contains. Zero added sugar or preservatives.',
    },
  ];

  return (
    <SectorCatalogView
      pageTitle="Pure Organic Honey"
      breadcrumbText="Organic Honey"
      heroBannerImage={bannerImg}
      heroBannerAlt="Mihika Ayra Traders Honey Exports — Pure, Natural, Premium Quality Honey for Global Markets"
      filterLabel={`Filter by Honey Variety (${honeyList.length} Item):`}
      allFilterLabel={`All Honey (${honeyList.length})`}
      processLabel="Extraction & Filtration Process:"
      tagsLabel="Natural Ingredients & Active Compounds:"
      highlightLabel="Purpose of Ingredients & Health Benefits:"
      afterFiltersSlot={
        <>
          <SectorFaqSection
            title="Frequently Asked Questions – Honey & Natural Sweeteners"
            items={HONEY_FAQS}
          />
          <SectorExportRangeSection
            title="Honey & Bee Products Export"
            subtitle="Complete portfolio of raw natural, Indian specialty, monofloral, honeycomb, bee products, and bulk drums"
            groups={EXPORT_PRODUCTS_RANGE}
          />
        </>
      }
      afterProductsSlot={
        <SectorMoreImagesSection
          subtitle="Pure Raw Honeycomb, Multifloral & Forest Varieties, Lab Inspection & Export Packaging"
          images={MORE_IMAGES}
        />
      }
      items={honeyList}
    />
  );
};
