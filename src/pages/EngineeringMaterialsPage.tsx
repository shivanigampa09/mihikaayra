import React from 'react';
import { Cpu, Wrench } from 'lucide-react';
import { SectorCatalogView } from '../components/sections/SectorCatalogView';

import aluminum7075Img from '../assets/images/engineering-aluminum-7075.jpg';
import carbonFiberImg from '../assets/images/engineering-carbon-fiber.jpg';
import berylliumCopperImg from '../assets/images/engineering-beryllium-copper.jpg';
import alloySteelsImg from '../assets/images/engineering-alloy-steels.jpg';
import zirconiaCeramicsImg from '../assets/images/engineering-zirconia-ceramics.jpg';
import peekPtfeImg from '../assets/images/engineering-peek-ptfe.jpg';

interface EngineeringItem {
  id: string;
  name: string;
  image: string;
  manufacturingProcess: string;
  specifications: string[];
  technicalProperties: string;
}

export const EngineeringMaterialsPage: React.FC = () => {
  const engineeringItems: EngineeringItem[] = [
    {
      id: 'structural-alloy-steels',
      name: 'High-Strength Structural Alloy Steels & Billets',
      image: alloySteelsImg,
      manufacturingProcess: 'Electric arc furnace (EAF) melted, argon oxygen decarburized (AOD), continuous cast into precision billets, hot rolled at 1,200°C, and quenched/tempered to achieve ultra-high yield strength.',
      specifications: ['AISI 4340 Alloy Steel', 'Chromium (1.1%)', 'Molybdenum (0.25%)', 'Nickel (1.8%)', 'Vanadium Trace'],
      technicalProperties: 'Delivers high fatigue resistance, exceptional tensile strength, and impact toughness required for heavy machinery crankshafts, landing gears, and structural frames.'
    },
    {
      id: 'carbon-fiber-composites',
      name: 'Aerospace Grade Carbon Fiber Prepreg Sheets',
      image: carbonFiberImg,
      manufacturingProcess: 'PAN-based 3K/12K continuous carbon fiber filaments impregnated with toughened epoxy resin matrix under vacuum hot-melt calibration, stored at -18°C cold chain prior to autoclave curing.',
      specifications: ['100% High Modulus PAN Carbon Fiber', 'Toughened Epoxy Matrix', 'Curing Agent Catalyst'],
      technicalProperties: 'Offers exceptional strength-to-weight ratio, near-zero thermal expansion coefficient, and high vibration damping for drone frames, sports gear, and aircraft panels.'
    },
    {
      id: 'copper-alloys',
      name: 'High-Conductivity Beryllium Copper Rods & Strip',
      image: berylliumCopperImg,
      manufacturingProcess: 'Vacuum induction melted C17200 alloy, cold-drawn, precipitation age-hardened at 315°C for maximum mechanical spring tension, and pickling-cleaned for oxide-free surfaces.',
      specifications: ['Copper (98%)', 'Beryllium (1.9%)', 'Cobalt (0.2%)', 'Trace Nickel'],
      technicalProperties: 'Combines electrical conductivity of copper with tensile strength of hardened steel, non-sparking properties for hazardous oil/gas environments, and long cycle fatigue resistance.'
    },
    {
      id: 'engineering-polymers',
      name: 'Specialty PEEK & PTFE Engineering Polymer Stock Shapes',
      image: peekPtfeImg,
      manufacturingProcess: 'Compression molded or high-pressure extruded Polyether Ether Ketone (PEEK) resin reinforced with 30% glass fiber, stress-relieved via programmed thermal annealing.',
      specifications: ['Virgin PEEK Resin', '30% Milled Glass Fiber Reinforcement', 'PTFE Dry Lubricant Filler'],
      technicalProperties: 'Maintains dimensional stability up to 260°C continuous service, resists aggressive chemical solvents, and provides extremely low sliding friction for industrial bushings.'
    },
    {
      id: 'precision-ceramics',
      name: 'Industrial Zirconia (ZrO2) & Alumina Oxide Ceramics',
      image: zirconiaCeramicsImg,
      manufacturingProcess: 'Yttria-stabilized zirconia (YSZ) sub-micron powder cold isostatically pressed (CIP) at 200 MPa, sintered at 1,500°C, and diamond wheel ground to sub-micron surface tolerances.',
      specifications: ['Yttria-Stabilized Zirconia (95% ZrO2 + 5% Y2O3)', 'High Purity Alumina (99.7% Al2O3)'],
      technicalProperties: 'Extreme hardness (Mohs 9), extreme wear and thermal shock resistance, ideal for pump seal rings, cutting blades, and high-voltage electrical insulators.'
    },
    {
      id: 'aluminum-alloys',
      name: '7075-T6 Aerospace Aluminum Plates & Extrusions',
      image: aluminum7075Img,
      manufacturingProcess: 'Direct chill cast aluminum ingots hot-rolled into heavy plates, solution heat-treated, stress-relieved by stretching (T651 temper), and artificial aged to peak mechanical strength.',
      specifications: ['Zinc (5.6%)', 'Magnesium (2.5%)', 'Copper (1.6%)', 'Chromium (0.23%)', 'Balance Aluminum'],
      technicalProperties: 'One of the highest strength aluminum alloys available, comparable to many steels while maintaining low density for aerospace airframes and high-stress robotics.'
    }
  ];

  return (
    <SectorCatalogView
      pageTitle="Engineering Materials & Industrial Metallurgy"
      breadcrumbText="Engineering Materials"
      headerImage={alloySteelsImg}
      filterLabel={`Engineering & Industrial Materials Catalog (${engineeringItems.length} Products):`}
      filterHeaderIcon={<Wrench className="w-5 h-5 text-[#0077B6]" />}
      allFilterLabel={`All Engineering Materials (${engineeringItems.length})`}
      getFilterButtonLabel={(item) => `${item.name.split(' ')[0]} ${item.name.split(' ')[1]}`}
      imageVariant="tall-cover"
      processLabel="Metallurgical Processing & Treatment:"
      tagsLabel="Alloy & Chemical Composition:"
      highlightLabel="Engineering Application & Benefits:"
      highlightTone="emerald"
      badgeText="ASTM / DIN"
      badgeIcon={<Cpu className="w-3.5 h-3.5 text-[#0077B6]" />}
      badgeClassName="bg-slate-100 text-slate-800 border-slate-300"
      items={engineeringItems.map((item) => ({
        id: item.id,
        name: item.name,
        image: item.image,
        process: item.manufacturingProcess,
        tags: item.specifications,
        highlightText: item.technicalProperties,
      }))}
    />
  );
};
