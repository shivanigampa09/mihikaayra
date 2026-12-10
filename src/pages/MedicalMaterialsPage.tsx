import React from 'react';
import { SectorLiveCatalogView, LiveCategoryCardItem } from '../components/sections/SectorLiveCatalogView';
import { SectorFaqSection, SectorFaqItem } from '../components/sections/SectorFaqSection';
import { SectorMoreImagesSection, SectorGalleryPhoto } from '../components/sections/SectorMoreImagesSection';

import bannerImg from '../assets/images/medical_exports_banner.webp';

import galleryLaboratory from '../assets/images/medical_gallery_laboratory.webp';
import galleryIcuWard from '../assets/images/medical_gallery_icu_ward.webp';
import gallerySurgicalSuite from '../assets/images/medical_gallery_surgical_suite.webp';
import galleryImagingMri from '../assets/images/medical_gallery_imaging_mri.webp';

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

const MEDICAL_CATEGORIES: LiveCategoryCardItem[] = [
  {
    title: 'Hospital Equipment',
    image: 'https://images.unsplash.com/photo-1512678080530-7760d81faba6?auto=format&fit=crop&w=640&q=75',
    items: ['Hospital Beds', 'ICU Beds', 'Patient Stretchers', 'Examination Tables', 'Bedside Cabinets', 'Medical Trolleys', 'Wheelchairs'],
  },
  {
    title: 'Diagnostic Equipment',
    image: 'https://live.staticflickr.com/4022/4222033719_24f2121b36_b.jpg',
    items: ['ECG Machines', 'Ultrasound Machines', 'X-Ray Machines', 'CT Scan Machines', 'MRI Machines', 'Patient Monitors', 'Blood Pressure Monitors'],
  },
  {
    title: 'Surgical Equipment',
    image: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=640&q=75',
    items: ['Surgical Instruments', 'Operating Tables', 'Surgical Lights', 'Anaesthesia Machines', 'Electrosurgical Units', 'Suction Machines', 'Surgical Scissors'],
  },
  {
    title: 'Laboratory Equipment',
    image: 'https://images.unsplash.com/photo-1630959305790-4c956ce6c0b6?auto=format&fit=crop&w=640&q=75',
    items: ['Microscopes', 'Centrifuge Machines', 'Laboratory Analyzers', 'Blood Testing Equipment', 'Laboratory Refrigerators', 'Incubators', 'Autoclaves'],
  },
  {
    title: 'Respiratory Equipment',
    image: 'https://live.staticflickr.com/1/884433_c6839d6473_b.jpg',
    items: ['Oxygen Concentrators', 'Oxygen Cylinders', 'Ventilators', 'CPAP Machines', 'BiPAP Machines', 'Nebulizers', 'Respiratory Masks'],
  },
  {
    title: 'Patient Monitoring Equipment',
    image: 'https://images.unsplash.com/photo-1584982751601-97dcc096659c?auto=format&fit=crop&w=640&q=75',
    items: ['Pulse Oximeters', 'ECG Monitors', 'Multiparameter Monitors', 'Digital Thermometers', 'Blood Glucose Monitors', 'Fetal Monitors'],
  },
  {
    title: 'Dental Equipment',
    image: 'https://live.staticflickr.com/675/21081504314_d4dd8907a0_b.jpg',
    items: ['Dental Chairs', 'Dental X-Ray Machines', 'Dental Instruments', 'Dental Compressors', 'Dental Scalers', 'Dental Handpieces'],
  },
  {
    title: 'Rehabilitation & Physiotherapy Equipment',
    image: 'https://images.unsplash.com/photo-1502920514313-52581002a659?auto=format&fit=crop&w=640&q=75',
    items: ['Wheelchairs', 'Walking Frames', 'Crutches', 'Hospital Support Devices', 'Physiotherapy Machines', 'Exercise Rehabilitation Equipment'],
  },
  {
    title: 'Medical Consumables & Disposables',
    image: 'https://images.unsplash.com/photo-1551601651-71a596031b84?auto=format&fit=crop&w=640&q=75',
    items: ['Surgical Gloves', 'Face Masks', 'Syringes', 'IV Cannulas', 'IV Sets', 'Bandages', 'Medical Gauze', 'Disposable Medical Gowns'],
  },
  {
    title: 'Emergency & First Aid Equipment',
    image: 'https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?auto=format&fit=crop&w=640&q=75',
    items: ['First Aid Kits', 'Defibrillators', 'Emergency Stretchers', 'Suction Apparatus', 'Resuscitation Equipment', 'Emergency Medical Kits'],
  },
  {
    title: 'Sterilization Equipment',
    image: 'https://live.staticflickr.com/7025/6491155841_7a73ea3c7d_b.jpg',
    items: ['Medical Autoclaves', 'Sterilization Machines', 'Instrument Sterilizers', 'UV Sterilization Equipment', 'Medical Disinfection Equipment'],
  },
  {
    title: 'Medical Furniture & Accessories',
    image: 'https://images.rawpixel.com/editor_1024/cHJpdmF0ZS9zdGF0aWMvaW1hZ2Uvd2Vic2l0ZS8yMDIyLTA0L2xyL3B4NzY5ODU0LWltYWdlLWt3dnYwYzNwLmpwZw.jpg',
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
  return (
    <SectorLiveCatalogView
      pageTitle="Medical Materials & Healthcare Supplies"
      heroBannerImage={bannerImg}
      heroBannerAlt="Mihika Ayra Traders Medical Equipment Exports — Global Supply of Quality Healthcare Equipment and Medical Devices"
      faqSlot={
        <SectorFaqSection
          title="Frequently Asked Questions – Medical Equipment"
          items={MEDICAL_FAQS}
        />
      }
      categories={MEDICAL_CATEGORIES}
      moreImagesSlot={
        <SectorMoreImagesSection
          subtitle="Diagnostic Laboratories, ICU Critical Care, Robotic Surgical Suites & Imaging Systems"
          images={MORE_IMAGES}
        />
      }
    />
  );
};
