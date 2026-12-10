import React from 'react';
import { Stethoscope, ShieldCheck } from 'lucide-react';
import { SectorCatalogView } from '../components/sections/SectorCatalogView';
import { SectorFaqSection, SectorFaqItem } from '../components/sections/SectorFaqSection';
import { SectorExportRangeSection, ExportCategoryGroup } from '../components/sections/SectorExportRangeSection';
import { SectorMoreImagesSection, SectorGalleryPhoto } from '../components/sections/SectorMoreImagesSection';

import bannerImg from '../assets/images/medical_exports_banner.webp';
import surgicalInstrumentsImg from '../assets/images/medical-surgical-instruments.webp';
import nitrileGlovesImg from '../assets/images/medical-nitrile-gloves.avif';
import woundDressingsImg from '../assets/images/medical-wound-dressings.webp';
import orthopedicImplantsImg from '../assets/images/medical-orthopedic-implants.webp';
import medicalTubingImg from '../assets/images/medical-tubing.webp';
import ppeCoverallsImg from '../assets/images/medical-ppe-coveralls.webp';

import galleryLaboratory from '../assets/images/medical_gallery_laboratory.webp';
import galleryIcuWard from '../assets/images/medical_gallery_icu_ward.webp';
import gallerySurgicalSuite from '../assets/images/medical_gallery_surgical_suite.webp';
import galleryImagingMri from '../assets/images/medical_gallery_imaging_mri.webp';

interface MedicalItem {
  id: string;
  name: string;
  image: string;
  manufacturingProcess: string;
  specifications: string[];
  clinicalUtility: string;
}

const MEDICAL_FAQS: SectorFaqItem[] = [
  {
    question: '1. What types of medical equipment are available in India?',
    paragraphs: [
      'India offers a wide range of medical equipment, including diagnostic equipment, hospital furniture, surgical instruments, patient monitoring systems, medical imaging devices, laboratory equipment, ICU equipment and emergency care products. These products support hospitals, clinics, laboratories and healthcare facilities worldwide.',
    ],
  },
  {
    question: '2. Which are the leading medical equipment manufacturers in India?',
    paragraphs: [
      'India has several established medical equipment and healthcare technology manufacturers, including Siemens Healthineers India, GE HealthCare India, Philips India, BPL Medical Technologies, Trivitron Healthcare, Skanray Technologies, Poly Medicure and Mindray India. These companies serve different segments of the medical and healthcare industry.',
    ],
  },
  {
    question: '3. What are the major applications of medical equipment?',
    paragraphs: [
      'Medical equipment is used for patient diagnosis, treatment, monitoring, surgery, emergency care, laboratory testing, rehabilitation and critical care. It plays an essential role in hospitals, clinics, diagnostic centres, research laboratories and other healthcare institutions.',
    ],
  },
  {
    question: '4. Does India export medical equipment to international markets?',
    paragraphs: [
      'Yes. India exports a wide range of medical devices, surgical instruments, diagnostic products, hospital supplies and healthcare equipment to international markets. Major export destinations include the USA, Europe, Middle East, Africa and Asian countries. Indian medical equipment manufacturers and exporters serve global healthcare requirements through competitive pricing and quality-focused manufacturing.',
    ],
  },
  {
    question: '5. What factors should international buyers consider when purchasing medical equipment?',
    paragraphs: [
      'International buyers should consider product quality, technical specifications, certifications, regulatory compliance, manufacturing origin, product performance, warranty, after-sales service, spare parts availability and shipping requirements. Buyers should also verify applicable import regulations and medical device registration requirements in their destination country.',
    ],
  },
  {
    question: '6. Which medical equipment products have strong demand in international markets?',
    paragraphs: [
      'International markets have demand for diagnostic equipment, surgical instruments, patient monitors, hospital beds, ICU equipment, laboratory instruments, medical imaging systems, disposable medical supplies and emergency care equipment. Demand varies depending on healthcare infrastructure, hospital development and medical requirements in each country.',
    ],
  },
  {
    question: '7. What are the future opportunities in the medical equipment industry?',
    paragraphs: [
      'The medical equipment industry offers significant global opportunities through advanced diagnostic technologies, digital healthcare, medical imaging, patient monitoring systems, minimally invasive surgical equipment, laboratory automation, portable medical devices and affordable healthcare solutions. Increasing healthcare investments and hospital infrastructure development are creating opportunities for international trade, medical equipment sourcing and global export partnerships.',
    ],
  },
];

const EXPORT_PRODUCTS_RANGE: ExportCategoryGroup[] = [
  {
    title: 'Hospital Equipment',
    items: ['Hospital Beds', 'ICU Beds', 'Patient Stretchers', 'Examination Tables', 'Bedside Cabinets', 'Medical Trolleys', 'Wheelchairs'],
  },
  {
    title: 'Diagnostic Equipment',
    items: ['ECG Machines', 'Ultrasound Machines', 'X-Ray Machines', 'CT Scan Machines', 'MRI Machines', 'Patient Monitors', 'Blood Pressure Monitors'],
  },
  {
    title: 'Surgical Equipment',
    items: ['Surgical Instruments', 'Operating Tables', 'Surgical Lights', 'Anaesthesia Machines', 'Electrosurgical Units', 'Suction Machines', 'Surgical Scissors'],
  },
  {
    title: 'Laboratory Equipment',
    items: ['Microscopes', 'Centrifuge Machines', 'Laboratory Analyzers', 'Blood Testing Equipment', 'Laboratory Refrigerators', 'Incubators', 'Autoclaves'],
  },
  {
    title: 'Respiratory Equipment',
    items: ['Oxygen Concentrators', 'Oxygen Cylinders', 'Ventilators', 'CPAP Machines', 'BiPAP Machines', 'Nebulizers', 'Respiratory Masks'],
  },
  {
    title: 'Patient Monitoring Equipment',
    items: ['Pulse Oximeters', 'ECG Monitors', 'Multiparameter Monitors', 'Digital Thermometers', 'Blood Glucose Monitors', 'Fetal Monitors'],
  },
  {
    title: 'Dental Equipment',
    items: ['Dental Chairs', 'Dental X-Ray Machines', 'Dental Instruments', 'Dental Compressors', 'Dental Scalers', 'Dental Handpieces'],
  },
  {
    title: 'Rehabilitation & Physiotherapy Equipment',
    items: ['Wheelchairs', 'Walking Frames', 'Crutches', 'Hospital Support Devices', 'Physiotherapy Machines', 'Exercise Rehabilitation Equipment'],
  },
  {
    title: 'Medical Consumables & Disposables',
    items: ['Surgical Gloves', 'Face Masks', 'Syringes', 'IV Cannulas', 'IV Sets', 'Bandages', 'Medical Gauze', 'Disposable Medical Gowns'],
  },
  {
    title: 'Emergency & First Aid Equipment',
    items: ['First Aid Kits', 'Defibrillators', 'Emergency Stretchers', 'Suction Apparatus', 'Resuscitation Equipment', 'Emergency Medical Kits'],
  },
  {
    title: 'Sterilization Equipment',
    items: ['Medical Autoclaves', 'Sterilization Machines', 'Instrument Sterilizers', 'UV Sterilization Equipment', 'Medical Disinfection Equipment'],
  },
  {
    title: 'Medical Furniture & Accessories',
    items: ['Hospital Furniture', 'Examination Chairs', 'IV Stands', 'Medical Cabinets', 'Instrument Tables', 'Privacy Screens'],
  },
];

const MORE_IMAGES: SectorGalleryPhoto[] = [
  { src: galleryLaboratory, caption: 'Automated Diagnostic & Pathology Laboratories' },
  { src: galleryIcuWard, caption: 'ICU Patient Monitoring & Critical Care Systems' },
  { src: gallerySurgicalSuite, caption: 'Modern Surgical Theatres & Robotic OT Systems' },
  { src: galleryImagingMri, caption: 'Advanced CT, MRI & Diagnostic Imaging Suites' },
];

export const MedicalMaterialsPage: React.FC = () => {
  const medicalItems: MedicalItem[] = [
    {
      id: 'surgical-instruments',
      name: 'Precision Surgical Instruments & Stainless Steel Tools',
      image: surgicalInstrumentsImg,
      manufacturingProcess:
        'Forged from surgical-grade AISI 316L stainless steel, precision CNC machined, vacuum heat-treated for extreme hardness, passivated to resist corrosion, and 100% laser-inspected for microscopic dimensional accuracy.',
      specifications: ['AISI 316L Surgical Stainless Steel', 'Titanium Alloy Coating', 'Passivation Layer'],
      clinicalUtility:
        'Ensures bio-compatibility, zero rust or oxidation under autoclave sterilization, ultra-sharp cutting edges, and lifetime durability in operating theaters.',
    },
    {
      id: 'nitrile-gloves',
      name: 'Medical Grade Powder-Free Nitrile Examination Gloves',
      image: nitrileGlovesImg,
      manufacturingProcess:
        'Formulated using synthetic acrylonitrile butadiene latex dipped on ergonomic ceramic hand molds, double-chlorinated for powder-free smooth donning, and 100% water-leak tested to ISO 13485 standards.',
      specifications: ['100% Synthetic Nitrile Rubber', 'Polymer Coating', 'Zinc Oxide Accelerator', 'Titanium Dioxide'],
      clinicalUtility:
        'Eliminates Type I latex allergy risks while delivering high tactile sensitivity, superior puncture resistance, and chemical protection against pathogens.',
    },
    {
      id: 'wound-care-dressings',
      name: 'Advanced Hydrocolloid & Alginate Wound Dressings',
      image: woundDressingsImg,
      manufacturingProcess:
        'Sodium carboxymethylcellulose particles incorporated into a cohesive elastic polymer matrix or woven from natural sea-kelp alginate fibers, gamma-ray sterilized, and foil blister packed.',
      specifications: [
        'Sodium Carboxymethylcellulose',
        'Calcium Alginate Fibers',
        'Polyurethane Breathable Backing Film',
        'Ionic Silver (Ag+)',
      ],
      clinicalUtility:
        'Maintains an optimal moist healing environment, absorbs high exuding fluid, and ionic silver provides continuous antimicrobial barrier against infection.',
    },
    {
      id: 'orthopedic-implants',
      name: 'Biocompatible Titanium Orthopedic Implants & Bone Plates',
      image: orthopedicImplantsImg,
      manufacturingProcess:
        'Precision 5-axis CNC machined from Ti-6Al-4V ELI titanium alloy, surface anodized or hydroxyapatite-coated for osseointegration, and cleanroom packed under ISO Class 7 conditions.',
      specifications: ['Ti-6Al-4V ELI Titanium Alloy', 'Hydroxyapatite Bio-active Coating', 'Pure Cobalt-Chromium Alloy'],
      clinicalUtility:
        'Matches bone mechanical elasticity to prevent stress shielding, accelerates bone cell adhesion, and guarantees human body biocompatibility.',
    },
    {
      id: 'medical-tubing',
      name: 'High-Purity Silicon & PVC Medical Grade Tubing',
      image: medicalTubingImg,
      manufacturingProcess:
        'Extruded in certified ISO Class 8 cleanrooms using platinum-cured liquid silicone rubber, radio-opaque stripe co-extruded for X-ray visibility, and ethylene oxide (EtO) sterilized.',
      specifications: [
        '100% Platinum-Cured Silicone',
        'Phthalate-Free Medical Grade PVC',
        'Barium Sulfate (Radio-opaque)',
      ],
      clinicalUtility:
        'Prevents chemical leaching into fluids, resists kinking during catheterization, and allows clear X-ray tracking inside patient bodies.',
    },
    {
      id: 'ppe-coveralls',
      name: 'Impermeable Isolation Gowns & Medical PPE Coveralls',
      image: ppeCoverallsImg,
      manufacturingProcess:
        'Ultrasonically welded non-woven SMS (Spunbond-Meltblown-Spunbond) polypropylene bonded with a micro-porous breathable PE film, meeting AAMI Level 4 fluid barrier requirements.',
      specifications: ['SMS Polypropylene Non-Woven Fabric', 'PE Micro-porous Membrane', 'Anti-Static Coating'],
      clinicalUtility:
        'Provides 100% fluid and blood-borne pathogen barrier while allowing body heat moisture vapor to escape for surgeon comfort.',
    },
  ];

  return (
    <SectorCatalogView
      pageTitle="Medical Materials & Healthcare Supplies"
      breadcrumbText="Medical Materials"
      heroBannerImage={bannerImg}
      heroBannerAlt="Mihika Ayra Traders Medical Equipment Exports — Global Supply of Quality Healthcare Equipment and Medical Devices"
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
      afterFiltersSlot={
        <SectorFaqSection
          title="Frequently Asked Questions – Medical Equipment"
          items={MEDICAL_FAQS}
        />
      }
      afterProductsSlot={
        <>
          <SectorExportRangeSection
            title="Medical Equipment Export Products"
            subtitle="Complete hospital, diagnostic, surgical, laboratory, respiratory, dental, and medical consumable product lines"
            groups={EXPORT_PRODUCTS_RANGE}
          />
          <SectorMoreImagesSection
            subtitle="Diagnostic Laboratories, ICU Critical Care, Robotic Surgical Suites & Imaging Systems"
            images={MORE_IMAGES}
          />
        </>
      }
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
