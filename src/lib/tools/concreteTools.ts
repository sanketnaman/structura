import type { LocaleCode } from '../i18n/config';
import { getConcreteToolExtras } from './concreteToolExtras';

/**
 * Localized content for the four concrete utility calculators.
 *
 * Kept out of the global i18n dictionary (like the blog registry) because
 * each entry is long-form page content — headings, intros and FAQs — rather
 * than interface chrome. The workspace, SEO registry, structured data and
 * tool cards all read from this single module so copy stays in sync.
 */

export const CONCRETE_TOOL_SLUGS = [
  'concrete-bag-calculator',
  'concrete-cost-calculator',
  'concrete-footing-calculator',
  'concrete-weight-calculator',
] as const;

export type ConcreteToolSlug = (typeof CONCRETE_TOOL_SLUGS)[number];

export function isConcreteToolSlug(slug: string): slug is ConcreteToolSlug {
  return (CONCRETE_TOOL_SLUGS as readonly string[]).includes(slug);
}

export interface ConcreteToolFaq {
  question: string;
  answer: string;
}

export interface ConcreteToolCopy {
  name: string;
  shortName: string;
  categoryLabel: string;
  description: string;
  tagline: string;
  headerBody: string;
  faq: ConcreteToolFaq[];
}

export interface ConcreteToolLabels {
  dimensionsTitle: string;
  modeLabel: string;
  modeTrench: string;
  modeSonotube: string;
  depth: string;
  diameter: string;
  quantity: string;
  bagSize: string;
  supplyMode: string;
  readyMix: string;
  baggedMix: string;
  pricePerUnit: string;
  pricePerBag: string;
  laborPerArea: string;
  concreteType: string;
  typeNormal: string;
  typeReinforced: string;
  typeLightweight: string;
  volumeLabel: string;
  bagsNeeded: string;
  equivalentLabel: string;
  weightLabel: string;
  perVolumeWeight: string;
  materialCost: string;
  laborCost: string;
  totalCost: string;
  costPerArea: string;
  areaLabel: string;
  perUnitVolume: string;
  totalUnits: string;
  shortTon: string;
  metricTonne: string;
  breakdownTitle: string;
  estimateNote: string;
  relatedTools: string;
  relatedGuides: string;
}

const EN_LABELS: ConcreteToolLabels = {
  dimensionsTitle: 'Project Dimensions',
  modeLabel: 'Footing Type',
  modeTrench: 'Rectangular trench footing',
  modeSonotube: 'Round Sonotube pier',
  depth: 'Depth / Height',
  diameter: 'Diameter',
  quantity: 'Quantity',
  bagSize: 'Bag Size',
  supplyMode: 'Supply Method',
  readyMix: 'Ready-mix delivery',
  baggedMix: 'Pre-mix bags',
  pricePerUnit: 'Price per unit',
  pricePerBag: 'Price per bag',
  laborPerArea: 'Finishing labor (per area)',
  concreteType: 'Concrete Mix',
  typeNormal: 'Normal weight concrete',
  typeReinforced: 'Reinforced concrete',
  typeLightweight: 'Lightweight concrete',
  volumeLabel: 'Concrete Volume',
  bagsNeeded: 'Bags Required',
  equivalentLabel: 'Same order in other bag sizes',
  weightLabel: 'Estimated Weight',
  perVolumeWeight: 'Weight per unit volume',
  materialCost: 'Material Cost',
  laborCost: 'Labor & Finishing',
  totalCost: 'Total Project Cost',
  costPerArea: 'Cost per area',
  areaLabel: 'Surface Area',
  perUnitVolume: 'Volume per unit',
  totalUnits: 'Total Volume (with waste)',
  shortTon: 'short tons',
  metricTonne: 'metric tonnes',
  breakdownTitle: 'How This Result Is Calculated',
  estimateNote:
    'Planning estimate only. Verify dimensions, bag yields and local prices before ordering.',
  relatedTools: 'Related Calculators',
  relatedGuides: 'Related Guides',
};

const ES_LABELS: ConcreteToolLabels = {
  dimensionsTitle: 'Medidas del proyecto',
  modeLabel: 'Tipo de zapata',
  modeTrench: 'Zapata corrida rectangular',
  modeSonotube: 'Pilar redondo con sonotubo',
  depth: 'Profundidad / Altura',
  diameter: 'Diámetro',
  quantity: 'Cantidad',
  bagSize: 'Tamaño del saco',
  supplyMode: 'Forma de suministro',
  readyMix: 'Concreto premezclado',
  baggedMix: 'Sacos de mezcla seca',
  pricePerUnit: 'Precio por unidad',
  pricePerBag: 'Precio por saco',
  laborPerArea: 'Mano de obra (por área)',
  concreteType: 'Mezcla de concreto',
  typeNormal: 'Concreto de peso normal',
  typeReinforced: 'Concreto reforzado',
  typeLightweight: 'Concreto ligero',
  volumeLabel: 'Volumen de concreto',
  bagsNeeded: 'Sacos necesarios',
  equivalentLabel: 'Mismo pedido en otros tamaños de saco',
  weightLabel: 'Peso estimado',
  perVolumeWeight: 'Peso por unidad de volumen',
  materialCost: 'Costo del material',
  laborCost: 'Mano de obra y acabado',
  totalCost: 'Costo total del proyecto',
  costPerArea: 'Costo por área',
  areaLabel: 'Superficie',
  perUnitVolume: 'Volumen por unidad',
  totalUnits: 'Volumen total (con merma)',
  shortTon: 'toneladas cortas',
  metricTonne: 'toneladas métricas',
  breakdownTitle: 'Cómo se calcula este resultado',
  estimateNote:
    'Estimación de planificación. Verifica las medidas, el rendimiento de los sacos y los precios locales antes de comprar.',
  relatedTools: 'Calculadoras relacionadas',
  relatedGuides: 'Guías relacionadas',
};

const PT_LABELS: ConcreteToolLabels = {
  dimensionsTitle: 'Medidas do projeto',
  modeLabel: 'Tipo de sapata',
  modeTrench: 'Sapata corrida retangular',
  modeSonotube: 'Pilar redondo com tubo',
  depth: 'Profundidade / Altura',
  diameter: 'Diâmetro',
  quantity: 'Quantidade',
  bagSize: 'Tamanho do saco',
  supplyMode: 'Forma de fornecimento',
  readyMix: 'Concreto usinado',
  baggedMix: 'Sacos de mistura seca',
  pricePerUnit: 'Preço por unidade',
  pricePerBag: 'Preço por saco',
  laborPerArea: 'Mão de obra (por área)',
  concreteType: 'Mistura de concreto',
  typeNormal: 'Concreto de peso normal',
  typeReinforced: 'Concreto reforçado',
  typeLightweight: 'Concreto leve',
  volumeLabel: 'Volume de concreto',
  bagsNeeded: 'Sacos necessários',
  equivalentLabel: 'Mesmo pedido em outros tamanhos de saco',
  weightLabel: 'Peso estimado',
  perVolumeWeight: 'Peso por unidade de volume',
  materialCost: 'Custo do material',
  laborCost: 'Mão de obra e acabamento',
  totalCost: 'Custo total do projeto',
  costPerArea: 'Custo por área',
  areaLabel: 'Área da superfície',
  perUnitVolume: 'Volume por unidade',
  totalUnits: 'Volume total (com perda)',
  shortTon: 'toneladas curtas',
  metricTonne: 'toneladas métricas',
  breakdownTitle: 'Como este resultado é calculado',
  estimateNote:
    'Estimativa de planejamento. Confirme medidas, rendimento dos sacos e preços locais antes de comprar.',
  relatedTools: 'Calculadoras relacionadas',
  relatedGuides: 'Guias relacionados',
};

const FR_LABELS: ConcreteToolLabels = {
  dimensionsTitle: 'Dimensions du projet',
  modeLabel: 'Type de semelle',
  modeTrench: 'Semelle filante rectangulaire',
  modeSonotube: 'Poteau rond en tube',
  depth: 'Profondeur / Hauteur',
  diameter: 'Diamètre',
  quantity: 'Quantité',
  bagSize: 'Taille du sac',
  supplyMode: 'Mode de fourniture',
  readyMix: 'Béton prêt à l’emploi',
  baggedMix: 'Sacs de mélange sec',
  pricePerUnit: 'Prix unitaire',
  pricePerBag: 'Prix par sac',
  laborPerArea: 'Main-d’œuvre (par surface)',
  concreteType: 'Mélange de béton',
  typeNormal: 'Béton de poids normal',
  typeReinforced: 'Béton armé',
  typeLightweight: 'Béton léger',
  volumeLabel: 'Volume de béton',
  bagsNeeded: 'Sacs nécessaires',
  equivalentLabel: 'Même commande dans d’autres tailles de sac',
  weightLabel: 'Poids estimé',
  perVolumeWeight: 'Poids par unité de volume',
  materialCost: 'Coût du matériau',
  laborCost: 'Main-d’œuvre et finition',
  totalCost: 'Coût total du projet',
  costPerArea: 'Coût par surface',
  areaLabel: 'Surface',
  perUnitVolume: 'Volume unitaire',
  totalUnits: 'Volume total (avec marge)',
  shortTon: 'tonnes courtes',
  metricTonne: 'tonnes métriques',
  breakdownTitle: 'Calcul détaillé',
  estimateNote:
    'Estimation de planification. Vérifiez les dimensions, le rendement des sacs et les prix locaux avant de commander.',
  relatedTools: 'Calculateurs associés',
  relatedGuides: 'Guides associés',
};

const DE_LABELS: ConcreteToolLabels = {
  dimensionsTitle: 'Projektmaße',
  modeLabel: 'Fundamenttyp',
  modeTrench: 'Rechteckiges Streifenfundament',
  modeSonotube: 'Runder Pfosten mit Sonotube',
  depth: 'Tiefe / Höhe',
  diameter: 'Durchmesser',
  quantity: 'Menge',
  bagSize: 'Sackgröße',
  supplyMode: 'Lieferart',
  readyMix: 'Fertigbeton-Lieferung',
  baggedMix: 'Trockenbeton-Säcke',
  pricePerUnit: 'Preis pro Einheit',
  pricePerBag: 'Preis pro Sack',
  laborPerArea: 'Lohnarbeiten (pro Fläche)',
  concreteType: 'Betonmischung',
  typeNormal: 'Normalbeton',
  typeReinforced: 'Stahlbeton',
  typeLightweight: 'Leichtbeton',
  volumeLabel: 'Betonvolumen',
  bagsNeeded: 'Benötigte Säcke',
  equivalentLabel: 'Gleiche Menge in anderen Sackgrößen',
  weightLabel: 'Geschätztes Gewicht',
  perVolumeWeight: 'Gewicht pro Volumeneinheit',
  materialCost: 'Materialkosten',
  laborCost: 'Lohn und Oberfläche',
  totalCost: 'Gesamtkosten des Projekts',
  costPerArea: 'Kosten pro Fläche',
  areaLabel: 'Fläche',
  perUnitVolume: 'Volumen pro Fundament',
  totalUnits: 'Gesamtvolumen (mit Reserve)',
  shortTon: 'Short Tons',
  metricTonne: 'Tonnen',
  breakdownTitle: 'So wird das Ergebnis berechnet',
  estimateNote:
    'Nur eine Planungsschätzung. Maße, Ergiebigkeit der Säcke und lokale Preise vor der Bestellung prüfen.',
  relatedTools: 'Ähnliche Rechner',
  relatedGuides: 'Passende Ratgeber',
};

export const CONCRETE_TOOL_LABELS: Record<LocaleCode, ConcreteToolLabels> = {
  en: EN_LABELS,
  es: ES_LABELS,
  pt: PT_LABELS,
  fr: FR_LABELS,
  de: DE_LABELS,
};

export const CONCRETE_TOOL_CONTENT: Record<
  ConcreteToolSlug,
  Record<LocaleCode, ConcreteToolCopy>
> = {
  'concrete-bag-calculator': {
    en: {
      name: 'Concrete Bag Calculator',
      shortName: 'Concrete Bags',
      categoryLabel: 'Concrete & Masonry',
      description:
        'Calculate how many 40 lb, 60 lb or 80 lb pre-mix concrete bags you need for a slab, pad or footing, with waste allowance and volume breakdown.',
      tagline: 'Bag count and equivalent yield takeoff for pre-mix concrete.',
      headerBody:
        'Enter slab or pad dimensions, pick a bag size and get the number of pre-mix concrete bags to buy, including a waste allowance and a volume check.',
      faq: [
        {
          question: 'How many 80 lb bags of concrete are in a cubic yard?',
          answer:
            'One cubic yard is 27 cubic feet. An 80 lb bag yields about 0.60 cubic feet, so you need 45 bags of 80 lb concrete per cubic yard before waste.',
        },
        {
          question: 'How many bags do I need for a 10×10 slab?',
          answer:
            'A 10×10 ft slab at 4 in thick is 33.3 cubic feet. That is 56 bags of 80 lb or 75 bags of 60 lb concrete. Add 10% for a safer order.',
        },
        {
          question: 'Is it cheaper to mix bags or order ready-mix?',
          answer:
            'Bags are practical up to about 1 cubic yard (45 bags of 80 lb). Larger pours are usually cheaper and faster with delivered ready-mix concrete.',
        },
      ],
    },
    es: {
      name: 'Calculadora de sacos de concreto',
      shortName: 'Sacos de concreto',
      categoryLabel: 'Concreto y albañilería',
      description:
        'Calcula cuántos sacos de concreto de 20, 25 o 30 kg necesitas para una losa, patio o zapata, con merma y desglose de volumen.',
      tagline: 'Cantidad de sacos y rendimiento equivalente de concreto premezclado.',
      headerBody:
        'Ingresa las medidas de la losa o patio, elige el tamaño del saco y obtén cuántos sacos de concreto necesitas comprar, con merma y verificación de volumen.',
      faq: [
        {
          question: '¿Cuántos sacos de concreto de 25 kg hay en un metro cúbico?',
          answer:
            'Un saco de 25 kg rinde alrededor de 0,011 m³. Por eso un metro cúbico necesita unos 91 sacos de 25 kg, o unos 112 sacos de 20 kg, antes de la merma.',
        },
        {
          question: '¿Cuántos sacos necesito para una losa de 3×3 m?',
          answer:
            'Una losa de 3×3 m con 10 cm de espesor tiene 0,9 m³. Con merma del 10% son 0,99 m³, es decir 90 sacos de 25 kg o 110 sacos de 20 kg.',
        },
        {
          question: '¿Conviene comprar sacos o pedir concreto premezclado?',
          answer:
            'Los sacos sirven para trabajos pequeños de hasta 1 m³. Para volúmenes mayores, el concreto premezclado suele ser más económico y rápido.',
        },
      ],
    },
    pt: {
      name: 'Calculadora de sacos de concreto',
      shortName: 'Sacos de concreto',
      categoryLabel: 'Concreto e alvenaria',
      description:
        'Calcule quantos sacos de concreto de 20, 25 ou 30 kg você precisa para uma laje, pátio ou sapata, com perda e detalhamento de volume.',
      tagline: 'Contagem de sacos e rendimento equivalente para concreto pré-misturado.',
      headerBody:
        'Informe as medidas da laje ou pátio, escolha o tamanho do saco e veja quantos sacos de concreto comprar, com perda e conferência de volume.',
      faq: [
        {
          question: 'Quantos sacos de concreto de 25 kg cabem em um metro cúbico?',
          answer:
            'Um saco de 25 kg rende cerca de 0,011 m³. Um metro cúbico pede aproximadamente 91 sacos de 25 kg, ou 112 sacos de 20 kg, antes da perda.',
        },
        {
          question: 'Quantos sacos preciso para uma laje de 3×3 m?',
          answer:
            'Uma laje de 3×3 m com 10 cm de espessura tem 0,9 m³. Com perda de 10% são 0,99 m³, ou seja, 90 sacos de 25 kg ou 110 sacos de 20 kg.',
        },
        {
          question: 'Vale mais comprar sacos ou pedir concreto usinado?',
          answer:
            'Os sacos servem para trabalhos pequenos de até 1 m³. Em volumes maiores, o concreto usinado costuma sair mais barato e rápido.',
        },
      ],
    },
    fr: {
      name: 'Calculateur de sacs de béton',
      shortName: 'Sacs de béton',
      categoryLabel: 'Béton et maçonnerie',
      description:
        'Calculez le nombre de sacs de béton de 20, 25 ou 30 kg pour une dalle, une terrasse ou une semelle, avec marge et détail du volume.',
      tagline: 'Nombre de sacs et rendement équivalent pour béton prêt à gâcher.',
      headerBody:
        'Entrez les dimensions de la dalle ou terrasse, choisissez la taille du sac et obtenez le nombre de sacs de béton à acheter, avec marge et contrôle du volume.',
      faq: [
        {
          question: 'Combien de sacs de béton de 25 kg dans un mètre cube ?',
          answer:
            'Un sac de 25 kg donne environ 0,011 m³. Il faut donc environ 91 sacs de 25 kg, ou 112 sacs de 20 kg, pour un mètre cube avant marge.',
        },
        {
          question: 'Combien de sacs pour une dalle de 3×3 m ?',
          answer:
            'Une dalle de 3×3 m sur 10 cm représente 0,9 m³. Avec 10 % de marge, il faut 0,99 m³, soit 90 sacs de 25 kg ou 110 sacs de 20 kg.',
        },
        {
          question: 'Sacs ou béton prêt à l’emploi : que choisir ?',
          answer:
            'Les sacs conviennent aux petits travaux jusqu’à 1 m³. Pour de plus grands volumes, le béton livré en toupie est souvent moins cher et plus rapide.',
        },
      ],
    },
    de: {
      name: 'Betonsack-Rechner',
      shortName: 'Betonsäcke',
      categoryLabel: 'Beton & Mauerwerk',
      description:
        'Berechnen Sie, wie viele Betonsäcke mit 20, 25 oder 30 kg Sie für Platte, Hof oder Fundament brauchen – mit Reserve und Volumenübersicht.',
      tagline: 'Sackanzahl und Ergiebigkeit für Trockenbeton-Mischungen.',
      headerBody:
        'Geben Sie die Maße der Platte oder Fläche ein, wählen Sie die Sackgröße und sehen Sie, wie viele Betonsäcke Sie kaufen müssen – mit Reserve und Volumenkontrolle.',
      faq: [
        {
          question: 'Wie viele 25-kg-Säcke Beton ergeben einen Kubikmeter?',
          answer:
            'Ein 25-kg-Sack ergibt etwa 0,011 m³. Für einen Kubikmeter braucht man rund 91 Säcke à 25 kg oder 112 Säcke à 20 kg, ohne Reserve.',
        },
        {
          question: 'Wie viele Säcke brauche ich für eine 3×3-m-Platte?',
          answer:
            'Eine Platte mit 3×3 m und 10 cm Dicke hat 0,9 m³. Mit 10 % Reserve sind es 0,99 m³, also 90 Säcke à 25 kg oder 110 Säcke à 20 kg.',
        },
        {
          question: 'Säcke mischen oder Fertigbeton bestellen?',
          answer:
            'Säcke sind für kleine Arbeiten bis etwa 1 m³ sinnvoll. Bei größeren Mengen ist gelieferter Fertigbeton meist günstiger und schneller.',
        },
      ],
    },
  },
  'concrete-cost-calculator': {
    en: {
      name: 'Concrete Cost Calculator',
      shortName: 'Concrete Cost',
      categoryLabel: 'Cost Estimation',
      description:
        'Estimate the cost of poured concrete from slab dimensions, ready-mix or bag price, waste allowance and finishing labor per square foot or square meter.',
      tagline: 'Material, labor and total cost estimate for concrete pours.',
      headerBody:
        'Estimate material and labor cost for a concrete slab, pad or driveway. Enter dimensions, choose ready-mix or bags, and adjust prices to match your local supplier.',
      faq: [
        {
          question: 'How much does a concrete slab cost?',
          answer:
            'In the US, poured slabs commonly cost about $6 to $15 per square foot installed, depending on thickness, reinforcement, finish and local labor. Material alone is roughly $3 to $6 per square foot.',
        },
        {
          question: 'What is the price of ready-mix concrete per cubic yard?',
          answer:
            'Delivered ready-mix concrete commonly sells for about $130 to $190 per cubic yard in the US, plus fees for small loads, pump trucks or weekend delivery.',
        },
        {
          question: 'How do I calculate labor cost for concrete?',
          answer:
            'Labor and finishing are usually priced per square foot or per square meter. Multiply the slab area by the local labor rate; the calculator does this when you enter a rate.',
        },
      ],
    },
    es: {
      name: 'Calculadora de costo de concreto',
      shortName: 'Costo del concreto',
      categoryLabel: 'Estimación de costos',
      description:
        'Estima el costo del concreto según las medidas de la losa, el precio por m³ o por saco, la merma y la mano de obra por metro cuadrado.',
      tagline: 'Estimación de material, mano de obra y costo total del concreto.',
      headerBody:
        'Estima el costo de material y mano de obra para una losa, patio o entrada de concreto. Ingresa las medidas, elige concreto premezclado o sacos y ajusta los precios a tu proveedor local.',
      faq: [
        {
          question: '¿Cuánto cuesta una losa de concreto?',
          answer:
            'El precio depende del espesor, el refuerzo, el acabado y la mano de obra local. Pide cotizaciones a dos o tres proveedores de tu zona para usar el precio real por m³ o por saco.',
        },
        {
          question: '¿Cuánto cuesta un metro cúbico de concreto premezclado?',
          answer:
            'El concreto premezclado entregado suele cobrarse por m³, con cargos extra por volumen pequeño, bomba o entrega fuera de horario. Confirma el precio con la planta local.',
        },
        {
          question: '¿Cómo calculo la mano de obra del concreto?',
          answer:
            'La mano de obra y el acabado se cobran por metro cuadrado. Multiplica la superficie de la losa por la tarifa local; la calculadora lo hace al ingresar la tarifa.',
        },
      ],
    },
    pt: {
      name: 'Calculadora de custo do concreto',
      shortName: 'Custo do concreto',
      categoryLabel: 'Estimativa de custos',
      description:
        'Estime o custo do concreto pelas medidas da laje, preço por m³ ou por saco, perda e mão de obra por metro quadrado.',
      tagline: 'Estimativa de material, mão de obra e custo total do concreto.',
      headerBody:
        'Estime o custo de material e mão de obra para uma laje, pátio ou entrada de concreto. Informe as medidas, escolha concreto usinado ou sacos e ajuste os preços ao seu fornecedor local.',
      faq: [
        {
          question: 'Quanto custa uma laje de concreto?',
          answer:
            'O preço depende da espessura, da armadura, do acabamento e da mão de obra local. Peça cotações a dois ou três fornecedores da sua região para usar o preço real por m³ ou por saco.',
        },
        {
          question: 'Quanto custa um metro cúbico de concreto usinado?',
          answer:
            'O concreto usinado entregue costuma ser cobrado por m³, com taxas extras para cargas pequenas, bomba ou entrega fora do horário. Confirme o preço com a usina local.',
        },
        {
          question: 'Como calculo a mão de obra do concreto?',
          answer:
            'A mão de obra e o acabamento são cobrados por metro quadrado. Multiplique a área da laje pela tarifa local; a calculadora faz isso quando você informa a tarifa.',
        },
      ],
    },
    fr: {
      name: 'Calculateur de coût du béton',
      shortName: 'Coût du béton',
      categoryLabel: 'Estimation des coûts',
      description:
        'Estimez le coût du béton selon les dimensions de la dalle, le prix au m³ ou au sac, la marge et la main-d’œuvre par mètre carré.',
      tagline: 'Estimation des matériaux, de la main-d’œuvre et du coût total.',
      headerBody:
        'Estimez le coût des matériaux et de la main-d’œuvre pour une dalle, une terrasse ou une allée en béton. Entrez les dimensions, choisissez béton prêt à l’emploi ou sacs et ajustez les prix à votre fournisseur.',
      faq: [
        {
          question: 'Combien coûte une dalle en béton ?',
          answer:
            'Le prix dépend de l’épaisseur, de l’armature, de la finition et de la main-d’œuvre locale. Demandez deux ou trois devis dans votre région pour utiliser le prix réel au m³ ou au sac.',
        },
        {
          question: 'Quel est le prix d’un mètre cube de béton prêt à l’emploi ?',
          answer:
            'Le béton livré en toupie est facturé au m³, avec des frais pour petites quantités, pompe ou livraison hors horaires. Confirmez le tarif auprès de la centrale locale.',
        },
        {
          question: 'Comment calculer la main-d’œuvre du béton ?',
          answer:
            'La main-d’œuvre et la finition sont facturées au mètre carré. Multipliez la surface de la dalle par le tarif local ; le calculateur le fait dès que vous saisissez le tarif.',
        },
      ],
    },
    de: {
      name: 'Betonkosten-Rechner',
      shortName: 'Betonkosten',
      categoryLabel: 'Kostenschätzung',
      description:
        'Schätzen Sie die Kosten für Beton aus Plattenmaßen, Preis pro m³ oder Sack, Reserve und Lohnkosten pro Quadratmeter.',
      tagline: 'Material-, Lohn- und Gesamtkosten für Betonarbeiten.',
      headerBody:
        'Schätzen Sie Material- und Lohnkosten für eine Betonplatte, Einfahrt oder Terrasse. Geben Sie Maße ein, wählen Sie Fertigbeton oder Säcke und passen Sie die Preise an Ihren Lieferanten an.',
      faq: [
        {
          question: 'Was kostet eine Betonplatte?',
          answer:
            'Der Preis hängt von Dicke, Bewehrung, Oberfläche und regionalen Lohnkosten ab. Holen Sie zwei bis drei Angebote in Ihrer Nähe ein, um den echten Preis pro m³ oder Sack einzusetzen.',
        },
        {
          question: 'Was kostet ein Kubikmeter Fertigbeton?',
          answer:
            'Gelieferter Fertigbeton wird pro m³ abgerechnet, mit Zuschlägen für Kleinmengen, Pumpe oder Lieferung außerhalb der normalen Zeiten. Fragen Sie beim lokalen Mischwerk nach dem aktuellen Preis.',
        },
        {
          question: 'Wie berechne ich die Lohnkosten für Beton?',
          answer:
            'Lohn und Oberfläche werden pro Quadratmeter abgerechnet. Multiplizieren Sie die Plattenfläche mit dem lokalen Satz; der Rechner übernimmt das, sobald Sie einen Satz eingeben.',
        },
      ],
    },
  },
  'concrete-footing-calculator': {
    en: {
      name: 'Concrete Footing Calculator',
      shortName: 'Footings & Piers',
      categoryLabel: 'Concrete & Masonry',
      description:
        'Calculate concrete volume and bag counts for rectangular trench footings and round Sonotube piers, with waste allowance and step-by-step breakdown.',
      tagline: 'Trench footing and Sonotube pier volume takeoff.',
      headerBody:
        'Choose a round Sonotube pier or a rectangular trench footing, enter dimensions and quantity, and get total concrete volume plus bag counts for 60 lb and 80 lb pre-mix.',
      faq: [
        {
          question: 'How much concrete does a 10 inch Sonotube need?',
          answer:
            'A 10 in Sonotube at 4 ft deep holds about 2.18 cubic feet of concrete. That takes 4 bags of 80 lb or 5 bags of 60 lb concrete, plus a small waste allowance.',
        },
        {
          question: 'How do I calculate concrete for a footing?',
          answer:
            'Multiply length × width × depth for a rectangular footing. For example, a 20 ft footing 18 in wide and 12 in deep is 30 cubic feet, or 1.11 cubic yards. Multiply by the number of footings.',
        },
        {
          question: 'How deep should concrete footings be?',
          answer:
            'Footings must extend below the local frost line and rest on firm, undisturbed soil. Depths of 12 to 48 inches are common. Check your local building code or a structural engineer before digging.',
        },
      ],
    },
    es: {
      name: 'Calculadora de zapatas y sonotubos',
      shortName: 'Zapatas y pilares',
      categoryLabel: 'Concreto y albañilería',
      description:
        'Calcula el volumen y los sacos de concreto para zapatas corridas rectangulares y pilares redondos con sonotubo, con merma y desglose paso a paso.',
      tagline: 'Cálculo de volumen para zapatas corridas y pilares con sonotubo.',
      headerBody:
        'Elige un pilar redondo con sonotubo o una zapata corrida rectangular, ingresa las medidas y la cantidad, y obtén el volumen total de concreto y los sacos de 25 kg necesarios.',
      faq: [
        {
          question: '¿Cuánto concreto necesita un sonotubo de 25 cm?',
          answer:
            'Un sonotubo de 25 cm de diámetro y 1,2 m de profundidad contiene alrededor de 0,059 m³. Con merma del 10% son unos 0,065 m³, es decir 6 sacos de 25 kg.',
        },
        {
          question: '¿Cómo calculo el concreto de una zapata?',
          answer:
            'Multiplica largo × ancho × profundidad. Una zapata de 6 m de largo, 45 cm de ancho y 30 cm de profundidad tiene 0,81 m³. Luego multiplica por el número de zapatas y agrega la merma.',
        },
        {
          question: '¿Qué profundidad deben tener las zapatas?',
          answer:
            'Las zapatas deben quedar por debajo de la línea de heladas y apoyarse en suelo firme. Según la zona y el código local, la profundidad puede ir de 30 a 120 cm. Consulta a un ingeniero estructural.',
        },
      ],
    },
    pt: {
      name: 'Calculadora de sapatas e tubos',
      shortName: 'Sapatas e pilares',
      categoryLabel: 'Concreto e alvenaria',
      description:
        'Calcule o volume e os sacos de concreto para sapatas corridas retangulares e pilares redondos com tubo, com perda e detalhamento passo a passo.',
      tagline: 'Cálculo de volume para sapatas corridas e pilares com tubo.',
      headerBody:
        'Escolha um pilar redondo com tubo ou uma sapata corrida retangular, informe as medidas e a quantidade e veja o volume total de concreto e os sacos de 25 kg necessários.',
      faq: [
        {
          question: 'Quanto concreto precisa um tubo de 25 cm?',
          answer:
            'Um tubo de 25 cm de diâmetro e 1,2 m de profundidade contém cerca de 0,059 m³. Com perda de 10% são 0,065 m³, ou seja, 6 sacos de 25 kg.',
        },
        {
          question: 'Como calculo o concreto de uma sapata?',
          answer:
            'Multiplique comprimento × largura × profundidade. Uma sapata de 6 m de comprimento, 45 cm de largura e 30 cm de profundidade tem 0,81 m³. Depois multiplique pelo número de sapatas e some a perda.',
        },
        {
          question: 'Qual deve ser a profundidade das sapatas?',
          answer:
            'As sapatas devem ficar abaixo da linha de geada e apoiar em solo firme. Conforme a região e o código local, a profundidade pode variar de 30 a 120 cm. Consulte um engenheiro estrutural.',
        },
      ],
    },
    fr: {
      name: 'Calculateur de semelles et tubes',
      shortName: 'Semelles et poteaux',
      categoryLabel: 'Béton et maçonnerie',
      description:
        'Calculez le volume et les sacs de béton pour semelles filantes rectangulaires et poteaux ronds en tube, avec marge et détail étape par étape.',
      tagline: 'Métré de volume pour semelles filantes et poteaux en tube.',
      headerBody:
        'Choisissez un poteau rond en tube ou une semelle filante rectangulaire, entrez les dimensions et la quantité, puis obtenez le volume total de béton et les sacs de 25 kg nécessaires.',
      faq: [
        {
          question: 'Quel volume de béton pour un tube de 25 cm ?',
          answer:
            'Un tube de 25 cm de diamètre sur 1,2 m de profondeur contient environ 0,059 m³. Avec 10 % de marge, il faut 0,065 m³, soit 6 sacs de 25 kg.',
        },
        {
          question: 'Comment calculer le béton d’une semelle ?',
          answer:
            'Multipliez longueur × largeur × profondeur. Une semelle de 6 m de long, 45 cm de large et 30 cm de profondeur représente 0,81 m³. Multipliez ensuite par le nombre de semelles et ajoutez la marge.',
        },
        {
          question: 'Quelle profondeur pour les semelles ?',
          answer:
            'Les semelles doivent descendre sous la ligne de gel et reposer sur un sol ferme. Selon la région et le code local, la profondeur varie de 30 à 120 cm. Consultez un ingénieur structure.',
        },
      ],
    },
    de: {
      name: 'Fundament- & Sonotub-Rechner',
      shortName: 'Fundamente & Pfosten',
      categoryLabel: 'Beton & Mauerwerk',
      description:
        'Berechnen Sie Volumen und Säcke für rechteckige Streifenfundamente und runde Pfosten mit Sonotube, mit Reserve und Schritt-für-Schritt-Übersicht.',
      tagline: 'Volumenberechnung für Streifenfundamente und Sonotube-Pfosten.',
      headerBody:
        'Wählen Sie einen runden Pfosten mit Sonotube oder ein rechteckiges Streifenfundament, geben Sie Maße und Anzahl ein und sehen Sie Gesamtvolumen und benötigte 25-kg-Säcke.',
      faq: [
        {
          question: 'Wie viel Beton braucht ein Sonotube mit 25 cm?',
          answer:
            'Ein Rohr mit 25 cm Durchmesser und 1,2 m Tiefe fasst etwa 0,059 m³. Mit 10 % Reserve sind es 0,065 m³, also 6 Säcke à 25 kg.',
        },
        {
          question: 'Wie berechne ich den Beton für ein Fundament?',
          answer:
            'Multiplizieren Sie Länge × Breite × Tiefe. Ein Fundament mit 6 m Länge, 45 cm Breite und 30 cm Tiefe hat 0,81 m³. Danach mit der Anzahl multiplizieren und Reserve zugeben.',
        },
        {
          question: 'Wie tief müssen Fundamente sein?',
          answer:
            'Fundamente müssen unter der Frostgrenze liegen und auf festem Boden stehen. Je nach Region und Bauordnung sind 30 bis 120 cm üblich. Fragen Sie vor dem Aushub einen Statiker oder das Bauamt.',
        },
      ],
    },
  },
  'concrete-weight-calculator': {
    en: {
      name: 'Concrete Weight Calculator',
      shortName: 'Concrete Weight',
      categoryLabel: 'Concrete & Masonry',
      description:
        'Calculate how much concrete weighs from slab dimensions in pounds, kilograms, short tons or tonnes. Compare normal, reinforced and lightweight concrete.',
      tagline: 'Concrete weight and density takeoff by slab volume.',
      headerBody:
        'Enter slab dimensions and pick a concrete mix to estimate the weight of fresh concrete in pounds, kilograms, short tons or tonnes, with the volume and density shown.',
      faq: [
        {
          question: 'How much does a cubic yard of concrete weigh?',
          answer:
            'Normal-weight concrete weighs about 3,915 lb per cubic yard. Reinforced concrete is near 4,050 lb, and lightweight concrete can be around 2,970 lb per cubic yard.',
        },
        {
          question: 'How much does a cubic meter of concrete weigh?',
          answer:
            'Normal concrete weighs about 2,320 kg per cubic meter and reinforced concrete about 2,400 kg per cubic meter. Lightweight mixes range from roughly 1,600 to 1,900 kg per cubic meter.',
        },
        {
          question: 'Why do I need to know concrete weight?',
          answer:
            'Concrete weight matters for truck load limits, formwork and shoring design, floor or deck capacity, and planning pump or crane delivery. Wet concrete is only slightly heavier than cured concrete.',
        },
      ],
    },
    es: {
      name: 'Calculadora de peso del concreto',
      shortName: 'Peso del concreto',
      categoryLabel: 'Concreto y albañilería',
      description:
        'Calcula cuánto pesa el concreto según las medidas de la losa en kilos, toneladas y libras. Compara concreto normal, reforzado y ligero.',
      tagline: 'Cálculo de peso y densidad del concreto por volumen de losa.',
      headerBody:
        'Ingresa las medidas de la losa y elige la mezcla para estimar el peso del concreto fresco en kilos, toneladas y libras, con el volumen y la densidad utilizados.',
      faq: [
        {
          question: '¿Cuánto pesa un metro cúbico de concreto?',
          answer:
            'El concreto de peso normal pesa unos 2320 kg por metro cúbico y el reforzado unos 2400 kg. Las mezclas ligeras suelen estar entre 1600 y 1900 kg por metro cúbico.',
        },
        {
          question: '¿Cuánto pesa una losa de 3×3 m con 10 cm?',
          answer:
            'Una losa de 3×3 m y 10 cm tiene 0,9 m³ de concreto. Con mezcla normal pesa aproximadamente 2088 kg, es decir unas 2,1 toneladas métricas.',
        },
        {
          question: '¿Por qué importa el peso del concreto?',
          answer:
            'El peso define la capacidad de camiones, encofrados y pisos, y ayuda a planear el bombeo. El concreto fresco pesa solo un poco más que el concreto curado.',
        },
      ],
    },
    pt: {
      name: 'Calculadora de peso do concreto',
      shortName: 'Peso do concreto',
      categoryLabel: 'Concreto e alvenaria',
      description:
        'Calcule quanto pesa o concreto pelas medidas da laje em quilos, toneladas e libras. Compare concreto normal, reforçado e leve.',
      tagline: 'Cálculo de peso e densidade do concreto pelo volume da laje.',
      headerBody:
        'Informe as medidas da laje e escolha a mistura para estimar o peso do concreto fresco em quilos, toneladas e libras, com o volume e a densidade usados.',
      faq: [
        {
          question: 'Quanto pesa um metro cúbico de concreto?',
          answer:
            'O concreto de peso normal pesa cerca de 2320 kg por metro cúbico e o reforçado cerca de 2400 kg. Misturas leves ficam entre 1600 e 1900 kg por metro cúbico.',
        },
        {
          question: 'Quanto pesa uma laje de 3×3 m com 10 cm?',
          answer:
            'Uma laje de 3×3 m e 10 cm tem 0,9 m³ de concreto. Com mistura normal pesa aproximadamente 2088 kg, ou seja, umas 2,1 toneladas métricas.',
        },
        {
          question: 'Por que o peso do concreto importa?',
          answer:
            'O peso define a capacidade de caminhões, formas e pisos, e ajuda a planejar o bombeamento. O concreto fresco pesa só um pouco mais que o concreto curado.',
        },
      ],
    },
    fr: {
      name: 'Calculateur de poids du béton',
      shortName: 'Poids du béton',
      categoryLabel: 'Béton et maçonnerie',
      description:
        'Calculez le poids du béton selon les dimensions de la dalle en kilos, tonnes et livres. Comparez béton normal, armé et léger.',
      tagline: 'Poids et densité du béton à partir du volume de la dalle.',
      headerBody:
        'Entrez les dimensions de la dalle et choisissez le mélange pour estimer le poids du béton frais en kilos, tonnes et livres, avec le volume et la densité utilisés.',
      faq: [
        {
          question: 'Combien pèse un mètre cube de béton ?',
          answer:
            'Le béton de poids normal pèse environ 2320 kg par mètre cube et le béton armé environ 2400 kg. Les mélanges légers se situent entre 1600 et 1900 kg par mètre cube.',
        },
        {
          question: 'Combien pèse une dalle de 3×3 m sur 10 cm ?',
          answer:
            'Une dalle de 3×3 m sur 10 cm représente 0,9 m³ de béton. En mélange normal, elle pèse environ 2088 kg, soit à peu près 2,1 tonnes métriques.',
        },
        {
          question: 'Pourquoi connaître le poids du béton ?',
          answer:
            'Le poids conditionne la charge des camions, des coffrages et des planchers, et aide à préparer le pompage. Le béton frais ne pèse qu’un peu plus que le béton durci.',
        },
      ],
    },
    de: {
      name: 'Beton-Gewichtsrechner',
      shortName: 'Betongewicht',
      categoryLabel: 'Beton & Mauerwerk',
      description:
        'Berechnen Sie das Gewicht von Beton aus Plattenmaßen in Kilogramm, Tonnen und Pfund. Vergleichen Sie Normal-, Stahl- und Leichtbeton.',
      tagline: 'Gewicht und Dichte von Beton aus dem Plattenvolumen.',
      headerBody:
        'Geben Sie die Plattenmaße ein und wählen Sie die Mischung, um das Gewicht von Frischbeton in Kilogramm, Tonnen und Pfund zu schätzen – mit Volumen und Dichte.',
      faq: [
        {
          question: 'Wie viel wiegt ein Kubikmeter Beton?',
          answer:
            'Normalbeton wiegt etwa 2320 kg pro Kubikmeter, Stahlbeton etwa 2400 kg. Leichtbeton liegt meist zwischen 1600 und 1900 kg pro Kubikmeter.',
        },
        {
          question: 'Wie viel wiegt eine Platte mit 3×3 m und 10 cm?',
          answer:
            'Eine Platte mit 3×3 m und 10 cm Dicke hat 0,9 m³ Beton. Als Normalbeton wiegt sie rund 2088 kg, also etwa 2,1 Tonnen.',
        },
        {
          question: 'Warum ist das Betongewicht wichtig?',
          answer:
            'Das Gewicht bestimmt die Belastbarkeit von Lkw, Schalung und Decken und hilft bei der Planung von Pumpen. Frischbeton wiegt nur etwas mehr als erhärteter Beton.',
        },
      ],
    },
  },
};

export function getConcreteToolCopy(slug: ConcreteToolSlug, locale: LocaleCode): ConcreteToolCopy {
  const base = CONCRETE_TOOL_CONTENT[slug][locale];
  return {
    ...base,
    faq: [...base.faq, ...getConcreteToolExtras(slug, locale).extraFaq],
  };
}

export function getConcreteToolLabels(locale: LocaleCode): ConcreteToolLabels {
  return CONCRETE_TOOL_LABELS[locale];
}
