import React from 'react';
import { SectorCatalogView } from '../components/sections/SectorCatalogView';
import { SectorFaqSection, SectorFaqItem } from '../components/sections/SectorFaqSection';
import { SectorExportRangeSection, ExportCategoryGroup } from '../components/sections/SectorExportRangeSection';
import { SectorMoreImagesSection, SectorGalleryPhoto } from '../components/sections/SectorMoreImagesSection';

import bannerImg from '../assets/images/sweets_exports_banner.webp';
import mysorePakImg from '../assets/images/mysore_pak.webp';
import ribbonPakodaImg from '../assets/images/ribbon-pakoda.webp';
import ippaPuvvuImg from '../assets/images/ippa-puvvu-laddu.webp';
import motichoorImg from '../assets/images/motichoor-laddu.webp';
import kajuKatliImg from '../assets/images/kaju-katli.webp';
import badushaImg from '../assets/images/badusha.webp';
import mixtureImg from '../assets/images/mixture.webp';
import karamBoondhiImg from '../assets/images/karam-boondi.webp';
import murukuluImg from '../assets/images/murukulu.webp';
import mahuaCookiesImg from '../assets/images/mahua-cookies.webp';

import galleryManufacturing from '../assets/images/sweets_gallery_manufacturing.webp';
import galleryNamkeenPouches from '../assets/images/sweets_gallery_namkeen_pouches.webp';
import galleryTraditionalMithai from '../assets/images/sweets_gallery_traditional_mithai.webp';
import galleryAssortedSnacks from '../assets/images/sweets_gallery_assorted_snacks.webp';

const SWEETS_FAQS: SectorFaqItem[] = [
  {
    question: '1. What types of sweets and snacks are available in India?',
    paragraphs: [
      'India offers a wide variety of traditional and modern sweets and snacks, including Indian sweets, namkeen, mixture, murukku, biscuits, cookies, chips, savoury snacks, confectionery, chocolates, dry fruit sweets and ready-to-eat snack products. These products are available in different flavours, varieties and packaging options for domestic and international markets.',
    ],
  },
  {
    question: '2. Which are the major sweets and snacks manufacturing regions in India?',
    paragraphs: [
      'India has several important sweets and snacks manufacturing centres, including Hyderabad, Mumbai, Delhi, Kolkata, Bengaluru, Chennai, Ahmedabad, Indore, Jaipur and Nagpur. These regions are known for traditional sweets, savoury snacks, regional specialties, packaged foods and large-scale snack manufacturing.',
    ],
  },
  {
    question: '3. What are the major applications of sweets and snacks?',
    paragraphs: [
      'Sweets and snacks are widely used in retail food markets, supermarkets, convenience stores, restaurants, hotels, catering services, gifting, celebrations and food service industries. They are also supplied to wholesalers, distributors and packaged food retailers.',
    ],
  },
  {
    question: '4. Does India export sweets and snacks to international markets?',
    paragraphs: [
      'Yes. India exports a variety of traditional sweets, packaged snacks, namkeen, biscuits, cookies, confectionery and other processed food products to international markets. Indian food exporters serve buyers across the Middle East, USA, Europe, Africa and Asia through retail packaging, wholesale supplies and bulk orders.',
    ],
  },
  {
    question: '5. What factors should international buyers consider when purchasing sweets and snacks?',
    paragraphs: [
      'International buyers should consider product ingredients, taste, flavour, quality, texture, shelf life, manufacturing standards, food safety certifications, packaging, labeling, nutritional information and pricing. Buyers should also verify laboratory test reports, allergen declarations and applicable destination-country food import regulations.',
    ],
  },
  {
    question: '6. Which sweets and snacks have strong demand in international markets?',
    paragraphs: [
      'Traditional Indian sweets, namkeen, mixture, murukku, banana chips, potato chips, biscuits, cookies, roasted snacks, dry fruit sweets and ready-to-eat products have demand across international markets. Demand varies according to regional food preferences, consumer trends and retail requirements.',
    ],
  },
  {
    question: '7. What are the future opportunities in the global sweets and snacks industry?',
    paragraphs: [
      'The global sweets and snacks industry offers significant opportunities through healthy snacks, millet-based snacks, baked products, traditional Indian snacks, premium confectionery, organic ingredients, ready-to-eat foods and innovative packaged food products. Growing international interest in diverse flavours and convenient food options creates opportunities for global sourcing, private-label manufacturing, wholesale trading and export partnerships.',
    ],
  },
];

const EXPORT_PRODUCTS_RANGE: ExportCategoryGroup[] = [
  {
    title: 'Traditional Indian Sweets',
    items: ['Kaju Katli', 'Mysore Pak', 'Motichoor Laddu', 'Besan Laddu', 'Boondi Laddu', 'Soan Papdi', 'Peda', 'Kalakand', 'Milk Cake', 'Gulab Jamun'],
  },
  {
    title: 'South Indian Sweets',
    items: ['Ariselu', 'Pootharekulu', 'Kobbari Louz', 'Bellam Gavvalu', 'Sunnundalu', 'Bobbatlu', 'Kajjikayalu', 'Bandar Laddu', 'Jangri', 'Rava Laddu'],
  },
  {
    title: 'Bengali & North Indian Sweets',
    items: ['Rasgulla', 'Rasmalai', 'Sandesh', 'Cham Cham', 'Jalebi', 'Imarti', 'Ghewar', 'Balushahi', 'Petha', 'Gajak'],
  },
  {
    title: 'Dry Fruit Sweets',
    items: ['Kaju Roll', 'Badam Katli', 'Pista Roll', 'Anjeer Barfi', 'Dry Fruit Laddu', 'Dates Laddu', 'Nut Chikki', 'Dry Fruit Halwa'],
  },
  {
    title: 'Indian Savoury Snacks',
    items: ['Mixture', 'Murukku', 'Chakli', 'Chekkalu', 'Boondi', 'Sev', 'Bhujia', 'Kara Boondi', 'Ribbon Pakoda', 'Masala Peanuts'],
  },
  {
    title: 'Traditional South Indian Snacks',
    items: ['Sakinalu', 'Janthikalu', 'Garelu', 'Pappu Chekkalu', 'Nippattu', 'Atukula Mixture', 'Karam Pusa', 'Banana Chips', 'Tapioca Chips'],
  },
  {
    title: 'Ready-to-Eat Snacks',
    items: ['Potato Chips', 'Corn Chips', 'Banana Chips', 'Vegetable Chips', 'Popcorn', 'Roasted Peanuts', 'Roasted Chickpeas', 'Puffed Rice Snacks', 'Makhana Snacks'],
  },
  {
    title: 'Bakery Products',
    items: ['Cookies', 'Biscuits', 'Cakes', 'Muffins', 'Rusks', 'Khari Biscuits', 'Toast', 'Wafers', 'Crackers'],
  },
  {
    title: 'Healthy & Millet Snacks',
    items: ['Ragi Cookies', 'Jowar Puffs', 'Millet Chips', 'Millet Crackers', 'Multigrain Snacks', 'Oats Cookies', 'Protein Bars', 'Energy Bars'],
  },
  {
    title: 'Chocolate & Confectionery',
    items: ['Milk Chocolates', 'Dark Chocolates', 'White Chocolates', 'Chocolate Truffles', 'Chocolate Wafers', 'Toffees', 'Candies', 'Lollipops', 'Chewing Gum'],
  },
  {
    title: 'Traditional Sweet Products',
    items: ['Halwa', 'Soan Papdi', 'Coconut Burfi', 'Peanut Chikki', 'Sesame Chikki', 'Rice Puffs Chikki', 'Jaggery Sweets', 'Coconut Sweets'],
  },
  {
    title: 'Frozen & Packaged Sweets',
    items: ['Frozen Gulab Jamun', 'Frozen Rasmalai', 'Frozen Samosa', 'Frozen Kachori', 'Ready-to-Eat Indian Sweets', 'Vacuum-Packed Sweets', 'Assorted Sweet Gift Boxes'],
  },
  {
    title: 'Namkeen & Savoury Products',
    items: ['Aloo Bhujia', 'Khatta Meetha', 'Dal Moth', 'Moong Dal', 'Chana Dal Snacks', 'Masala Corn', 'Spicy Mixture', 'Peanut Masala'],
  },
  {
    title: 'Export Packaging & Wholesale Products',
    items: ['Premium Sweet Gift Boxes', 'Assorted Snack Packs', 'Individually Packed Sweets', 'Retail Snack Packs', 'Bulk Wholesale Snacks', 'Private Label Sweets & Snacks'],
  },
];

const MORE_IMAGES: SectorGalleryPhoto[] = [
  { src: galleryManufacturing, caption: 'Hygienic Sweets & Snacks Production & Export Packaging' },
  { src: galleryNamkeenPouches, caption: 'Indian Namkeen, Bhujia, Sev & Export-Ready Pouches' },
  { src: galleryTraditionalMithai, caption: 'Kaju Katli, Gulab Jamun, Rasgulla & Ghee Mithai' },
  { src: galleryAssortedSnacks, caption: 'Assorted Savoury Mixtures, Chakli & Festive Sweets' },
];

interface FoodItem {
  id: string;
  name: string;
  category: 'sweet' | 'snack';
  image: string;
  manufacturingProcess: string;
  ingredients: string[];
  purposeOfIngredients: string;
}

export const SweetsAndSnacksPage: React.FC = () => {
  const foodList: FoodItem[] = [
    // SWEETS
    {
      id: 'ippa-puvvu-laddu',
      name: 'Ippa Puvvu Laddu (Mahua Flower Laddu)',
      category: 'sweet',
      image: ippaPuvvuImg,
      manufacturingProcess: `Fresh Ippa (Mahua) flowers are collected from trusted farmers and carefully cleaned to remove impurities. The flowers are naturally dried and lightly roasted to enhance their aroma and flavor. Roasted gram flour (or millet flour), grated jaggery, ghee, dry fruits, cardamom powder, and nuts are added to the roasted Mahua flowers and mixed thoroughly. The mixture is shaped into round laddus under hygienic conditions. After quality inspection, the laddus are packed in food-grade boxes, sealed, labeled, and prepared for distribution.`,
      ingredients: [
        'Dried Ippa (Mahua) Flowers',
        'Jaggery',
        'Gram Flour (or Millet Flour)',
        'Ghee',
        'Cardamom Powder',
        'Cashew Nuts',
        'Almonds',
        'Raisins'
      ],
      purposeOfIngredients: `Dried Ippa (Mahua) flowers provide a natural sweet taste and unique aroma. Jaggery adds sweetness and minerals. Gram flour (or millet flour) gives structure and texture. Ghee binds the ingredients and enhances flavor. Cardamom powder adds a pleasant aroma. Cashew nuts, almonds, and raisins improve taste, texture, and nutritional value.`
    },
    {
      id: 'motichoor-laddu',
      name: 'Motichoor Laddu',
      category: 'sweet',
      image: motichoorImg,
      manufacturingProcess: `Fresh gram flour (besan) is mixed with water to prepare a smooth batter. The batter is passed through a perforated ladle to form tiny boondi, which is deep-fried in edible oil or ghee until golden. The fried boondi is soaked in sugar syrup flavored with cardamom and saffron. Cashew nuts, almonds, raisins, and edible camphor (optional) are added and mixed thoroughly. The mixture is shaped into round laddus under hygienic conditions. After quality inspection, the laddus are packed in food-grade boxes, sealed, labeled, and prepared for distribution.`,
      ingredients: [
        'Gram Flour (Besan)',
        'Sugar',
        'Ghee (or Edible Oil)',
        'Cardamom Powder',
        'Saffron (Optional)',
        'Cashew Nuts',
        'Almonds',
        'Raisins',
        'Edible Camphor (Optional)',
        'Food-Grade Orange Color (Optional)'
      ],
      purposeOfIngredients: `Gram flour forms the boondi and provides the base. Sugar gives sweetness and binds the boondi together. Ghee enhances flavor and richness. Cardamom powder adds aroma. Saffron (optional) provides premium flavor and color. Cashew nuts, almonds, and raisins improve taste and nutritional value.`
    },
    {
      id: 'kaju-katli',
      name: 'Kaju Katli',
      category: 'sweet',
      image: kajuKatliImg,
      manufacturingProcess: `Premium-quality cashew nuts are carefully selected, cleaned, and finely ground into a smooth powder. Sugar is dissolved in water and cooked to prepare a sugar syrup of the required consistency. The cashew powder is gradually added to the syrup and cooked until a smooth dough is formed. A small quantity of ghee and cardamom powder (optional) is added to enhance the flavor. The dough is rolled into a thin sheet, decorated with edible silver leaf (optional), and cut into diamond-shaped pieces under hygienic conditions. After quality inspection, the Kaju Katli is packed in food-grade boxes, sealed, labeled, and prepared for distribution.`,
      ingredients: [
        'Premium Cashew Nuts',
        'Sugar',
        'Water',
        'Ghee (Optional)',
        'Cardamom Powder (Optional)',
        'Edible Silver Leaf (Optional)'
      ],
      purposeOfIngredients: `Premium cashew nuts provide the rich taste and smooth texture. Sugar adds sweetness and binds the mixture together. Water is used to prepare the sugar syrup. Ghee (optional) enhances softness and flavor. Cardamom powder (optional) adds a pleasant aroma.`
    },
    {
      id: 'badusha',
      name: 'Badusha',
      category: 'sweet',
      image: badushaImg,
      manufacturingProcess: `Premium-quality refined flour (maida) is mixed with ghee, baking soda, curd, and water to prepare a soft dough. The dough is rested, shaped into round Badushas, and deep-fried in edible oil or ghee over a low flame until golden and flaky. The fried Badushas are dipped in warm sugar syrup flavored with cardamom and saffron (optional). After the syrup is absorbed, they are cooled under hygienic conditions. Following quality inspection, the Badushas are packed in food-grade boxes, sealed, labeled, and prepared for distribution.`,
      ingredients: [
        'Refined Flour (Maida)',
        'Sugar',
        'Ghee',
        'Curd',
        'Baking Soda',
        'Water',
        'Cardamom Powder (Optional)',
        'Saffron (Optional)',
        'Edible Oil or Ghee for Frying'
      ],
      purposeOfIngredients: `Refined flour forms the base and gives structure. Sugar provides sweetness and forms the syrup coating. Ghee adds richness, softness, and flavor. Curd helps create a soft and flaky texture. Baking soda makes the Badusha light and fluffy.`
    },
    {
      id: 'mysore-pak',
      name: 'Mysore Pak',
      category: 'sweet',
      image: mysorePakImg,
      manufacturingProcess: `Premium-quality gram flour (besan) is roasted in pure ghee until aromatic. Sugar is dissolved in water and cooked to prepare a sugar syrup of the required consistency. The roasted gram flour is gradually added to the syrup while hot ghee is continuously mixed until the mixture becomes light and porous. The mixture is poured into greased trays, allowed to cool, and cut into uniform pieces under hygienic conditions. After quality inspection, the Mysore Pak is packed in food-grade boxes, sealed, labeled, and prepared for distribution.`,
      ingredients: [
        'Gram Flour (Besan)',
        'Sugar',
        'Pure Ghee',
        'Water',
        'Cardamom Powder (Optional)'
      ],
      purposeOfIngredients: `Gram flour provides the base and characteristic texture. Sugar adds sweetness and helps form the structure. Pure ghee gives the rich flavor, aroma, and soft, melt-in-the-mouth texture.`
    },

    // SNACKS
    {
      id: 'mixture',
      name: 'Mixture',
      category: 'snack',
      image: mixtureImg,
      manufacturingProcess: `Premium-quality gram flour (besan), rice flour, peanuts, roasted gram, curry leaves, cashew nuts, roasted chana dal, and spices are carefully selected. Sev is prepared using a gram flour dough and deep-fried until crispy. Boondi, fried peanuts, roasted gram, curry leaves, and other ingredients are separately fried and mixed with red chilli powder, salt, turmeric powder, asafoetida (hing), and edible oil. The mixture is blended uniformly under hygienic conditions, cooled, and packed in food-grade pouches or containers.`,
      ingredients: [
        'Gram Flour (Besan)',
        'Rice Flour',
        'Peanuts',
        'Roasted Gram',
        'Chana Dal',
        'Cashew Nuts',
        'Curry Leaves',
        'Red Chilli Powder',
        'Salt',
        'Turmeric Powder',
        'Asafoetida (Hing)',
        'Edible Oil'
      ],
      purposeOfIngredients: `Gram flour and rice flour provide the crispy base. Peanuts, roasted gram, chana dal, and cashew nuts add crunch and richness. Curry leaves enhance aroma and flavor. Red chilli powder adds spiciness. Salt improves taste. Turmeric powder provides natural color.`
    },
    {
      id: 'karam-boondi',
      name: 'Karam Boondi',
      category: 'snack',
      image: karamBoondhiImg,
      manufacturingProcess: `Premium-quality gram flour (besan) is mixed with water, salt, turmeric, and red chilli powder to prepare a smooth batter. The batter is passed through a perforated ladle to form small boondi, which is deep-fried in edible oil until crispy and golden. The fried boondi is mixed with curry leaves, roasted peanuts, roasted gram, cashew nuts (optional), red chilli powder, black pepper powder, cumin powder, asafoetida (hing), and salt. The mixture is blended uniformly under hygienic conditions, cooled, and packed in food-grade pouches or containers.`,
      ingredients: [
        'Gram Flour (Besan)',
        'Water',
        'Salt',
        'Red Chilli Powder',
        'Turmeric Powder',
        'Curry Leaves',
        'Peanuts',
        'Roasted Gram',
        'Cashew Nuts (Optional)',
        'Black Pepper Powder',
        'Cumin Powder',
        'Asafoetida (Hing)',
        'Edible Oil'
      ],
      purposeOfIngredients: `Gram flour forms the crispy boondi. Red chilli powder adds spiciness and color. Salt enhances taste. Turmeric powder provides natural color. Curry leaves add aroma and flavor. Peanuts, roasted gram, and cashew nuts add crunch and richness.`
    },
    {
      id: 'murukulu',
      name: 'Murukulu',
      category: 'snack',
      image: murukuluImg,
      manufacturingProcess: `Premium-quality rice flour and gram flour are carefully selected and mixed with sesame seeds, cumin seeds, salt, butter (or hot oil), and water to prepare a soft dough. The dough is shaped into spiral Murukulu using a traditional murukku press and deep-fried in edible oil until golden and crispy. The fried Murukulu are cooled under hygienic conditions to maintain their crispness.`,
      ingredients: [
        'Rice Flour',
        'Gram Flour (Besan)',
        'Sesame Seeds',
        'Cumin Seeds',
        'Salt',
        'Butter (or Hot Oil)',
        'Water',
        'Edible Oil'
      ],
      purposeOfIngredients: `Rice flour provides the crispy texture. Gram flour adds flavor and improves texture. Sesame seeds enhance taste and aroma. Cumin seeds add a traditional flavor and aid digestion.`
    },
    {
      id: 'ribbon-pakoda',
      name: 'Ribbon Pakoda',
      category: 'snack',
      image: ribbonPakodaImg,
      manufacturingProcess: `Premium-quality gram flour (besan) and rice flour are carefully selected and mixed with red chilli powder, cumin seeds, sesame seeds, asafoetida (hing), salt, butter (or hot oil), and water to prepare a soft dough. The dough is passed through a ribbon pakoda press with a ribbon-shaped nozzle and deep-fried in edible oil until golden and crispy.`,
      ingredients: [
        'Gram Flour (Besan)',
        'Rice Flour',
        'Red Chilli Powder',
        'Cumin Seeds',
        'Sesame Seeds',
        'Asafoetida (Hing)',
        'Salt',
        'Butter (or Hot Oil)',
        'Water',
        'Edible Oil'
      ],
      purposeOfIngredients: `Gram flour provides the base and flavor. Rice flour gives a crispy texture. Red chilli powder adds spiciness and color. Cumin seeds enhance flavor and aid digestion.`
    },
    {
      id: 'mahua-cookies',
      name: 'Mahua Cookies',
      category: 'snack',
      image: mahuaCookiesImg,
      manufacturingProcess: `Premium-quality wheat flour, refined flour, butter, and Mahua (Ippa Puvvu) powder are carefully selected. The dough is prepared by mixing these ingredients along with a hint of cardamom and baking powder. The dough is rolled and cut into round cookie shapes. These are baked at precise temperatures in industrial ovens until golden and crisp.`,
      ingredients: [
        'Wheat Flour',
        'Refined Flour',
        'Butter',
        'Mahua (Ippa Puvvu) Powder',
        'Cardamom Powder',
        'Baking Powder',
        'Sugar (Optional)',
        'Milk'
      ],
      purposeOfIngredients: `Wheat flour and refined flour provide the base. Mahua powder provides natural sweetness and unique flavor. Butter makes the cookies crisp and rich. Cardamom powder adds aroma. Baking powder helps the cookies rise.`
    }
  ];

  const sweetsCount = foodList.filter((item) => item.category === 'sweet').length;
  const snacksCount = foodList.filter((item) => item.category === 'snack').length;

  return (
    <SectorCatalogView
      pageTitle="Sweets & Snacks"
      breadcrumbText="Sweets & Snacks"
      heroBannerImage={bannerImg}
      heroBannerAlt="Mihika Ayra Traders Sweet and Snacks Exports — Premium Indian Sweets and Snacks for Global Markets"
      filterLabel={`Filter by Sweets & Snacks Variety (${foodList.length} Items):`}
      allFilterLabel={`All Sweets & Snacks (${foodList.length})`}
      extraFilterGroups={[
        { value: 'sweets', label: `Traditional Sweets (${sweetsCount})` },
        { value: 'snacks', label: `Traditional Snacks (${snacksCount})` },
      ]}
      processLabel="Manufacturing Process:"
      tagsLabel="Ingredients:"
      highlightLabel="Purpose of Ingredients:"
      afterFiltersSlot={
        <>
          <SectorFaqSection
            title="Frequently Asked Questions – Sweets & Snacks"
            items={SWEETS_FAQS}
          />
          <SectorExportRangeSection
            title="Sweets & Snacks Export Products"
            subtitle="Complete export range across regional Indian sweets, savoury namkeen, millet snacks, bakery items, chocolates, and gift packs"
            groups={EXPORT_PRODUCTS_RANGE}
          />
        </>
      }
      afterProductsSlot={
        <SectorMoreImagesSection
          subtitle="Traditional Indian Mithai, Savory Namkeen, Hygienic Production & Retail Export Pouches"
          images={MORE_IMAGES}
        />
      }
      items={foodList.map((item) => ({
        id: item.id,
        name: item.name,
        image: item.image,
        filterGroup: item.category === 'sweet' ? 'sweets' : 'snacks',
        process: item.manufacturingProcess,
        tags: item.ingredients,
        highlightText: item.purposeOfIngredients,
      }))}
    />
  );
};
