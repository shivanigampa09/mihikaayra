import React from 'react';
import { SectorCatalogView } from '../components/sections/SectorCatalogView';

import juteShoppingBagsImg from '../assets/images/jute-shopping-bags.webp';
import juteJugBagsImg from '../assets/images/jute-jug-bags.webp';
import juteFoodCarrierImg from '../assets/images/jute-food-carrier.webp';
import juteBagsHeaderImg from '../assets/images/category-jute-bags.webp';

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
      headerImage={juteBagsHeaderImg}
      filterLabel={`Filter by Jute Bag Variety (${juteBagsList.length} Items):`}
      allFilterLabel={`All Jute Bags (${juteBagsList.length})`}
      imageVariant="compact-cover"
      processLabel="Manufacturing Process:"
      tagsLabel="Raw Materials:"
      highlightLabel="Purpose of Materials:"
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
