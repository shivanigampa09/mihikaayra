import React from 'react';
import { SectorCatalogView } from '../components/sections/SectorCatalogView';
import honeyMainImg from '../assets/images/honey.webp';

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
      headerImage={honeyMainImg}
      filterLabel={`Filter by Honey Variety (${honeyList.length} Item):`}
      allFilterLabel={`All Honey (${honeyList.length})`}
      processLabel="Extraction & Filtration Process:"
      tagsLabel="Natural Ingredients & Active Compounds:"
      highlightLabel="Purpose of Ingredients & Health Benefits:"
      items={honeyList}
    />
  );
};
