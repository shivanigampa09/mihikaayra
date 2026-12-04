import React from 'react';
import { Stethoscope, ShieldCheck } from 'lucide-react';
import { SectorCatalogView } from '../components/sections/SectorCatalogView';

import surgicalInstrumentsImg from '../assets/images/medical-surgical-instruments.jpg';
import nitrileGlovesImg from '../assets/images/medical-nitrile-gloves.avif';
import woundDressingsImg from '../assets/images/medical-wound-dressings.jpg';
import orthopedicImplantsImg from '../assets/images/medical-orthopedic-implants.jpg';
import medicalTubingImg from '../assets/images/medical-tubing.jpg';
import ppeCoverallsImg from '../assets/images/medical-ppe-coveralls.jpg';

interface MedicalItem {
  id: string;
  name: string;
  image: string;
  manufacturingProcess: string;
  specifications: string[];
  clinicalUtility: string;
}

export const MedicalMaterialsPage: React.FC = () => {
  const medicalItems: MedicalItem[] = [
    {
      id: 'surgical-instruments',
      name: 'Precision Surgical Instruments & Stainless Steel Tools',
      image: surgicalInstrumentsImg,
      manufacturingProcess: 'Forged from surgical-grade AISI 316L stainless steel, precision CNC machined, vacuum heat-treated for extreme hardness, passivated to resist corrosion, and 100% laser-inspected for microscopic dimensional accuracy.',
      specifications: ['AISI 316L Surgical Stainless Steel', 'Titanium Alloy Coating', 'Passivation Layer'],
      clinicalUtility: 'Ensures bio-compatibility, zero rust or oxidation under autoclave sterilization, ultra-sharp cutting edges, and lifetime durability in operating theaters.'
    },
    {
      id: 'nitrile-gloves',
      name: 'Medical Grade Powder-Free Nitrile Examination Gloves',
      image: nitrileGlovesImg,
      manufacturingProcess: 'Formulated using synthetic acrylonitrile butadiene latex dipped on ergonomic ceramic hand molds, double-chlorinated for powder-free smooth donning, and 100% water-leak tested to ISO 13485 standards.',
      specifications: ['100% Synthetic Nitrile Rubber', 'Polymer Coating', 'Zinc Oxide Accelerator', 'Titanium Dioxide'],
      clinicalUtility: 'Eliminates Type I latex allergy risks while delivering high tactile sensitivity, superior puncture resistance, and chemical protection against pathogens.'
    },
    {
      id: 'wound-care-dressings',
      name: 'Advanced Hydrocolloid & Alginate Wound Dressings',
      image: woundDressingsImg,
      manufacturingProcess: 'Sodium carboxymethylcellulose particles incorporated into a cohesive elastic polymer matrix or woven from natural sea-kelp alginate fibers, gamma-ray sterilized, and foil blister packed.',
      specifications: ['Sodium Carboxymethylcellulose', 'Calcium Alginate Fibers', 'Polyurethane Breathable Backing Film', 'Ionic Silver (Ag+)'],
      clinicalUtility: 'Maintains an optimal moist healing environment, absorbs high exuding fluid, and ionic silver provides continuous antimicrobial barrier against infection.'
    },
    {
      id: 'orthopedic-implants',
      name: 'Biocompatible Titanium Orthopedic Implants & Bone Plates',
      image: orthopedicImplantsImg,
      manufacturingProcess: 'Precision 5-axis CNC machined from Ti-6Al-4V ELI titanium alloy, surface anodized or hydroxyapatite-coated for osseointegration, and cleanroom packed under ISO Class 7 conditions.',
      specifications: ['Ti-6Al-4V ELI Titanium Alloy', 'Hydroxyapatite Bio-active Coating', 'Pure Cobalt-Chromium Alloy'],
      clinicalUtility: 'Matches bone mechanical elasticity to prevent stress shielding, accelerates bone cell adhesion, and guarantees human body biocompatibility.'
    },
    {
      id: 'medical-tubing',
      name: 'High-Purity Silicon & PVC Medical Grade Tubing',
      image: medicalTubingImg,
      manufacturingProcess: 'Extruded in certified ISO Class 8 cleanrooms using platinum-cured liquid silicone rubber, radio-opaque stripe co-extruded for X-ray visibility, and ethylene oxide (EtO) sterilized.',
      specifications: ['100% Platinum-Cured Silicone', 'Phthalate-Free Medical Grade PVC', 'Barium Sulfate (Radio-opaque)'],
      clinicalUtility: 'Prevents chemical leaching into fluids, resists kinking during catheterization, and allows clear X-ray tracking inside patient bodies.'
    },
    {
      id: 'ppe-coveralls',
      name: 'Impermeable Isolation Gowns & Medical PPE Coveralls',
      image: ppeCoverallsImg,
      manufacturingProcess: 'Ultrasonically welded non-woven SMS (Spunbond-Meltblown-Spunbond) polypropylene bonded with a micro-porous breathable PE film, meeting AAMI Level 4 fluid barrier requirements.',
      specifications: ['SMS Polypropylene Non-Woven Fabric', 'PE Micro-porous Membrane', 'Anti-Static Coating'],
      clinicalUtility: 'Provides 100% fluid and blood-borne pathogen barrier while allowing body heat moisture vapor to escape for surgeon comfort.'
    }
  ];

  return (
    <SectorCatalogView
      pageTitle="Medical Materials & Healthcare Supplies"
      breadcrumbText="Medical Materials"
      headerImage={surgicalInstrumentsImg}
      filterLabel={`Medical & Healthcare Materials Catalog (${medicalItems.length} Products):`}
      filterHeaderIcon={<Stethoscope className="w-5 h-5 text-[#0077B6]" />}
      allFilterLabel={`All Medical Materials (${medicalItems.length})`}
      getFilterButtonLabel={(item) => `${item.name.split(' ')[0]} ${item.name.split(' ')[1]}`}
      imageVariant="tall-cover"
      processLabel="Manufacturing & Processing Protocol:"
      tagsLabel="Material Composition & Standards:"
      highlightLabel="Clinical Purpose & Efficacy:"
      highlightTone="sky"
      badgeText="ISO 13485"
      badgeIcon={<ShieldCheck className="w-3.5 h-3.5" />}
      items={medicalItems.map((item) => ({
        id: item.id,
        name: item.name,
        image: item.image,
        process: item.manufacturingProcess,
        tags: item.specifications,
        highlightText: item.clinicalUtility,
      }))}
    />
  );
};
