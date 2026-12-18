import { DEFAULT_LOCALE, LOCALIZED_PREFIX_CODES, type LocaleCode } from '../i18n/config';
import { localizePath } from '../i18n/routing';
import { concreteBagArticle } from './concreteBagArticle';
import { concreteCostArticle } from './concreteCostArticle';
import { concreteFootingArticle } from './concreteFootingArticle';
import { concreteWeightArticle } from './concreteWeightArticle';
import {
  ARTICLE_CATEGORIES,
  ARTICLE_LOCALES,
  isArticleCategory,
  type ArticleBlock,
  type ArticleDefinition,
  type ArticleHeadingBlock,
  type ArticleLocale,
  type ArticleTranslation,
} from './types';

/**
 * The single blog article registry.
 *
 * Mirrors the conventions of `src/lib/tools/registry.ts`: plain typed data,
 * no React, no browser globals, safe to import from the SSR bundle, the
 * prerender pipeline, the sitemap generator and tests alike.
 *
 * Adding an article = appending one entry here, together with its es/pt/fr/de
 * translations (all four are mandatory). Routes, listing cards, SEO
 * metadata, JSON-LD, sitemap entries and prerendered documents are all
 * derived from this list.
 *
 * Article copy lives here and nowhere else — never in the i18n dictionaries,
 * which only carry the interface chrome around the article.
 */

/** Calculator views an article CTA may point at (implemented tools only). */
export const VALID_CALCULATOR_VIEWS = [
  'concrete-slab-calculator',
  'brick-mortar-calculator',
  'paint-calculator',
  'concrete-bag-calculator',
  'concrete-cost-calculator',
  'concrete-footing-calculator',
  'concrete-weight-calculator',
] as const;

/**
 * Temporary social-share image.
 *
 * A dedicated 1200x630 OG asset is still required (see the report): the
 * existing 900x600 local WebP is reused here so no broken or invented URL is
 * ever published. Dimensions emitted in the metadata match the real file.
 */
const CONCRETE_SLAB_IMAGE = {
  src: '/images/construction/concrete-slab-construction.webp',
  alt: 'Freshly poured concrete slab being levelled on a prepared construction site',
  width: 900,
  height: 600,
} as const;

const SUBGRADE_FIGURE = {
  src: '/images/guides/concrete-subgrade-guide.webp',
  alt: 'Crushed stone subbase spread along a shored foundation trench',
  width: 900,
  height: 600,
} as const;

/** Original local illustrations authored for the 10x10 slab article. */
const TEN_BY_TEN_IMAGE = {
  src: '/images/blog/10x10-concrete-slab-quantity.webp',
  alt: 'Isometric illustration of a square concrete slab with dimension arrows on a measured grid',
  width: 1200,
  height: 630,
} as const;

const SLAB_CROSS_SECTION_FIGURE = {
  src: '/images/blog/concrete-slab-cross-section.webp',
  alt: 'Cutaway illustration of a concrete slab above a compacted granular base and natural soil',
  width: 1200,
  height: 900,
} as const;

const VOLUME_FORMULA_FIGURE = {
  src: '/images/blog/10x10-concrete-volume-formula.webp',
  alt: 'Five numbered steps showing the conversion from slab thickness to a cubic yard order quantity',
  width: 1200,
  height: 900,
} as const;

const DELIVERY_COMPARISON_FIGURE = {
  src: '/images/blog/ready-mix-vs-bagged-concrete.webp',
  alt: 'Split illustration of a ready-mix truck discharging into a form beside stacked bags and a drum mixer',
  width: 1200,
  height: 900,
} as const;

/**
 * Original article hero for the paint quantity guide: a 1536x1024 local WebP
 * carrying the article title and the worked-example figures. Documented in
 * `public/images/blog/README.md`, which the blog image tests assert.
 */
const PAINT_ROOM_HERO_IMAGE = {
  src: '/images/blog/how-much-paint-room.webp',
  alt: 'Room mid-paint with teal walls and 12 ft by 8 ft dimension arrows, paint cans and a roller tray on a drop cloth, and a notebook showing the 384 sq ft wall area and 1.9 gallon result',
  width: 1536,
  height: 1024,
} as const;

/** Licensed local photograph from `public/images/guides/README.md`. */
const PAINT_ROLLER_FIGURE = {
  src: '/images/guides/paint-coverage-guide.webp',
  alt: 'A roller spreading a fresh coat of paint across a wall in long even passes',
  width: 900,
  height: 600,
} as const;

// TODO(replace placeholder image)
const LOSA_3X3_HERO_IMAGE = {
  src: '/images/blog/es-losa-3x3-m-hero.webp',
  alt: 'Ilustración isométrica de una losa cuadrada de concreto de 3 por 3 metros con cotas de dimensiones',
  width: 1200,
  height: 630,
} as const;

// TODO(replace placeholder image)
const LOSA_3X3_CALCULO_FIGURE = {
  src: '/images/blog/es-losa-3x3-m-calculo.webp',
  alt: 'Diagrama de los pasos para calcular el volumen de una losa multiplicando largo, ancho y espesor en metros',
  width: 1200,
  height: 800,
} as const;

// TODO(replace placeholder image)
const LOSA_3X3_PREMEZCLADO_VS_SACOS_FIGURE = {
  src: '/images/blog/es-losa-3x3-m-premezclado-vs-sacos.webp',
  alt: 'Comparación visual de entrega entre camión de concreto premezclado y sacos de mezcla seca en obra',
  width: 1200,
  height: 600,
} as const;

/** Original local illustrations authored for the fire-pit bricks article. */
const FIRE_PIT_HERO_IMAGE = {
  src: '/images/blog/how-many-bricks-fire-pit-hero.webp',
  alt: 'Isometric architectural illustration of a 6-course circular red-brick fire pit on a compacted gravel pad with 36 in inside diameter and 96 bricks callouts',
  width: 1200,
  height: 800,
} as const;

const FIRE_PIT_COURSING_FIGURE = {
  src: '/images/blog/fire-pit-centerline-coursing.webp',
  alt: 'Top-down and cutaway cross-section diagram of a circular brick fire pit showing centerline diameter, 3/8 in mortar joints, running-bond courses, and an inner steel fire ring liner',
  width: 1200,
  height: 800,
} as const;

const YARDS_CONCRETE_HERO_IMAGE = {
  src: '/images/blog/how-to-calculate-yards-of-concrete.webp',
  alt: 'Isometric architectural illustration of a ready-mix concrete pour into slab formwork with Length times Width times Thickness divided by 27 cubic yards formula',
  width: 1200,
  height: 800,
} as const;

const FENCE_POST_HERO_IMAGE = {
  src: '/images/blog/fence-post-concrete-bags.webp',
  alt: 'Cutaway cross-section of a 4x4 fence post in a 10-inch by 30-inch concrete post hole over a gravel drainage base with 80 lb concrete bags',
  width: 1200,
  height: 800,
} as const;

const MIX_RATIO_HERO_IMAGE = {
  src: '/images/blog/concrete-mix-ratio-guide.webp',
  alt: 'Isometric infographic showing the 1-2-3 concrete mix ratio of Portland cement, sand, and crushed gravel producing a 3000 to 4000 PSI concrete cylinder',
  width: 1200,
  height: 800,
} as const;

const CMU_BLOCK_HERO_IMAGE = {
  src: '/images/blog/concrete-block-calculator-guide.webp',
  alt: 'Architectural diagram of an 8x8x16 CMU concrete block wall showing 1.125 blocks per square foot and hollow core fill dimensions',
  width: 1200,
  height: 800,
} as const;

const SLAB_COST_HERO_IMAGE = {
  src: '/images/blog/concrete-slab-cost-guide.webp',
  alt: 'Isometric concrete driveway slab with US cost benchmarks per cubic yard and per square foot',
  width: 1200,
  height: 800,
} as const;

const SONOTUBE_FOOTING_HERO_IMAGE = {
  src: '/images/blog/sonotube-concrete-footing-guide.webp',
  alt: 'Architectural cutaway of 8-inch, 10-inch, and 12-inch Sonotube concrete piers beside a rebar-reinforced trench footing',
  width: 1200,
  height: 800,
} as const;

const CONCRETE_STEPS_HERO_IMAGE = {
  src: '/images/blog/concrete-steps-stairs-guide.webp',
  alt: 'Cutaway diagram of a 3-step solid concrete porch staircase showing 7-inch rise, 11-inch tread run, and rectangular prism volume math',
  width: 1200,
  height: 800,
} as const;

const PAINT_COVERAGE_HERO_IMAGE = {
  src: '/images/blog/gallon-paint-coverage-can-sizes.webp',
  alt: 'Comparison chart of quart, 1-gallon, and 5-gallon paint can sizes and square footage coverage per coat',
  width: 1200,
  height: 800,
} as const;

const EXTERIOR_PAINT_HERO_IMAGE = {
  src: '/images/blog/exterior-house-paint-calculator.webp',
  alt: 'House elevation diagram showing siding area, gable triangle formula, and exterior paint gallon benchmarks',
  width: 1200,
  height: 800,
} as const;

const PAINT_COST_HERO_IMAGE = {
  src: '/images/blog/interior-room-painting-cost.webp',
  alt: 'DIY room painting material budget compared against professional interior painter cost per square foot',
  width: 1200,
  height: 800,
} as const;

const PRIMER_DOOR_HERO_IMAGE = {
  src: '/images/blog/primer-and-door-paint-guide.webp',
  alt: 'Diagram comparing primer coverage rates on drywall and painted walls alongside paint requirements for doors and trim',
  width: 1200,
  height: 800,
} as const;

const concreteVolumeEs: ArticleTranslation = {
  imageAlt: 'Losa de concreto recién vaciada que se nivela en una obra de construcción preparada',
  ogImageAlt: 'Losa de concreto recién vaciada que se nivela en una obra de construcción preparada',
  title: 'Cómo calcular el volumen de concreto para una losa',
  description:
    'Aprende la fórmula de volumen de la losa, trabaja ejemplos imperiales y métricas, convierte pies cúbicos a yardas cúbicas y elige un margen de pedido.',
  excerpt:
    'La fórmula de volumen de la losa, dos ejemplos resueltos en unidades imperiales y métricas, conversiones de unidad y cómo convertir un volumen geométrico en una cantidad de pedido sensata.',
  blocks: [
    {
      type: 'heading',
      level: 2,
      id: 'when-you-need-the-volume',
      text: 'Cuándo y por qué se calcula el volumen de la losa',
    },
    {
      type: 'paragraph',
      text: 'El concreto se compra por volumen: yardas cúbicas en los proyectos imperiales y metros cúbicos en los métricos. Esa cifra se necesita antes del vaciado por tres razones prácticas. Primero, los proveedores de concreto premezclado cotizan y despachan por volumen, de modo que no puede hacerse un pedido sin ella. Segundo, la mezcla en bolsas se vende en presentaciones fijas, y las bolsas solo pueden contarse cuando ya se conoce el volumen. Tercero, la cifra de volumen es la única manera de verificar que una estimación de materiales coincida con la losa que realmente se ve en la obra.',
    },
    {
      type: 'paragraph',
      text: 'El cálculo es pura geometría. Multiplica las dimensiones de un prisma rectangular. No dice si la losa es lo bastante gruesa, si necesita refuerzo ni si el subsuelo soportará la carga. Son cuestiones de diseño que pertenecen al plano, no a una fórmula de volumen. Este artículo calcula únicamente la cantidad, y todo resultado debe leerse como una cantidad, no como una aprobación de ingeniería.',
    },
    { type: 'heading', level: 2, id: 'volume-formula', text: 'La fórmula de volumen del concreto' },
    {
      type: 'paragraph',
      text: 'Una losa rectangular es una caja. El volumen es largo por ancho por espesor:',
    },
    { type: 'formula', expression: 'V = L × W × T' },
    {
      type: 'paragraph',
      text: 'V es el volumen, L el largo, W el ancho y T el espesor. La única regla que importa es la consistencia de unidades: los tres datos deben expresarse en la misma unidad antes de multiplicar. Mezclar unidades es la causa más común de errores de pedido, y siempre es un error por factor de 12 en el trabajo imperial.',
    },
    {
      type: 'heading',
      level: 2,
      id: 'measuring',
      text: 'Cómo medir largo, ancho y espesor',
    },
    {
      type: 'paragraph',
      text: 'El largo y el ancho provienen de la superficie de la losa. Mide las dimensiones exteriores, de frente a frente, del rectángulo terminado, o toma las del plano si existe. Cuando la losa tiene recortes, escalones o curvas, divídela en rectángulos, calcula cada uno por separado y suma los resultados.',
    },
    {
      type: 'list',
      items: [
        'Mide el largo y el ancho con cinta sobre el área que el concreto realmente ocupará, no sobre el exterior de la cimbra.',
        'Comprueba que los ángulos sean rectos comparando las diagonales; diagonales desiguales significan que la superficie que mediste no es el rectángulo que creíste.',
        'Toma el espesor de la especificación o del plano en lugar de estimarlo, y verifícalo contra la profundidad de las tablas en obra.',
        'Donde el espesor varía, calcula por separado cada zona y suma los volúmenes.',
      ],
    },
    {
      type: 'callout',
      tone: 'note',
      title: 'Usa el espesor especificado',
      body: 'Mide la profundidad de la cimbra para detectar errores, pero calcula con el espesor que indica el plano. Medir un subsuelo irregular en su punto más profundo y usar esa única cifra en todas partes sobreestimará el vaciado.',
    },
    {
      type: 'figure',
      src: SUBGRADE_FIGURE.src,
      alt: 'Piedra triturada extendida como base a lo largo de una zanja de cimentación entibada',
      caption: 'Un subsuelo preparado: la superficie desde la que se mide el espesor de la losa',
      width: SUBGRADE_FIGURE.width,
      height: SUBGRADE_FIGURE.height,
    },
    {
      type: 'heading',
      level: 2,
      id: 'unit-conversion',
      text: 'Conversión de unidades: pulgadas, pies, milímetros y metros',
    },
    {
      type: 'paragraph',
      text: 'En los planos imperiales suelen indicarse el largo y el ancho en pies, pero el espesor en pulgadas, porque así se anotan los dibujos. Los planos métricos no son distintos: longitudes en metros y espesores en milímetros. Convierte antes de multiplicar.',
    },
    { type: 'formula', expression: 'T (ft) = T (in) ÷ 12' },
    { type: 'formula', expression: 'T (m) = T (mm) ÷ 1000   ·   T (m) = T (cm) ÷ 100' },
    {
      type: 'table',
      headers: ['Cantidad', 'Conversión', '¿Exacta?'],
      rows: [
        ['1 pie', '12 pulgadas', 'Sí'],
        ['1 pulgada', '25,4 milímetros', 'Sí'],
        ['1 pie', '0,3048 metros', 'Sí'],
        ['1 pie cúbico', '0,0283168 metros cúbicos', 'Sí'],
        ['1 yarda cúbica', '27 pies cúbicos', 'Sí'],
        ['1 yarda cúbica', '0,764555 metros cúbicos', 'Redondeada'],
        ['1 metro cúbico', '35,3147 pies cúbicos', 'Redondeada'],
        ['1 metro cúbico', '1,30795 yardas cúbicas', 'Redondeada'],
      ],
    },
    {
      type: 'callout',
      tone: 'warning',
      title: 'El error del factor 12',
      body: 'Multiplicar 10 ft × 10 ft × 4 sin dividir el 4 entre 12 da 400 en lugar de 33,33 pies cúbicos: doce veces demasiado. Si la respuesta parece descabellada frente a la losa que tienes delante, revisa primero la unidad del espesor.',
    },
    {
      type: 'heading',
      level: 2,
      id: 'imperial-example',
      text: 'Ejemplo resuelto: una losa de 10 ft × 10 ft con 4 pulgadas',
    },
    {
      type: 'paragraph',
      text: 'Toma una losa de 10 pies por 10 pies especificada con 4 pulgadas de espesor. Convierte el espesor, multiplica y después convierte el resultado a la unidad en que el concreto se vende.',
    },
    {
      type: 'list',
      ordered: true,
      items: [
        'T (ft) = 4 ÷ 12 = 0,33333 ft',
        'V = 10 × 10 × 0,33333 = 33,333 ft³',
        'V (yd³) = 33,333 ÷ 27 = 1,2346 yd³',
        'Redondeado para informar: 33,33 ft³ ≈ 1,23 yd³',
      ],
    },
    {
      type: 'paragraph',
      text: 'Esos 1,23 yardas cúbicas son el volumen geométrico exacto de la caja. Es la respuesta correcta a «¿cuánto espacio ocupa esta losa?», y todavía no es la cifra que se entrega al proveedor. La sección 8 trata la diferencia.',
    },
    {
      type: 'heading',
      level: 2,
      id: 'metric-example',
      text: 'Ejemplo resuelto en unidades métricas',
    },
    {
      type: 'paragraph',
      text: 'Ahora el mismo trabajo dibujado en unidades métricas: una losa de 3,05 m por 3,05 m especificada con 100 mm de espesor. Convierte primero el espesor a metros y luego multiplica.',
    },
    {
      type: 'list',
      ordered: true,
      items: [
        'T (m) = 100 ÷ 1000 = 0,100 m',
        'V = 3,05 × 3,05 × 0,100 = 0,93025 m³',
        'Redondeado para informar: 0,930 m³',
      ],
    },
    {
      type: 'paragraph',
      text: 'Los dos ejemplos son parecidos pero deliberadamente no idénticos: 3,05 m equivale a 10,007 ft y 100 mm a 3,937 in, de modo que la losa métrica es ligeramente menor. Para que el mismo trabajo sea exactamente equivalente, 3,048 m × 3,048 m × 0,1016 m = 0,94389 m³, que se convierte de vuelta en 33,333 ft³: la respuesta imperial, cifra por cifra. Si tus dos sistemas de unidades discrepan más allá de eso, alguno tiene un error de conversión.',
    },
    {
      type: 'heading',
      level: 2,
      id: 'unit-conversions',
      text: 'Convertir pies cúbicos, yardas cúbicas y metros cúbicos',
    },
    {
      type: 'paragraph',
      text: 'Una vez resuelta la geometría, la conversión de volúmenes tiene un solo paso. El concreto premezclado en Estados Unidos se despacha en yardas cúbicas, la mezcla en bolsas se cotiza en pies cúbicos y los proyectos métricos se abastecen en metros cúbicos.',
    },
    {
      type: 'list',
      items: [
        'De pies cúbicos a yardas cúbicas: divide entre 27.',
        'De yardas cúbicas a pies cúbicos: multiplica por 27.',
        'De pies cúbicos a metros cúbicos: multiplica por 0,0283168.',
        'De metros cúbicos a pies cúbicos: multiplica por 35,3147.',
        'De metros cúbicos a yardas cúbicas: multiplica por 1,30795, o divide entre 0,764555.',
      ],
    },
    {
      type: 'paragraph',
      text: 'Para el ejemplo imperial, 33,333 ft³ ÷ 27 = 1,2346 yd³, y 1,2346 yd³ × 0,764555 = 0,94389 m³. La mezcla en bolsas es otra conversión: una bolsa de 80 lb rinde unos 0,60 ft³ de concreto húmedo, así que 33,333 ÷ 0,60 = 55,6, que redondea a 56 bolsas. La misma cifra equivale a unas 45 bolsas de 80 libras por yarda cúbica, ya que una yarda cúbica son 27 ft³.',
    },
    {
      type: 'heading',
      level: 2,
      id: 'ordering-allowance',
      text: 'Margen de pedido: el volumen no es la cantidad a pedir',
    },
    {
      type: 'paragraph',
      text: 'La cifra que produce V = L × W × T es el volumen geométrico de un rectángulo ideal. Un vaciado real nunca lo es, y la distancia entre ambos es lo que cubre un margen de pedido. Cuánto depende del sitio, y por eso no existe un porcentaje único correcto para todos los trabajos.',
    },
    {
      type: 'list',
      items: [
        'Un subsuelo cortado bajo o excavado de más, de modo que el concreto llena más profundidad de la que indica el plano.',
        'Cimbra que se deforma, abomba o queda fuera de nivel bajo la presión hidrostática del vaciado.',
        'Una base que no está plana, con bajas que consumen volumen extra.',
        'Derrames, pérdidas por canaleta y pérdidas de la bomba antes del vaciado.',
        'Merma por el acabado, el reglado y el trabajo alrededor de huecos y bordes.',
        'Mínimos del proveedor: una losa pequeña puede redondearse al alza porque las cargas cortas tienen recargo mínimo.',
      ],
    },
    {
      type: 'callout',
      tone: 'note',
      title: 'Elige el margen deliberadamente',
      body: 'Selecciona un margen según las condiciones de tu sitio y anota por qué lo elegiste. La Calculadora de losas de concreto de MixTally incluye un control de margen de 0 a 20 % y muestra el volumen base, el volumen añadido y el pedido final uno al lado del otro, de modo que la cifra geométrica y la cifra pedida nunca se confunden.',
    },
    {
      type: 'paragraph',
      text: 'Dos errores se encuentran en extremos opuestos de esta decisión. Pedir exactamente el volumen geométrico arriesga un faltante a mitad del vaciado, donde una segunda descarga significa una junta fría. Pedir mucho más de lo que el sitio necesita desperdicia presupuesto y deja material por desechar. El margen correcto es el que puedes justificar para las condiciones que tienes delante.',
    },
    {
      type: 'heading',
      level: 2,
      id: 'common-mistakes',
      text: 'Errores de cálculo frecuentes',
    },
    {
      type: 'list',
      ordered: true,
      items: [
        'Dejar el espesor en pulgadas mientras el largo y el ancho están en pies. Divide siempre primero el espesor entre 12.',
        'Redondear resultados intermedios. Mantén la precisión completa durante la multiplicación y redondea solo la cifra final.',
        'Mezclar sistemas de unidades en un mismo cálculo: metros con pies o centímetros con pulgadas.',
        'Usar la superficie de planta de toda la huella cuando la losa en realidad son varios rectángulos.',
        'Pedir el volumen geométrico y nada más, o aplicar dos veces el mismo margen: una vez a mano y otra dentro de la calculadora.',
        'Ignorar pendientes, conos y bordes engrosados. Una fórmula de losa plana subestima cualquier losa que no sea un rectángulo plano.',
        'Comparar una respuesta de un sistema de unidades con la de otro sin convertir antes ambas a la misma unidad.',
      ],
    },
    { type: 'heading', level: 2, id: 'faq', text: 'Preguntas frecuentes' },
    {
      type: 'faq',
      items: [
        {
          question: '¿Cuánto concreto hay en una losa de 10 ft × 10 ft con 4 pulgadas?',
          answer:
            '33,33 pies cúbicos, equivalentes a 1,23 yardas cúbicas, antes de cualquier margen de pedido. Multiplica por 1,10 para un margen del 10 % y la cifra pasa a 1,36 yardas cúbicas.',
        },
        {
          question: '¿Cuántas bolsas de 80 lb necesita esa losa?',
          answer:
            'Una bolsa de 80 lb rinde unos 0,60 pies cúbicos, así que 33,33 ÷ 0,60 = 55,6, que redondea a 56 bolsas. Equivalente: una yarda cúbica necesita unas 45 bolsas de 80 libras.',
        },
        {
          question: '¿Cuál es la fórmula en unidades métricas?',
          answer:
            'V (m³) = largo (m) × ancho (m) × espesor (m). Si el espesor está en milímetros, divídelo antes entre 1000, o entre 100 si está en centímetros: la misma convención que usa la calculadora.',
        },
        {
          question: '¿Qué espesor debería tener una losa de concreto?',
          answer:
            'El espesor lo fija el plano y el uso previsto de la losa, y este artículo deliberadamente no prescribe uno. Introduce el que indique la especificación; la fórmula de volumen solo necesita que el dato sea consistente con las demás unidades.',
        },
        {
          question: '¿Debo pedir exactamente el volumen calculado?',
          answer:
            'No. La cifra calculada es el volumen geométrico de una caja ideal. Los vaciados reales pierden volumen por variaciones del subsuelo, deformación de la cimbra y manejo, así que añade un margen que hayas elegido para tus condiciones y comprueba si el proveedor aplica un mínimo por carga corta.',
        },
      ],
    },
    { type: 'heading', level: 2, id: 'calculator-cta', text: 'Haz los cálculos en la calculadora' },
    {
      type: 'calculator-cta',
      view: 'concrete-slab-calculator',
      title: 'Calculadora de losas de concreto',
      body: 'Introduce largo, ancho, espesor y un margen para ver el volumen base, las yardas cúbicas, los pies cúbicos, el conteo de bolsas y una losa 3D interactiva, en unidades imperiales o métricas.',
    },
  ],
};

const concreteVolumePt: ArticleTranslation = {
  imageAlt: 'Laje de concreto recém-concretada sendo nivelada em um canteiro de obras preparado',
  ogImageAlt: 'Laje de concreto recém-concretada sendo nivelada em um canteiro de obras preparado',
  title: 'Como calcular o volume de concreto para uma laje',
  description:
    'Aprenda a fórmula de volume da laje de concreto, resolva exemplos imperiais e métricos, converta pés cúbicos em jardas cúbicas e escolha uma margem de pedido.',
  excerpt:
    'A fórmula de volume da laje, dois exemplos resolvidos em unidades imperiais e métricas, conversões de unidade e como transformar um volume geométrico em uma quantidade de pedido sensata.',
  blocks: [
    {
      type: 'heading',
      level: 2,
      id: 'when-you-need-the-volume',
      text: 'Quando e por que calcular o volume da laje',
    },
    {
      type: 'paragraph',
      text: 'O concreto é comprado por volume: jardas cúbicas em projetos imperiais e metros cúbicos nos métricos. Esse número é necessário antes da concretagem por três razões práticas. Primeiro, os fornecedores de concreto prontos cotam e despacham por volume, então não é possível fazer um pedido sem ele. Segundo, a mistura em sacos é vendida em apresentações fixas, e os sacos só podem ser contados quando o volume já é conhecido. Terceiro, o número de volume é a única forma de conferir um orçamento contra a laje que realmente existe na obra.',
    },
    {
      type: 'paragraph',
      text: 'O cálculo é pura geometria. Ele multiplica as dimensões de um prisma retangular. Não diz se a laje é espessa o suficiente, se precisa de armadura nem se o subsolo suportará a carga. São questões de projeto que pertencem ao desenho, não a uma fórmula de volume. Este artigo calcula apenas a quantidade, e todo resultado deve ser lido como uma quantidade, não como uma aprovação de engenharia.',
    },
    { type: 'heading', level: 2, id: 'volume-formula', text: 'A fórmula de volume do concreto' },
    {
      type: 'paragraph',
      text: 'Uma laje retangular é uma caixa. O volume é comprimento vezes largura vezes espessura:',
    },
    { type: 'formula', expression: 'V = L × W × T' },
    {
      type: 'paragraph',
      text: 'V é o volume, L o comprimento, W a largura e T a espessura. A única regra que importa é a consistência de unidades: os três dados precisam estar na mesma unidade antes de multiplicar. Misturar unidades é a causa mais comum de erros de pedido, e é sempre um erro de fator 12 no trabalho imperial.',
    },
    {
      type: 'heading',
      level: 2,
      id: 'measuring',
      text: 'Como medir comprimento, largura e espessura',
    },
    {
      type: 'paragraph',
      text: 'Comprimento e largura vêm da área da laje. Meça as dimensões externas, face a face, do retângulo acabado, ou pegue-as do desenho se ele existir. Onde a laje tem recortes, degraus ou curvas, divida em retângulos, calcule cada um separadamente e some os resultados.',
    },
    {
      type: 'list',
      items: [
        'Meça comprimento e largura com fita métrica sobre a área que o concreto realmente ocupará, não sobre a exterior da fôrma.',
        'Confira se os cantos são retos comparando as diagonais; diagonais diferentes significam que a área medida não é o retângulo que você achou.',
        'Pegue a espessura da especificação ou do desenho em vez de estimar, e confira contra a profundidade das tábuas na obra.',
        'Onde a espessura varia, calcule cada faixa de espessura separadamente e some os volumes.',
      ],
    },
    {
      type: 'callout',
      tone: 'note',
      title: 'Use a espessura especificada',
      body: 'Meça a profundidade da fôrma para pegar erros, mas calcule com a espessura que o desenho exige. Medir um subsolo irregular no ponto mais fundo e usar esse único número em todo lugar superestimará a concretagem.',
    },
    {
      type: 'figure',
      src: SUBGRADE_FIGURE.src,
      alt: 'Brita espalhada como base ao longo de uma vala de fundação escorada',
      caption: 'Um subsolo preparado: a superfície a partir da qual se mede a espessura da laje',
      width: SUBGRADE_FIGURE.width,
      height: SUBGRADE_FIGURE.height,
    },
    {
      type: 'heading',
      level: 2,
      id: 'unit-conversion',
      text: 'Conversão de unidades: polegadas, pés, milímetros e metros',
    },
    {
      type: 'paragraph',
      text: 'As dimensões imperiais da laje normalmente entram como comprimento e largura em pés, mas espessura em polegadas, porque é assim que os desenhos são anotados. Desenhos métricos não são diferentes: comprimentos em metros e espessura em milímetros. Converta antes de multiplicar.',
    },
    { type: 'formula', expression: 'T (ft) = T (in) ÷ 12' },
    { type: 'formula', expression: 'T (m) = T (mm) ÷ 1000   ·   T (m) = T (cm) ÷ 100' },
    {
      type: 'table',
      headers: ['Quantidade', 'Conversão', 'Exata?'],
      rows: [
        ['1 pé', '12 polegadas', 'Sim'],
        ['1 polegada', '25,4 milímetros', 'Sim'],
        ['1 pé', '0,3048 metros', 'Sim'],
        ['1 pé cúbico', '0,0283168 metros cúbicos', 'Sim'],
        ['1 jarda cúbica', '27 pés cúbicos', 'Sim'],
        ['1 jarda cúbica', '0,764555 metros cúbicos', 'Arredondado'],
        ['1 metro cúbico', '35,3147 pés cúbicos', 'Arredondado'],
        ['1 metro cúbico', '1,30795 jardas cúbicas', 'Arredondado'],
      ],
    },
    {
      type: 'callout',
      tone: 'warning',
      title: 'O erro do fator 12',
      body: 'Multiplicar 10 ft × 10 ft × 4 sem dividir o 4 por 12 dá 400 em vez de 33,33 pés cúbicos: doze vezes demais. Se uma resposta parece implausível contra a laje na sua frente, confira primeiro a unidade da espessura.',
    },
    {
      type: 'heading',
      level: 2,
      id: 'imperial-example',
      text: 'Exemplo resolvido: uma laje de 10 ft × 10 ft com 4 polegadas',
    },
    {
      type: 'paragraph',
      text: 'Pegue uma laje de 10 pés por 10 pés especificada com 4 polegadas de espessura. Converta a espessura, multiplique e depois converta o resultado para a unidade em que o concreto é vendido.',
    },
    {
      type: 'list',
      ordered: true,
      items: [
        'T (ft) = 4 ÷ 12 = 0,33333 ft',
        'V = 10 × 10 × 0,33333 = 33,333 ft³',
        'V (yd³) = 33,333 ÷ 27 = 1,2346 yd³',
        'Arredondado para informar: 33,33 ft³ ≈ 1,23 yd³',
      ],
    },
    {
      type: 'paragraph',
      text: 'Esses 1,23 jardas cúbicas são o volume geométrico exato da caixa. É a resposta correta para «quanto espaço esta laje ocupa», e ainda não é o número que se entrega a um fornecedor. A seção 8 trata da diferença.',
    },
    {
      type: 'heading',
      level: 2,
      id: 'metric-example',
      text: 'Exemplo resolvido em unidades métricas',
    },
    {
      type: 'paragraph',
      text: 'Agora o mesmo trabalho desenhado em unidades métricas: uma laje de 3,05 m por 3,05 m especificada com 100 mm de espessura. Converta primeiro a espessura para metros e depois multiplique.',
    },
    {
      type: 'list',
      ordered: true,
      items: [
        'T (m) = 100 ÷ 1000 = 0,100 m',
        'V = 3,05 × 3,05 × 0,100 = 0,93025 m³',
        'Arredondado para informar: 0,930 m³',
      ],
    },
    {
      type: 'paragraph',
      text: 'Os dois exemplos são próximos, mas deliberadamente não idênticos: 3,05 m equivale a 10,007 ft e 100 mm a 3,937 in, então a laje métrica é um pouco menor. Para deixar o mesmo trabalho exatamente equivalente, 3,048 m × 3,048 m × 0,1016 m = 0,94389 m³, que volta a 33,333 ft³: a resposta imperial, dígito por dígito. Se os dois sistemas de unidades discordarem além disso, algum deles tem erro de conversão.',
    },
    {
      type: 'heading',
      level: 2,
      id: 'unit-conversions',
      text: 'Convertendo pés cúbicos, jardas cúbicas e metros cúbicos',
    },
    {
      type: 'paragraph',
      text: 'Depois que a geometria está pronta, a conversão de volume tem um passo só. Concreto pronto nos Estados Unidos é despachado em jardas cúbicas, a mistura em sacos é cotada em pés cúbicos e projetos métricos são abastecidos em metros cúbicos.',
    },
    {
      type: 'list',
      items: [
        'De pés cúbicos para jardas cúbicas: divida por 27.',
        'De jardas cúbicas para pés cúbicos: multiplique por 27.',
        'De pés cúbicos para metros cúbicos: multiplique por 0,0283168.',
        'De metros cúbicos para pés cúbicos: multiplique por 35,3147.',
        'De metros cúbicos para jardas cúbicas: multiplique por 1,30795, ou divida por 0,764555.',
      ],
    },
    {
      type: 'paragraph',
      text: 'No exemplo imperial, 33,333 ft³ ÷ 27 = 1,2346 yd³, e 1,2346 yd³ × 0,764555 = 0,94389 m³. Mistura em sacos é outra conversão: um saco de 80 lb rende cerca de 0,60 ft³ de concreto úmido, então 33,333 ÷ 0,60 = 55,6, que arredonda para 56 sacos. O mesmo número equivale a umas 45 sacos de 80 libras por jarda cúbica, já que uma jarda cúbica tem 27 ft³.',
    },
    {
      type: 'heading',
      level: 2,
      id: 'ordering-allowance',
      text: 'Margem de pedido: o volume não é a quantidade a pedir',
    },
    {
      type: 'paragraph',
      text: 'O número produzido por V = L × W × T é o volume geométrico de um retângulo ideal. Uma concretagem real nunca é ideal, e a distância entre as duas é o que uma margem de pedido cobre. Quão grande ela é depende do canteiro, e por isso não existe uma porcentagem única correta para todo serviço.',
    },
    {
      type: 'list',
      items: [
        'Subsolo cortado baixo ou excavado a mais, de modo que o concreto preencha mais profundidade do que o desenho mostra.',
        'Fôrma que cede, abomba ou sai de nível sob a pressão hidrostática da concretagem.',
        'Base que não está plana, com baixas que consomem volume extra.',
        'Derramamentos, perda pela calha e perda da bomba antes da concretagem.',
        'Sobras do acabamento, do desempeno e do trabalho ao redor de furos e bordas.',
        'Mínimos do fornecedor: uma laje pequena pode ser arredondada para cima porque cargas curtas têm taxa mínima.',
      ],
    },
    {
      type: 'callout',
      tone: 'note',
      title: 'Escolha a margem deliberadamente',
      body: 'Escolha uma margem a partir das condições do seu canteiro e anote por que a escolheu. A Calculadora de Laje de Concreto do MixTally tem um controle de margem de 0 a 20% e mostra o volume base, o volume adicionado e o pedido final lado a lado, de modo que a cifra geométrica e a cifra pedida nunca se confundam.',
    },
    {
      type: 'paragraph',
      text: 'Dois erros ficam em extremos opostos dessa decisão. Pedir exatamente o volume geométrico arrisca um faltante no meio da concretagem, onde uma segunda descarga significa uma junta fria. Pedir muito além do que o canteiro precisa desperdiça orçamento e deixa material para descartar. A margem correta é a que você consegue justificar para as condições que tem na frente.',
    },
    {
      type: 'heading',
      level: 2,
      id: 'common-mistakes',
      text: 'Erros de cálculo comuns',
    },
    {
      type: 'list',
      ordered: true,
      items: [
        'Deixar a espessura em polegadas enquanto comprimento e largura estão em pés. Sempre divida a espessura por 12 antes.',
        'Arredondar resultados intermediários. Mantenha a precisão total durante a multiplicação e arredonde apenas o número final.',
        'Misturar sistemas de unidades em um só cálculo — metros com pés ou centímetros com polegadas.',
        'Usar a área de planta da implantação quando a laje é na verdade vários retângulos.',
        'Pedir o volume geométrico e nada mais, ou aplicar a mesma margem duas vezes — uma na mão e outra dentro da calculadora.',
        'Ignorar inclinações, coroamentos e bordas engrossadas. Uma fórmula de laje plana subestima qualquer laje que não seja um retângulo plano.',
        'Comparar uma resposta de um sistema de unidades com a de outro sem antes converter as duas para a mesma unidade.',
      ],
    },
    { type: 'heading', level: 2, id: 'faq', text: 'Perguntas frequentes' },
    {
      type: 'faq',
      items: [
        {
          question: 'Quanto de concreto tem numa laje de 10 ft × 10 ft com 4 polegadas?',
          answer:
            '33,33 pés cúbicos, que são 1,23 jardas cúbicas, antes de qualquer margem de pedido. Multiplique por 1,10 para uma margem de 10% e o número vira 1,36 jardas cúbicas.',
        },
        {
          question: 'Quantos sacos de 80 lb essa laje precisa?',
          answer:
            'Um saco de 80 lb rende cerca de 0,60 pés cúbicos, então 33,33 ÷ 0,60 = 55,6, que arredonda para 56 sacos. De forma equivalente, uma jarda cúbica precisa de umas 45 sacos de 80 libras.',
        },
        {
          question: 'Qual é a fórmula em unidades métricas?',
          answer:
            'V (m³) = comprimento (m) × largura (m) × espessura (m). Se a espessura estiver em milímetros, divida antes por 1000, ou por 100 se estiver em centímetros — a mesma convenção que a calculadora usa.',
        },
        {
          question: 'Qual deve ser a espessura de uma laje de concreto?',
          answer:
            'A espessura é definida pelo desenho e pelo uso pretendido da laje, e este artigo deliberadamente não prescreve uma. Informe o que a especificação pedir; a fórmula de volume só precisa que o número seja consistente com as suas outras unidades.',
        },
        {
          question: 'Devo pedir exatamente o volume calculado?',
          answer:
            'Não. O número calculado é o volume geométrico de uma caixa ideal. Concretagens reais perdem volume por variação de subsolo, deformação da fôrma e manuseio, então acrescente uma margem que você escolheu para as suas condições e confira se o fornecedor aplica um mínimo por carga curta.',
        },
      ],
    },
    { type: 'heading', level: 2, id: 'calculator-cta', text: 'Faça as contas na calculadora' },
    {
      type: 'calculator-cta',
      view: 'concrete-slab-calculator',
      title: 'Calculadora de Laje de Concreto',
      body: 'Informe comprimento, largura, espessura e uma margem para ver o volume base, jardas cúbicas, pés cúbicos, contagem de sacos e uma laje 3D interativa, em unidades imperiais ou métricas.',
    },
  ],
};

const concreteVolumeFr: ArticleTranslation = {
  imageAlt: 'Dalle en béton fraîchement coulée en cours de nivellement sur un chantier préparé',
  ogImageAlt: 'Dalle en béton fraîchement coulée en cours de nivellement sur un chantier préparé',
  title: 'Comment calculer le volume de béton d’une dalle',
  description:
    'Apprenez la formule de volume d’une dalle, travaillez des exemples impériaux et métriques, convertissez les pieds cubes en yards cubes et choisissez une marge.',
  excerpt:
    'La formule de volume de la dalle, deux exemples résolus en unités impériales et métriques, conversions d’unités et la façon de transformer un volume géométrique en une quantité de commande raisonnable.',
  blocks: [
    {
      type: 'heading',
      level: 2,
      id: 'when-you-need-the-volume',
      text: 'Quand et pourquoi calculer le volume de la dalle',
    },
    {
      type: 'paragraph',
      text: 'Le béton s’achète au volume : en yards cubes pour les chantiers impériaux et en mètres cubes pour les chantiers métriques. Ce chiffre est nécessaire avant la coulée pour trois raisons pratiques. D’abord, les fournisseurs de béton prêt à l’emploi cotent et livrent au volume, donc aucune commande ne peut passer sans lui. Ensuite, les mélanges en sacs se vendent en formats fixes, et les sacs ne se comptent qu’une fois le volume connu. Enfin, le chiffre de volume est la seule façon de confronter un devis à la dalle qui existe réellement sur le chantier.',
    },
    {
      type: 'paragraph',
      text: 'Le calcul est de la pure géométrie. Il multiplie les dimensions d’un prisme rectangle. Il ne dit pas si la dalle est assez épaisse, si elle a besoin d’armature ni si le sol porteur soutiendra la charge. Ce sont des questions de projet qui relèvent du plan, pas d’une formule de volume. Cet article calcule uniquement la quantité, et chaque résultat doit se lire comme une quantité, non comme une validation technique.',
    },
    { type: 'heading', level: 2, id: 'volume-formula', text: 'La formule de volume du béton' },
    {
      type: 'paragraph',
      text: 'Une dalle rectangulaire est une boîte. Le volume vaut longueur multipliée par largeur multipliée par épaisseur :',
    },
    { type: 'formula', expression: 'V = L × W × T' },
    {
      type: 'paragraph',
      text: 'V est le volume, L la longueur, W la largeur et T l’épaisseur. La seule règle qui compte est la cohérence des unités : les trois données doivent être exprimées dans la même unité avant la multiplication. Mélanger les unités est la cause la plus fréquente d’erreurs de commande, et c’est toujours une erreur de facteur 12 dans le travail impérial.',
    },
    {
      type: 'heading',
      level: 2,
      id: 'measuring',
      text: 'Comment mesurer longueur, largeur et épaisseur',
    },
    {
      type: 'paragraph',
      text: 'La longueur et la largeur proviennent de la surface de la dalle. Mesurez les dimensions extérieures, de face à face, du rectangle fini, ou reprenez-les sur le plan s’il en existe un. Lorsque la dalle comporte des découpes, des marches ou des courbes, divisez-la en rectangles, calculez chacun séparément puis additionnez les résultats.',
    },
    {
      type: 'list',
      items: [
        'Mesurez la longueur et la largeur au mètre ruban sur la surface que le béton occupera réellement, et non sur l’extérieur des banches.',
        'Vérifiez que les angles sont droits en comparant les diagonales ; des diagonales inégales signifient que la surface mesurée n’est pas le rectangle que vous croyiez.',
        'Reprenez l’épaisseur dans le cahier des charges ou sur le plan plutôt que de l’estimer, et confrontez-la à la profondeur des banches sur le chantier.',
        'Là où l’épaisseur variez, calculez chaque zone séparément puis additionnez les volumes.',
      ],
    },
    {
      type: 'callout',
      tone: 'note',
      title: 'Utilisez l’épaisseur spécifiée',
      body: 'Mesurez la profondeur des banches pour repérer les erreurs, mais calculez avec l’épaisseur indiquée sur le plan. Mesurer un sol irrégulier à son point le plus bas et appliquer ce seul chiffre partout surestimera la coulée.',
    },
    {
      type: 'figure',
      src: SUBGRADE_FIGURE.src,
      alt: 'Pierre concassée répartie en forme de base le long d’une tranchée de fondation étayée',
      caption: 'Une fondation préparée : la surface à partir de laquelle l’épaisseur de la dalle se mesure',
      width: SUBGRADE_FIGURE.width,
      height: SUBGRADE_FIGURE.height,
    },
    {
      type: 'heading',
      level: 2,
      id: 'unit-conversion',
      text: 'Conversion des unités : pouces, pieds, millimètres et mètres',
    },
    {
      type: 'paragraph',
      text: 'Les dimensions impériales d’une dalle sont en général saisies en pieds pour la longueur et la largeur, mais en pouces pour l’épaisseur, car c’est ainsi que les plans sont annotés. Les plans métriques ne sont pas différents : longueurs en mètres, épaisseur en millimètres. Convertissez avant de multiplier.',
    },
    { type: 'formula', expression: 'T (ft) = T (in) ÷ 12' },
    { type: 'formula', expression: 'T (m) = T (mm) ÷ 1000   ·   T (m) = T (cm) ÷ 100' },
    {
      type: 'table',
      headers: ['Quantité', 'Conversion', 'Exact ?'],
      rows: [
        ['1 pied', '12 pouces', 'Oui'],
        ['1 pouce', '25,4 millimètres', 'Oui'],
        ['1 pied', '0,3048 mètre', 'Oui'],
        ['1 pied cube', '0,0283168 mètre cube', 'Oui'],
        ['1 yard cube', '27 pieds cubes', 'Oui'],
        ['1 yard cube', '0,764555 mètre cube', 'Arrondi'],
        ['1 mètre cube', '35,3147 pieds cubes', 'Arrondi'],
        ['1 mètre cube', '1,30795 yards cubes', 'Arrondi'],
      ],
    },
    {
      type: 'callout',
      tone: 'warning',
      title: 'L’erreur du facteur 12',
      body: 'Multiplier 10 ft × 10 ft × 4 sans diviser le 4 par 12 donne 400 au lieu de 33,33 pieds cubes — douze fois trop. Si une réponse semble irréaliste face à la dalle devant vous, vérifiez d’abord l’unité de l’épaisseur.',
    },
    {
      type: 'heading',
      level: 2,
      id: 'imperial-example',
      text: 'Exemple résolu : une dalle de 10 ft × 10 ft à 4 pouces',
    },
    {
      type: 'paragraph',
      text: 'Prenez une dalle de 10 pieds sur 10 pieds spécifiée à 4 pouces d’épaisseur. Convertissez l’épaisseur, multipliez, puis convertissez le résultat dans l’unité dans laquelle le béton se vend.',
    },
    {
      type: 'list',
      ordered: true,
      items: [
        'T (ft) = 4 ÷ 12 = 0,33333 ft',
        'V = 10 × 10 × 0,33333 = 33,333 ft³',
        'V (yd³) = 33,333 ÷ 27 = 1,2346 yd³',
        'Arrondi pour le rapport : 33,33 ft³ ≈ 1,23 yd³',
      ],
    },
    {
      type: 'paragraph',
      text: 'Ces 1,23 yards cubes sont le volume géométrique exact de la boîte. C’est la bonne réponse à « combien d’espace cette dalle occupe-t-elle », et ce n’est pas encore le chiffre à remettre à un fournisseur. La section 8 traite de l’écart.',
    },
    {
      type: 'heading',
      level: 2,
      id: 'metric-example',
      text: 'Exemple résolu en unités métriques',
    },
    {
      type: 'paragraph',
      text: 'Le même travail dessiné en unités métriques : une dalle de 3,05 m sur 3,05 m spécifiée à 100 mm d’épaisseur. Convertissez d’abord l’épaisseur en mètres, puis multipliez.',
    },
    {
      type: 'list',
      ordered: true,
      items: [
        'T (m) = 100 ÷ 1000 = 0,100 m',
        'V = 3,05 × 3,05 × 0,100 = 0,93025 m³',
        'Arrondi pour le rapport : 0,930 m³',
      ],
    },
    {
      type: 'paragraph',
      text: 'Les deux exemples sont proches mais volontairement pas identiques : 3,05 m vaut 10,007 ft et 100 mm valent 3,937 in, la dalle métrique est donc légèrement plus petite. Pour rendre le travail exactement équivalent, 3,048 m × 3,048 m × 0,1016 m = 0,94389 m³, qui revient à 33,333 ft³ — la réponse impériale, chiffre pour chiffre. Si vos deux systèmes d’unités divergent au-delà de cela, l’un des deux contient une erreur de conversion.',
    },
    {
      type: 'heading',
      level: 2,
      id: 'unit-conversions',
      text: 'Convertir pieds cubes, yards cubes et mètres cubes',
    },
    {
      type: 'paragraph',
      text: 'Une fois la géométrie résolue, la conversion de volume ne comporte qu’une étape. Le béton prêt à l’emploi est expédié en yards cubes aux États-Unis, le mélange en sacs se compte en pieds cubes, et les chantiers métriques se fournissent en mètres cubes.',
    },
    {
      type: 'list',
      items: [
        'Des pieds cubes aux yards cubes : divisez par 27.',
        'Des yards cubes aux pieds cubes : multipliez par 27.',
        'Des pieds cubes aux mètres cubes : multipliez par 0,0283168.',
        'Des mètres cubes aux pieds cubes : multipliez par 35,3147.',
        'Des mètres cubes aux yards cubes : multipliez par 1,30795, ou divisez par 0,764555.',
      ],
    },
    {
      type: 'paragraph',
      text: 'Pour l’exemple impérial, 33,333 ft³ ÷ 27 = 1,2346 yd³, puis 1,2346 yd³ × 0,764555 = 0,94389 m³. Le mélange en sacs obéit à une autre conversion : un sac de 80 lb produit environ 0,60 ft³ de béton frais, donc 33,333 ÷ 0,60 = 55,6, soit 56 sacs arrondis. Le même chiffre donne environ 45 sacs de 80 livres par yard cube, un yard cube faisant 27 ft³.',
    },
    {
      type: 'heading',
      level: 2,
      id: 'ordering-allowance',
      text: 'Marge de commande : le volume n’est pas la quantité à commander',
    },
    {
      type: 'paragraph',
      text: 'Le nombre produit par V = L × W × T est le volume géométrique d’un rectangle idéal. Une coulée réelle ne l’est jamais, et l’écart entre les deux est ce que couvre une marge de commande. Son ampleur dépend du chantier, ce qui explique qu’aucun pourcentage unique ne convienne à tous les travaux.',
    },
    {
      type: 'list',
      items: [
        'Un sol coupé trop bas ou excavé en excès, si bien que le béton remplit plus de profondeur que le plan ne le montre.',
        'Des banches qui se déforment, gondolent ou sortent d’aplomb sous la pression hydrostatique de la coulée.',
        'Une base irrégulière, avec des creux qui consomment du volume supplémentaire.',
        'Les déversements, les pertes par gouttière et l’amorçage de la pompe avant la coulée.',
        'Les chutes de finition, de régalage et du travail autour des pénétrations et des bords.',
        'Les minimums fournisseur : une petite dalle peut être arrondie à la hausse, une livraison courte supportant des frais minimums.',
      ],
    },
    {
      type: 'callout',
      tone: 'note',
      title: 'Choisissez la marge délibérément',
      body: 'Sélectionnez une marge adaptée à votre chantier et notez pourquoi vous l’avez choisie. La calculatrice de dalle en béton de MixTally propose un curseur de marge de 0 à 20 % et affiche le volume de base, le volume ajouté et la commande finale côte à côte, afin que le chiffre géométrique et le chiffre commandé ne soient jamais confondus.',
    },
    {
      type: 'paragraph',
      text: 'Deux erreurs se situent aux extrémités opposées de cette décision. Commander exactement le volume géométrique risque un manquant au milieu de la coulée, où une seconde livraison signifie un joint de reprise. Commander bien au-delà des besoins du chantier gaspille le budget et laisse du matériau à évacuer. La bonne marge est celle que vous pouvez justifier pour les conditions qui se trouvent devant vous.',
    },
    {
      type: 'heading',
      level: 2,
      id: 'common-mistakes',
      text: 'Erreurs de calcul courantes',
    },
    {
      type: 'list',
      ordered: true,
      items: [
        'Laisser l’épaisseur en pouces alors que longueur et largeur sont en pieds. Divisez toujours l’épaisseur par 12 au préalable.',
        'Arrondir les résultats intermédiaires. Conservez la précision pendant toute la multiplication et n’arrondissez que le chiffre final.',
        'Mélanger les systèmes d’unités dans un même calcul — mètres avec pieds ou centimètres avec pouces.',
        'Utiliser la surface de plan de l’ensemble du terrain alors que la dalle est en réalité plusieurs rectangles.',
        'Commander le volume géométrique et rien d’autre, ou appliquer deux fois la même marge — une à la main et une dans la calculatrice.',
        'Ignorer les pentes, les bombements et les bordures épaissies. Une formule de dalle plane sous-estime toute dalle qui n’est pas un rectangle plan.',
        'Comparer une réponse d’un système d’unités à celle d’un autre sans avoir converti les deux vers la même unité.',
      ],
    },
    { type: 'heading', level: 2, id: 'faq', text: 'Questions fréquentes' },
    {
      type: 'faq',
      items: [
        {
          question: 'Combien de béton y a-t-il dans une dalle de 10 ft × 10 ft à 4 pouces ?',
          answer:
            '33,33 pieds cubes, soit 1,23 yards cubes, avant toute marge de commande. Multipliez par 1,10 pour une marge de 10 % et le chiffre devient 1,36 yards cubes.',
        },
        {
          question: 'Combien de sacs de 80 lb cette dalle demande-t-elle ?',
          answer:
            'Un sac de 80 lb produit environ 0,60 pied cube, donc 33,33 ÷ 0,60 = 55,6, soit 56 sacs arrondis. Autrement dit, un yard cube demande environ 45 sacs de 80 livres.',
        },
        {
          question: 'Quelle est la formule en unités métriques ?',
          answer:
            'V (m³) = longueur (m) × largeur (m) × épaisseur (m). Si l’épaisseur est donnée en millimètres, divisez-la d’abord par 1000, ou par 100 si elle est en centimètres — la même convention que la calculatrice.',
        },
        {
          question: 'Quelle épaisseur doit avoir une dalle en béton ?',
          answer:
            'L’épaisseur est fixée par le plan et l’usage prévu de la dalle, et cet article ne prescrit volontairement aucune valeur. Saisissez celle qu’exige le cahier des charges ; la formule de volume a seulement besoin d’un nombre cohérent avec vos autres unités.',
        },
        {
          question: 'Dois-je commander exactement le volume calculé ?',
          answer:
            'Non. Le chiffre calculé est le volume géométrique d’une boîte idéale. Les coulées réelles perdent du volume à cause des variations de sol, de la déformation des banches et de la manutention ; ajoutez donc une marge choisie pour votre chantier et vérifiez si le fournisseur applique un minimum de livraison.',
        },
      ],
    },
    { type: 'heading', level: 2, id: 'calculator-cta', text: 'Faites les calculs dans la calculatrice' },
    {
      type: 'calculator-cta',
      view: 'concrete-slab-calculator',
      title: 'Calculatrice de dalle en béton',
      body: 'Saisissez longueur, largeur, épaisseur et une marge pour voir le volume de base, les yards cubes, les pieds cubes, le décompte des sacs et une dalle 3D interactive, en unités impériales ou métriques.',
    },
  ],
};

const concreteVolumeDe: ArticleTranslation = {
  imageAlt: 'Frisch gegossene Betonplatte, die auf einer vorbereiteten Baustelle nivelliert wird',
  ogImageAlt: 'Frisch gegossene Betonplatte, die auf einer vorbereiteten Baustelle nivelliert wird',
  title: 'Betonvolumen für eine Platte berechnen',
  description:
    'Lernen Sie die Formel für das Plattenvolumen, rechnen Sie imperial und metrisch, wandeln Sie Kubikfuß in Kubikyard um und wählen Sie einen Zuschlag.',
  excerpt:
    'Die Formel für das Plattenvolumen, zwei durchgerechnete Beispiele in imperialen und metrischen Einheiten, Einheitenumrechnungen und wie aus einem geometrischen Volumen eine sinnvolle Bestellmenge wird.',
  blocks: [
    {
      type: 'heading',
      level: 2,
      id: 'when-you-need-the-volume',
      text: 'Wann und warum man das Plattenvolumen berechnet',
    },
    {
      type: 'paragraph',
      text: 'Beton wird nach Volumen gekauft: Kubikyard in imperialen Projekten, Kubikmeter in metrischen. Diese Zahl braucht man vor dem Guss aus drei praktischen Gründen. Erstens kalkulieren und liefern Mischanlagen-Betreiber nach Volumen, ohne diese Zahl ist keine Bestellung möglich. Zweitens wird Sackware in festen Sackgrößen verkauft, und die Säcke lassen sich erst zählen, wenn das Volumen bekannt ist. Drittens ist die Volumenzahl die einzige Möglichkeit, eine Mengenaufstellung gegen die Platte zu prüfen, die man auf der Baustelle tatsächlich sieht.',
    },
    {
      type: 'paragraph',
      text: 'Die Rechnung ist reine Geometrie. Sie multipliziert die Abmessungen eines rechtwinkligen Quaders. Sie sagt nicht, ob die Platte dick genug ist, ob Bewehrung nötig ist oder ob der Untergrund die Last trägt. Das sind Planungsfragen, die auf die Zeichnung und nicht in eine Volumenformel gehören. Dieser Artikel berechnet ausschließlich die Menge, und jedes Ergebnis ist als Menge zu lesen, nicht als ingenieurtechnische Freigabe.',
    },
    { type: 'heading', level: 2, id: 'volume-formula', text: 'Die Betonvolumen-Formel' },
    {
      type: 'paragraph',
      text: 'Eine rechteckige Platte ist ein Kasten. Das Volumen ist Länge mal Breite mal Dicke:',
    },
    { type: 'formula', expression: 'V = L × W × T' },
    {
      type: 'paragraph',
      text: 'V ist das Volumen, L die Länge, W die Breite und T die Dicke. Die einzige Regel, die zählt, ist die Einheitenkonsistenz: Alle drei Werte müssen vor der Multiplikation in derselben Einheit stehen. Gemischte Einheiten sind die häufigste Ursache für Bestellfehler und immer ein Faktor-12-Fehler in der imperialen Arbeit.',
    },
    {
      type: 'heading',
      level: 2,
      id: 'measuring',
      text: 'Wie man Länge, Breite und Dicke misst',
    },
    {
      type: 'paragraph',
      text: 'Länge und Breite stammen aus der Fläche der Platte. Messen Sie die äußeren Maße von Flanke zu Flanke des fertigen Rechtecks, oder entnehmen Sie sie der Zeichnung, falls es eine gibt. Wo die Platte Aussparungen, Stufen oder Kurven hat, teilen Sie sie in Rechtecke, rechnen Sie jedes einzeln und addieren Sie die Ergebnisse.',
    },
    {
      type: 'list',
      items: [
        'Messen Sie Länge und Breite mit dem Maßband über die Fläche, die der Beton tatsächlich einnimmt, und nicht über die Außenkante der Schalung.',
        'Prüfen Sie die rechten Winkel, indem Sie die Diagonalen vergleichen; ungleiche Diagonalen bedeuten, dass die gemessene Fläche nicht das Rechteck ist, das Sie vermuteten.',
        'Nehmen Sie die Dicke aus Spezifikation oder Zeichnung statt aus einer Schätzung und gleichen Sie sie mit der Schalungstiefe auf der Baustelle ab.',
        'Wo die Dicke variiert, rechnen Sie jede Dickenzone einzeln und addieren Sie die Volumina.',
      ],
    },
    {
      type: 'callout',
      tone: 'note',
      title: 'Verwenden Sie die spezifierte Dicke',
      body: 'Messen Sie die Schalungstiefe, um Fehler zu finden, rechnen Sie aber mit der Dicke, die die Zeichnung vorsieht. Wer einen unebenen Untergrund an seiner tiefsten Stelle misst und diese eine Zahl überall verwendet, überschätzt den Guss.',
    },
    {
      type: 'figure',
      src: SUBGRADE_FIGURE.src,
      alt: 'Schotter als Unterbau entlang einer verbauten Fundamentgrube verteilt',
      caption: 'Ein vorbereiteter Untergrund — die Oberfläche, von der aus die Plattendicke gemessen wird',
      width: SUBGRADE_FIGURE.width,
      height: SUBGRADE_FIGURE.height,
    },
    {
      type: 'heading',
      level: 2,
      id: 'unit-conversion',
      text: 'Einheitenumrechnung: Zoll, Fuß, Millimeter und Meter',
    },
    {
      type: 'paragraph',
      text: 'Imperale Plattenabmessungen werden meist als Länge und Breite in Fuß, aber als Dicke in Zoll eingegeben, so wie Zeichnungen beschriftet sind. Metrische Zeichnungen sind nicht anders: Längen in Meter, Dicke in Millimeter. Rechnen Sie vor dem Multiplizieren um.',
    },
    { type: 'formula', expression: 'T (ft) = T (in) ÷ 12' },
    { type: 'formula', expression: 'T (m) = T (mm) ÷ 1000   ·   T (m) = T (cm) ÷ 100' },
    {
      type: 'table',
      headers: ['Größe', 'Umrechnung', 'Exakt?'],
      rows: [
        ['1 Fuß', '12 Zoll', 'Ja'],
        ['1 Zoll', '25,4 Millimeter', 'Ja'],
        ['1 Fuß', '0,3048 Meter', 'Ja'],
        ['1 Kubikfuß', '0,0283168 Kubikmeter', 'Ja'],
        ['1 Kubikyard', '27 Kubikfuß', 'Ja'],
        ['1 Kubikyard', '0,764555 Kubikmeter', 'Gerundet'],
        ['1 Kubikmeter', '35,3147 Kubikfuß', 'Gerundet'],
        ['1 Kubikmeter', '1,30795 Kubikyard', 'Gerundet'],
      ],
    },
    {
      type: 'callout',
      tone: 'warning',
      title: 'Der Faktor-12-Fehler',
      body: 'Wer 10 ft × 10 ft × 4 multipliziert, ohne die 4 durch 12 zu teilen, erhält 400 statt 33,33 Kubikfuß — zwölfmal zu viel. Wenn ein Ergebnis im Vergleich zur Platte vor Ihnen unplausibel aussieht, prüfen Sie zuerst die Einheit der Dicke.',
    },
    {
      type: 'heading',
      level: 2,
      id: 'imperial-example',
      text: 'Durchgerechnetes Beispiel: eine 10 ft × 10 ft Platte bei 4 Zoll',
    },
    {
      type: 'paragraph',
      text: 'Nehmen Sie eine 10 mal 10 Fuß große Platte mit 4 Zoll Dicke. Rechnen Sie die Dicke um, multiplizieren Sie anschließend und wandeln Sie das Ergebnis in die Einheit um, in der Beton verkauft wird.',
    },
    {
      type: 'list',
      ordered: true,
      items: [
        'T (ft) = 4 ÷ 12 = 0,33333 ft',
        'V = 10 × 10 × 0,33333 = 33,333 ft³',
        'V (yd³) = 33,333 ÷ 27 = 1,2346 yd³',
        'Für die Angabe gerundet: 33,33 ft³ ≈ 1,23 yd³',
      ],
    },
    {
      type: 'paragraph',
      text: 'Diese 1,23 Kubikyard sind das exakte geometrische Volumen des Kastens. Das ist die richtige Antwort auf „Wie viel Platz nimmt diese Platte ein“, und es ist noch nicht die Zahl, die man einem Lieferanten übergibt. Abschnitt 8 behandelt den Unterschied.',
    },
    {
      type: 'heading',
      level: 2,
      id: 'metric-example',
      text: 'Durchgerechnetes metrisches Beispiel',
    },
    {
      type: 'paragraph',
      text: 'Derselbe Auftrag in metrischen Einheiten: eine 3,05 m breite und 3,05 m lange Platte mit 100 mm Dicke. Rechnen Sie zuerst die Dicke in Meter um und multiplizieren Sie dann.',
    },
    {
      type: 'list',
      ordered: true,
      items: [
        'T (m) = 100 ÷ 1000 = 0,100 m',
        'V = 3,05 × 3,05 × 0,100 = 0,93025 m³',
        'Für die Angabe gerundet: 0,930 m³',
      ],
    },
    {
      type: 'paragraph',
      text: 'Die beiden Beispiele sind ähnlich, aber bewusst nicht identisch: 3,05 m entsprechen 10,007 ft und 100 mm entsprechen 3,937 in, die metrische Platte ist also etwas kleiner. Damit derselbe Auftrag exakt gleichwertig wird, ergibt 3,048 m × 3,048 m × 0,1016 m = 0,94389 m³, was zurück auf 33,333 ft³ führt — die imperale Antwort, Ziffer für Ziffer. Wenn Ihre beiden Einheitensysteme darüber hinaus auseinandergehen, steckt in einem der beiden ein Umrechnungsfehler.',
    },
    {
      type: 'heading',
      level: 2,
      id: 'unit-conversions',
      text: 'Kubikfuß, Kubikyard und Kubikmeter umrechnen',
    },
    {
      type: 'paragraph',
      text: 'Ist die Geometrie gelöst, ist die Volumenumrechnung nur ein Schritt. Mischanlagen-Beton wird in den USA in Kubikyard geliefert, Sackware wird in Kubikfuß angeboten, und metrische Bauprojekte werden in Kubikmeter beliefert.',
    },
    {
      type: 'list',
      items: [
        'Von Kubikfuß zu Kubikyard: durch 27 teilen.',
        'Von Kubikyard zu Kubikfuß: mit 27 multiplizieren.',
        'Von Kubikfuß zu Kubikmeter: mit 0,0283168 multiplizieren.',
        'Von Kubikmeter zu Kubikfuß: mit 35,3147 multiplizieren.',
        'Von Kubikmeter zu Kubikyard: mit 1,30795 multiplizieren oder durch 0,764555 teilen.',
      ],
    },
    {
      type: 'paragraph',
      text: 'Für das imperale Beispiel gilt 33,333 ft³ ÷ 27 = 1,2346 yd³ und 1,2346 yd³ × 0,764555 = 0,94389 m³. Sackware ist eine eigene Rechnung: Ein 80-lb-Sack liefert etwa 0,60 ft³ frischen Beton, also 33,333 ÷ 0,60 = 55,6, aufgerundet 56 Säcke. Derselbe Wert entspricht etwa 45 Säcken zu 80 Pfund pro Kubikyard, weil ein Kubikyard 27 ft³ hat.',
    },
    {
      type: 'heading',
      level: 2,
      id: 'ordering-allowance',
      text: 'Bestellzuschlag: Das Volumen ist nicht die Bestellmenge',
    },
    {
      type: 'paragraph',
      text: 'Die Zahl aus V = L × W × T ist das geometrische Volumen eines idealen Rechtecks. Ein realer Guss ist nie ideal, und die Lücke dazwischen ist es, was ein Bestellzuschlag abdeckt. Wie groß er ist, hängt von der Baustelle ab, weshalb es keinen einzigen Prozentsatz gibt, der für jeden Auftrag richtig wäre.',
    },
    {
      type: 'list',
      items: [
        'Ein zu tief gegrabener oder zu viel ausgescharrter Untergrund, sodass Beton mehr Tiefe füllt als die Zeichnung zeigt.',
        'Schalung, die sich unter dem hydrostatischen Druck des Gusses ausbeult, wölbt oder aus dem Lot gerät.',
        'Ein unebener Untergrund mit Senken, die zusätzliches Volumen aufzehren.',
        'Verschüttungen, Rinnenverluste und der Pumpenansatz, der nie in die Schalung gelangt.',
        'Verluste beim Glätten, Abziehen und Arbeiten um Durchdringungen und Kanten herum.',
        'Lieferantenmindestmengen: Eine kleine Platte wird eventuell aufgerundet, weil Kurzlieferungen einen Mindestzuschlag haben.',
      ],
    },
    {
      type: 'callout',
      tone: 'note',
      title: 'Wählen Sie den Zuschlag bewusst',
      body: 'Wählen Sie einen Zuschlag nach den Bedingungen Ihrer Baustelle und notieren Sie, warum. Der Betonplatten-Rechner von MixTally bietet einen Zuschlagregler von 0 bis 20 % und zeigt Grundvolumen, Zusatzvolumen und Bestellmenge nebeneinander, damit geometrische Zahl und bestellte Zahl nie verwechselt werden.',
    },
    {
      type: 'paragraph',
      text: 'Zwei Fehler stehen an entgegengesetzten Enden dieser Entscheidung. Wer genau das geometrische Volumen bestellt, riskiert einen Mangel mitten im Guss, bei dem eine zweite Lieferung eine Kaltfuge bedeutet. Wer weit über das hinaus bestellt, was die Baustelle braucht, verschenkt Budget und lässt Material zum Entsorgen. Der richtige Zuschlag ist der, den Sie für die Bedingungen vor Ihnen begründen können.',
    },
    {
      type: 'heading',
      level: 2,
      id: 'common-mistakes',
      text: 'Häufige Rechenfehler',
    },
    {
      type: 'list',
      ordered: true,
      items: [
        'Die Dicke in Zoll stehen lassen, während Länge und Breite in Fuß stehen. Teilen Sie die Dicke immer zuerst durch 12.',
        'Zwischenergebnisse runden. Halten Sie die volle Genauigkeit während der Multiplikation bei und runden Sie nur die letzte Zahl.',
        'Einheitensysteme in einer Rechnung mischen — Meter mit Fuß oder Zentimeter mit Zoll.',
        'Die Grundfläche des gesamten Grundrisses verwenden, wenn die Platte in Wahrheit mehrere Rechtecke ist.',
        'Nur das geometrische Volumen bestellen oder zweimal denselben Zuschlag anwenden — einmal von Hand und einmal im Rechner.',
        'Neigungen, Wölbungen und dickere Kanten ignorieren. Eine Formel für eine ebene Platte unterschätzt jede Platte, die kein ebenes Rechteck ist.',
        'Eine Antwort eines Einheitensystems mit der eines anderen vergleichen, ohne beide vorher umzurechnen.',
      ],
    },
    { type: 'heading', level: 2, id: 'faq', text: 'Häufig gestellte Fragen' },
    {
      type: 'faq',
      items: [
        {
          question: 'Wie viel Beton steckt in einer 10 ft × 10 ft Platte bei 4 Zoll?',
          answer:
            '33,33 Kubikfuß, also 1,23 Kubikyard, vor jedem Bestellzuschlag. Multiplizieren Sie mit 1,10 für 10 % Zuschlag, dann werden daraus 1,36 Kubikyard.',
        },
        {
          question: 'Wie viele 80-lb-Säcke braucht diese Platte?',
          answer:
            'Ein 80-lb-Sack liefert etwa 0,60 Kubikfuß, also 33,33 ÷ 0,60 = 55,6, aufgerundet 56 Säcke. Anders ausgedrückt: Ein Kubikyard braucht etwa 45 Säcke zu 80 Pfund.',
        },
        {
          question: 'Wie lautet die Formel in metrischen Einheiten?',
          answer:
            'V (m³) = Länge (m) × Breite (m) × Dicke (m). Ist die Dicke in Millimeter angegeben, teilen Sie vorher durch 1000, bei Zentimetern durch 100 — dieselbe Konvention wie im Rechner.',
        },
        {
          question: 'Wie dick sollte eine Betonplatte sein?',
          answer:
            'Die Dicke legt die Zeichnung und die spätere Nutzung der Platte fest, und dieser Artikel schreibt bewusst keine vor. Geben Sie ein, was die Spezifikation verlangt; die Volumenformel braucht nur einen Wert, der zu Ihren übrigen Einheiten passt.',
        },
        {
          question: 'Soll ich exakt das berechnete Volumen bestellen?',
          answer:
            'Nein. Die berechnete Zahl ist das geometrische Volumen eines idealen Kastens. Reale Güsse verlieren Volumen durch Untergrundschwankungen, Schalungsverformung und Handhabung; addieren Sie daher einen Zuschlag, den Sie für Ihre Bedingungen gewählt haben, und prüfen Sie, ob der Lieferant einen Mindestmengenzuschlag erhebt.',
        },
      ],
    },
    { type: 'heading', level: 2, id: 'calculator-cta', text: 'Rechnen Sie es im Rechner nach' },
    {
      type: 'calculator-cta',
      view: 'concrete-slab-calculator',
      title: 'Betonplatten-Rechner',
      body: 'Geben Sie Länge, Breite, Dicke und einen Zuschlag ein, um Grundvolumen, Kubikyard, Kubikfuß, Sackzahlen und eine interaktive 3D-Platte zu sehen — in imperialen oder metrischen Einheiten.',
    },
  ],
};

const concreteVolumeArticle: ArticleDefinition = {
  lang: 'en',
  translationGroup: 'concrete-slab-volume',
  slug: 'how-to-calculate-concrete-volume-for-a-slab',
  category: 'concrete',
  title: 'How to Calculate Concrete Volume for a Slab',
  description:
    'Learn the concrete slab volume formula, work through imperial and metric examples, convert cubic feet to cubic yards, and choose an ordering allowance.',
  excerpt:
    'The slab volume formula, two worked examples in imperial and metric units, unit conversions, and how to turn a geometric volume into a sensible order quantity.',
  publishedAt: '2026-10-04',
  readingTimeMinutes: 7,
  image: CONCRETE_SLAB_IMAGE,
  ogImage: CONCRETE_SLAB_IMAGE,
  featured: true,
  relatedCalculatorViews: ['concrete-slab-calculator'],
  relatedArticleSlugs: ['how-much-concrete-do-i-need-for-a-10x10-slab', 'how-to-calculate-yards-of-concrete', 'concrete-slab-and-driveway-cost-guide'],
  blocks: [
    {
      type: 'heading',
      level: 2,
      id: 'when-you-need-the-volume',
      text: 'When and why you calculate slab volume',
    },
    {
      type: 'paragraph',
      text: 'Concrete is bought by volume: cubic yards in imperial projects, cubic metres in metric ones. You need that number before a pour for three practical reasons. First, ready-mix suppliers quote and dispatch by volume, so an order cannot be placed without it. Second, bagged mix is sold in fixed bag sizes, and bags can only be counted once the volume is known. Third, a volume figure is the only way to sanity-check a takeoff against the slab you can actually see on site.',
    },
    {
      type: 'paragraph',
      text: 'The calculation is pure geometry. It takes the dimensions of a rectangular prism and multiplies them. It does not tell you whether the slab is thick enough, whether it needs reinforcement, or whether the subgrade will carry the load. Those are design questions that belong on the drawing, not in a volume formula. This article computes quantity only, and every result below should be read as a quantity, not as an engineering approval.',
    },
    { type: 'heading', level: 2, id: 'volume-formula', text: 'The concrete volume formula' },
    {
      type: 'paragraph',
      text: 'A rectangular slab is a box. Volume is length multiplied by width multiplied by thickness:',
    },
    { type: 'formula', expression: 'V = L × W × T' },
    {
      type: 'paragraph',
      text: 'V is the volume, L the length, W the width and T the thickness. The only rule that matters is unit consistency: all three inputs must be expressed in the same unit before you multiply. Mixing units is the single most common source of order errors, and it is always a factor-of-12 mistake in imperial work.',
    },
    {
      type: 'heading',
      level: 2,
      id: 'measuring',
      text: 'How to measure length, width and thickness',
    },
    {
      type: 'paragraph',
      text: 'Length and width come from the plan area of the slab. Measure the outside face-to-face dimensions of the finished rectangle, or take them from the drawing if one exists. Where the slab has cut-outs, steps or curves, split it into rectangles, calculate each one separately and add the results together.',
    },
    {
      type: 'list',
      items: [
        'Measure length and width with a tape over the area the concrete will actually occupy, not over the formwork exterior.',
        'Check the corners are square by comparing diagonals; unequal diagonals mean the plan area is not the rectangle you measured.',
        'Take thickness from the specification or drawing rather than from a guess, and confirm it against the depth of the forms on site.',
        'Where thickness varies across the slab, calculate each thickness zone separately and add the volumes.',
      ],
    },
    {
      type: 'callout',
      tone: 'note',
      title: 'Use the specified thickness',
      body: 'Measure the form depth to catch mistakes, but calculate with the thickness the drawing calls for. Measuring an uneven subgrade at its deepest point and using that single number everywhere will overestimate the pour.',
    },
    {
      type: 'figure',
      src: SUBGRADE_FIGURE.src,
      alt: SUBGRADE_FIGURE.alt,
      caption: 'A prepared subgrade — the surface the slab thickness is measured down to',
      width: SUBGRADE_FIGURE.width,
      height: SUBGRADE_FIGURE.height,
    },
    {
      type: 'heading',
      level: 2,
      id: 'unit-conversion',
      text: 'Unit conversion: inches, feet, millimetres and metres',
    },
    {
      type: 'paragraph',
      text: 'Imperial slab dimensions are usually entered as length and width in feet but thickness in inches, because that is how drawings are annotated. Metric drawings are no different: lengths in metres, thickness in millimetres. Convert before multiplying.',
    },
    { type: 'formula', expression: 'T (ft) = T (in) ÷ 12' },
    { type: 'formula', expression: 'T (m) = T (mm) ÷ 1000   ·   T (m) = T (cm) ÷ 100' },
    {
      type: 'table',
      headers: ['Quantity', 'Conversion', 'Exact?'],
      rows: [
        ['1 foot', '12 inches', 'Yes'],
        ['1 inch', '25.4 millimetres', 'Yes'],
        ['1 foot', '0.3048 metres', 'Yes'],
        ['1 cubic foot', '0.0283168 cubic metres', 'Yes'],
        ['1 cubic yard', '27 cubic feet', 'Yes'],
        ['1 cubic yard', '0.764555 cubic metres', 'Rounded'],
        ['1 cubic metre', '35.3147 cubic feet', 'Rounded'],
        ['1 cubic metre', '1.30795 cubic yards', 'Rounded'],
      ],
    },
    {
      type: 'callout',
      tone: 'warning',
      title: 'The factor-of-12 error',
      body: 'Multiplying 10 ft × 10 ft × 4 without dividing the 4 by 12 gives 400 instead of 33.33 cubic feet — twelve times too much. If an answer looks implausible against the slab in front of you, check the thickness unit first.',
    },
    {
      type: 'heading',
      level: 2,
      id: 'imperial-example',
      text: 'Worked example: a 10 ft × 10 ft slab at 4 inches',
    },
    {
      type: 'paragraph',
      text: 'Take a 10 foot by 10 foot slab specified at 4 inches thick. Convert the thickness, multiply, then convert the result into the unit concrete is sold in.',
    },
    {
      type: 'list',
      ordered: true,
      items: [
        'T (ft) = 4 ÷ 12 = 0.33333 ft',
        'V = 10 × 10 × 0.33333 = 33.333 ft³',
        'V (yd³) = 33.333 ÷ 27 = 1.2346 yd³',
        'Rounded for reporting: 33.33 ft³ ≈ 1.23 yd³',
      ],
    },
    {
      type: 'paragraph',
      text: 'That 1.23 cubic yards is the exact geometric volume of the box. It is the correct answer to "how much space does this slab occupy", and it is not yet the number you should hand to a supplier. Section 8 deals with the difference.',
    },
    {
      type: 'heading', level: 2, id: 'metric-example', text: 'Metric worked example',
    },
    {
      type: 'paragraph',
      text: 'Now the same job drawn in metric units: a 3.05 m by 3.05 m slab specified at 100 mm thick. Convert the thickness to metres first, then multiply.',
    },
    {
      type: 'list',
      ordered: true,
      items: [
        'T (m) = 100 ÷ 1000 = 0.100 m',
        'V = 3.05 × 3.05 × 0.100 = 0.93025 m³',
        'Rounded for reporting: 0.930 m³',
      ],
    },
    {
      type: 'paragraph',
      text: 'The two examples are close but deliberately not identical: 3.05 m is 10.007 ft and 100 mm is 3.937 in, so the metric slab is slightly smaller. Keeping the same job exactly equivalent gives 3.048 m × 3.048 m × 0.1016 m = 0.94389 m³, which converts back to 33.333 ft³ — the imperial answer to the digit. If your two unit systems disagree beyond that, one of them has a conversion error.',
    },
    {
      type: 'heading',
      level: 2,
      id: 'unit-conversions',
      text: 'Converting cubic feet, cubic yards and cubic metres',
    },
    {
      type: 'paragraph',
      text: 'Volume conversions are one step once the geometry is done. Ready-mix in the United States is dispatched in cubic yards, bagged mix is quoted in cubic feet, and metric projects are supplied in cubic metres.',
    },
    {
      type: 'list',
      items: [
        'Cubic feet to cubic yards: divide by 27.',
        'Cubic yards to cubic feet: multiply by 27.',
        'Cubic feet to cubic metres: multiply by 0.0283168.',
        'Cubic metres to cubic feet: multiply by 35.3147.',
        'Cubic metres to cubic yards: multiply by 1.30795, or divide by 0.764555.',
      ],
    },
    {
      type: 'paragraph',
      text: 'For the imperial example, 33.333 ft³ ÷ 27 = 1.2346 yd³, and 1.2346 yd³ × 0.764555 = 0.94389 m³. Bagged concrete is a separate conversion: an 80 lb bag yields roughly 0.60 ft³ of wet concrete, so 33.333 ÷ 0.60 = 55.6, which rounds up to 56 bags. The same figure works out at about 45 eighty-pound bags per cubic yard, since one cubic yard is 27 ft³.',
    },
    {
      type: 'heading',
      level: 2,
      id: 'ordering-allowance',
      text: 'Ordering allowance: volume is not the order quantity',
    },
    {
      type: 'paragraph',
      text: 'The number produced by V = L × W × T is the geometric volume of an ideal rectangle. A real pour is never ideal, and the gap between the two is what an ordering allowance covers. How large that gap is depends on the site, which is why there is no single percentage that is correct for every job.',
    },
    {
      type: 'list',
      items: [
        'Subgrade that is cut low or over-excavated, so concrete fills more depth than the drawing shows.',
        'Formwork that spreads, bows or sits out of level under the hydrostatic pressure of the pour.',
        'A subbase that is not flat, leaving low spots that consume extra volume.',
        'Spillage, chute loss and pump priming that never reaches the form.',
        'Waste from finishing, screeding and working around penetrations and edges.',
        'Supplier minimums: a small slab may be rounded up simply because short loads carry a minimum charge.',
      ],
    },
    {
      type: 'callout',
      tone: 'note',
      title: 'Choose the allowance deliberately',
      body: 'Select an allowance from your own site conditions and record why you chose it. The MixTally Concrete Slab Calculator exposes a 0–20% allowance slider and shows the base volume, the added volume and the final order side by side, so the geometric figure and the ordered figure are never confused with each other.',
    },
    {
      type: 'paragraph',
      text: 'Two errors sit at opposite ends of this decision. Ordering exactly the geometric volume risks a shortfall partway through the pour, where a second delivery means a cold joint. Ordering far beyond what the site needs wastes budget and leaves material to dispose of. The correct allowance is the one you can justify for the conditions in front of you.',
    },
    {
      type: 'heading',
      level: 2,
      id: 'common-mistakes',
      text: 'Common calculation mistakes',
    },
    {
      type: 'list',
      ordered: true,
      items: [
        'Leaving thickness in inches while length and width are in feet. Always divide the thickness by 12 first.',
        'Rounding intermediate results. Keep full precision through the multiplication and round only the final figure.',
        'Mixing unit systems in one calculation — metres with feet, or centimetres with inches.',
        'Using the plan area of the whole footprint when the slab is actually several rectangles at different thicknesses.',
        'Ordering the geometric volume and nothing more, or applying the same allowance twice — once by hand and once inside the calculator.',
        'Ignoring slopes, crowns and thickened edges. A flat-slab formula underestimates any slab that is not a flat rectangle.',
        'Comparing an answer from one unit system with an answer from another without converting both to the same unit first.',
      ],
    },
    { type: 'heading', level: 2, id: 'faq', text: 'Frequently asked questions' },
    {
      type: 'faq',
      items: [
        {
          question: 'How much concrete is in a 10 ft × 10 ft slab at 4 inches?',
          answer:
            '33.33 cubic feet, which is 1.23 cubic yards, before any ordering allowance. Multiply by 1.10 for a 10% allowance and the figure becomes 1.36 cubic yards.',
        },
        {
          question: 'How many 80 lb bags does that slab need?',
          answer:
            'An 80 lb bag yields about 0.60 cubic feet, so 33.33 ÷ 0.60 = 55.6, which rounds up to 56 bags. Equivalently, one cubic yard needs about 45 eighty-pound bags.',
        },
        {
          question: 'What is the formula in metric units?',
          answer:
            'V (m³) = length (m) × width (m) × thickness (m). If the thickness is given in millimetres divide it by 1000 first, or by 100 if it is given in centimetres — the same convention the calculator uses.',
        },
        {
          question: 'How thick should a concrete slab be?',
          answer:
            'Thickness is set by the drawing and the intended use of the slab, and this article deliberately does not prescribe one. Enter whatever thickness the specification calls for; the volume formula only needs the number to be consistent with your other units.',
        },
        {
          question: 'Should I order exactly the calculated volume?',
          answer:
            'No. The calculated figure is the geometric volume of an ideal box. Real pours lose volume to subgrade variation, form deflection and handling, so add an allowance you have chosen for your own site conditions, and check whether the supplier applies a short-load minimum.',
        },
      ],
    },
    { type: 'heading', level: 2, id: 'calculator-cta', text: 'Run the numbers in the calculator' },
    {
      type: 'calculator-cta',
      view: 'concrete-slab-calculator',
      title: 'Concrete Slab Calculator',
      body: 'Enter length, width, thickness and an allowance to see base volume, cubic yards, cubic feet, bag counts and an interactive 3D slab — in imperial or metric units.',
    },
  ],
  localized: {
    es: concreteVolumeEs,
    pt: concreteVolumePt,
    fr: concreteVolumeFr,
    de: concreteVolumeDe,
  },
};

const tenByTenSlabEs: ArticleTranslation = {
  imageAlt: 'Ilustración isométrica de una losa de concreto cuadrada con flechas de dimensión sobre una cuadrícula medida',
  ogImageAlt: 'Ilustración isométrica de una losa de concreto cuadrada con flechas de dimensión sobre una cuadrícula medida',
  title: '¿Cuánto concreto necesito para una losa de 10x10?',
  description:
    'Una losa de 10x10 necesita 1,23 jardas cúbicas a 4 pulgadas y 1,85 a 6 pulgadas. Vea el cálculo, los sacos, el margen y las opciones de entrega.',
  excerpt:
    'Volumen exacto para una losa de 10x10 a 4 y 6 pulgadas, los sacos que de él se derivan y cuánto pedir de más según las condiciones de la obra.',
  blocks: [
    {
      type: 'heading',
      level: 2,
      id: 'slab-quantity',
      text: '¿Cuánto concreto necesita una losa de 10x10?',
    },
    {
      type: 'callout',
      tone: 'note',
      title: 'Respuesta rápida',
      body: 'Una losa de 10 ft × 10 ft con 4 pulgadas de espesor tiene 33,33 pies cúbicos, es decir 1,23 jardas cúbicas. Con 6 pulgadas tiene 50,00 pies cúbicos, es decir 1,85 jardas cúbicas. Son volúmenes geométricos exactos antes de cualquier margen: con un margen del 10% el pedido pasa a 36,67 pies cúbicos (1,36 jardas cúbicas) y a 55,00 pies cúbicos (2,04 jardas cúbicas).',
    },
    {
      type: 'paragraph',
      text: 'Una losa de 10 por 10 cubre 100 pies cuadrados, que son 11,11 yardas cuadradas de superficie en planta. Esa cifra nunca cambia. Todo lo que sigue proviene de un único segundo dato: el espesor de la losa. A 4 pulgadas la losa tiene un tercio de pie de profundidad, así que contiene 33,33 pies cúbicos de concreto. A 6 pulgadas tiene medio pie, así que contiene 50,00 pies cúbicos. Seis pulgadas es una vez y media cuatro pulgadas, y el volumen responde exactamente en la misma proporción.',
    },
    {
      type: 'paragraph',
      text: 'El espesor, por tanto, no es un detalle que se decida después de calcular el volumen: es la entrada que decide el pedido. Tómelo del plano o de la especificación, no de un valor por defecto: una terraza, el piso de un garaje y una base de cobertizo pueden ser todos de 10 ft × 10 ft y aun así necesitar cantidades materialmente distintas. El método desarrollado detrás de cada cifra de esta página está en el artículo complementario sobre cómo calcular el volumen de concreto para una losa, que cubre la fórmula general en unidades imperiales y métricas.',
    },
    {
      type: 'calculator-cta',
      view: 'concrete-slab-calculator',
      title: 'Calculadora de Losa de Concreto',
      body: '¿Necesita otra medida de losa? Introduzca largo, ancho, espesor y un margen para obtener pies cúbicos, jardas cúbicas, conteo de sacos y una vista 3D interactiva en cualquiera de los dos sistemas de unidades.',
    },
    {
      type: 'heading',
      level: 2,
      id: 'how-to-calculate',
      text: 'Cómo calcular la cantidad',
    },
    {
      type: 'paragraph',
      text: 'El cálculo tiene cinco pasos: medir el rectángulo, convertir el espesor a la misma unidad que el largo y el ancho, multiplicar para obtener pies cúbicos, dividir entre 27 para llegar a jardas cúbicas y añadir un margen por lo que la obra realmente consumirá.',
    },
    {
      type: 'figure',
      src: VOLUME_FORMULA_FIGURE.src,
      alt: 'Cinco pasos numerados que muestran la conversión del espesor de la losa a una cantidad de pedido en yardas cúbicas',
      caption: 'Los cinco pasos desde el espesor de la losa hasta la cantidad de pedido',
      width: VOLUME_FORMULA_FIGURE.width,
      height: VOLUME_FORMULA_FIGURE.height,
    },
    { type: 'formula', expression: 'A = L × W' },
    { type: 'formula', expression: 'T (ft) = T (in) ÷ 12' },
    { type: 'formula', expression: 'V (ft³) = A × T' },
    { type: 'formula', expression: 'V (yd³) = V (ft³) ÷ 27' },
    { type: 'formula', expression: 'V_order = V × (1 + allowance)' },
    {
      type: 'heading',
      level: 3,
      id: 'step-1-measure',
      text: 'Paso 1: medir la losa',
    },
    {
      type: 'paragraph',
      text: 'Largo y ancho son las dimensiones exteriores de la losa acabada, ambas de 10 ft aquí, lo que da una superficie en planta de 100 pies cuadrados. Mida sobre el área que el concreto llenará y no sobre las tablas de la cimbra, y compruebe que los ángulos sean rectos comparando las diagonales: dos diagonales iguales confirman que el rectángulo es verdadero.',
    },
    {
      type: 'heading',
      level: 3,
      id: 'step-2-convert',
      text: 'Paso 2: convertir el espesor a pies',
    },
    {
      type: 'paragraph',
      text: 'Los planos anotan el espesor en pulgadas, así que convierta antes de multiplicar. Cuatro pulgadas es 4 ÷ 12 = 0,33333 ft y seis pulgadas es 6 ÷ 12 = 0,50000 ft. Omitir esta conversión es el clásico error del factor 12: devuelve 400 en lugar de 33,33, una cifra doce veces demasiado grande.',
    },
    {
      type: 'heading',
      level: 3,
      id: 'step-3-cubic-feet',
      text: 'Paso 3: multiplicar para obtener pies cúbicos',
    },
    {
      type: 'list',
      ordered: true,
      items: [
        'Superficie en planta: 10 × 10 = 100 ft²',
        'Espesor en pies: 4 ÷ 12 = 0,33333 ft',
        'Volumen a 4 in: 100 × 0,33333 = 33,333 ft³',
        'Volumen a 6 in: 100 × 0,50000 = 50,000 ft³',
      ],
    },
    {
      type: 'heading',
      level: 3,
      id: 'step-4-cubic-yards',
      text: 'Paso 4: convertir a jardas cúbicas',
    },
    {
      type: 'paragraph',
      text: 'El concreto listo se despacha por jarda cúbica, así que divida los pies cúbicos entre 27. A 4 pulgadas, 33,333 ÷ 27 = 1,2346 jardas cúbicas, que se informan como 1,23. A 6 pulgadas, 50,000 ÷ 27 = 1,8519 jardas cúbicas, que se informan como 1,85. Mantenga toda la precisión durante esa división y redondee solo las cifras que va a escribir, porque redondear dos veces —una en pies cúbicos y otra en jardas cúbicas— desplaza la respuesta sin que se note.',
    },
    {
      type: 'heading',
      level: 3,
      id: 'step-5-allowance',
      text: 'Paso 5: añadir el margen de pedido',
    },
    {
      type: 'paragraph',
      text: 'Las cifras anteriores describen una caja ideal con paredes rectas. Las losas reales consumen más que la caja ideal, así que se aplica un margen en porcentaje antes de entregar la cifra a un proveedor o de usarla para contar sacos.',
    },
    {
      type: 'table',
      headers: ['Espesor', 'Base (yd³)', '+5% (yd³)', '+10% (yd³)', '+10% (ft³)'],
      rows: [
        ['4 in', '1,23', '1,30', '1,36', '36,67'],
        ['6 in', '1,85', '1,94', '2,04', '55,00'],
      ],
    },
    {
      type: 'callout',
      tone: 'warning',
      title: 'No redondee antes de dividir',
      body: 'Informar 1,23 jardas cúbicas y luego tratarla como el valor de trabajo pierde las 0,0046 jardas cúbicas que el redondeo eliminó, y repetir ese hábito en varios vaciados se acumula. Lleve 1,2346 por todo el cálculo del margen y redondee la cantidad final de pedido una sola vez.',
    },
    {
      type: 'heading',
      level: 2,
      id: 'thickness-comparison',
      text: '4 pulgadas frente a 6 pulgadas',
    },
    {
      type: 'paragraph',
      text: 'Ambos espesores describen la misma huella, así que la comparación es puramente proporcional. Seis pulgadas de concreto son una vez y media cuatro pulgadas, lo que significa 50,00 pies cúbicos frente a 33,33 pies cúbicos, 1,85 jardas cúbicas frente a 1,23 jardas cúbicas y 28 sacos de 80 lb más.',
    },
    {
      type: 'table',
      headers: ['Espesor', 'Volumen (ft³)', 'Volumen (yd³)', 'Sacos de 80 lb', 'Sacos de 60 lb'],
      rows: [
        ['4 in', '33,33', '1,23', '56', '75'],
        ['6 in', '50,00', '1,85', '84', '112'],
        ['Diferencia', '+16,67', '+0,62', '+28', '+37'],
      ],
    },
    {
      type: 'paragraph',
      text: 'Los 0,62 jardas cúbicas adicionales rara vez son por sí solos el factor decisivo, pero son la diferencia entre una estrategia de pedido y otra, y la diferencia entre una losa que coincide con el plano y una que no. Elija el espesor según el uso previsto y la especificación estructural; el cálculo de cantidad solo informa de lo que esa decisión cuesta en material.',
    },
    {
      type: 'figure',
      src: SLAB_CROSS_SECTION_FIGURE.src,
      alt: 'Ilustración en corte de una losa de concreto sobre una base granular compactada y suelo natural',
      caption: 'Corte transversal: el espesor de concreto se apoya sobre una base granular compactada',
      width: SLAB_CROSS_SECTION_FIGURE.width,
      height: SLAB_CROSS_SECTION_FIGURE.height,
    },
    {
      type: 'heading',
      level: 2,
      id: 'bag-quantities',
      text: 'Concreto en sacos: contar sacos de 80 lb y 60 lb',
    },
    {
      type: 'paragraph',
      text: 'La mezcla en sacos se compra por saco y no por volumen, así que hay que dividir el volumen entre el rendimiento de un solo saco y redondear siempre hacia arriba. Un saco de 80 lb rinde 0,60 pies cúbicos de concreto fresco y un saco de 60 lb rinde 0,45 pies cúbicos: las mismas cifras que usa la calculadora de MixTally y los rendimientos publicados para el concreto en sacos QUIKRETE.',
    },
    {
      type: 'formula',
      expression: 'bags = ⌈ total ft³ ÷ bag yield ⌉',
      note: 'Un saco de 80 lb da 0,60 ft³; un saco de 60 lb da 0,45 ft³.',
    },
    {
      type: 'table',
      headers: ['Tamaño del saco', 'Rendimiento (ft³)', 'Sacos por yd³', 'A 4 in', 'A 6 in'],
      rows: [
        ['80 lb', '0,60', '45', '56', '84'],
        ['60 lb', '0,45', '60', '75', '112'],
      ],
    },
    {
      type: 'paragraph',
      text: 'La aritmética para la losa de 4 pulgadas es 33,333 ÷ 0,60 = 55,6, que redondea hacia arriba a 56 sacos; con sacos de 60 lb es 33,333 ÷ 0,45 = 74,1, que redondea hacia arriba a 75. Por jarda cúbica los conteos son exactos: 27 ÷ 0,60 = 45 sacos de ochenta libras y 27 ÷ 0,45 = 60 sacos de sesenta libras. Aplicar el margen antes de dividir cambia los totales a 62 y 82 sacos a 4 pulgadas, y a 92 y 123 sacos a 6 pulgadas.',
    },
    {
      type: 'callout',
      tone: 'note',
      title: 'Cuente los sacos desde los pies cúbicos, nunca desde las yardas redondeadas',
      body: 'Dividir las 1,23 jardas cúbicas informadas entre 0,60 da un número sin sentido, y convertir esas 1,23 de vuelta a pies cúbicos da 33,21 en lugar de 33,33. Cuente los sacos desde los pies cúbicos sin redondear para que el redondeo ocurra una sola vez, en el límite del saco.',
    },
    {
      type: 'heading',
      level: 2,
      id: 'ready-mix-vs-bags',
      text: 'Concreto listo o concreto en sacos',
    },
    {
      type: 'paragraph',
      text: 'Una cantidad entre 1,23 y 2,04 jardas cúbicas se sitúa donde ambas rutas de entrega son realistas. La mezcla en sacos le permite comprar exactamente el conteo que produce el cálculo y guarda los sacos sin abrir para más tarde. El concreto listo se dosifica por volumen en la planta, llega listo para descargarse y suele tener un mínimo del proveedor para cargas pequeñas, así que confirme qué aplica antes de dar por sentado que la cifra calculada es la cantidad que le cobrarán.',
    },
    {
      type: 'figure',
      src: DELIVERY_COMPARISON_FIGURE.src,
      alt: 'Ilustración dividida de un camión de concreto premezclado descargando en una cimbra, junto a sacos apilados y una revolvedora de tambor',
      caption: 'Concreto listo descargado por canaleta a la izquierda, mezcla en sacos preparada en obra a la derecha',
      width: DELIVERY_COMPARISON_FIGURE.width,
      height: DELIVERY_COMPARISON_FIGURE.height,
    },
    {
      type: 'table',
      headers: ['Consideración', 'Concreto listo', 'Mezcla en sacos'],
      rows: [
        ['Unidad de pedido', 'Jardas cúbicas del cálculo', 'Sacos individuales del conteo'],
        ['Vacíados pequeños', 'Sujeto a un mínimo del proveedor', 'Compre exactamente lo necesario'],
        ['Manejo', 'Entregado y descargado en la cimbra', 'Mezclado, transportado y colocado a mano'],
        ['Almacenamiento', 'Debe colocarse de una sola vez', 'Los sacos sin abrir se conservan si se guardan secos'],
        ['Mezclado', 'Dosificado en la planta', 'Mezclado en obra, así que importa controlar el agua'],
      ],
    },
    {
      type: 'paragraph',
      text: 'Sea cual sea la ruta elegida, la cantidad no cambia. El volumen de una losa de 10 ft × 10 ft es una propiedad de su geometría; la entrega solo cambia cómo se compra, se transporta y se coloca ese volumen.',
    },
    {
      type: 'heading',
      level: 2,
      id: 'ordering-allowance',
      text: 'Margen de pedido: qué entregar',
    },
    {
      type: 'paragraph',
      text: 'Un margen de pedido cubre la distancia entre el rectángulo ideal y la losa que se construye. Su tamaño depende de la obra y no de una regla universal, por eso la calculadora expone un control de 0 a 20% con el 10% como punto de partida.',
    },
    {
      type: 'list',
      items: [
        'Un subsuelo cortado un poco bajo, de modo que el concreto rellene más profundidad de la que muestra el plano.',
        'Cimbras que se abren o quedan fuera de nivel bajo la presión del vaciado.',
        'Una base que no está perfectamente plana, con bajas que consumen volumen adicional.',
        'Derrames, pérdida por la canaleta y material que queda en la revolvedora al final del vaciado.',
        'Acabado, reglado y trabajo alrededor de bordes y penetraciones.',
        'Un mínimo del proveedor que redondea hacia arriba un pedido pequeño sin importar el cálculo.',
      ],
    },
    {
      type: 'paragraph',
      text: 'Aplicado a la losa de 4 pulgadas, un margen del 10% mueve el pedido de 33,33 pies cúbicos a 36,67 pies cúbicos, de 1,23 jardas cúbicas a 1,36 jardas cúbicas y de 56 sacos de mezcla de 80 lb a 62. Pedir exactamente el volumen geométrico arriesga quedarse corto a mitad del vaciado, donde una segunda descarga significa una junta fría; pedir muy por encima de lo que la obra necesita desperdicia presupuesto y deja material por desechar. Anote el margen que eligió y por qué.',
    },
    {
      type: 'heading',
      level: 2,
      id: 'faq',
      text: 'Preguntas frecuentes',
    },
    {
      type: 'faq',
      items: [
        {
          question: '¿Cuánto concreto hay en una losa de 10 ft × 10 ft a 4 pulgadas?',
          answer:
            '33,33 pies cúbicos, es decir 1,23 jardas cúbicas, antes de cualquier margen. Con un margen del 10% el pedido pasa a 36,67 pies cúbicos, o 1,36 jardas cúbicas.',
        },
        {
          question: '¿Cuánto concreto se necesita a 6 pulgadas?',
          answer:
            '50,00 pies cúbicos, es decir 1,85 jardas cúbicas. Eso es exactamente 1,5 veces la losa de 4 pulgadas, porque 6 pulgadas es 1,5 veces 4 pulgadas.',
        },
        {
          question: '¿Cuántos sacos de concreto necesito?',
          answer:
            'A 4 pulgadas: 56 de 80 lb o 75 de 60 lb sin margen, y 62 de 80 lb o 82 de 60 lb con 10%. A 6 pulgadas: 84 de 80 lb o 112 de 60 lb sin margen, y 92 de 80 lb o 123 de 60 lb con 10%.',
        },
        {
          question: '¿Debo pedir exactamente el volumen calculado?',
          answer:
            'No. La cifra calculada es el volumen de una caja ideal. Los vaciados reales pierden o ganan volumen por variación del subsuelo, deformación de la cimbra y manejo, así que añada un margen que haya elegido para su propia obra y compruebe si aplica un mínimo del proveedor.',
        },
        {
          question: '¿Qué es más barato, concreto listo o en sacos?',
          answer:
            'Depende de los precios locales de sacos, del precio del proveedor por jarda cúbica y de cualquier mínimo por carga corta. Compare el costo del conteo exacto de sacos con el precio entregado incluyendo ese mínimo, y tenga en cuenta la mano de obra de mezclar sacos a mano.',
        },
      ],
    },
    {
      type: 'heading',
      level: 2,
      id: 'calculator-cta',
      text: 'Calcule su propia cantidad de concreto',
    },
    {
      type: 'paragraph',
      text: 'Las cifras anteriores son específicas para 10 ft × 10 ft a dos espesores. Para cualquier otro rectángulo, introduzca las dimensiones y el margen en la calculadora y lea el volumen base, el volumen de pedido, las jardas cúbicas, los pies cúbicos y ambos conteos de sacos uno al lado del otro.',
    },
    {
      type: 'calculator-cta',
      view: 'concrete-slab-calculator',
      title: 'Calculadora de Losa de Concreto de MixTally',
      body: 'Imperiales o métricos, un control de margen de 0 a 20% y conteos de sacos para mezclas de 80 lb y 60 lb, con el volumen geométrico separado de la cantidad de pedido.',
    },
  ],
};

const tenByTenSlabPt: ArticleTranslation = {
  imageAlt: 'Ilustração isométrica de uma laje de concreto quadrada com setas de dimensão sobre uma grade medida',
  ogImageAlt: 'Ilustração isométrica de uma laje de concreto quadrada com setas de dimensão sobre uma grade medida',
  title: 'Quanto de concreto preciso para uma laje de 10x10?',
  description:
    'Uma laje de 10x10 precisa de 1,23 jardas cúbicas com 4 polegadas e 1,85 com 6 polegadas. Veja o cálculo, os sacos, a margem e as opções de entrega.',
  excerpt:
    'Volume exato para uma laje de 10x10 a 4 e 6 polegadas, os sacos daí resultantes e quanto pedir de mais conforme as condições do canteiro.',
  blocks: [
    {
      type: 'heading',
      level: 2,
      id: 'slab-quantity',
      text: 'Quanto concreto uma laje de 10x10 precisa?',
    },
    {
      type: 'callout',
      tone: 'note',
      title: 'Resposta rápida',
      body: 'Uma laje de 10 ft × 10 ft com 4 polegadas de espessura tem 33,33 pés cúbicos, ou seja 1,23 jardas cúbicas. Com 6 polegadas tem 50,00 pés cúbicos, ou seja 1,85 jardas cúbicas. São volumes geométricos exatos antes de qualquer margem: com 10% de margem o pedido passa para 36,67 pés cúbicos (1,36 jardas cúbicas) e para 55,00 pés cúbicos (2,04 jardas cúbicas).',
    },
    {
      type: 'paragraph',
      text: 'Uma laje de 10 por 10 cobre 100 pés quadrados, que são 11,11 jardas quadradas de área em planta. Esse número nunca muda. Tudo o que vem daí deriva de um único segundo dado: a espessura da laje. A 4 polegadas a laje tem um terço de pé de profundidade, então contém 33,33 pés cúbicos de concreto. A 6 polegadas tem meio pé, então contém 50,00 pés cúbicos. Seis polegadas é uma vez e meia quatro polegadas, e o volume responde exatamente na mesma proporção.',
    },
    {
      type: 'paragraph',
      text: 'A espessura, portanto, não é um detalhe a resolver depois de calcular o volume: é a entrada que decide o pedido. Pegue-a do desenho ou da especificação, e não de um padrão: uma varanda, o piso de uma garagem e a base de um galpão podem todos medir 10 ft × 10 ft e ainda assim exigir quantidades significativamente diferentes. O método desenvolvido por trás de cada número desta página está no artigo complementar sobre como calcular o volume de concreto para uma laje, que cobre a fórmula geral em unidades imperiais e métricas.',
    },
    {
      type: 'calculator-cta',
      view: 'concrete-slab-calculator',
      title: 'Calculadora de Laje de Concreto',
      body: 'Precisa de outra medida de laje? Informe comprimento, largura, espessura e uma margem para obter pés cúbicos, jardas cúbicas, contagem de sacos e uma visualização 3D interativa em qualquer um dos dois sistemas de unidades.',
    },
    {
      type: 'heading',
      level: 2,
      id: 'how-to-calculate',
      text: 'Como calcular a quantidade',
    },
    {
      type: 'paragraph',
      text: 'O cálculo tem cinco passos: medir o retângulo, converter a espessura para a mesma unidade do comprimento e da largura, multiplicar para chegar aos pés cúbicos, dividir por 27 para chegar às jardas cúbicas e acrescentar uma margem pelo que o canteiro realmente consumirá.',
    },
    {
      type: 'figure',
      src: VOLUME_FORMULA_FIGURE.src,
      alt: 'Cinco passos numerados que mostram a conversão da espessura da laje em uma quantidade de pedido em jardas cúbicas',
      caption: 'Os cinco passos da espessura da laje até a quantidade de pedido',
      width: VOLUME_FORMULA_FIGURE.width,
      height: VOLUME_FORMULA_FIGURE.height,
    },
    { type: 'formula', expression: 'A = L × W' },
    { type: 'formula', expression: 'T (ft) = T (in) ÷ 12' },
    { type: 'formula', expression: 'V (ft³) = A × T' },
    { type: 'formula', expression: 'V (yd³) = V (ft³) ÷ 27' },
    { type: 'formula', expression: 'V_order = V × (1 + allowance)' },
    {
      type: 'heading',
      level: 3,
      id: 'step-1-measure',
      text: 'Passo 1: medir a laje',
    },
    {
      type: 'paragraph',
      text: 'Comprimento e largura são as dimensões externas da laje acabada, ambas de 10 ft aqui, o que dá uma área em planta de 100 pés quadrados. Meça sobre a área que o concreto vai preencher, e não sobre as tábuas da fôrma, e confira se os cantos são retos comparando as diagonais: duas diagonais iguais confirmam que o retângulo está de verdade.',
    },
    {
      type: 'heading',
      level: 3,
      id: 'step-2-convert',
      text: 'Passo 2: converter a espessura para pés',
    },
    {
      type: 'paragraph',
      text: 'Os desenhos anotam a espessura em polegadas, então converta antes de multiplicar. Quatro polegadas é 4 ÷ 12 = 0,33333 ft e seis polegadas é 6 ÷ 12 = 0,50000 ft. Pular essa conversão é o clássico erro do fator 12: devolve 400 em vez de 33,33, um número doze vezes maior.',
    },
    {
      type: 'heading',
      level: 3,
      id: 'step-3-cubic-feet',
      text: 'Passo 3: multiplicar para obter pés cúbicos',
    },
    {
      type: 'list',
      ordered: true,
      items: [
        'Área em planta: 10 × 10 = 100 ft²',
        'Espessura em pés: 4 ÷ 12 = 0,33333 ft',
        'Volume a 4 in: 100 × 0,33333 = 33,333 ft³',
        'Volume a 6 in: 100 × 0,50000 = 50,000 ft³',
      ],
    },
    {
      type: 'heading',
      level: 3,
      id: 'step-4-cubic-yards',
      text: 'Passo 4: converter para jardas cúbicas',
    },
    {
      type: 'paragraph',
      text: 'O concreto pronto é despachado em jarda cúbica, então divida os pés cúbicos por 27. A 4 polegadas, 33,333 ÷ 27 = 1,2346 jardas cúbicas, informadas como 1,23. A 6 polegadas, 50,000 ÷ 27 = 1,8519 jardas cúbicas, informadas como 1,85. Mantenha toda a precisão durante essa divisão e arredonde apenas os números que vai escrever, porque arredondar duas vezes — uma em pés cúbicos e outra em jardas cúbicas — desloca a resposta sem que se perceba.',
    },
    {
      type: 'heading',
      level: 3,
      id: 'step-5-allowance',
      text: 'Passo 5: acrescentar a margem de pedido',
    },
    {
      type: 'paragraph',
      text: 'Os números acima descrevem uma caixa ideal com paredes retas. Lajes reais consomem mais do que a caixa ideal, então se aplica uma margem em porcentagem antes de entregar o número a um fornecedor ou de usá-lo para contar sacos.',
    },
    {
      type: 'table',
      headers: ['Espessura', 'Base (yd³)', '+5% (yd³)', '+10% (yd³)', '+10% (ft³)'],
      rows: [
        ['4 in', '1,23', '1,30', '1,36', '36,67'],
        ['6 in', '1,85', '1,94', '2,04', '55,00'],
      ],
    },
    {
      type: 'callout',
      tone: 'warning',
      title: 'Não arredonde antes de dividir',
      body: 'Informar 1,23 jardas cúbicas e depois tratá-las como o valor de trabalho perde as 0,0046 jardas cúbicas que o arredondamento removeu, e repetir esse hábito em várias concretagens se acumula. Leve 1,2346 por todo o cálculo da margem e arredonde a quantidade final do pedido uma única vez.',
    },
    {
      type: 'heading',
      level: 2,
      id: 'thickness-comparison',
      text: '4 polegadas contra 6 polegadas',
    },
    {
      type: 'paragraph',
      text: 'As duas espessuras descrevem a mesma implantação, então a comparação é puramente proporcional. Seis polegadas de concreto são uma vez e meia quatro polegadas, o que significa 50,00 pés cúbicos contra 33,33 pés cúbicos, 1,85 jardas cúbicas contra 1,23 jardas cúbicas e 28 sacos de 80 lb a mais.',
    },
    {
      type: 'table',
      headers: ['Espessura', 'Volume (ft³)', 'Volume (yd³)', 'Sacos de 80 lb', 'Sacos de 60 lb'],
      rows: [
        ['4 in', '33,33', '1,23', '56', '75'],
        ['6 in', '50,00', '1,85', '84', '112'],
        ['Diferença', '+16,67', '+0,62', '+28', '+37'],
      ],
    },
    {
      type: 'paragraph',
      text: 'Os 0,62 jardas cúbicas a mais raramente são por si só o fator decisivo, mas são a diferença entre uma estratégia de pedido e outra, e a diferença entre uma laje que bate com o desenho e uma que não bate. Escolha a espessura pelo uso pretendido e pela especificação estrutural; o cálculo da quantidade apenas informa o que essa decisão custa em material.',
    },
    {
      type: 'figure',
      src: SLAB_CROSS_SECTION_FIGURE.src,
      alt: 'Ilustração em corte de uma laje de concreto sobre uma base granular compactada e solo natural',
      caption: 'Corte transversal: a espessura de concreto fica sobre uma base granular compactada',
      width: SLAB_CROSS_SECTION_FIGURE.width,
      height: SLAB_CROSS_SECTION_FIGURE.height,
    },
    {
      type: 'heading',
      level: 2,
      id: 'bag-quantities',
      text: 'Concreto em sacos: contando sacos de 80 lb e 60 lb',
    },
    {
      type: 'paragraph',
      text: 'A mistura em sacos é comprada por saco e não por volume, então é preciso dividir o volume pelo rendimento de um único saco e sempre arredondar para cima. Um saco de 80 lb rende 0,60 pés cúbicos de concreto fresco e um saco de 60 lb rende 0,45 pés cúbicos — os mesmos números que a calculadora do MixTally usa e os rendimentos publicados para o concreto em sacos QUIKRETE.',
    },
    {
      type: 'formula',
      expression: 'bags = ⌈ total ft³ ÷ bag yield ⌉',
      note: 'Um saco de 80 lb dá 0,60 ft³; um saco de 60 lb dá 0,45 ft³.',
    },
    {
      type: 'table',
      headers: ['Tamanho do saco', 'Rendimento (ft³)', 'Sacos por yd³', 'A 4 in', 'A 6 in'],
      rows: [
        ['80 lb', '0,60', '45', '56', '84'],
        ['60 lb', '0,45', '60', '75', '112'],
      ],
    },
    {
      type: 'paragraph',
      text: 'A aritmética para a laje de 4 polegadas é 33,333 ÷ 0,60 = 55,6, que arredonda para cima a 56 sacos; com sacos de 60 lb é 33,333 ÷ 0,45 = 74,1, que arredonda para cima a 75. Por jarda cúbica as contagens são exatas: 27 ÷ 0,60 = 45 sacos de oitenta libras e 27 ÷ 0,45 = 60 sacos de sessenta libras. Aplicar a margem antes de dividir muda os totais para 62 e 82 sacos a 4 polegadas, e para 92 e 123 sacos a 6 polegadas.',
    },
    {
      type: 'callout',
      tone: 'note',
      title: 'Conte os sacos pelos pés cúbicos, nunca pelas jardas arredondadas',
      body: 'Dividir as 1,23 jardas cúbicas informadas por 0,60 dá um número sem sentido, e converter essas 1,23 de volta para pés cúbicos dá 33,21 em vez de 33,33. Conte os sacos pelos pés cúbicos sem arredondar para que o arredondamento aconteça uma única vez, na fronteira do saco.',
    },
    {
      type: 'heading',
      level: 2,
      id: 'ready-mix-vs-bags',
      text: 'Concreto pronto ou concreto em sacos',
    },
    {
      type: 'paragraph',
      text: 'Uma quantidade entre 1,23 e 2,04 jardas cúbicas fica onde as duas rotas de entrega são realistas. A mistura em sacos deixa você comprar exatamente a contagem que o cálculo produz e guarda os sacos intactos para depois. O concreto pronto é dosificado por volume na planta, chega pronto para descarga e normalmente tem um mínimo do fornecedor para cargas pequenas, então confirme o que se aplica antes de dar como certo que a cifra calculada é a quantidade que será cobrada.',
    },
    {
      type: 'figure',
      src: DELIVERY_COMPARISON_FIGURE.src,
      alt: 'Ilustração dividida de um caminhão de concreto pronto descendo em uma fôrma, ao lado de sacos empilhados e uma betoneira',
      caption: 'Concreto pronto descido pela calha à esquerda, mistura em sacos preparada no canteiro à direita',
      width: DELIVERY_COMPARISON_FIGURE.width,
      height: DELIVERY_COMPARISON_FIGURE.height,
    },
    {
      type: 'table',
      headers: ['Consideração', 'Concreto pronto', 'Mistura em sacos'],
      rows: [
        ['Unidade de pedido', 'Jardas cúbicas do cálculo', 'Sacos individuais da contagem'],
        ['Concretagens pequenas', 'Sujeito a um mínimo do fornecedor', 'Compre exatamente o que é preciso'],
        ['Manuseio', 'Entregue e descido na fôrma', 'Misturado, carregado e assentado à mão'],
        ['Armazenagem', 'Deve ser assentado de uma só vez', 'Sacos intactos se guardados em local seco'],
        ['Mistura', 'Dosificado na planta', 'Misturado no canteiro, então controlar a água importa'],
      ],
    },
    {
      type: 'paragraph',
      text: 'Seja qual for a rota escolhida, a quantidade não muda. O volume de uma laje de 10 ft × 10 ft é uma propriedade da sua geometria; a entrega apenas muda como esse volume é comprado, transportado e assentado.',
    },
    {
      type: 'heading',
      level: 2,
      id: 'ordering-allowance',
      text: 'Margem de pedido: o que entregar',
    },
    {
      type: 'paragraph',
      text: 'Uma margem de pedido cobre a distância entre o retângulo ideal e a laje que é construída. O quanto ela deve ser depende do canteiro e não de uma regra universal, e por isso a calculadora expõe um controle de 0 a 20% com 10% como ponto de partida.',
    },
    {
      type: 'list',
      items: [
        'Um subsolo cortado um pouco baixo, de modo que o concreto preencha mais profundidade do que o desenho mostra.',
        'Fôrmas que abrem ou ficam fora de nível sob a pressão da concretagem.',
        'Uma base que não está perfeitamente plana, com baixas que consomem volume adicional.',
        'Derramamentos, perda pela calha e material que fica na betoneira no fim da concretagem.',
        'Acabamento, desempeno e trabalho ao redor de bordas e furos.',
        'Um mínimo do fornecedor que arredonda para cima um pedido pequeno, não importa o cálculo.',
      ],
    },
    {
      type: 'paragraph',
      text: 'Aplicado à laje de 4 polegadas, uma margem de 10% move o pedido de 33,33 pés cúbicos para 36,67 pés cúbicos, de 1,23 jardas cúbicas para 1,36 jardas cúbicas e de 56 sacos de mistura de 80 lb para 62. Pedir exatamente o volume geométrico arrisca faltar material no meio da concretagem, onde uma segunda descarga significa uma junta fria; pedir muito além do que o canteiro precisa desperdiça orçamento e deixa material para descartar. Anote a margem que escolheu e por que.',
    },
    {
      type: 'heading',
      level: 2,
      id: 'faq',
      text: 'Perguntas frequentes',
    },
    {
      type: 'faq',
      items: [
        {
          question: 'Quanto de concreto tem numa laje de 10 ft × 10 ft a 4 polegadas?',
          answer:
            '33,33 pés cúbicos, ou seja 1,23 jardas cúbicas, antes de qualquer margem. Com 10% de margem o pedido passa para 36,67 pés cúbicos, ou 1,36 jardas cúbicas.',
        },
        {
          question: 'Quanto de concreto é preciso a 6 polegadas?',
          answer:
            '50,00 pés cúbicos, ou seja 1,85 jardas cúbicas. Isso é exatamente 1,5 vezes a laje de 4 polegadas, porque 6 polegadas é 1,5 vezes 4 polegadas.',
        },
        {
          question: 'Quantos sacos de concreto eu preciso?',
          answer:
            'A 4 polegadas: 56 de 80 lb ou 75 de 60 lb sem margem, e 62 de 80 lb ou 82 de 60 lb com 10%. A 6 polegadas: 84 de 80 lb ou 112 de 60 lb sem margem, e 92 de 80 lb ou 123 de 60 lb com 10%.',
        },
        {
          question: 'Devo pedir exatamente o volume calculado?',
          answer:
            'Não. O número calculado é o volume de uma caixa ideal. Concretagens reais perdem ou ganham volume por variação do subsolo, deformação da fôrma e manuseio, então acrescente uma margem que você escolheu para o seu próprio canteiro e confira se há um mínimo do fornecedor.',
        },
        {
          question: 'O que sai mais barato, concreto pronto ou em sacos?',
          answer:
            'Depende dos preços locais de sacos, do preço do fornecedor por jarda cúbica e de qualquer mínimo por carga curta. Compare o custo da contagem exata de sacos com o preço entregue incluindo esse mínimo, e some a mão de obra de misturar sacos à mão.',
        },
      ],
    },
    {
      type: 'heading',
      level: 2,
      id: 'calculator-cta',
      text: 'Calcule a sua própria quantidade de concreto',
    },
    {
      type: 'paragraph',
      text: 'Os números acima são específicos para 10 ft × 10 ft em duas espessuras. Para qualquer outro retângulo, informe as dimensões e a margem na calculadora e leia o volume base, o volume de pedido, as jardas cúbicas, os pés cúbicos e as duas contagens de sacos lado a lado.',
    },
    {
      type: 'calculator-cta',
      view: 'concrete-slab-calculator',
      title: 'Calculadora de Laje de Concreto do MixTally',
      body: 'Imperiais ou métricos, um controle de margem de 0 a 20% e contagens de sacos para misturas de 80 lb e 60 lb, com o volume geométrico separado da quantidade de pedido.',
    },
  ],
};

const tenByTenSlabFr: ArticleTranslation = {
  imageAlt: 'Illustration isométrique d’une dalle carrée en béton avec des flèches de cote sur une grille graduée',
  ogImageAlt: 'Illustration isométrique d’une dalle carrée en béton avec des flèches de cote sur une grille graduée',
  title: 'Combien de béton faut-il pour une dalle de 10x10 ?',
  description:
    'Une dalle de 10x10 demande 1,23 yards cubes à 4 pouces et 1,85 à 6 pouces. Voyez le calcul, les sacs, la marge et les options de livraison.',
  excerpt:
    'Volume exact d’une dalle de 10x10 à 4 et 6 pouces, les sacs qui en découlent et la quantité à commander en plus selon l’état du chantier.',
  blocks: [
    {
      type: 'heading',
      level: 2,
      id: 'slab-quantity',
      text: 'Combien de béton faut-il pour une dalle de 10x10 ?',
    },
    {
      type: 'callout',
      tone: 'note',
      title: 'Réponse rapide',
      body: 'Une dalle de 10 ft × 10 ft à 4 pouces d’épaisseur fait 33,33 pieds cubes, soit 1,23 yards cubes. À 6 pouces, elle fait 50,00 pieds cubes, soit 1,85 yards cubes. Ce sont des volumes géométriques exacts avant toute marge : avec 10 % de marge, la commande passe à 36,67 pieds cubes (1,36 yards cubes) et à 55,00 pieds cubes (2,04 yards cubes).',
    },
    {
      type: 'paragraph',
      text: 'Une dalle de 10 sur 10 couvre 100 pieds carrés, soit 11,11 yards carrés de surface au plan. Ce chiffre ne change jamais. Tout ce qui suit découle d’une seule seconde donnée : l’épaisseur de la dalle. À 4 pouces, la dalle mesure un tiers de pied de profondeur et contient donc 33,33 pieds cubes de béton. À 6 pouces, elle mesure un demi-pied et en contient 50,00. Six pouces font une fois et demie quatre pouces, et le volume répond exactement dans cette proportion.',
    },
    {
      type: 'paragraph',
      text: 'L’épaisseur n’est donc pas un détail à trancher après le calcul du volume. C’est la donnée qui décide de la commande. Reprenez-la sur le plan ou dans le cahier des charges, jamais une valeur par défaut : une terrasse, un sol de garage et la fondation d’un abri peuvent tous faire 10 ft × 10 ft et demander pourtant des quantités très différentes. La méthode complète derrière chaque chiffre de cette page est détaillée dans l’article compagnon sur le calcul du volume de béton d’une dalle, qui couvre la formule générale en unités impériales et métriques.',
    },
    {
      type: 'calculator-cta',
      view: 'concrete-slab-calculator',
      title: 'Calculatrice de dalle en béton',
      body: 'Besoin d’une autre taille de dalle ? Saisissez longueur, largeur, épaisseur et une marge pour obtenir les pieds cubes, les yards cubes, le décompte des sacs et un aperçu 3D interactif dans l’un ou l’autre système d’unités.',
    },
    {
      type: 'heading',
      level: 2,
      id: 'how-to-calculate',
      text: 'Comment calculer la quantité',
    },
    {
      type: 'paragraph',
      text: 'Le calcul comporte cinq étapes : mesurer le rectangle, convertir l’épaisseur dans l’unité de la longueur et de la largeur, multiplier pour obtenir les pieds cubes, diviser par 27 pour atteindre les yards cubes, puis ajouter une marge pour ce que le chantier consommera réellement.',
    },
    {
      type: 'figure',
      src: VOLUME_FORMULA_FIGURE.src,
      alt: 'Cinq étapes numérotées montrant la conversion de l’épaisseur de la dalle en une quantité commandée en yards cubes',
      caption: 'Les cinq étapes, de l’épaisseur de la dalle à la quantité commandée',
      width: VOLUME_FORMULA_FIGURE.width,
      height: VOLUME_FORMULA_FIGURE.height,
    },
    { type: 'formula', expression: 'A = L × W' },
    { type: 'formula', expression: 'T (ft) = T (in) ÷ 12' },
    { type: 'formula', expression: 'V (ft³) = A × T' },
    { type: 'formula', expression: 'V (yd³) = V (ft³) ÷ 27' },
    { type: 'formula', expression: 'V_order = V × (1 + allowance)' },
    {
      type: 'heading',
      level: 3,
      id: 'step-1-measure',
      text: 'Étape 1 : mesurer la dalle',
    },
    {
      type: 'paragraph',
      text: 'La longueur et la largeur sont les dimensions extérieures de la dalle finie, 10 ft chacune ici, ce qui donne une surface au plan de 100 pieds carrés. Mesurez sur la surface que le béton remplira et non sur les planches de banches, et vérifiez que les angles sont droits en comparant les diagonales : deux diagonales égales confirment que le rectangle est juste.',
    },
    {
      type: 'heading',
      level: 3,
      id: 'step-2-convert',
      text: 'Étape 2 : convertir l’épaisseur en pieds',
    },
    {
      type: 'paragraph',
      text: 'Les plans annotent l’épaisseur en pouces, convertissez donc avant de multiplier. Quatre pouces valent 4 ÷ 12 = 0,33333 ft et six pouces valent 6 ÷ 12 = 0,50000 ft. Omettre cette conversion, c’est l’erreur classique du facteur 12 : elle renvoie 400 au lieu de 33,33, un chiffre douze fois trop grand.',
    },
    {
      type: 'heading',
      level: 3,
      id: 'step-3-cubic-feet',
      text: 'Étape 3 : multiplier pour obtenir les pieds cubes',
    },
    {
      type: 'list',
      ordered: true,
      items: [
        'Surface au plan : 10 × 10 = 100 ft²',
        'Épaisseur en pieds : 4 ÷ 12 = 0,33333 ft',
        'Volume à 4 in : 100 × 0,33333 = 33,333 ft³',
        'Volume à 6 in : 100 × 0,50000 = 50,000 ft³',
      ],
    },
    {
      type: 'heading',
      level: 3,
      id: 'step-4-cubic-yards',
      text: 'Étape 4 : convertir en yards cubes',
    },
    {
      type: 'paragraph',
      text: 'Le béton prêt à l’emploi se livre au yard cube, divisez donc les pieds cubes par 27. À 4 pouces, 33,333 ÷ 27 = 1,2346 yards cubes, annoncés comme 1,23. À 6 pouces, 50,000 ÷ 27 = 1,8519 yards cubes, annoncés comme 1,85. Conservez toute la précision pendant cette division et n’arrondissez que les chiffres que vous écrivez, car arrondir deux fois — une fois en pieds cubes puis en yards cubes — déplace la réponse sans qu’on le voie.',
    },
    {
      type: 'heading',
      level: 3,
      id: 'step-5-allowance',
      text: 'Étape 5 : ajouter la marge de commande',
    },
    {
      type: 'paragraph',
      text: 'Les chiffres ci-dessus décrivent une boîte idéale à parois droites. Les dalles réelles consomment davantage que la boîte idéale : un pourcentage de marge est donc appliqué avant de transmettre le chiffre à un fournisseur ou de s’en servir pour compter les sacs.',
    },
    {
      type: 'table',
      headers: ['Épaisseur', 'Base (yd³)', '+5% (yd³)', '+10% (yd³)', '+10% (ft³)'],
      rows: [
        ['4 in', '1,23', '1,30', '1,36', '36,67'],
        ['6 in', '1,85', '1,94', '2,04', '55,00'],
      ],
    },
    {
      type: 'callout',
      tone: 'warning',
      title: 'N’arrondissez pas avant de diviser',
      body: 'Annoncer 1,23 yards cubes puis utiliser ce chiffre comme valeur de travail perd les 0,0046 yards cubes supprimés par l’arrondi, et répéter cette habitude sur plusieurs coulées finit par se sentir. Gardez 1,2346 pendant tout le calcul de marge et n’arrondissez la quantité finale qu’une seule fois.',
    },
    {
      type: 'heading',
      level: 2,
      id: 'thickness-comparison',
      text: '4 pouces contre 6 pouces',
    },
    {
      type: 'paragraph',
      text: 'Les deux épaisseurs décrivent la même emprise, la comparaison est donc purement proportionnelle. Six pouces de béton font une fois et demie quatre pouces, soit 50,00 pieds cubes contre 33,33 pieds cubes, 1,85 yards cubes contre 1,23 yards cubes, et 28 sacs de 80 lb de plus.',
    },
    {
      type: 'table',
      headers: ['Épaisseur', 'Volume (ft³)', 'Volume (yd³)', 'Sacs de 80 lb', 'Sacs de 60 lb'],
      rows: [
        ['4 in', '33,33', '1,23', '56', '75'],
        ['6 in', '50,00', '1,85', '84', '112'],
        ['Écart', '+16,67', '+0,62', '+28', '+37'],
      ],
    },
    {
      type: 'paragraph',
      text: 'Les 0,62 yards cubes supplémentaires sont rarement le seul facteur décisif, mais ils font la différence entre deux stratégies d’approvisionnement, et la différence entre une dalle conforme au plan et une dalle qui ne l’est pas. Choisissez l’épaisseur selon l’usage prévu et la prescription structurelle ; le calcul de quantité indique simplement ce que ce choix coûte en matériau.',
    },
    {
      type: 'figure',
      src: SLAB_CROSS_SECTION_FIGURE.src,
      alt: 'Illustration en coupe d’une dalle en béton posée sur une base granulaire compactée et le sol naturel',
      caption: 'Coupe : l’épaisseur de béton repose sur une assise granulaire compactée',
      width: SLAB_CROSS_SECTION_FIGURE.width,
      height: SLAB_CROSS_SECTION_FIGURE.height,
    },
    {
      type: 'heading',
      level: 2,
      id: 'bag-quantities',
      text: 'Béton en sacs : compter les sacs de 80 lb et de 60 lb',
    },
    {
      type: 'paragraph',
      text: 'Le mélange en sacs s’achète au sac et non au volume : il faut donc diviser le volume par le rendement d’un seul sac et toujours arrondir à la hausse. Un sac de 80 lb produit 0,60 pied cube de béton frais et un sac de 60 lb produit 0,45 pied cube — les mêmes chiffres que la calculatrice MixTally et les rendements publiés pour le béton en sacs QUIKRETE.',
    },
    {
      type: 'formula',
      expression: 'bags = ⌈ total ft³ ÷ bag yield ⌉',
      note: 'Un sac de 80 lb donne 0,60 ft³ ; un sac de 60 lb donne 0,45 ft³.',
    },
    {
      type: 'table',
      headers: ['Taille du sac', 'Rendement (ft³)', 'Sacs par yd³', 'À 4 in', 'À 6 in'],
      rows: [
        ['80 lb', '0,60', '45', '56', '84'],
        ['60 lb', '0,45', '60', '75', '112'],
      ],
    },
    {
      type: 'paragraph',
      text: 'Pour la dalle de 4 pouces, le calcul est 33,333 ÷ 0,60 = 55,6, arrondi à la hausse à 56 sacs ; avec des sacs de 60 lb, 33,333 ÷ 0,45 = 74,1, arrondi à la hausse à 75. Par yard cube, les décomptes sont exacts : 27 ÷ 0,60 = 45 sacs de quatre-vingts livres et 27 ÷ 0,45 = 60 sacs de soixante livres. Appliquer la marge avant de diviser porte les totaux à 62 et 82 sacs à 4 pouces, et à 92 et 123 sacs à 6 pouces.',
    },
    {
      type: 'callout',
      tone: 'note',
      title: 'Comptez les sacs à partir des pieds cubes, jamais des yards arrondis',
      body: 'Diviser les 1,23 yards cubes annoncés par 0,60 donne un nombre sans portée, et reconvertir ces 1,23 en pieds cubes donne 33,21 au lieu de 33,33. Comptez les sacs à partir des pieds cubes non arrondis pour que l’arrondi n’ait lieu qu’une fois, au passage au sac.',
    },
    {
      type: 'heading',
      level: 2,
      id: 'ready-mix-vs-bags',
      text: 'Béton prêt à l’emploi ou béton en sacs',
    },
    {
      type: 'paragraph',
      text: 'Une quantité comprise entre 1,23 et 2,04 yards cubes se situe là où les deux voies de livraison sont réalistes. Le mélange en sacs permet d’acheter exactement le décompte produit par le calcul et de garder les sacs scellés pour plus tard. Le béton prêt à l’emploi est dosé au volume à l’usine, arrive prêt à se déverser et comporte en général un minimum fournisseur pour les petites charges : vérifiez ce qui s’applique avant de tenir le chiffre calculé pour la quantité facturée.',
    },
    {
      type: 'figure',
      src: DELIVERY_COMPARISON_FIGURE.src,
      alt: 'Illustration en deux volets d’une toupie de béton prêt à l’emploi se déversant dans une banché, à côté de sacs empilés et d’une bétonnière',
      caption: 'Béton prêt à l’emploi déversé par gouttière à gauche, mélange en sacs préparé sur le chantier à droite',
      width: DELIVERY_COMPARISON_FIGURE.width,
      height: DELIVERY_COMPARISON_FIGURE.height,
    },
    {
      type: 'table',
      headers: ['Critère', 'Prêt à l’emploi', 'En sacs'],
      rows: [
        ['Unité de commande', 'Yards cubes du calcul', 'Sacs individuels du décompte'],
        ['Petites coulées', 'Soumis à un minimum fournisseur', 'Achetez exactement ce qu’il faut'],
        ['Manutention', 'Livré et déversé dans les banches', 'Mélangé, porté et mis en œuvre à la main'],
        ['Stockage', 'À mettre en œuvre en une seule fois', 'Les sacs scellés se conservent au sec'],
        ['Mélange', 'Dosé à l’usine', 'Mélangé sur le chantier, donc l’eau se contrôle'],
      ],
    },
    {
      type: 'paragraph',
      text: 'Quelle que soit la voie choisie, la quantité ne change pas. Le volume d’une dalle de 10 ft × 10 ft est une propriété de sa géométrie ; la livraison ne fait que changer la manière dont ce volume est acheté, transporté et mis en œuvre.',
    },
    {
      type: 'heading',
      level: 2,
      id: 'ordering-allowance',
      text: 'Marge de commande : quoi transmettre',
    },
    {
      type: 'paragraph',
      text: 'Une marge de commande couvre l’écart entre le rectangle idéal et la dalle réellement construite. Son ampleur dépend du chantier et non d’une règle universelle : c’est pourquoi la calculatrice expose un curseur de 0 à 20 %, avec 10 % comme point de départ.',
    },
    {
      type: 'list',
      items: [
        'Un sol coupé légèrement trop bas, si bien que le béton remplit plus de profondeur que le plan ne le montre.',
        'Des banches qui s’écartent ou sortent d’aplomb sous la pression de la coulée.',
        'Une assise qui n’est pas parfaitement plane, avec des creux qui consomment du volume supplémentaire.',
        'Les déversements, les pertes par gouttière et le matériau resté dans la bétonnière en fin de coulée.',
        'La finition, le régalage et le travail autour des bords et des pénétrations.',
        'Un minimum fournisseur qui arrondit une petite commande à la hausse, quelle que soit la calcul.',
      ],
    },
    {
      type: 'paragraph',
      text: 'Appliquée à la dalle de 4 pouces, une marge de 10 % fait passer la commande de 33,33 pieds cubes à 36,67 pieds cubes, de 1,23 yards cubes à 1,36 yards cubes, et de 56 sacs de mélange de 80 lb à 62. Commander exactement le volume géométrique risque un manquant au milieu de la coulée, où une seconde livraison signifie un joint de reprise ; commander bien au-delà des besoins du chantier gaspille le budget et laisse du matériau à évacuer. Notez la marge choisie et pourquoi.',
    },
    {
      type: 'heading',
      level: 2,
      id: 'faq',
      text: 'Questions fréquentes',
    },
    {
      type: 'faq',
      items: [
        {
          question: 'Combien de béton y a-t-il dans une dalle de 10 ft × 10 ft à 4 pouces ?',
          answer:
            '33,33 pieds cubes, soit 1,23 yards cubes, avant toute marge. Avec 10 % de marge, la commande passe à 36,67 pieds cubes, soit 1,36 yards cubes.',
        },
        {
          question: 'Combien de béton faut-il à 6 pouces ?',
          answer:
            '50,00 pieds cubes, soit 1,85 yards cubes. C’est exactement 1,5 fois la dalle de 4 pouces, car 6 pouces vaut 1,5 fois 4 pouces.',
        },
        {
          question: 'Combien de sacs de béton faut-il ?',
          answer:
            'À 4 pouces : 56 × 80 lb ou 75 × 60 lb sans marge, et 62 × 80 lb ou 82 × 60 lb avec 10 %. À 6 pouces : 84 × 80 lb ou 112 × 60 lb sans marge, et 92 × 80 lb ou 123 × 60 lb avec 10 %.',
        },
        {
          question: 'Dois-je commander exactement le volume calculé ?',
          answer:
            'Non. Le chiffre calculé est le volume d’une boîte idéale. Les coulées réelles perdent ou gagnent du volume selon les variations de sol, la déformation des banches et la manutention ; ajoutez donc une marge choisie pour votre chantier et vérifiez si un minimum fournisseur s’applique.',
        },
        {
          question: 'Qu’est-ce qui coûte moins cher, le prêt à l’emploi ou le sac ?',
          answer:
            'Cela dépend des prix locaux des sacs, du prix fournisseur par yard cube et d’un éventuel minimum de livraison courte. Comparez le coût du décompte exact de sacs au prix livré, minimum compris, et intégrez la main-d’œuvre de mélange manuel.',
        },
      ],
    },
    {
      type: 'heading',
      level: 2,
      id: 'calculator-cta',
      text: 'Calculez votre propre quantité de béton',
    },
    {
      type: 'paragraph',
      text: 'Les chiffres ci-dessus visent 10 ft × 10 ft à deux épaisseurs. Pour tout autre rectangle, saisissez les dimensions et la marge dans la calculette et lisez côte à côte le volume de base, le volume de commande, les yards cubes, les pieds cubes et les deux décomptes de sacs.',
    },
    {
      type: 'calculator-cta',
      view: 'concrete-slab-calculator',
      title: 'Calculatrice de dalle en béton MixTally',
      body: 'Impérial ou métrique, un curseur de marge de 0 à 20 % et des décomptes de sacs pour les mélanges de 80 lb et 60 lb, avec le volume géométrique séparé de la quantité commandée.',
    },
  ],
};

const tenByTenSlabDe: ArticleTranslation = {
  imageAlt: 'Isometrische Illustration einer quadratischen Betonplatte mit Maßpfeilen auf einem vermaßten Raster',
  ogImageAlt: 'Isometrische Illustration einer quadratischen Betonplatte mit Maßpfeilen auf einem vermaßten Raster',
  title: 'Wie viel Beton brauche ich für eine 10x10-Platte?',
  description:
    'Eine 10x10-Platte braucht bei 4 Zoll 1,23 Kubikyard und bei 6 Zoll 1,85. Sehen Sie die Rechnung, die Säcke, den Zuschlag und die Lieferoptionen.',
  excerpt:
    'Exaktes Volumen für eine 10x10-Platte bei 4 und 6 Zoll, die sich daraus ergebenden Sackzahlen und wie viel mehr man für die Bedingungen der Baustelle bestellen soll.',
  blocks: [
    {
      type: 'heading',
      level: 2,
      id: 'slab-quantity',
      text: 'Wie viel Beton braucht eine 10x10-Platte?',
    },
    {
      type: 'callout',
      tone: 'note',
      title: 'Kurze Antwort',
      body: 'Eine 10 ft × 10 ft Platte mit 4 Zoll Dicke misst 33,33 Kubikfuß, also 1,23 Kubikyard. Bei 6 Zoll sind es 50,00 Kubikfuß, also 1,85 Kubikyard. Das sind exakte geometrische Volumina vor jedem Zuschlag: Bei 10 % Zuschlag wird aus der Bestellung 36,67 Kubikfuß (1,36 Kubikyard) und 55,00 Kubikfuß (2,04 Kubikyard).',
    },
    {
      type: 'paragraph',
      text: 'Eine 10 mal 10 Platte bedeckt 100 Quadratfuß, das sind 11,11 Quadratyard Grundfläche. Dieser Wert ändert sich nie. Alles Weitere stammt aus einem einzigen zweiten Eingabewert: der Dicke der Platte. Bei 4 Zoll ist die Platte ein Drittel Fuß tief und enthält 33,33 Kubikfuß Beton. Bei 6 Zoll ist sie einen halben Fuß tief und enthält 50,00 Kubikfuß. Sechs Zoll sind eineinhalb mal vier Zoll, und das Volumen verhält sich genau in diesem Verhältnis.',
    },
    {
      type: 'paragraph',
      text: 'Die Dicke ist damit kein Detail, das man nach der Volumenberechnung klärt. Sie ist die Eingabe, die die Bestellung festlegt. Nehmen Sie sie aus der Zeichnung oder der Spezifikation, nicht aus einem Standard: Eine Terrasse, ein Garageboden und eine Fundamentplatte für ein Schuppen können alle 10 ft × 10 ft groß sein und brauchen trotzdem wesentlich andere Mengen. Die vollständige Methode hinter jeder Zahl auf dieser Seite steht im Begleitartikel zur Berechnung des Betonvolumens einer Platte, der die allgemeine Formel in imperialen und metrischen Einheiten behandelt.',
    },
    {
      type: 'calculator-cta',
      view: 'concrete-slab-calculator',
      title: 'Betonplatten-Rechner',
      body: 'Brauchen Sie eine andere Plattengröße? Geben Sie Länge, Breite, Dicke und einen Zuschlag ein, um Kubikfuß, Kubikyard, Sackzahlen und eine interaktive 3D-Vorschau in beiden Einheitensystemen zu erhalten.',
    },
    {
      type: 'heading',
      level: 2,
      id: 'how-to-calculate',
      text: 'Wie man die Menge berechnet',
    },
    {
      type: 'paragraph',
      text: 'Die Rechnung hat fünf Schritte: das Rechteck vermessen, die Dicke in dieselbe Einheit wie Länge und Breite umrechnen, multiplizieren zu Kubikfuß, durch 27 teilen zu Kubikyard und dann einen Zuschlag für das hinzufügen, was die Baustelle tatsächlich verbraucht.',
    },
    {
      type: 'figure',
      src: VOLUME_FORMULA_FIGURE.src,
      alt: 'Fünf nummerierte Schritte, die die Umrechnung der Plattendicke in eine Bestellmenge in Kubikyard zeigen',
      caption: 'Die fünf Schritte von der Plattendicke bis zur Bestellmenge',
      width: VOLUME_FORMULA_FIGURE.width,
      height: VOLUME_FORMULA_FIGURE.height,
    },
    { type: 'formula', expression: 'A = L × W' },
    { type: 'formula', expression: 'T (ft) = T (in) ÷ 12' },
    { type: 'formula', expression: 'V (ft³) = A × T' },
    { type: 'formula', expression: 'V (yd³) = V (ft³) ÷ 27' },
    { type: 'formula', expression: 'V_order = V × (1 + allowance)' },
    {
      type: 'heading',
      level: 3,
      id: 'step-1-measure',
      text: 'Schritt 1: die Platte vermessen',
    },
    {
      type: 'paragraph',
      text: 'Länge und Breite sind die äußeren Maße von Flanke zu Flanke der fertigen Platte, hier beide 10 ft, was eine Grundfläche von 100 Quadratfuß ergibt. Messen Sie über die Fläche, die der Beton füllen wird, und nicht über die Schalungsbretter, und prüfen Sie die rechten Winkel, indem Sie die Diagonalen vergleichen: Zwei gleiche Diagonalen bestätigen, dass das Rechteck stimmt.',
    },
    {
      type: 'heading',
      level: 3,
      id: 'step-2-convert',
      text: 'Schritt 2: die Dicke in Fuß umrechnen',
    },
    {
      type: 'paragraph',
      text: 'Zeichnungen notieren die Dicke in Zoll, rechnen Sie also vor dem Multiplizieren um. Vier Zoll sind 4 ÷ 12 = 0,33333 ft und sechs Zoll sind 6 ÷ 12 = 0,50000 ft. Diese Umrechnung zu überspringen ist der klassische Faktor-12-Fehler: Er liefert 400 statt 33,33, eine zwölfmal zu große Zahl.',
    },
    {
      type: 'heading',
      level: 3,
      id: 'step-3-cubic-feet',
      text: 'Schritt 3: zu Kubikfuß multiplizieren',
    },
    {
      type: 'list',
      ordered: true,
      items: [
        'Grundfläche: 10 × 10 = 100 ft²',
        'Dicke in Fuß: 4 ÷ 12 = 0,33333 ft',
        'Volumen bei 4 in: 100 × 0,33333 = 33,333 ft³',
        'Volumen bei 6 in: 100 × 0,50000 = 50,000 ft³',
      ],
    },
    {
      type: 'heading',
      level: 3,
      id: 'step-4-cubic-yards',
      text: 'Schritt 4: in Kubikyard umrechnen',
    },
    {
      type: 'paragraph',
      text: 'Mischanlagen-Beton wird nach Kubikyard disponiert, teilen Sie die Kubikfuß also durch 27. Bei 4 Zoll ergibt 33,333 ÷ 27 = 1,2346 Kubikyard, gemeldet als 1,23. Bei 6 Zoll ergibt 50,000 ÷ 27 = 1,8519 Kubikyard, gemeldet als 1,85. Halten Sie die volle Genauigkeit durch diese Division und runden Sie nur die Zahlen, die Sie aufschreiben, denn zweimaliges Runden — einmal in Kubikfuß und dann in Kubikyard — verschiebt das Ergebnis unbemerkt.',
    },
    {
      type: 'heading',
      level: 3,
      id: 'step-5-allowance',
      text: 'Schritt 5: den Bestellzuschlag hinzufügen',
    },
    {
      type: 'paragraph',
      text: 'Die Zahlen oben beschreiben einen idealen Kasten mit geraden Wänden. Reale Platten verbrauchen mehr als der ideale Kasten, deshalb wird ein Prozentsatz als Zuschlag angewendet, bevor die Zahl an einen Lieferanten übergeben oder zum Zählen der Säcke verwendet wird.',
    },
    {
      type: 'table',
      headers: ['Dicke', 'Basis (yd³)', '+5% (yd³)', '+10% (yd³)', '+10% (ft³)'],
      rows: [
        ['4 in', '1,23', '1,30', '1,36', '36,67'],
        ['6 in', '1,85', '1,94', '2,04', '55,00'],
      ],
    },
    {
      type: 'callout',
      tone: 'warning',
      title: 'Nicht runden, bevor Sie teilen',
      body: 'Wer 1,23 Kubikyard meldet und diese Zahl danach als Arbeitswert behandelt, verliert die 0,0046 Kubikyard, die das Runden entfernt hat — und diese Gewohnheit über mehrere Güsse hinweg summiert sich. Führen Sie 1,2346 durch die Zuschlagsrechnung und runden Sie die endgültige Bestellmenge genau einmal.',
    },
    {
      type: 'heading',
      level: 2,
      id: 'thickness-comparison',
      text: '4 Zoll gegen 6 Zoll',
    },
    {
      type: 'paragraph',
      text: 'Beide Dicken beschreiben dieselbe Grundfläche, der Vergleich ist also rein proportional. Sechs Zoll Beton sind eineinhalb mal vier Zoll, also 50,00 Kubikfuß gegen 33,33 Kubikfuß, 1,85 Kubikyard gegen 1,23 Kubikyard und 28 Säcke zu 80 lb mehr.',
    },
    {
      type: 'table',
      headers: ['Dicke', 'Volumen (ft³)', 'Volumen (yd³)', '80-lb-Säcke', '60-lb-Säcke'],
      rows: [
        ['4 in', '33,33', '1,23', '56', '75'],
        ['6 in', '50,00', '1,85', '84', '112'],
        ['Differenz', '+16,67', '+0,62', '+28', '+37'],
      ],
    },
    {
      type: 'paragraph',
      text: 'Die zusätzlichen 0,62 Kubikyard sind selten für sich der entscheidende Faktor, aber sie sind der Unterschied zwischen zwei Bestellstrategien und der Unterschied zwischen einer Platte, die der Zeichnung entspricht, und einer, die es nicht tut. Wählen Sie die Dicke nach dem vorgesehenen Gebrauch und der statischen Spezifikation; die Mengenberechnung zeigt nur, was diese Entscheidung an Material kostet.',
    },
    {
      type: 'figure',
      src: SLAB_CROSS_SECTION_FIGURE.src,
      alt: 'Schnittzeichnung einer Betonplatte über einem verdichteten mineralischen Unterbau und natürlichem Boden',
      caption: 'Schnitt: Die Betondicke sitzt über einem verdichteten mineralischen Unterbau',
      width: SLAB_CROSS_SECTION_FIGURE.width,
      height: SLAB_CROSS_SECTION_FIGURE.height,
    },
    {
      type: 'heading',
      level: 2,
      id: 'bag-quantities',
      text: 'Sackbeton: 80-lb- und 60-lb-Säcke zählen',
    },
    {
      type: 'paragraph',
      text: 'Sackware wird pro Sack und nicht nach Volumen gekauft, deshalb muss das Volumen durch die Ausbeute eines einzelnen Sacks geteilt und immer aufgerundet werden. Ein 80-lb-Sack liefert 0,60 Kubikfuß frischen Beton und ein 60-lb-Sack liefert 0,45 Kubikfuß — dieselben Werte, die der MixTally-Rechner verwendet, und die für QUIKRETE-Sackbeton veröffentlichten Ausbeuten.',
    },
    {
      type: 'formula',
      expression: 'bags = ⌈ total ft³ ÷ bag yield ⌉',
      note: 'Ein 80-lb-Sack liefert 0,60 ft³; ein 60-lb-Sack liefert 0,45 ft³.',
    },
    {
      type: 'table',
      headers: ['Sackgröße', 'Ausbeute (ft³)', 'Säcke pro yd³', 'Bei 4 in', 'Bei 6 in'],
      rows: [
        ['80 lb', '0,60', '45', '56', '84'],
        ['60 lb', '0,45', '60', '75', '112'],
      ],
    },
    {
      type: 'paragraph',
      text: 'Für die 4-Zoll-Platte lautet die Rechnung 33,333 ÷ 0,60 = 55,6, aufgerundet auf 56 Säcke; mit 60-lb-Säcken sind es 33,333 ÷ 0,45 = 74,1, aufgerundet auf 75. Pro Kubikyard sind die Zahlen exakt: 27 ÷ 0,60 = 45 Säcke zu achtzig Pfund und 27 ÷ 0,45 = 60 Säcke zu sechzig Pfund. Wenden Sie den Zuschlag vor dem Teilen an, ändern sich die Summen auf 62 und 82 Säcke bei 4 Zoll sowie 92 und 123 Säcke bei 6 Zoll.',
    },
    {
      type: 'callout',
      tone: 'note',
      title: 'Säcke aus Kubikfuß zählen, nie aus gerundeten Kubikyard',
      body: 'Die gemeldeten 1,23 Kubikyard durch 0,60 zu teilen ergibt einen sinnlosen Wert, und das Zurückrechnen dieser 1,23 in Kubikfuß ergibt 33,21 statt 33,33. Zählen Sie die Säcke aus den ungerundeten Kubikfuß, damit das Runden genau einmal stattfindet — an der Sackgrenze.',
    },
    {
      type: 'heading',
      level: 2,
      id: 'ready-mix-vs-bags',
      text: 'Mischanlagen-Beton oder Sackbeton',
    },
    {
      type: 'paragraph',
      text: 'Eine Menge zwischen 1,23 und 2,04 Kubikyard liegt dort, wo beide Lieferwege realistisch sind. Sackware erlaubt es, genau die Anzahl zu kaufen, die die Rechnung ergibt, und ungeöffnete Säcke für später aufzubewahren. Mischanlagen-Beton wird im Werk nach Volumen dosiert, kommt lieferbereit an und hat bei kleinen Mengen in der Regel ein Lieferanten-Minimum; klären Sie, was gilt, bevor Sie davon ausgehen, dass die berechnete Zahl die Menge ist, die Ihnen in Rechnung gestellt wird.',
    },
    {
      type: 'figure',
      src: DELIVERY_COMPARISON_FIGURE.src,
      alt: 'Geteilte Illustration eines Mischanlagen-Fahrzeugs, das in eine Schalung ablädt, neben gestapelten Säcken und einem Betonmischer',
      caption: 'Mischanlagen-Beton wird links über die Rinne abgeladen, Sackware wird rechts auf der Baustelle angerührt',
      width: DELIVERY_COMPARISON_FIGURE.width,
      height: DELIVERY_COMPARISON_FIGURE.height,
    },
    {
      type: 'table',
      headers: ['Kriterium', 'Mischanlagen-Beton', 'Sackware'],
      rows: [
        ['Bestelleinheit', 'Kubikyard aus der Rechnung', 'Einzelne Säcke aus der Zählung'],
        ['Kleine Gussmengen', 'Lieferanten-Mindestmenge', 'Genau das kaufen, was gebraucht wird'],
        ['Handhabung', 'Geliefert und in die Schalung abgeladen', 'Angemischt, getragen und von Hand eingebaut'],
        ['Lagerung', 'Muss in einem Arbeitsgang eingebaut werden', 'Ungeöffnete Säcke bleiben im Trockenen erhalten'],
        ['Anmischen', 'Im Werk dosiert', 'Auf der Baustelle angerührt, daher kommt es auf die Wassermenge an'],
      ],
    },
    {
      type: 'paragraph',
      text: 'Welchen Weg man auch wählt, die Menge ändert sich nicht. Das Volumen einer 10 ft × 10 ft Platte ist eine Eigenschaft ihrer Geometrie; die Lieferung ändert nur, wie dieses Volumen gekauft, transportiert und eingebaut wird.',
    },
    {
      type: 'heading',
      level: 2,
      id: 'ordering-allowance',
      text: 'Bestellzuschlag: was man übergibt',
    },
    {
      type: 'paragraph',
      text: 'Ein Bestellzuschlag deckt die Lücke zwischen dem idealen Rechteck und der tatsächlich gebauten Platte ab. Wie groß er sein muss, hängt von der Baustelle ab und nicht von einer universellen Regel, weshalb der Rechner einen Regler von 0 bis 20 % mit 10 % als Startpunkt anbietet.',
    },
    {
      type: 'list',
      items: [
        'Ein zu tief gegrabener Untergrund, sodass Beton mehr Tiefe füllt als die Zeichnung zeigt.',
        'Schalungen, die sich ausbeulen oder unter dem Druck des Gusses aus dem Lot geraten.',
        'Ein Untergrund, der nicht perfekt eben ist, mit Senken, die zusätzliches Volumen aufzehren.',
        'Verschüttungen, Rinnenverluste und Material, das am Ende des Gusses im Mischer bleibt.',
        'Glätten, Abziehen und Arbeiten um Kanten und Durchdringungen herum.',
        'Ein Lieferanten-Minimum, das eine kleine Bestellung unabhängig von der Rechnung aufrundet.',
      ],
    },
    {
      type: 'paragraph',
      text: 'Auf die 4-Zoll-Platte angewendet, verschiebt ein Zuschlag von 10 % die Bestellung von 33,33 Kubikfuß auf 36,67 Kubikfuß, von 1,23 Kubikyard auf 1,36 Kubikyard und von 56 Säcken 80-lb-Mischung auf 62. Genau das geometrische Volumen zu bestellen riskiert einen Mangel mitten im Guss, bei dem eine zweite Charge eine Kaltfuge bedeutet; weit über das hinaus zu bestellen, was die Baustelle braucht, verschenkt Budget und lässt Material zum Entsorgen. Notieren Sie den Zuschlag, den Sie gewählt haben, und warum.',
    },
    {
      type: 'heading',
      level: 2,
      id: 'faq',
      text: 'Häufig gestellte Fragen',
    },
    {
      type: 'faq',
      items: [
        {
          question: 'Wie viel Beton steckt in einer 10 ft × 10 ft Platte bei 4 Zoll?',
          answer:
            '33,33 Kubikfuß, also 1,23 Kubikyard, vor jedem Zuschlag. Mit 10 % Zuschlag wird aus der Bestellung 36,67 Kubikfuß oder 1,36 Kubikyard.',
        },
        {
          question: 'Wie viel Beton braucht es bei 6 Zoll?',
          answer:
            '50,00 Kubikfuß, also 1,85 Kubikyard. Das ist genau das 1,5-fache der 4-Zoll-Platte, denn 6 Zoll sind 1,5 mal 4 Zoll.',
        },
        {
          question: 'Wie viele Betonsäcke brauche ich?',
          answer:
            'Bei 4 Zoll: 56 × 80 lb oder 75 × 60 lb ohne Zuschlag und 62 × 80 lb oder 82 × 60 lb bei 10 %. Bei 6 Zoll: 84 × 80 lb oder 112 × 60 lb ohne Zuschlag und 92 × 80 lb oder 123 × 60 lb bei 10 %.',
        },
        {
          question: 'Soll ich exakt das berechnete Volumen bestellen?',
          answer:
            'Nein. Die berechnete Zahl ist das Volumen eines idealen Kastens. Reale Güsse verlieren oder gewinnen Volumen durch Untergrundschwankungen, Schalungsverformung und Handhabung; addieren Sie daher einen Zuschlag, den Sie für Ihre eigene Baustelle gewählt haben, und prüfen Sie, ob ein Lieferanten-Minimum gilt.',
        },
        {
          question: 'Was ist günstiger, Mischanlagen-Beton oder Sackbeton?',
          answer:
            'Das hängt von den lokalen Sackpreisen, dem Preis pro Kubikyard und einem etwaigen Kurzlieferungs-Minimum ab. Vergleichen Sie die Kosten der exakten Sackzahl mit dem gelieferten Preis inklusive dieses Minimums und berücksichtigen Sie den Aufwand, Säcke von Hand anzumischen.',
        },
      ],
    },
    {
      type: 'heading',
      level: 2,
      id: 'calculator-cta',
      text: 'Berechnen Sie Ihre eigene Betonmenge',
    },
    {
      type: 'paragraph',
      text: 'Die Zahlen oben gelten für 10 ft × 10 ft bei zwei Dicken. Für jedes andere Rechteck geben Sie Maße und Zuschlag in den Rechner ein und lesen Grundvolumen, Bestellvolumen, Kubikyard, Kubikfuß und beide Sackzahlen nebeneinander ab.',
    },
    {
      type: 'calculator-cta',
      view: 'concrete-slab-calculator',
      title: 'MixTally-Betonplatten-Rechner',
      body: 'Imperial oder metrisch, ein Zuschlagregler von 0 bis 20 % und Sackzahlen für 80-lb- und 60-lb-Mischungen, mit getrennt gehaltenem geometrischem Volumen und Bestellmenge.',
    },
  ],
};

const tenByTenSlabArticle: ArticleDefinition = {
  lang: 'en',
  translationGroup: 'concrete-10x10-slab',
  slug: 'how-much-concrete-do-i-need-for-a-10x10-slab',
  category: 'concrete',
  title: 'How Much Concrete Do I Need for a 10x10 Slab?',
  description:
    'A 10x10 slab needs 1.23 cubic yards at 4 inches and 1.85 at 6 inches. See the full calculation, bag counts, waste allowance and delivery options.',
  excerpt:
    'Exact volume for a 10x10 slab at 4 and 6 inches, the bag counts that follow from it, and how much extra to order for site conditions.',
  publishedAt: '2026-10-05',
  readingTimeMinutes: 8,
  image: TEN_BY_TEN_IMAGE,
  ogImage: TEN_BY_TEN_IMAGE,
  featured: false,
  relatedCalculatorViews: ['concrete-slab-calculator'],
  relatedArticleSlugs: ['how-to-calculate-concrete-volume-for-a-slab', 'how-to-calculate-yards-of-concrete', 'concrete-slab-and-driveway-cost-guide'],
  blocks: [
    {
      type: 'heading',
      level: 2,
      id: 'slab-quantity',
      text: 'How much concrete does a 10x10 slab need?',
    },
    {
      type: 'callout',
      tone: 'note',
      title: 'Quick answer',
      body: 'A 10 ft × 10 ft slab at 4 inches thick is 33.33 cubic feet, which is 1.23 cubic yards. At 6 inches it is 50.00 cubic feet, which is 1.85 cubic yards. Those are exact geometric volumes before any allowance: at a 10% allowance the order becomes 36.67 cubic feet (1.36 cubic yards) and 55.00 cubic feet (2.04 cubic yards).',
    },
    {
      type: 'paragraph',
      text: 'A 10 by 10 slab covers 100 square feet, which is 11.11 square yards of plan area. That figure never changes. Everything that follows comes from a single second input: the thickness of the slab. At 4 inches the slab is one third of a foot deep, so it holds 33.33 cubic feet of concrete. At 6 inches it is half a foot deep, so it holds 50.00 cubic feet. Six inches is one and a half times four inches, and the volume responds in exactly the same proportion.',
    },
    {
      type: 'paragraph',
      text: 'Thickness is therefore not a detail to settle after the volume is calculated. It is the input that decides the order. Take it from the drawing or the specification, not from a default: a patio, a garage floor and a shed base can all be 10 ft × 10 ft and still need materially different quantities. The worked method behind every number on this page is set out in the companion article on calculating concrete volume for a slab, which covers the general formula in imperial and metric units.',
    },
    {
      type: 'calculator-cta',
      view: 'concrete-slab-calculator',
      title: 'Concrete Slab Calculator',
      body: 'Need a different slab size? Enter length, width, thickness and an allowance to get cubic feet, cubic yards, bag counts and an interactive 3D preview in either unit system.',
    },
    {
      type: 'heading',
      level: 2,
      id: 'how-to-calculate',
      text: 'How to calculate the quantity',
    },
    {
      type: 'paragraph',
      text: 'The calculation has five steps: measure the rectangle, convert the thickness into the same unit as the length and width, multiply to cubic feet, divide by 27 to reach cubic yards, then add an allowance for what the site will actually consume.',
    },
    {
      type: 'figure',
      src: VOLUME_FORMULA_FIGURE.src,
      alt: VOLUME_FORMULA_FIGURE.alt,
      caption: 'The five steps from slab thickness to an order quantity',
      width: VOLUME_FORMULA_FIGURE.width,
      height: VOLUME_FORMULA_FIGURE.height,
    },
    { type: 'formula', expression: 'A = L × W' },
    { type: 'formula', expression: 'T (ft) = T (in) ÷ 12' },
    { type: 'formula', expression: 'V (ft³) = A × T' },
    { type: 'formula', expression: 'V (yd³) = V (ft³) ÷ 27' },
    { type: 'formula', expression: 'V_order = V × (1 + allowance)' },
    {
      type: 'heading',
      level: 3,
      id: 'step-1-measure',
      text: 'Step 1: measure the slab',
    },
    {
      type: 'paragraph',
      text: 'Length and width are the outside face-to-face dimensions of the finished slab, both 10 ft here, giving a plan area of 100 square feet. Measure over the area the concrete will fill rather than over the formwork boards, and check the corners are square by comparing the diagonals: two equal diagonals confirm the rectangle is true.',
    },
    {
      type: 'heading',
      level: 3,
      id: 'step-2-convert',
      text: 'Step 2: convert thickness to feet',
    },
    {
      type: 'paragraph',
      text: 'Drawings annotate thickness in inches, so convert before multiplying. Four inches is 4 ÷ 12 = 0.33333 ft and six inches is 6 ÷ 12 = 0.50000 ft. Skipping this conversion is the classic factor-of-12 error: it returns 400 instead of 33.33, a figure twelve times too large.',
    },
    {
      type: 'heading',
      level: 3,
      id: 'step-3-cubic-feet',
      text: 'Step 3: multiply to cubic feet',
    },
    {
      type: 'list',
      ordered: true,
      items: [
        'Plan area: 10 × 10 = 100 ft²',
        'Thickness in feet: 4 ÷ 12 = 0.33333 ft',
        'Volume at 4 in: 100 × 0.33333 = 33.333 ft³',
        'Volume at 6 in: 100 × 0.50000 = 50.000 ft³',
      ],
    },
    {
      type: 'heading',
      level: 3,
      id: 'step-4-cubic-yards',
      text: 'Step 4: convert to cubic yards',
    },
    {
      type: 'paragraph',
      text: 'Ready-mix is dispatched by the cubic yard, so divide the cubic feet by 27. At 4 inches, 33.333 ÷ 27 = 1.2346 cubic yards, reported as 1.23. At 6 inches, 50.000 ÷ 27 = 1.8519 cubic yards, reported as 1.85. Keep the full precision through this division and round only the figures you write down, because rounding twice — once in cubic feet and again in cubic yards — quietly moves the answer.',
    },
    {
      type: 'heading',
      level: 3,
      id: 'step-5-allowance',
      text: 'Step 5: add the ordering allowance',
    },
    {
      type: 'paragraph',
      text: 'The numbers above describe an ideal box with flat sides. Real slabs consume more than the ideal box, so a percentage allowance is applied before the figure is handed to a supplier or used to count bags.',
    },
    {
      type: 'table',
      headers: ['Thickness', 'Base (yd³)', '+5% (yd³)', '+10% (yd³)', '+10% (ft³)'],
      rows: [
        ['4 in', '1.23', '1.30', '1.36', '36.67'],
        ['6 in', '1.85', '1.94', '2.04', '55.00'],
      ],
    },
    {
      type: 'callout',
      tone: 'warning',
      title: 'Do not round before you divide',
      body: 'Reporting 1.23 cubic yards and then treating it as the working value loses the 0.0046 cubic yards that rounding removed, and repeating that habit across several pours adds up. Carry 1.2346 through the allowance calculation and round the final order quantity once.',
    },
    {
      type: 'heading',
      level: 2,
      id: 'thickness-comparison',
      text: '4 inches versus 6 inches',
    },
    {
      type: 'paragraph',
      text: 'Both thicknesses describe the same footprint, so the comparison is purely proportional. Six inches of concrete is one and a half times four inches, which means 50.00 cubic feet against 33.33 cubic feet, 1.85 cubic yards against 1.23 cubic yards, and 28 more 80 lb bags.',
    },
    {
      type: 'table',
      headers: ['Thickness', 'Volume (ft³)', 'Volume (yd³)', '80 lb bags', '60 lb bags'],
      rows: [
        ['4 in', '33.33', '1.23', '56', '75'],
        ['6 in', '50.00', '1.85', '84', '112'],
        ['Difference', '+16.67', '+0.62', '+28', '+37'],
      ],
    },
    {
      type: 'paragraph',
      text: 'The extra 0.62 cubic yards is rarely the deciding factor on its own, but it is the difference between one order strategy and another, and it is the difference between a slab that matches the drawing and one that does not. Choose the thickness from the intended use and the structural specification; the quantity calculation simply reports what that choice costs in material.',
    },
    {
      type: 'figure',
      src: SLAB_CROSS_SECTION_FIGURE.src,
      alt: SLAB_CROSS_SECTION_FIGURE.alt,
      caption: 'Cross-section: the concrete thickness sits above a compacted granular base',
      width: SLAB_CROSS_SECTION_FIGURE.width,
      height: SLAB_CROSS_SECTION_FIGURE.height,
    },
    {
      type: 'heading',
      level: 2,
      id: 'bag-quantities',
      text: 'Bagged concrete: counting 80 lb and 60 lb bags',
    },
    {
      type: 'paragraph',
      text: 'Bagged mix is bought by the bag rather than by volume, so the volume has to be divided by the yield of a single bag and always rounded up. An 80 lb bag yields 0.60 cubic feet of wet concrete and a 60 lb bag yields 0.45 cubic feet — the same figures the MixTally calculator uses, and the yields published for QUIKRETE bagged concrete.',
    },
    {
      type: 'formula',
      expression: 'bags = ⌈ total ft³ ÷ bag yield ⌉',
      note: 'An 80 lb bag gives 0.60 ft³; a 60 lb bag gives 0.45 ft³.',
    },
    {
      type: 'table',
      headers: ['Bag size', 'Yield (ft³)', 'Bags per yd³', 'At 4 in', 'At 6 in'],
      rows: [
        ['80 lb', '0.60', '45', '56', '84'],
        ['60 lb', '0.45', '60', '75', '112'],
      ],
    },
    {
      type: 'paragraph',
      text: 'The arithmetic for the 4 inch slab is 33.333 ÷ 0.60 = 55.6, which rounds up to 56 bags; with 60 lb bags it is 33.333 ÷ 0.45 = 74.1, which rounds up to 75. Per cubic yard the counts are exact: 27 ÷ 0.60 = 45 eighty-pound bags and 27 ÷ 0.45 = 60 sixty-pound bags. Applying the allowance before dividing changes the totals to 62 and 82 bags at 4 inches, and 92 and 123 bags at 6 inches.',
    },
    {
      type: 'callout',
      tone: 'note',
      title: 'Count bags from cubic feet, never from rounded yards',
      body: 'Dividing the reported 1.23 cubic yards by 0.60 gives a meaningless number, and converting that 1.23 back to cubic feet gives 33.21 instead of 33.33. Count bags from the unrounded cubic feet so the rounding happens once, at the bag boundary.',
    },
    {
      type: 'heading',
      level: 2,
      id: 'ready-mix-vs-bags',
      text: 'Ready-mix or bagged concrete',
    },
    {
      type: 'paragraph',
      text: 'A quantity between 1.23 and 2.04 cubic yards sits where both delivery routes are realistic. Bagged mix lets you buy exactly the count the calculation produces and keeps any unopened bags for later. Ready-mix is batched by volume at the plant, arrives ready to discharge, and usually carries a supplier minimum for small loads, so confirm what applies before assuming the calculated figure is the quantity you will be charged for.',
    },
    {
      type: 'figure',
      src: DELIVERY_COMPARISON_FIGURE.src,
      alt: DELIVERY_COMPARISON_FIGURE.alt,
      caption: 'Ready-mix discharged by chute on the left, bagged mix prepared on site on the right',
      width: DELIVERY_COMPARISON_FIGURE.width,
      height: DELIVERY_COMPARISON_FIGURE.height,
    },
    {
      type: 'table',
      headers: ['Consideration', 'Ready-mix', 'Bagged mix'],
      rows: [
        ['Order unit', 'Cubic yards from the calculation', 'Individual bags from the bag count'],
        ['Small pours', 'Subject to a supplier minimum', 'Buy exactly what is needed'],
        ['Handling', 'Delivered and discharged into the form', 'Mixed, carried and placed by hand'],
        ['Storage', 'Must be placed in one session', 'Unopened bags keep if stored dry'],
        ['Mixing', 'Batched at the plant', 'Mixed on site, so water control matters'],
      ],
    },
    {
      type: 'paragraph',
      text: 'Whichever route is chosen, the quantity does not change. The volume of a 10 ft × 10 ft slab is a property of its geometry; delivery only changes how that volume is bought, carried and placed.',
    },
    {
      type: 'heading',
      level: 2,
      id: 'ordering-allowance',
      text: 'Ordering allowance: what to hand over',
    },
    {
      type: 'paragraph',
      text: 'An ordering allowance covers the gap between the ideal rectangle and the slab that gets built. How large it should be depends on the site rather than on a universal rule, which is why the calculator exposes a 0–20% slider with 10% as its starting point.',
    },
    {
      type: 'list',
      items: [
        'A subgrade cut slightly low, so concrete fills more depth than the drawing shows.',
        'Forms that spread or sit out of level under the pressure of the pour.',
        'A base that is not perfectly flat, leaving low spots that consume extra volume.',
        'Spillage, chute loss and material left in the mixer at the end of the pour.',
        'Finishing, screeding and working around edges and penetrations.',
        'A supplier minimum that rounds a small order up regardless of the calculation.',
      ],
    },
    {
      type: 'paragraph',
      text: 'Worked through on the 4 inch slab, a 10% allowance moves the order from 33.33 cubic feet to 36.67 cubic feet, from 1.23 cubic yards to 1.36 cubic yards, and from 56 bags of 80 lb mix to 62. Ordering the exact geometric volume risks running short partway through the pour, where a second batch means a cold joint; ordering far beyond what the site needs wastes budget and leaves material to dispose of. Record the allowance you chose and why.',
    },
    {
      type: 'heading',
      level: 2,
      id: 'faq',
      text: 'Frequently asked questions',
    },
    {
      type: 'faq',
      items: [
        {
          question: 'How much concrete is in a 10 ft × 10 ft slab at 4 inches?',
          answer:
            '33.33 cubic feet, which is 1.23 cubic yards, before any allowance. With a 10% allowance the order becomes 36.67 cubic feet, or 1.36 cubic yards.',
        },
        {
          question: 'How much concrete is needed at 6 inches?',
          answer:
            '50.00 cubic feet, which is 1.85 cubic yards. That is exactly 1.5 times the 4 inch slab, because 6 inches is 1.5 times 4 inches.',
        },
        {
          question: 'How many bags of concrete do I need?',
          answer:
            'At 4 inches: 56 × 80 lb or 75 × 60 lb with no allowance, and 62 × 80 lb or 82 × 60 lb at 10%. At 6 inches: 84 × 80 lb or 112 × 60 lb with no allowance, and 92 × 80 lb or 123 × 60 lb at 10%.',
        },
        {
          question: 'Should I order exactly the calculated volume?',
          answer:
            'No. The calculated figure is the volume of an ideal box. Real pours lose or gain volume through subgrade variation, form deflection and handling, so add an allowance you have chosen for your own site and check whether a supplier minimum applies.',
        },
        {
          question: 'Which is cheaper, ready-mix or bagged concrete?',
          answer:
            'It depends on local bag prices, the supplier price per cubic yard and any short-load minimum. Compare the cost of the exact bag count against the delivered price including that minimum, and weigh in the labour of mixing bags by hand.',
        },
      ],
    },
    {
      type: 'heading',
      level: 2,
      id: 'calculator-cta',
      text: 'Calculate your own concrete quantity',
    },
    {
      type: 'paragraph',
      text: 'The figures above are specific to 10 ft × 10 ft at two thicknesses. For any other rectangle, enter the dimensions and the allowance into the calculator and read off the base volume, the order volume, the cubic yards, the cubic feet and both bag counts side by side.',
    },
    {
      type: 'calculator-cta',
      view: 'concrete-slab-calculator',
      title: 'MixTally Concrete Slab Calculator',
      body: 'Imperial or metric, a 0–20% allowance slider and bag counts for 80 lb and 60 lb mixes, with the geometric volume kept separate from the order quantity.',
    },
  ],
  localized: {
    es: tenByTenSlabEs,
    pt: tenByTenSlabPt,
    fr: tenByTenSlabFr,
    de: tenByTenSlabDe,
  },
};

const paintRoomEs: ArticleTranslation = {
  imageAlt: 'Ilustración del artículo: una habitación a medio pintar de verde azulado con cotas de 12 ft por 8 ft, botes de pintura y una bandeja de rodillo, y un cuaderno con el resultado de 1,9 galones',
  ogImageAlt: 'Ilustración del artículo: una habitación a medio pintar de verde azulado con cotas de 12 ft por 8 ft, botes de pintura y una bandeja de rodillo, y un cuaderno con el resultado de 1,9 galones',
  title: '¿Cuánta pintura necesito para una habitación? Fórmula y ejemplos',
  description:
    'Aprenda a calcular la pintura de una habitación con el área de las paredes, puertas y ventanas, la cobertura por capa y el número de capas, con un ejemplo.',
  excerpt:
    'La fórmula de cantidad de pintura desarrollada en una habitación de 12 ft × 12 ft: área de paredes, descuentos de puertas y ventanas, cobertura por capa, techo y márgenes.',
  blocks: [
    {
      type: 'heading',
      level: 2,
      id: 'why-it-matters',
      text: 'Por qué importa estimar bien la pintura',
    },
    {
      type: 'paragraph',
      text: 'La pintura se vende por volumen: galones en Estados Unidos y litros casi en todas partes, y cada habitación que se pinta es un pequeño ejercicio de presupuesto. Comprar de menos detiene la obra para hacer un segundo viaje; comprar de demasiado deja presupuesto sin abrir en el estante. Una estimación medida convierte una suposición en la tierra en una cifra que se puede defender.',
    },
    {
      type: 'paragraph',
      text: 'Este artículo recorre el método estándar: medir la habitación, calcular el área bruta de las paredes, restar lo que no se va a pintar, dividir entre la cobertura que indica el fabricante, multiplicar por el número de capas y decidir después cuánto margen añadir. El recorrido usa unidades imperiales y una habitación de 12 ft × 12 ft como ejemplo continuo; quienes trabajen en unidades métricas pueden seguir los mismos pasos con metros y m² por litro. El resultado es una cantidad, no una especificación de producto, brillo ni garantía.',
    },
    { type: 'heading', level: 2, id: 'paint-formula', text: 'La fórmula básica de cantidad de pintura' },
    {
      type: 'paragraph',
      text: 'Cuatro datos impulsan todo el cálculo: el largo y el ancho de la habitación, la altura de las paredes, el área total de puertas y ventanas que no se van a pintar y la cobertura impresa en la lata. Multiplíquelos y divídalos en este orden:',
    },
    { type: 'formula', expression: 'Perímetro = 2 × (largo + ancho)' },
    { type: 'formula', expression: 'Área bruta de paredes = perímetro × altura de la pared' },
    { type: 'formula', expression: 'Área neta de paredes = área bruta − puertas y ventanas' },
    {
      type: 'formula',
      expression: 'Pintura necesaria (galones) = (área neta × capas) ÷ cobertura',
    },
    {
      type: 'paragraph',
      text: 'La cobertura es la cifra del fabricante: cuántos pies cuadrados cubre un galón en una sola capa. Es una propiedad de ese producto sobre una superficie definida, no una constante universal; la sección 6 vuelve sobre lo que la mueve. Todo lo que precede a la división es geometría; todo lo que la sigue es comportamiento del producto.',
    },
    {
      type: 'callout',
      tone: 'note',
      title: 'Respuesta rápida para una habitación estándar',
      body: 'Una habitación de 12 ft × 12 ft con paredes de 8 ft tiene 384 ft² de área bruta. Al descontar una puerta y dos ventanas (51 ft² en este ejemplo) quedan 333 ft². Con una cobertura ilustrativa de 350 ft² por galón por capa, dos capas necesitan 666 ft² recubiertos, es decir 1,90 galones. Con un margen opcional del 10% la cifra ronda los 2,1 galones. Todos estos números son ejemplos calculados a partir de datos declarados, no un estándar para todas las pinturas.',
    },
    {
      type: 'heading',
      level: 2,
      id: 'measuring-the-room',
      text: 'Cómo medir largo, ancho y altura de la pared',
    },
    {
      type: 'paragraph',
      text: 'Bastan tres medidas con cinta métrica. Mida el largo y el ancho de la habitación sobre el piso, de cara a cara de las paredes, y la altura desde el piso terminado hasta la línea del techo. Si la habitación es un rectángulo limpio, una medida de cada dimensión basta; en casas antiguas, mida dos veces y use la cifra mayor cuando las paredes no sean paralelas.',
    },
    {
      type: 'list',
      items: [
        'Mida sobre el piso junto a las caras de la pared, no sobre el zócalo, que puede sobresalir del yeso.',
        'Tome la altura de la pared en varios puntos. Los techos abombados y los pisos levantados rara vez dejan la misma altura en cada montante.',
        'Anote por separado niches, chaseways y estanterías empotradas; cada tramo plano es su propio rectángulo.',
        'Registre todo en una unidad —pies para el trabajo imperial, metros para el métrico— antes de empezar cualquier multiplicación.',
      ],
    },
    {
      type: 'callout',
      tone: 'note',
      title: 'Habitaciones no rectangulares',
      body: 'Una habitación en forma de L son dos rectángulos, no un misterio. Mida cada tramo por separado, calcule sus paredes y sume los resultados. Lo único que cambia es el perímetro que se recorre; la aritmética sigue siendo la misma.',
    },
    { type: 'heading', level: 2, id: 'wall-area', text: 'Cómo calcular el área bruta de las paredes' },
    {
      type: 'paragraph',
      text: 'Las paredes de una habitación rectangular forman una banda a su alrededor. La longitud de esa banda es el perímetro, y multiplicarlo por la altura da el área bruta, es decir el área antes de cualquier descuento:',
    },
    { type: 'formula', expression: 'perímetro = 2 × (12 + 12) = 48 ft' },
    { type: 'formula', expression: 'área bruta = 48 × 8 = 384 ft²' },
    {
      type: 'paragraph',
      text: 'El mismo atajo sirve para cualquier rectángulo. Una habitación de 10 ft × 10 ft tiene 40 ft de perímetro y 320 ft² de pared a 8 ft de altura; una de 12 ft × 16 ft tiene 56 ft y 448 ft².',
    },
    {
      type: 'table',
      headers: ['Habitación (L × A)', 'Perímetro', 'Área bruta a 8 ft'],
      rows: [
        ['10 ft × 10 ft', '40 ft', '320 ft²'],
        ['12 ft × 12 ft', '48 ft', '384 ft²'],
        ['12 ft × 16 ft', '56 ft', '448 ft²'],
        ['14 ft × 16 ft', '60 ft', '480 ft²'],
      ],
    },
    {
      type: 'paragraph',
      text: 'Las esquinas no consumen pintura, así que no llevan ajuste. Los techos no forman parte de esta cifra: se miden por separado, en la sección 9, porque suelen ser una cantidad de producto distinta y a menudo con otro brillo.',
    },
    {
      type: 'heading',
      level: 2,
      id: 'doors-and-windows',
      text: 'Descontar puertas y ventanas',
    },
    {
      type: 'paragraph',
      text: 'Las aberturas que no se van a pintar se restan del área bruta. Mida el marco de cada puerta y ventana —no solo el vidrio— y sume las áreas. Para planificar, una puerta interior estándar ronda los 21 ft² (aproximadamente 3 ft × 7 ft) y una ventana doble típica unos 15 ft²; son tamaños de ejemplo habituales, y la Calculadora de Pintura de MixTally los usa como valores predeterminados que usted puede cambiar. Mida sus propias aberturas cuando difieran.',
    },
    {
      type: 'paragraph',
      text: 'El ejemplo continuo tiene una puerta y dos ventanas:',
    },
    { type: 'formula', expression: 'descuentos = 21 + 2 × 15 = 51 ft²' },
    { type: 'formula', expression: 'área neta = 384 − 51 = 333 ft²' },
    {
      type: 'list',
      items: [
        'Descuente el marco completo de las puertas y ventanas que va a dejar intactas.',
        'No descuente molduras, zócalos o marcos que piense pintar: añaden un poco de área, y dejarlos en el cálculo es la elección conservadora.',
        'Pintar las caras de las puertas es un presupuesto pequeño y aparte: una cara de puerta estándar ronda los 13 a 15 ft², de modo que dos caras añaden unos 30 ft² de área recubierta, equivalentes a unos 0,17 galones por las dos capas con la cobertura de ejemplo.',
        'Persianas, cortinas y muebles adheridos a la pared también cubren área. Descuente solo lo que permanezca en su sitio durante el trabajo.',
      ],
    },
    {
      type: 'heading',
      level: 2,
      id: 'coverage-per-gallon',
      text: 'Entender la cobertura de la pintura por pie cuadrado',
    },
    {
      type: 'paragraph',
      text: 'Cada lata indica una cobertura —pies cuadrados por galón en unidades imperiales, metros cuadrados por litro en métricas— y esa cifra es el divisor del paso final de la fórmula. Describe hasta dónde se extiende un envase sobre una capa, sobre una superficie correctamente preparada. Es una especificación de ese producto, no una regla general sobre la pintura: un acrílico denso sobre yeso liso y un recubrimiento texturizado sobre yeso crudo pueden diferir ampliamente.',
    },
    {
      type: 'figure',
      src: PAINT_ROLLER_FIGURE.src,
      alt: 'Un rodillo extiende una capa fresca de pintura a lo largo de una pared en pasos largos y uniformes',
      caption: 'Pintar la pared con pasos largos y uniformes, donde se usa de verdad la cobertura medida',
      width: PAINT_ROLLER_FIGURE.width,
      height: PAINT_ROLLER_FIGURE.height,
    },
    {
      type: 'table',
      headers: ['Superficie (ejemplo)', 'Cobertura ilustrativa por galón y capa'],
      rows: [
        ['Yeso liso ya pintado', '300–350 ft²'],
        ['Yeso nuevo o sin pintar', '225–300 ft²'],
        ['Paredes con textura ligera', '250–300 ft²'],
        ['Mampostería rugosa o textura fuerte', '150–250 ft²'],
      ],
    },
    {
      type: 'paragraph',
      text: 'Los rangos anteriores son ejemplos de planificación, no datos de fabricante: úselos para contrastar la cifra de su propia lata. La cobertura baja cuando la superficie absorbe pintura (yeso crudo, yeso sin sellar, hormigón poroso), cuando la textura deja huecos sombreados que el rodillo no alcanza y cuando los colores profundos o vivos requieren pasadas extra para cubrir. Sube sobre superficies selladas y de color claro, con un rodillo de calidad.',
    },
    {
      type: 'callout',
      tone: 'warning',
      title: 'La cobertura siempre es por capa',
      body: 'Una lata que indica 350 ft² no promete 350 ft² de color terminado en una sola pasada sobre cualquier pared: es la tasa del fabricante para una capa sobre una superficie definida. Dos capas duplican la pintura, no el área cubierta.',
    },
    {
      type: 'heading',
      level: 2,
      id: 'multiple-coats',
      text: 'Cuánta pintura para dos capas (o tres)',
    },
    {
      type: 'paragraph',
      text: 'La mayoría de los acabados se especifica a dos capas, y la cobertura se aplica a cada una de ellas. Multiplique el área neta por el número de capas antes de dividir:',
    },
    { type: 'formula', expression: 'área recubierta = área neta × número de capas' },
    { type: 'formula', expression: 'pintura necesaria = área recubierta ÷ cobertura' },
    {
      type: 'paragraph',
      text: 'En el ejemplo continuo (333 ft² netos), el área recubierta es de 666 ft² para dos capas y de 999 ft² para tres. Con la cobertura ilustrativa de 350 ft² por galón:',
    },
    {
      type: 'table',
      headers: ['Capas', 'Área recubierta', 'Galones a 350 ft²/gal'],
      rows: [
        ['1', '333 ft²', '0,95'],
        ['2', '666 ft²', '1,90'],
        ['3', '999 ft²', '2,85'],
      ],
    },
    {
      type: 'paragraph',
      text: 'Los pimeras de primera mano no forman parte de esta multiplicación. La imprimación es un producto aparte, con su propia cobertura y su propia cantidad; las preguntas frecuentes explican cómo se relaciona con el estimado de acabado.',
    },
    {
      type: 'heading',
      level: 2,
      id: 'worked-example',
      text: 'Ejemplo resuelto: una habitación de 12 ft × 12 ft con paredes de 8 ft',
    },
    {
      type: 'paragraph',
      text: 'El método completo, de principio a fin, con cada cifra a la vista. Los datos: una habitación cuadrada de 12 ft por lado, 8 ft de altura de pared, una puerta estándar, dos ventanas estándar, dos capas de pintura y una cobertura ilustrativa de 350 ft² por galón por capa.',
    },
    { type: 'heading', level: 3, id: 'example-walls', text: 'Paso 1: área bruta de paredes' },
    {
      type: 'paragraph',
      text: 'perímetro = 2 × (12 + 12) = 48 ft, y área bruta = 48 × 8 = 384 ft².',
    },
    { type: 'heading', level: 3, id: 'example-openings', text: 'Paso 2: descontar las aberturas' },
    {
      type: 'paragraph',
      text: 'Una puerta de 21 ft² y dos ventanas de 15 ft² cada una dan 21 + 30 = 51 ft² de descuentos, y dejan un área neta de 384 − 51 = 333 ft².',
    },
    { type: 'heading', level: 3, id: 'example-gallons', text: 'Paso 3: capas y cobertura' },
    {
      type: 'paragraph',
      text: 'Dos capas cubren 333 × 2 = 666 ft². Dividiendo entre la cobertura de ejemplo: 666 ÷ 350 = 1,90 galones.',
    },
    { type: 'heading', level: 3, id: 'example-allowance', text: 'Paso 4: margen opcional' },
    {
      type: 'paragraph',
      text: 'La textura, la absorción, las pérdidas del corte de bordes y una reserva para retoques no están en la cifra geométrica. Un margen opcional del 10% sobre 1,90 galones es 1,90 × 1,10 = 2,09 galones, que redondea a unos 2,1 galones.',
    },
    {
      type: 'table',
      headers: ['Cantidad', 'Valor'],
      rows: [
        ['Perímetro de la habitación', '48 ft'],
        ['Área bruta de paredes', '384 ft²'],
        ['Descuentos de puertas y ventanas', '51 ft²'],
        ['Área neta de paredes', '333 ft²'],
        ['Área recubierta a dos capas', '666 ft²'],
        ['Pintura sin margen (350 ft²/gal)', '1,90 galones'],
        ['Pintura con margen opcional del 10%', '≈ 2,1 galones'],
      ],
    },
    {
      type: 'paragraph',
      text: 'La pintura se vende en envases enteros, de modo que 1,90 galones son una compra de dos galones y 2,1 galones una de tres si solo hay galones sueltos en el estante. Las habitaciones grandes suelen cruzar a los bidones de cinco galones, donde la aritmética simplemente continúa: divida y redondee al siguiente envase completo.',
    },
    {
      type: 'callout',
      tone: 'note',
      title: 'Son cifras calculadas, no estándares',
      body: '350 ft² por galón, una puerta de 21 ft² y una ventana de 15 ft² fueron los datos declarados de este ejemplo. La lata de su producto, sus aberturas y su superficie producirán otras cifras: lo constante es el método, no los números.',
    },
    {
      type: 'heading',
      level: 2,
      id: 'ceiling-paint',
      text: 'Estimar la pintura del techo por separado',
    },
    {
      type: 'paragraph',
      text: 'Los techos son planos y se miden con el área del piso, no con el perímetro. El techo de la misma habitación de 12 ft × 12 ft mide 12 × 12 = 144 ft², y dos capas necesitan 288 ft² recubiertos —unos 0,82 galones con la cobertura de ejemplo, es decir en la práctica una compra de un galón.',
    },
    { type: 'formula', expression: 'área del techo = largo × ancho' },
    {
      type: 'paragraph',
      text: 'Mantener el techo en su propia línea hace honesto el estimado: los techos suelen pintarse en mate mientras las paredes llevan el brillo de acabado, los dos se compran en cantidades distintas, y un techo texturizado puede absorber notablemente más pintura que uno liso. Añada la cifra del techo a la de las paredes solo al totalizar la lista de compras, nunca dentro de la fórmula de área de paredes.',
    },
    {
      type: 'heading',
      level: 2,
      id: 'allowances',
      text: 'Márgenes por textura, absorpción y retoques',
    },
    {
      type: 'paragraph',
      text: 'El cálculo geométrico describe una habitación ideal con paredes lisas y selladas y un rodillo que no desperdicia nada. El trabajo real se aleja de ese ideal en varias direcciones a la vez, y un margen es la forma en que el estimado reconoce esa distancia.',
    },
    {
      type: 'list',
      items: [
        'Textura de la superficie: los acabados knockdown, naranja picada y las felpas gruesas dejan huecos que exigen pasadas extra.',
        'Absorción: el yeso crudo, el yeso lijado y el hormigón sin sellar beben una primera capa que nunca termina de cubrir.',
        'Pérdidas de aplicación: la pintura se queda en la bandeja, en el rodillo y en el cubo del corte; los bordes y las esquinas avanzan más lento que las paredes abiertas.',
        'Retoques: los golpes del mobiliario, las placas de interruptores retiradas y la pared detrás de la puerta piden una pequeña reserva meses después, cuando el lote original puede ya no estar en el estante.',
      ],
    },
    {
      type: 'paragraph',
      text: 'Un margen del 5 a 10% es una elección de planificación habitual en interiores corrientes; la textura más marcada o una primera mano sobre superficies crudas pueden justificar más. En el ejemplo continuo, el 10% lleva las paredes de 1,90 a 2,09 galones: un seguro barato contra un segundo viaje, y aún muy lejos del desperdicio de comprar el doble de lo necesario. Elija la cifra deliberadamente y mantenla separada del resultado geométrico, para que ambas cifras sigan visibles.',
    },
    {
      type: 'heading',
      level: 2,
      id: 'common-mistakes',
      text: 'Errores frecuentes de estimación',
    },
    {
      type: 'list',
      ordered: true,
      items: [
        'Usar el área del piso como área de paredes. Una losa de 12 × 12 mide 144 ft²; las paredes de la misma habitación son 384 ft² antes de descuentos, casi tres veces más.',
        'Olvidar que las capas multiplican todo. La cobertura es por capa; dos capas duplican la pintura, no el área pintada.',
        'Tratar la cifra de cobertura de la lata como universal. Describe un producto sobre una superficie definida; otro brillo, otro color u otra pared pueden moverla en cien pies cuadrados o más.',
        'No descontar puertas y ventanas —o descontarlas dos veces también retirando las caras de puertas que se piensan pintar.',
        'Saltarse el margen y comprar exactamente la cifra geométrica, para quedarse cortos en la segunda capa con media pared por hacer.',
        'Mezclar sistemas de unidades: litros en una fórmula de galones, o metros cuadrados en una cobertura de pies cuadrados.',
        'Fusionar el techo con el área de paredes. Al final el total se parece, pero se oculta la cantidad por separado y el producto distinto que en realidad hay que comprar.',
      ],
    },
    { type: 'heading', level: 2, id: 'faq', text: 'Preguntas frecuentes' },
    {
      type: 'faq',
      items: [
        {
          question: '¿Cuánta pintura necesito para una habitación de 12 ft × 12 ft?',
          answer:
            'Para las paredes, unos 1,9 galones para dos capas con una cobertura ilustrativa de 350 ft² por galón, tras descontar una puerta y dos ventanas; unos 2,1 galones con un margen del 10%. El techo añade aproximadamente un galón más. La lata de su producto y sus propias aberturas desplazarán estas cifras.',
        },
        {
          question: '¿Cuál es una cobertura típica por pie cuadrado?',
          answer:
            'El yeso liso ya pintado suele quedarse en torno a 300–350 ft² por galón y capa; las superficies crudas o texturizadas, menos. Son ejemplos de planificación: el dato autorizado es la cobertura impresa en la lata que va a comprar.',
        },
        {
          question: '¿Debo descontar puertas y ventanas del área de paredes?',
          answer:
            'Sí, en cada abertura que no se va a pintar. Mida los marcos (unos 21 ft² para una puerta estándar y 15 ft² para una ventana típica en el ejemplo usado aquí) y restélos una sola vez. Si también pinta las caras de las puertas, cuente ese área por separado en lugar de dejarla descontada.',
        },
        {
          question: '¿Cuánta pintura necesito para dos capas?',
          answer:
            'Duplique el área recubierta y divida entre la cobertura. La habitación de ejemplo necesita 333 × 2 = 666 ft² recubiertos, y 666 ÷ 350 = 1,90 galones antes del margen.',
        },
        {
          question: '¿Debe incluirse el techo en el área de paredes?',
          answer:
            'No. Mídalo por separado como largo × ancho (144 ft² para la habitación de 12 × 12), multiplica por su propio número de capas y añádelo al total de compras. Los techos suelen llevar otro brillo y otra cantidad.',
        },
        {
          question: '¿La imprimación cuenta como una capa de pintura?',
          answer:
            'No. La imprimación es un producto aparte, con su propia cobertura y su propio tamaño de envase. Estímela desde la misma área de paredes, en su propia línea, y no la reste del requisito de acabado: las capas de acabado siguen necesitando su número completo de capas sobre la superficie imprimada.',
        },
        {
          question: '¿Cómo convierto galones y pies cuadrados a litros y metros cuadrados?',
          answer:
            'Un galón estadounidense equivale a unos 3,785 litros y un pie cuadrado a unos 0,0929 m². O use directamente la cobertura métrica: 333 ft² son unos 30,9 m², y con una cobertura de ejemplo de 8,5 m² por litro y capa, dos capas necesitan 61,8 ÷ 8,5 ≈ 7,3 litros —cercano a los 1,90 galones del cálculo imperial, convertidos (1,90 × 3,785 ≈ 7,2 litros). La pequeña diferencia viene de que las tasas de ejemplo no son conversiones exactas la una de la otra.',
        },
      ],
    },
    {
      type: 'heading',
      level: 2,
      id: 'calculator-cta',
      text: 'Calcule la pintura de su propia habitación',
    },
    {
      type: 'paragraph',
      text: 'El recorrido anterior fija un tamaño de habitación. Para cualquier otra dimensión, [la Calculadora de Pintura de MixTally](/calculators/paint-calculator) toma largo, ancho, altura de pared, cantidades de puertas y ventanas, número de capas y su propia cobertura, y en un solo paso informa el área bruta, los descuentos, el área neta, el área recubierta y la compra en envases enteros, en galones o litros. El catálogo completo de estimadores vive en el [directorio de calculadoras](/calculators).',
    },
    {
      type: 'calculator-cta',
      view: 'paint-calculator',
      title: 'Calculadora de Pintura de MixTally',
      body: 'Introduzca dimensiones de la habitación, puertas, ventanas, capas y cobertura para ver el área de paredes, los descuentos y la cantidad de pintura en galones o litros, con un precio unitario opcional para estimar el costo.',
    },
  ],
};

const paintRoomPt: ArticleTranslation = {
  imageAlt: 'Ilustração do artigo: um cômodo sendo pintado de verde azulado com cotas de 12 ft por 8 ft, latas de tinta e uma bandeja de rolo, e um caderno com o resultado de 1,9 galões',
  ogImageAlt: 'Ilustração do artigo: um cômodo sendo pintado de verde azulado com cotas de 12 ft por 8 ft, latas de tinta e uma bandeja de rolo, e um caderno com o resultado de 1,9 galões',
  title: 'Quanta tinta preciso para um cômodo? Fórmula e exemplos',
  description:
    'Aprenda a calcular a tinta de um cômodo com a área das paredes, portas e janelas, a cobertura por demão e o número de demãos, com um exemplo resolvido.',
  excerpt:
    'A fórmula de quantidade de tinta desenvolvida em um cômodo de 12 ft × 12 ft: área das paredes, deduções de portas e janelas, cobertura por demão, teto e margens.',
  blocks: [
    {
      type: 'heading',
      level: 2,
      id: 'why-it-matters',
      text: 'Por que estimar a tinta com precisão importa',
    },
    {
      type: 'paragraph',
      text: 'Tinta é vendida por volume: galões nos Estados Unidos e litros quase em todo o resto, e cada cômodo pintado é um pequeno exercício de orçamento. Comprar de menos interrompe o serviço para uma segunda viagem; comprar de demasiado deixa dinheiro parado na prateleira. Uma estimativa medida transforma um palpite da loja em um número que se pode defender.',
    },
    {
      type: 'paragraph',
      text: 'Este artigo percorre o método padrão: medir o cômodo, calcular a área bruta das paredes, subtrair o que não será pintado, dividir pela cobertura indicada pelo fabricante, multiplicar pelo número de demãos e então decidir quanta margem acrescentar. O percorrido usa unidades imperiais e um cômodo de 12 ft × 12 ft como exemplo contínuo; quem trabalha em unidades métricas pode seguir os mesmos passos com metros e m² por litro. O resultado é uma quantidade, não uma especificação de produto, acabamento ou garantia.',
    },
    {
      type: 'heading',
      level: 2,
      id: 'paint-formula',
      text: 'A fórmula básica de quantidade de tinta',
    },
    {
      type: 'paragraph',
      text: 'Quatro medidas movem todo o cálculo: comprimento e largura do cômodo, altura da parede, área total de portas e janelas que não serão pintadas e a cobertura impressa na lata. Multiplique e divida nesta ordem:',
    },
    { type: 'formula', expression: 'Perímetro = 2 × (comprimento + largura)' },
    { type: 'formula', expression: 'Área bruta das paredes = perímetro × altura da parede' },
    { type: 'formula', expression: 'Área líquida das paredes = área bruta − portas e janelas' },
    {
      type: 'formula',
      expression: 'Tinta necessária (galões) = (área líquida × demãos) ÷ cobertura',
    },
    {
      type: 'paragraph',
      text: 'A cobertura é o número do fabricante: quantos pés quadrados um galão cobre em uma única demão. É uma propriedade daquele produto sobre uma superfície definida, não uma constante universal; a seção 6 retoma o que a altera. Tudo o que precede a divisão é geometria; tudo o que a segue é comportamento do produto.',
    },
    {
      type: 'callout',
      tone: 'note',
      title: 'Resposta rápida para um cômodo padrão',
      body: 'Um cômodo de 12 ft × 12 ft com paredes de 8 ft tem 384 ft² de área bruta. Ao deduzir uma porta e duas janelas (51 ft² neste exemplo), restam 333 ft². Com uma cobertura ilustrativa de 350 ft² por galão por demão, duas demãos precisam de 666 ft² revestidos, ou seja 1,90 galões. Com uma margem opcional de 10%, o número fica em torno de 2,1 galões. Todos estes valores são exemplos calculados a partir de dados declarados, não um padrão para todas as tintas.',
    },
    {
      type: 'heading',
      level: 2,
      id: 'measuring-the-room',
      text: 'Como medir comprimento, largura e altura da parede',
    },
    {
      type: 'paragraph',
      text: 'Três medidas com fita métrica bastam. Meça o comprimento e a largura do cômodo sobre o piso, de face a face das paredes, e a altura desde o piso acabado até a linha do teto. Se o cômodo for um retângulo limpo, uma medida de cada dimensão é suficiente; em casas antigas, meça duas vezes e use o maior valor quando as paredes não forem paralelas.',
    },
    {
      type: 'list',
      items: [
        'Meça sobre o piso junto às faces da parede, e não sobre o rodapé, que pode saltar em relação ao reboco.',
        'Tome a altura da parede em alguns pontos. Tetos caixados e pisos elevados raramente deixam a mesma altura em cada montante.',
        'Anote separadamente nichos, conduites e estantes embutidas; cada trecho plano é seu próprio retângulo.',
        'Registre tudo em uma unidade — pés no trabalho imperial, metros no métrico — antes de qualquer multiplicação.',
      ],
    },
    {
      type: 'callout',
      tone: 'note',
      title: 'Cômodos não retangulares',
      body: 'Um cômodo em forma de L são dois retângulos, não um mistério. Meça cada trecho por separado, calcule suas paredes e some os resultados. O único número que muda é o perímetro percorrido; a aritmética continua a mesma.',
    },
    {
      type: 'heading',
      level: 2,
      id: 'wall-area',
      text: 'Como calcular a área bruta das paredes',
    },
    {
      type: 'paragraph',
      text: 'As paredes de um cômodo retangular formam uma faixa ao seu redor. O comprimento dessa faixa é o perímetro, e multiplicá-lo pela altura da parede dá a área bruta, isto é, a área antes de qualquer dedução:',
    },
    { type: 'formula', expression: 'perímetro = 2 × (12 + 12) = 48 ft' },
    { type: 'formula', expression: 'área bruta = 48 × 8 = 384 ft²' },
    {
      type: 'paragraph',
      text: 'O mesmo atalho serve para qualquer retângulo. Um cômodo de 10 ft × 10 ft tem 40 ft de perímetro e 320 ft² de parede a 8 ft de altura; um de 12 ft × 16 ft tem 56 ft e 448 ft².',
    },
    {
      type: 'table',
      headers: ['Cômodo (C × L)', 'Perímetro', 'Área bruta a 8 ft'],
      rows: [
        ['10 ft × 10 ft', '40 ft', '320 ft²'],
        ['12 ft × 12 ft', '48 ft', '384 ft²'],
        ['12 ft × 16 ft', '56 ft', '448 ft²'],
        ['14 ft × 16 ft', '60 ft', '480 ft²'],
      ],
    },
    {
      type: 'paragraph',
      text: 'Cantos não consomem tinta, portanto não pedem ajuste. Tetos não fazem parte deste número: são medidos separadamente, na seção 9, porque costumam ser uma quantidade de produto diferente e frequentemente com outro acabamento.',
    },
    {
      type: 'heading',
      level: 2,
      id: 'doors-and-windows',
      text: 'Deduzindo portas e janelas',
    },
    {
      type: 'paragraph',
      text: 'Vãos que não serão pintados são subtraídos da área bruta. Meça a caixilharia de cada porta e janela — não só o vidro — e some as áreas. Para planejamento, uma porta interna padrão tem cerca de 21 ft² (aproximadamente 3 ft × 7 ft) e uma janela comum cerca de 15 ft²; são tamanhos de exemplo habituais, e a Calculadora de Tinta do MixTally os usa como padrões que você pode alterar. Meça seus próprios vãos sempre que diferirem.',
    },
    {
      type: 'paragraph',
      text: 'O exemplo contínuo tem uma porta e duas janelas:',
    },
    { type: 'formula', expression: 'deduções = 21 + 2 × 15 = 51 ft²' },
    { type: 'formula', expression: 'área líquida = 384 − 51 = 333 ft²' },
    {
      type: 'list',
      items: [
        'Deduza a caixilharia completa das portas e janelas que ficarão intactas.',
        'Não deduça molduras, rodapés ou batentes que você pretenda pintar: eles acrescentam um pouco de área, e deixá-los no cálculo é a escolha conservadora.',
        'Pintar as faces das portas é um pequeno orçamento à parte: uma face de porta padrão tem cerca de 13 a 15 ft², de modo que duas faces acrescentam aproximadamente 30 ft² de área revestida, equivalentes a cerca de 0,17 galões nas duas demãos com a cobertura de exemplo.',
        'Persianas, cortinas e armários fixos na parede também cobrem área. Deduz apenas o que permanecer no lugar durante o serviço.',
      ],
    },
    {
      type: 'heading',
      level: 2,
      id: 'coverage-per-gallon',
      text: 'Entendendo a cobertura da tinta por pé quadrado',
    },
    {
      type: 'paragraph',
      text: 'Cada lata indica uma cobertura — pés quadrados por galão em unidades imperiais, metros quadrados por litro nas métricas — e esse número é o divisor do passo final da fórmula. Ele descreve até onde um recipiente se espalha em uma demão, sobre uma superfície devidamente preparada. É uma especificação daquele produto, não uma regra geral sobre tinta: um acrílico denso sobre reboco liso e um revestimento texturizado sobre reboco cru podem diferir amplamente.',
    },
    {
      type: 'figure',
      src: PAINT_ROLLER_FIGURE.src,
      alt: 'Um rolo espalha uma demão fresca de tinta ao longo de uma parede em passes longos e uniformes',
      caption: 'Pintar a parede em passes longos e uniformes, onde a cobertura medida é realmente usada',
      width: PAINT_ROLLER_FIGURE.width,
      height: PAINT_ROLLER_FIGURE.height,
    },
    {
      type: 'table',
      headers: ['Superfície (exemplo)', 'Cobertura ilustrativa por galão e demão'],
      rows: [
        ['Reboco liso já pintado', '300–350 ft²'],
        ['Reboco novo ou sem tinta', '225–300 ft²'],
        ['Paredes de textura leve', '250–300 ft²'],
        ['Alvenaria rugosa ou textura forte', '150–250 ft²'],
      ],
    },
    {
      type: 'paragraph',
      text: 'As faixas acima são exemplos de planejamento, não dados de fabricante: use-as para confrontar o número da sua própria lata. A cobertura cai quando a superfície bebe tinta (reboco cru, reboco lixado, concreto poroso), quando a textura deixa vazios sombreados que o rolo não alcança e quando cores profundas ou vivas exigem passadas extras para cobrir. Ela sobe sobre superfícies seladas e de tom claro, com um rolo de qualidade.',
    },
    {
      type: 'callout',
      tone: 'warning',
      title: 'A cobertura é sempre por demão',
      body: 'Uma lata que indica 350 ft² não promete 350 ft² de cor pronta em uma única passagem sobre qualquer parede: é a taxa do fabricante para uma demão sobre uma superfície definida. Duas demãos duplicam a tinta, não a área coberta.',
    },
    {
      type: 'heading',
      level: 2,
      id: 'multiple-coats',
      text: 'Quanta tinta para duas demãos (ou três)',
    },
    {
      type: 'paragraph',
      text: 'A maioria dos acabamentos é especificada com duas demãos, e a cobertura se aplica a cada uma delas. Multiplique a área líquida pelo número de demãos antes de dividir:',
    },
    { type: 'formula', expression: 'área revestida = área líquida × número de demãos' },
    { type: 'formula', expression: 'tinta necessária = área revestida ÷ cobertura' },
    {
      type: 'paragraph',
      text: 'No exemplo contínuo (333 ft² líquidos), a área revestida é de 666 ft² para duas demãos e de 999 ft² para três. Com a cobertura ilustrativa de 350 ft² por galão:',
    },
    {
      type: 'table',
      headers: ['Demãos', 'Área revestida', 'Galões a 350 ft²/gal'],
      rows: [
        ['1', '333 ft²', '0,95'],
        ['2', '666 ft²', '1,90'],
        ['3', '999 ft²', '2,85'],
      ],
    },
    {
      type: 'paragraph',
      text: 'Primers de primeira demão não entram nesta multiplicação. Primer é um produto separado, com sua própria cobertura e sua própria quantidade; as perguntas frequentes explicam como ele se relaciona com a estimativa de acabamento.',
    },
    {
      type: 'heading',
      level: 2,
      id: 'worked-example',
      text: 'Exemplo resolvido: um cômodo de 12 ft × 12 ft com paredes de 8 ft',
    },
    {
      type: 'paragraph',
      text: 'O método completo, do início ao fim, com cada número à vista. Os dados: um cômodo quadrado de 12 ft de lado, 8 ft de altura de parede, uma porta padrão, duas janelas padrão, duas demãos de tinta e uma cobertura ilustrativa de 350 ft² por galão por demão.',
    },
    { type: 'heading', level: 3, id: 'example-walls', text: 'Passo 1: área bruta das paredes' },
    {
      type: 'paragraph',
      text: 'perímetro = 2 × (12 + 12) = 48 ft, e área bruta = 48 × 8 = 384 ft².',
    },
    { type: 'heading', level: 3, id: 'example-openings', text: 'Passo 2: deduzir os vãos' },
    {
      type: 'paragraph',
      text: 'Uma porta de 21 ft² e duas janelas de 15 ft² cada dão 21 + 30 = 51 ft² de deduções, deixando uma área líquida de 384 − 51 = 333 ft².',
    },
    { type: 'heading', level: 3, id: 'example-gallons', text: 'Passo 3: demãos e cobertura' },
    {
      type: 'paragraph',
      text: 'Duas demãos cobrem 333 × 2 = 666 ft². Dividindo pela cobertura de exemplo: 666 ÷ 350 = 1,90 galões.',
    },
    { type: 'heading', level: 3, id: 'example-allowance', text: 'Passo 4: margem opcional' },
    {
      type: 'paragraph',
      text: 'Textura, absorção, perdas no recorte de bordas e uma reserva para retoques não estão no número geométrico. Uma margem opcional de 10% sobre 1,90 galões dá 1,90 × 1,10 = 2,09 galões, que arredonda para cerca de 2,1 galões.',
    },
    {
      type: 'table',
      headers: ['Quantidade', 'Valor'],
      rows: [
        ['Perímetro do cômodo', '48 ft'],
        ['Área bruta das paredes', '384 ft²'],
        ['Deduções de portas e janelas', '51 ft²'],
        ['Área líquida das paredes', '333 ft²'],
        ['Área revestida em duas demãos', '666 ft²'],
        ['Tinta sem margem (350 ft²/gal)', '1,90 galões'],
        ['Tinta com margem opcional de 10%', '≈ 2,1 galões'],
      ],
    },
    {
      type: 'paragraph',
      text: 'Tinta é vendida em recipientes inteiros, de modo que 1,90 galões são uma compra de dois galões e 2,1 galões uma de três se houver apenas galões avulsos na prateleira. Cômodos grandes costumam cruzar para latas de cinco galões, onde a aritmética simplesmente continua: divida e arredonde para o próximo recipiente cheio.',
    },
    {
      type: 'callout',
      tone: 'note',
      title: 'São números calculados, não padrões',
      body: '350 ft² por galão, uma porta de 21 ft² e uma janela de 15 ft² foram os dados declarados deste exemplo. A lata do seu produto, seus vãos e sua superfície produzirão outros números: o que é constante é o método, não os valores.',
    },
    {
      type: 'heading',
      level: 2,
      id: 'ceiling-paint',
      text: 'Estimando a tinta do teto separadamente',
    },
    {
      type: 'paragraph',
      text: 'Tetos são planos e são medidos pela área do piso, não pelo perímetro. O teto do mesmo cômodo de 12 ft × 12 ft mede 12 × 12 = 144 ft², e duas demãos precisam de 288 ft² revestidos — cerca de 0,82 galões com a cobertura de exemplo, ou seja na prática uma compra de um galão.',
    },
    { type: 'formula', expression: 'área do teto = comprimento × largura' },
    {
      type: 'paragraph',
      text: 'Manter o teto em sua própria linha torna a estimativa honesta: tetos costumam ser pintados foscos enquanto as paredes levam o acabamento brilhante, os dois são comprados em quantidades diferentes, e um teto texturizado pode absorver visivelmente mais tinta que um liso. Some a cifra do teto à das paredes apenas ao totalizar a lista de compras, nunca dentro da fórmula de área de paredes.',
    },
    {
      type: 'heading',
      level: 2,
      id: 'allowances',
      text: 'Margens para textura, absorção e retoques',
    },
    {
      type: 'paragraph',
      text: 'O cálculo geométrico descreve um cômodo ideal, com paredes lisas e seladas e um rolo que não desperdiça nada. O trabalho real se afasta desse ideal em várias direções ao mesmo tempo, e uma margem é como a estimativa reconhece essa distância.',
    },
    {
      type: 'list',
      items: [
        'Textura da superfície: acabamentos knockdown, casca de laranja e rolos de pelo grosso deixam vazios que exigem passadas extras.',
        'Absorção: reboco cru, reboco lixado e concreto cru bebem uma primeira demão que nunca cobre de todo.',
        'Perdas de aplicação: tinta fica na bandeja, no rolo e no balde do recorte; bordas e cantos avançam mais devagar que as paredes abertas.',
        'Retoques: batidas do mobiliário, placas de interruptor removidas e a parede atrás da porta pedem uma pequena reserva meses depois, quando o lote original pode já não estar na prateleira.',
      ],
    },
    {
      type: 'paragraph',
      text: 'Uma margem de 5 a 10% é uma escolha de planejamento comum em interiores correntes; textura mais marcante ou uma primeira demão sobre superfícies cruas podem justificar mais. No exemplo contínuo, 10% leva as paredes de 1,90 a 2,09 galões: um seguro barato contra uma segunda viagem, e ainda muito longe do desperdício de comprar o dobro do necessário. Escolha o número deliberadamente e mantenha-o separado do resultado geométrico, para que ambos permaneçam visíveis.',
    },
    {
      type: 'heading',
      level: 2,
      id: 'common-mistakes',
      text: 'Erros comuns de estimativa',
    },
    {
      type: 'list',
      ordered: true,
      items: [
        'Usar a área do piso como área das paredes. Um piso de 12 × 12 tem 144 ft²; as paredes do mesmo cômodo têm 384 ft² antes das deduções, quase três vezes mais.',
        'Esquecer que as demãos multiplicam tudo. A cobertura é por demão; duas demãos duplicam a tinta, não a área pintada.',
        'Tratar o número de cobertura da lata como universal. Ele descreve um produto sobre uma superfície definida; outro acabamento, outra cor ou outra parede podem deslocá-lo em cem pés quadrados ou mais.',
        'Não deduzir portas e janelas — ou deduzi-las duas vezes, removendo também as faces das portas que serão pintadas.',
        'Pular a margem e comprar exatamente o número geométrico, para ficar sem tinta na segunda demão com meia parede por fazer.',
        'Misturar sistemas de unidades: litros numa fórmula de galões, ou metros quadrados numa cobertura de pés quadrados.',
        'Fundir o teto com a área das paredes. No fim o total se aproxima, mas esconde a quantidade separada e o produto diferente que realmente precisa ser comprado.',
      ],
    },
    { type: 'heading', level: 2, id: 'faq', text: 'Perguntas frequentes' },
    {
      type: 'faq',
      items: [
        {
          question: 'Quanta tinta preciso para um cômodo de 12 ft × 12 ft?',
          answer:
            'Para as paredes, cerca de 1,9 galões para duas demãos com uma cobertura ilustrativa de 350 ft² por galão, depois de deduzir uma porta e duas janelas; cerca de 2,1 galões com uma margem de 10%. O teto acrescenta aproximadamente mais um galão. A lata do seu produto e seus próprios vãos deslocarão estes números.',
        },
        {
          question: 'Qual é uma cobertura típica por pé quadrado?',
          answer:
            'Reboco liso já pintado costuma ficar em torno de 300–350 ft² por galão por demão; superfícies cruas ou texturizadas, menos. São exemplos de planejamento: o número autorizado é a cobertura impressa na lata que você vai comprar.',
        },
        {
          question: 'Devo deduzir portas e janelas da área das paredes?',
          answer:
            'Sim, em cada vão que não será pintado. Meça as caixilharias (cerca de 21 ft² para uma porta padrão e 15 ft² para uma janela comum no exemplo usado aqui) e subtraia-as uma única vez. Se também pintar as faces das portas, conte essa área separadamente em vez de deixá-la deduzida.',
        },
        {
          question: 'Quanta tinta preciso para duas demãos?',
          answer:
            'Dobre a área revestida e divida pela cobertura. O cômodo de exemplo precisa de 333 × 2 = 666 ft² revestidos, e 666 ÷ 350 = 1,90 galões antes da margem.',
        },
        {
          question: 'O teto deve ser incluído na área das paredes?',
          answer:
            'Não. Meça-o separadamente como comprimento × largura (144 ft² para o cômodo de 12 × 12), multiplique pelo seu próprio número de demãos e some ao total de compras. Tetos costumam ter outro acabamento e outra quantidade.',
        },
        {
          question: 'Primer conta como uma demão de tinta?',
          answer:
            'Não. Primer é um produto separado, com sua própria cobertura e seu próprio tamanho de recipiente. Estime-o a partir da mesma área de paredes, em sua própria linha, e não o subtraia do requisito de acabamento: as demãos de acabamento continuam precisando do seu número completo de demãos sobre a superfície aplicada com primer.',
        },
        {
          question: 'Como converto galões e pés quadrados em litros e metros quadrados?',
          answer:
            'Um galão americano equivale a cerca de 3,785 litros e um pé quadrado a cerca de 0,0929 m². Ou use diretamente a cobertura métrica: 333 ft² são cerca de 30,9 m², e com uma cobertura de exemplo de 8,5 m² por litro por demão, duas demãos precisam de 61,8 ÷ 8,5 ≈ 7,3 litros — próximo dos 1,90 galões do cálculo imperial, convertidos (1,90 × 3,785 ≈ 7,2 litros). A pequena diferença vem de as taxas de exemplo não serem conversões exatas uma da outra.',
        },
      ],
    },
    {
      type: 'heading',
      level: 2,
      id: 'calculator-cta',
      text: 'Calcule a tinta do seu próprio cômodo',
    },
    {
      type: 'paragraph',
      text: 'O percorrido acima fixa um tamanho de cômodo. Para qualquer outra dimensão, [a Calculadora de Tinta do MixTally](/calculators/paint-calculator) recebe comprimento, largura, altura de parede, quantidades de portas e janelas, número de demãos e sua própria cobertura, e em um único passo informa área bruta, deduções, área líquida, área revestida e a compra em recipientes inteiros, em galões ou litros. O catálogo completo de estimadores está no [diretório de calculadoras](/calculators).',
    },
    {
      type: 'calculator-cta',
      view: 'paint-calculator',
      title: 'Calculadora de Tinta do MixTally',
      body: 'Informe dimensões do cômodo, portas, janelas, demãos e cobertura para ver a área das paredes, as deduções e a quantidade de tinta em galões ou litros, com um preço unitário opcional para estimar o custo.',
    },
  ],
};

const paintRoomFr: ArticleTranslation = {
  imageAlt: 'Illustration de l\'article : une pièce en cours de peinture turquoise avec des cotes de 12 ft sur 8 ft, des pots de peinture et une cuve à rouleau, et un carnet indiquant le résultat de 1,9 gallon',
  ogImageAlt: 'Illustration de l\'article : une pièce en cours de peinture turquoise avec des cotes de 12 ft sur 8 ft, des pots de peinture et une cuve à rouleau, et un carnet indiquant le résultat de 1,9 gallon',
  title: 'Combien de peinture faut-il pour une pièce ? Formule et exemples',
  description:
    'Apprenez à calculer la peinture d\'une pièce : surface des murs, portes et fenêtres, couverture par couche et nombre de couches, avec un exemple.',
  excerpt:
    'La formule de quantité de peinture développée sur une pièce de 12 ft × 12 ft : surface des murs, déductions des portes et fenêtres, couverture par couche, plafond et marges.',
  blocks: [
    {
      type: 'heading',
      level: 2,
      id: 'why-it-matters',
      text: 'Pourquoi une estimation juste de la peinture compte',
    },
    {
      type: 'paragraph',
      text: 'La peinture se vend au volume : les gallons aux États-Unis, les litres presque partout ailleurs, et chaque pièce peinte est un petit exercice de métrage. En acheter trop peu arrête le chantier pour un second trajet ; en acheter trop laisse du budget inutilisé en rayon. Une estimation mesurée transforme une supposition en magasin en un chiffre défendable.',
    },
    {
      type: 'paragraph',
      text: 'Cet article parcourt la méthode standard : mesurer la pièce, calculer la surface brute des murs, soustraire ce qui ne sera pas peint, diviser par la couverture indiquée par le fabricant, multiplier par le nombre de couches, puis décider de la marge à ajouter. Le parcours utilise les unités impériales et une pièce de 12 ft × 12 ft comme exemple continu ; les praticiens métriques peuvent suivre les mêmes étapes avec des mètres et des m² par litre. Le résultat est une quantité, non une spécification de produit, de finition ou de garantie.',
    },
    {
      type: 'heading',
      level: 2,
      id: 'paint-formula',
      text: 'La formule de base de la quantité de peinture',
    },
    {
      type: 'paragraph',
      text: 'Quatre mesures commandent tout le calcul : la longueur et la largeur de la pièce, la hauteur des murs, la surface totale des portes et fenêtres qui ne seront pas peintes, et la couverture imprimée sur la boîte. Multipliez et divisez dans cet ordre :',
    },
    { type: 'formula', expression: 'Périmètre = 2 × (longueur + largeur)' },
    { type: 'formula', expression: 'Surface brute des murs = périmètre × hauteur des murs' },
    {
      type: 'formula',
      expression: 'Surface nette des murs = surface brute − portes et fenêtres',
    },
    {
      type: 'formula',
      expression: 'Peinture nécessaire (gallons) = (surface nette × couches) ÷ couverture',
    },
    {
      type: 'paragraph',
      text: 'La couverture est le chiffre du fabricante : le nombre de pieds carrés qu\'un gallon couvre sur une seule couche. C\'est une propriété de ce produit sur une surface définie, pas une constante universelle ; la section 6 revient sur ce qui la fait varier. Tout ce qui précède la division est de la géométrie ; tout ce qui la suit relève du comportement du produit.',
    },
    {
      type: 'callout',
      tone: 'note',
      title: 'Réponse rapide pour une pièce standard',
      body: 'Une pièce de 12 ft × 12 ft aux murs de 8 ft présente 384 ft² de surface brute. Après déduction d\'une porte et de deux fenêtres (51 ft² dans cet exemple), il reste 333 ft². Avec une couverture illustrative de 350 ft² par gallon par couche, deux couches demandent 666 ft² recouverts, soit 1,90 gallons. Avec une marge optionnelle de 10 %, le chiffre approche 2,1 gallons. Tous ces nombres sont des exemples calculés à partir de données déclarées, pas une norme pour toutes les peintures.',
    },
    {
      type: 'heading',
      level: 2,
      id: 'measuring-the-room',
      text: 'Mesurer la longueur, la largeur et la hauteur des murs',
    },
    {
      type: 'paragraph',
      text: 'Trois mesures au mètre ruban suffisent. Mesurez la longueur et la largeur de la pièce sur le sol, de face à face des murs, et la hauteur depuis le sol fini jusqu\'à la ligne du plafond. Si la pièce est un rectangle net, une mesure de chaque dimension suffit ; dans les maisons anciennes, mesurez deux fois et retenez la plus grande valeur lorsque les murs ne sont pas parallèles.',
    },
    {
      type: 'list',
      items: [
        'Mesurez sur le sol le long des faces de mur, et non le long de la plinthe, qui peut dépasser du plâtre.',
        'Prenez la hauteur des murs en plusieurs points. Les plafonds déformés et les sols surélevés laissent rarement la même hauteur à chaque montant.',
        'Notez séparément les alcôves, gaines technique et étagères murales : chaque tronçon plat est son propre rectangle.',
        'Notez tout dans une seule unité — pieds pour l\'impérial, mètres pour le métrique — avant toute multiplication.',
      ],
    },
    {
      type: 'callout',
      tone: 'note',
      title: 'Pièces non rectangulaires',
      body: 'Une pièce en L est deux rectangles, pas un mystère. Mesurez chaque aile séparément, calculez ses murs et additionnez les résultats. Seul le périmètre parcouru change ; l\'arithmétique reste la même.',
    },
    {
      type: 'heading',
      level: 2,
      id: 'wall-area',
      text: 'Calculer la surface brute des murs',
    },
    {
      type: 'paragraph',
      text: 'Les murs d\'une pièce rectangulaire forment un bandeau autour d\'elle. La longueur de ce bandeau est le périmètre, et la multiplier par la hauteur des murs donne la surface brute, c\'est-à-dire la surface avant toute déduction :',
    },
    { type: 'formula', expression: 'périmètre = 2 × (12 + 12) = 48 ft' },
    { type: 'formula', expression: 'surface brute = 48 × 8 = 384 ft²' },
    {
      type: 'paragraph',
      text: 'Le même raccourci vaut pour tout rectangle. Une pièce de 10 ft × 10 ft a 40 ft de périmètre et 320 ft² de mur à 8 ft de haut ; une de 12 ft × 16 ft en a 56 ft et 448 ft².',
    },
    {
      type: 'table',
      headers: ['Pièce (L × l)', 'Périmètre', 'Surface brute à 8 ft'],
      rows: [
        ['10 ft × 10 ft', '40 ft', '320 ft²'],
        ['12 ft × 12 ft', '48 ft', '384 ft²'],
        ['12 ft × 16 ft', '56 ft', '448 ft²'],
        ['14 ft × 16 ft', '60 ft', '480 ft²'],
      ],
    },
    {
      type: 'paragraph',
      text: 'Les angles ne consomment pas de peinture : aucun ajustement n\'est nécessaire. Les plafonds ne font pas partie de ce chiffre ; ils se mesurent séparément, à la section 9, car ils constituent généralement une quantité de produit distincte et souvent une finition différente.',
    },
    {
      type: 'heading',
      level: 2,
      id: 'doors-and-windows',
      text: 'Déduire les portes et les fenêtres',
    },
    {
      type: 'paragraph',
      text: 'Les ouvertures que l\'on ne peindra pas se soustraient de la surface brute. Mesurez le cadre de chaque porte et fenêtre — pas seulement la vitre — et additionnez les surfaces. À titre indicatif, une porte intérieure standard avoisine 21 ft² (environ 3 ft × 7 ft) et une fenêtre courante environ 15 ft² ; ce sont des tailles d\'exemple usuelles, et la Calculatrice de peinture MixTally les utilise par défaut, modifiables. Mesurez vos propres ouvertures lorsqu\'elles diffèrent.',
    },
    {
      type: 'paragraph',
      text: 'L\'exemple continu comporte une porte et deux fenêtres :',
    },
    { type: 'formula', expression: 'déductions = 21 + 2 × 15 = 51 ft²' },
    { type: 'formula', expression: 'surface nette = 384 − 51 = 333 ft²' },
    {
      type: 'list',
      items: [
        'Déduisez le cadre complet des portes et fenêtres que vous laisserez intacts.',
        'Ne déduisez pas les moulures, plinthes ou encadrements que vous comptez peindre : ils ajoutent un peu de surface, et les laisser dans le calcul est le choix prudent.',
        'Peindre les faces de portes est un petit métrage à part : une face de porte standard mesure environ 13 à 15 ft², soit environ 30 ft² de surface ajoutée pour deux faces, l\'équivalent d\'environ 0,17 gallons sur deux couches avec la couverture d\'exemple.',
        'Stores, rideaux et placards fixés au mur couvrent eux aussi une surface. Ne déduisez que ce qui restera en place pendant les travaux.',
      ],
    },
    {
      type: 'heading',
      level: 2,
      id: 'coverage-per-gallon',
      text: 'Comprendre la couverture de la peinture au pied carré',
    },
    {
      type: 'paragraph',
      text: 'Chaque boîte indique une couverture — pieds carrés par gallon en unités impériales, mètres carrés par litre en unités métriques — et ce chiffre est le diviseur de l\'étape finale de la formule. Il décrit la distance qu\'un contenant parcourt sur une couche, sur une surface correctement préparée. C\'est une spécification de ce produit, pas une règle générale sur la peinture : un acrylique dense sur plâtre lisse et un revêtement texturé sur plâtre brut peuvent différer largement.',
    },
    {
      type: 'figure',
      src: PAINT_ROLLER_FIGURE.src,
      alt: 'Un rouleau étale une couche fraîche de peinture le long d\'un mur en longues passes régulières',
      caption: 'Peindre le mur en longues passes régulières, là où la couverture mesurée est réellement consommée',
      width: PAINT_ROLLER_FIGURE.width,
      height: PAINT_ROLLER_FIGURE.height,
    },
    {
      type: 'table',
      headers: ['Surface (exemple)', 'Couverture illustrative par gallon et par couche'],
      rows: [
        ['Plâtre lisse déjà peint', '300–350 ft²'],
        ['Plâtre neuf ou non peint', '225–300 ft²'],
        ['Murs à texture légère', '250–300 ft²'],
        ['Maçonnerie rugueuse ou texture marquée', '150–250 ft²'],
      ],
    },
    {
      type: 'paragraph',
      text: 'Les fourchettes ci-dessus sont des exemples de planification, pas des données de fabricant : servez-vous-en pour confronter le chiffre de votre propre boîte. La couverture chute lorsque la surface boit la peinture (plâtre brut, plâtre poncé, béton poreux), lorsque la texture laisse des creux à l\'ombre que le rouleau n\'atteint pas, et lorsque les couleurs profondes ou vives exigent des passes supplémentaires pour masquer. Elle augmente sur des surfaces scellées et claires, avec un rouleau de qualité.',
    },
    {
      type: 'callout',
      tone: 'warning',
      title: 'La couverture est toujours par couche',
      body: 'Une boîte indiquant 350 ft² ne promet pas 350 ft² de couleur finie en une seule passe sur n\'importe quel mur : c\'est le taux du fabricant pour une couche sur une surface définie. Deux couches doublent la peinture, pas la surface couverte.',
    },
    {
      type: 'heading',
      level: 2,
      id: 'multiple-coats',
      text: 'Combien de peinture pour deux couches (ou trois)',
    },
    {
      type: 'paragraph',
      text: 'La plupart des finitions se spécifient en deux couches, et la couverture s\'applique à chacune d\'elles. Multipliez la surface nette par le nombre de couches avant de diviser :',
    },
    { type: 'formula', expression: 'surface recouverte = surface nette × nombre de couches' },
    { type: 'formula', expression: 'peinture nécessaire = surface recouverte ÷ couverture' },
    {
      type: 'paragraph',
      text: 'Sur l\'exemple continu (333 ft² nets), la surface recouverte est de 666 ft² pour deux couches et de 999 ft² pour trois. Avec la couverture illustrative de 350 ft² par gallon :',
    },
    {
      type: 'table',
      headers: ['Couches', 'Surface recouverte', 'Gallons à 350 ft²/gal'],
      rows: [
        ['1', '333 ft²', '0,95'],
        ['2', '666 ft²', '1,90'],
        ['3', '999 ft²', '2,85'],
      ],
    },
    {
      type: 'paragraph',
      text: 'Les apprêts de première couche n\'entrent pas dans cette multiplication. L\'apprêt est un produit distinct, avec sa propre couverture et sa propre quantité ; la FAQ explique comment il s\'articule avec l\'estimation de finition.',
    },
    {
      type: 'heading',
      level: 2,
      id: 'worked-example',
      text: 'Exemple résolu : une pièce de 12 ft × 12 ft aux murs de 8 ft',
    },
    {
      type: 'paragraph',
      text: 'La méthode complète, de bout en bout, avec chaque chiffre affiché. Les données : une pièce carrée de 12 ft de côté, 8 ft de hauteur de mur, une porte standard, deux fenêtres standard, deux couches de peinture et une couverture illustrative de 350 ft² par gallon par couche.',
    },
    { type: 'heading', level: 3, id: 'example-walls', text: 'Étape 1 : surface brute des murs' },
    {
      type: 'paragraph',
      text: 'périmètre = 2 × (12 + 12) = 48 ft, et surface brute = 48 × 8 = 384 ft².',
    },
    { type: 'heading', level: 3, id: 'example-openings', text: 'Étape 2 : déduire les ouvertures' },
    {
      type: 'paragraph',
      text: 'Une porte de 21 ft² et deux fenêtres de 15 ft² chacune donnent 21 + 30 = 51 ft² de déductions, laissant une surface nette de 384 − 51 = 333 ft².',
    },
    { type: 'heading', level: 3, id: 'example-gallons', text: 'Étape 3 : couches et couverture' },
    {
      type: 'paragraph',
      text: 'Deux couches recouvrent 333 × 2 = 666 ft². Divisé par la couverture d\'exemple : 666 ÷ 350 = 1,90 gallons.',
    },
    { type: 'heading', level: 3, id: 'example-allowance', text: 'Étape 4 : marge optionnelle' },
    {
      type: 'paragraph',
      text: 'La texture, l\'absorption, les pertes de coupe aux arêtes et une réserve pour retouches ne figurent pas dans le chiffre géométrique. Une marge optionnelle de 10 % sur 1,90 gallons vaut 1,90 × 1,10 = 2,09 gallons, soit environ 2,1 gallons arrondis.',
    },
    {
      type: 'table',
      headers: ['Quantité', 'Valeur'],
      rows: [
        ['Périmètre de la pièce', '48 ft'],
        ['Surface brute des murs', '384 ft²'],
        ['Déductions portes et fenêtres', '51 ft²'],
        ['Surface nette des murs', '333 ft²'],
        ['Surface recouverte en deux couches', '666 ft²'],
        ['Peinture sans marge (350 ft²/gal)', '1,90 gallons'],
        ['Peinture avec marge optionnelle de 10 %', '≈ 2,1 gallons'],
      ],
    },
    {
      type: 'paragraph',
      text: 'La peinture se vend en contenants entiers : 1,90 gallons sont donc un achat de deux gallons et 2,1 gallons un achat de trois si seuls des gallons unitaires sont en rayon. Les grandes pièces franchissent souvent le seuil des bidons de cinq gallons, où l\'arithmétique se poursuit simplement : divisez, puis arrondissez au contenant supérieur.',
    },
    {
      type: 'callout',
      tone: 'note',
      title: 'Ce sont des chiffres calculés, pas des normes',
      body: '350 ft² par gallon, une porte de 21 ft² et une fenêtre de 15 ft² étaient les données déclarées de cet exemple. La boîte de votre produit, vos ouvertures et votre surface produiront d\'autres chiffres : la méthode est la constante, pas les nombres.',
    },
    {
      type: 'heading',
      level: 2,
      id: 'ceiling-paint',
      text: 'Estimer la peinture du plafond séparément',
    },
    {
      type: 'paragraph',
      text: 'Les plafonds sont des plans qui se mesurent en surface au sol, pas en périmètre. Le plafond de la même pièce de 12 ft × 12 ft mesure 12 × 12 = 144 ft², et deux couches demandent 288 ft² recouverts — environ 0,82 gallons avec la couverture d\'exemple, soit en pratique l\'achat d\'un gallon.',
    },
    { type: 'formula', expression: 'surface du plafond = longueur × largeur' },
    {
      type: 'paragraph',
      text: 'Maintenir le plafond sur sa propre ligne rend l\'estimation honnête : les plafonds se peignent généralement en mat tandis que les murs portent la finition brillante, les deux s\'achètent en quantités différentes, et un plafond texturé peut absorber sensiblement plus de peinture qu\'un lisse. N\'ajoutez la valeur du plafond à celle des murs qu\'au moment de totaliser la liste de courses, jamais dans la formule de surface des murs.',
    },
    {
      type: 'heading',
      level: 2,
      id: 'allowances',
      text: 'Marges pour la texture, l\'absorption et les retouches',
    },
    {
      type: 'paragraph',
      text: 'Le calcul géométrique décrit une pièce idéale, aux murs lisses et scellés, et un rouleau qui ne gaspille rien. Le travail réel s\'écarte de cet idéal dans plusieurs directions à la fois, et une marge est la façon dont l\'estimation reconnaît cet écart.',
    },
    {
      type: 'list',
      items: [
        'Texture de surface : les finitions knockdown, effet orange peel et les rouleaux à poil épais laissent des creux qui demandent des passes supplémentaires.',
        'Absorption : le plâtre brut, le plâtre poncé et le béton non scellé boivent une première couche qui ne masque jamais tout.',
        'Pertes d\'application : la peinture reste dans la cuve, sur le rouleau et dans le seau de coupe ; les bords et les angles progressent moins vite que les murs dégagés.',
        'Retouches : les chocs de mobilier, les plaques d\'interrupteur retirées et le mur derrière la porte demandent une petite réserve des mois plus tard, quand le lot d\'origine n\'est peut-être plus en rayon.',
      ],
    },
    {
      type: 'paragraph',
      text: 'Une marge de 5 à 10 % est un choix de planification courant pour les intérieurs ordinaires ; une texture plus marquée ou une première couche sur surface brute peuvent en justifier davantage. Sur l\'exemple continu, 10 % portent les murs de 1,90 à 2,09 gallons : une assurance bon marché contre un second trajet, et encore très loin du gaspillage d\'acheter le double. Choisissez le chiffre délibérément et gardez-le séparé du résultat géométrique, afin que les deux valeurs restent visibles.',
    },
    {
      type: 'heading',
      level: 2,
      id: 'common-mistakes',
      text: 'Erreurs d\'estimation courantes',
    },
    {
      type: 'list',
      ordered: true,
      items: [
        'Utiliser la surface du sol comme surface des murs. Un sol de 12 × 12 fait 144 ft² ; les murs de la même pièce totalisent 384 ft² avant déductions, près de trois fois plus.',
        'Oublier que les couches multiplient tout. La couverture est par couche ; deux couches doublent la peinture, pas la surface peinte.',
        'Traiter le chiffre de couverture de la boîte comme universel. Il décrit un produit sur une surface définie ; une autre finition, une autre couleur ou un autre mur peuvent le déplacer de cent pieds carrés ou plus.',
        'Ne pas déduire les portes et fenêtres — ou les déduire deux fois en retirant aussi les faces de portes que l\'on compte peindre.',
        'Sauter la marge et acheter exactement le chiffre géométrique, puis manquer de peinture sur la deuxième couche avec un demi-mur à finir.',
        'Mélanger les systèmes d\'unités : des litres dans une formule en gallons, ou des mètres carrés dans une couverture en pieds carrés.',
        'Fondre le plafond dans la surface des murs. Le total s\'en rapproche, mais la quantité distincte et le produit différent réellement à acheter se retrouvent masqués.',
      ],
    },
    { type: 'heading', level: 2, id: 'faq', text: 'Questions fréquentes' },
    {
      type: 'faq',
      items: [
        {
          question: 'Combien de peinture pour une pièce de 12 ft × 12 ft ?',
          answer:
            'Pour les murs, environ 1,9 gallons pour deux couches avec une couverture illustrative de 350 ft² par gallon, après déduction d\'une porte et de deux fenêtres ; environ 2,1 gallons avec une marge de 10 %. Le plafond ajoute à peu près un gallon de plus. La boîte de votre produit et vos propres ouvertures déplaceront ces chiffres.',
        },
        {
          question: 'Quelle est une couverture typique au pied carré ?',
          answer:
            'Un plâtre lisse déjà peint se situe souvent autour de 300–350 ft² par gallon et par couche ; les surfaces brutes ou texturées, moins. Ce sont des exemples de planification : la donnée faisant autorité est la couverture imprimée sur la boîte que vous allez acheter.',
        },
        {
          question: 'Faut-il déduire les portes et fenêtres de la surface des murs ?',
          answer:
            'Oui, pour chaque ouverture que vous ne peindrez pas. Mesurez les cadres (environ 21 ft² pour une porte standard et 15 ft² pour une fenêtre courante dans l\'exemple utilisé ici) et soustrayez-les une seule fois. Si vous peignez aussi les faces de portes, comptez cette surface séparément plutôt que de la laisser déduite.',
        },
        {
          question: 'Combien de peinture pour deux couches ?',
          answer:
            'Doublez la surface recouverte, puis divisez par la couverture. La pièce d\'exemple demande 333 × 2 = 666 ft² recouverts, et 666 ÷ 350 = 1,90 gallons avant marge.',
        },
        {
          question: 'Le plafond doit-il être inclus dans la surface des murs ?',
          answer:
            'Non. Mesurez-le séparément en longueur × largeur (144 ft² pour la pièce de 12 × 12), multipliez par son propre nombre de couches et ajoutez-le au total des courses. Les plafonds ont généralement une finition et une quantité différentes.',
        },
        {
          question: 'L\'apprêt compte-t-il comme une couche de peinture ?',
          answer:
            'Non. L\'apprêt est un produit distinct, avec sa propre couverture et sa propre taille de contenant. Estimez-le à partir de la même surface des murs, sur sa propre ligne, et ne le soustrayez pas à l\'exigence de finition : les couches de finition continuent d\'exiger leur nombre complet de couches sur la surface apprêtée.',
        },
        {
          question: 'Comment convertir gallons et pieds carrés en litres et mètres carrés ?',
          answer:
            'Un gallon américain vaut environ 3,785 litres et un pied carré environ 0,0929 m². Ou utilisez directement la couverture métrique : 333 ft² représentent environ 30,9 m², et avec une couverture d\'exemple de 8,5 m² par litre par couche, deux couches demandent 61,8 ÷ 8,5 ≈ 7,3 litres — proche des 1,90 gallons du calcul impérial, convertis (1,90 × 3,785 ≈ 7,2 litres). La légère différence vient de ce que les taux d\'exemple ne sont pas des conversions exactes l\'un de l\'autre.',
        },
      ],
    },
    {
      type: 'heading',
      level: 2,
      id: 'calculator-cta',
      text: 'Calculez la peinture de votre propre pièce',
    },
    {
      type: 'paragraph',
      text: 'Le parcours ci-dessus fixe une taille de pièce. Pour toute autre dimension, [la Calculatrice de peinture MixTally](/calculators/paint-calculator) accepte longueur, largeur, hauteur de mur, nombre de portes et de fenêtres, nombre de couches et votre propre couverture, puis indique en une seule passe la surface brute, les déductions, la surface nette, la surface recouverte et l\'achat en contenants entiers, en gallons ou en litres. Le catalogue complet des estimateurs vit dans l\'[annuaire des calculatrices](/calculators).',
    },
    {
      type: 'calculator-cta',
      view: 'paint-calculator',
      title: 'Calculatrice de peinture MixTally',
      body: 'Saisissez les dimensions de la pièce, les portes, les fenêtres, les couches et la couverture pour voir la surface des murs, les déductions et la quantité de peinture en gallons ou en litres, avec un prix unitaire optionnel pour estimer le coût.',
    },
  ],
};

const paintRoomDe: ArticleTranslation = {
  imageAlt: 'Artikelillustration: ein halb gestrichener Raum in Türkis mit Maßpfeilen von 12 ft mal 8 ft, Farbeimern und einer Farbwanne, und ein Notizbuch mit dem Ergebnis von 1,9 Gallonen',
  ogImageAlt: 'Artikelillustration: ein halb gestrichener Raum in Türkis mit Maßpfeilen von 12 ft mal 8 ft, Farbeimern und einer Farbwanne, und ein Notizbuch mit dem Ergebnis von 1,9 Gallonen',
  title: 'Wie viel Farbe brauche ich für einen Raum? Formel und Beispiele',
  description:
    'Erfahren Sie, wie Sie Farbe für einen Raum berechnen: Wandfläche, Türen und Fenster, Deckung pro Schicht und Schichtanzahl — mit Beispiel.',
  excerpt:
    'Die Formel für die Farbmenge, durchgerechnet an einem Raum von 12 ft × 12 ft: Wandfläche, Abzüge für Türen und Fenster, Deckung pro Schicht, Decke und Zuschläge.',
  blocks: [
    {
      type: 'heading',
      level: 2,
      id: 'why-it-matters',
      text: 'Warum eine genaue Farbschätzung zählt',
    },
    {
      type: 'paragraph',
      text: 'Farbe wird nach Volumen verkauft: Gallonen in den Vereinigten Staaten, Liter fast überall sonst, und jeder gestrichene Raum ist eine kleine Kalkulationsübung. Zu wenig kaufen stoppt den Arbeitsablauf für eine zweite Fahrt; zu viel kaufen bindet Budget unöffnet im Regal. Eine gemessene Schätzung verwandelt eine Vermutung im Baumarkt in eine Zahl, die sich verteidigen lässt.',
    },
    {
      type: 'paragraph',
      text: 'Dieser Artikel führt durch die Standardmethode: den Raum vermessen, die Bruttowandfläche berechnen, abzuziehen, was nicht gestrichen wird, durch die auf der Dose angegebene Deckung zu teilen, mit der Anzahl der Schichten zu multiplizieren und anschließend zu entscheiden, wie viel Zuschlag hinzukommt. Der Durchlauf verwendet imperiale Einheiten und einen Raum von 12 ft × 12 ft als durchgehendes Beispiel; metrisch arbeitende Leser können die gleichen Schritte mit Metern und m² pro Liter gehen. Das Ergebnis ist eine Menge, keine Spezifikation von Produkt, Glanzgrad oder Garantie.',
    },
    {
      type: 'heading',
      level: 2,
      id: 'paint-formula',
      text: 'Die Grundformel für die Farbmenge',
    },
    {
      type: 'paragraph',
      text: 'Vier Maße steuern die gesamte Rechnung: Länge und Breite des Raums, die Wandhöhe, die Gesamtfläche der Türen und Fenster, die nicht gestrichen werden, und die auf der Dose gedruckte Deckung. Multiplizieren und teilen Sie in dieser Reihenfolge:',
    },
    { type: 'formula', expression: 'Umfang = 2 × (Länge + Breite)' },
    { type: 'formula', expression: 'Bruttowandfläche = Umfang × Wandhöhe' },
    { type: 'formula', expression: 'Nettowandfläche = Bruttowandfläche − Türen und Fenster' },
    {
      type: 'formula',
      expression: 'Farbmenge (Gallonen) = (Nettowandfläche × Schichten) ÷ Deckung',
    },
    {
      type: 'paragraph',
      text: 'Die Deckung ist die Zahl des Herstellers: wie viele Quadratfuß eine Gallone auf einer einzigen Schicht deckt. Sie ist eine Eigenschaft dieses Produkts auf einer definierten Oberfläche, keine universelle Konstante; Abschnitt 6 kehrt zurück zu dem, was sie verschiebt. Alles vor der Division ist Geometrie; alles danach ist Produktverhalten.',
    },
    {
      type: 'callout',
      tone: 'note',
      title: 'Kurze Antwort für einen Standardraum',
      body: 'Ein Raum von 12 ft × 12 ft mit 8 ft Wandhöhe hat 384 ft² Bruttowandfläche. Nach Abzug einer Tür und zweier Fenster (51 ft² in diesem Beispiel) bleiben 333 ft². Bei einer illustrativen Deckung von 350 ft² pro Gallone pro Schicht brauchen zwei Schichten 666 ft² Deckfläche, also 1,90 Gallonen. Mit einem optionalen Zuschlag von 10 % liegt die Zahl bei etwa 2,1 Gallonen. Alle diese Werte sind Beispiele aus deklarierten Eingaben, kein Standard für alle Farben.',
    },
    {
      type: 'heading',
      level: 2,
      id: 'measuring-the-room',
      text: 'Länge, Breite und Wandhöhe messen',
    },
    {
      type: 'paragraph',
      text: 'Drei Maße mit dem Rollband genügen. Messen Sie Länge und Breite des Raums über den Boden, von Flanke zu Flanke, und die Wandhöhe vom fertigen Boden bis zur Deckenkante. Ist der Raum ein sauberes Rechteck, reicht eine Messung pro Dimension; in älteren Häusern messen Sie zweimal und verwenden den größeren Wert, wenn die Wände nicht parallel stehen.',
    },
    {
      type: 'list',
      items: [
        'Messen Sie über den Boden an den Wandflächen und nicht entlang der Bodenleiste, die über dem Putz hervorstehen kann.',
        'Nehmen Sie die Wandhöhe an mehreren Punkten auf. Durchhängende Decken und erhöhte Bodenaufbauen lassen selten dieselbe Höhe an jedem Ständer.',
        'Notieren Sie Nischen, Schächte und eingebaute Regale getrennt; jede ebene Wandstrecke ist ihr eigenes Rechteck.',
        'Erfassen Sie alles in einer Einheit — Fuß für imperiale Arbeit, Meter für metrische — bevor irgendeine Multiplikation beginnt.',
      ],
    },
    {
      type: 'callout',
      tone: 'note',
      title: 'Nicht rechteckige Räume',
      body: 'Ein L-förmiger Raum ist zwei Rechtecke, kein Rätsel. Messen Sie jedes Stück für sich, berechnen seine Wände und addieren Sie die Ergebnisse. Einzige Änderung ist der zurückgelegte Umfang; die Arithmetik bleibt dieselbe.',
    },
    {
      type: 'heading',
      level: 2,
      id: 'wall-area',
      text: 'Die Bruttowandfläche berechnen',
    },
    {
      type: 'paragraph',
      text: 'Die Wände eines rechteckigen Raums bilden ein Band um ihn. Die Länge dieses Bandes ist der Umfang, und multipliziert mit der Wandhöhe ergibt sie die Bruttowandfläche — die Fläche vor jedem Abzug:',
    },
    { type: 'formula', expression: 'Umfang = 2 × (12 + 12) = 48 ft' },
    { type: 'formula', expression: 'Bruttowandfläche = 48 × 8 = 384 ft²' },
    {
      type: 'paragraph',
      text: 'Derselbe Abkürzungsweg gilt für jedes Rechteck. Ein Raum von 10 ft × 10 ft hat 40 ft Umfang und 320 ft² Wand bei 8 ft Höhe; einer von 12 ft × 16 ft hat 56 ft und 448 ft².',
    },
    {
      type: 'table',
      headers: ['Raum (L × B)', 'Umfang', 'Bruttowandfläche bei 8 ft'],
      rows: [
        ['10 ft × 10 ft', '40 ft', '320 ft²'],
        ['12 ft × 12 ft', '48 ft', '384 ft²'],
        ['12 ft × 16 ft', '56 ft', '448 ft²'],
        ['14 ft × 16 ft', '60 ft', '480 ft²'],
      ],
    },
    {
      type: 'paragraph',
      text: 'Ecken verbrauchen keine Farbe und brauchen deshalb keine Korrektur. Decken gehören nicht zu dieser Zahl; sie werden getrennt gemessen, in Abschnitt 9, weil sie meist eine andere Produktmenge und oft einen anderen Glanzgrad darstellen.',
    },
    {
      type: 'heading',
      level: 2,
      id: 'doors-and-windows',
      text: 'Türen und Fenster abziehen',
    },
    {
      type: 'paragraph',
      text: 'Öffnungen, die nicht gestrichen werden, ziehen Sie von der Bruttofläche ab. Messen Sie den Rahmen jeder Tür und jedes Fensters — nicht nur das Glas — und addieren Sie die Flächen. Für die Planung hat eine Standard-Innentür etwa 21 ft² (rund 3 ft × 7 ft) und ein gebräuchliches Fenster etwa 15 ft²; das sind übliche Beispielmaße, und der MixTally Farbrechner verwendet sie als änderbare Standardwerte. Messen Sie Ihre eigenen Öffnungen, sobald sie abweichen.',
    },
    {
      type: 'paragraph',
      text: 'Das durchgehende Beispiel hat eine Tür und zwei Fenster:',
    },
    { type: 'formula', expression: 'Abzüge = 21 + 2 × 15 = 51 ft²' },
    { type: 'formula', expression: 'Nettowandfläche = 384 − 51 = 333 ft²' },
    {
      type: 'list',
      items: [
        'Ziehen Sie den vollständigen Rahmen aller Türen und Fenster ab, die unberührt bleiben.',
        'Ziehen Sie keine Profile, Sockel oder Laibungen ab, die Sie streichen wollen; sie fügen etwas Fläche hinzu, und sie im Rennen zu lassen ist die vorsichtige Wahl.',
        'Türflächen zu streichen ist ein eigenes kleines Aufmaß: Eine Standardtürfläche misst etwa 13 bis 15 ft², zwei Flächen also rund 30 ft² zugesätzliche Deckfläche — bei der Beispieldeckung etwa 0,17 Gallonen über zwei Schichten.',
        'Jalousien, Vorhänge und schrankartige Einbauten bedecken ebenfalls Fläche. Ziehen Sie nur ab, was während der Arbeit an Ort und Stelle bleibt.',
      ],
    },
    {
      type: 'heading',
      level: 2,
      id: 'coverage-per-gallon',
      text: 'Die Farbdeckung pro Quadratfuß verstehen',
    },
    {
      type: 'paragraph',
      text: 'Jede Dose gibt eine Deckung an — Quadratfuß pro Gallone in imperialen Einheiten, Quadratmeter pro Liter in metrischen — und diese Zahl ist der Divisor des letzten Schritts der Formel. Sie beschreibt, wie weit sich ein Gebinde auf einer Schicht über einer richtig vorbereiteten Oberfläche verteilt. Sie ist eine Spezifikation dieses Produkts, keine allgemeine Regel über Farbe: ein dichter Acrylputz auf glattem Trockenbau und eine Strukturbeschichtung auf rohem Putz können weit auseinanderliegen.',
    },
    {
      type: 'figure',
      src: PAINT_ROLLER_FIGURE.src,
      alt: 'Eine Rolle zieht eine frische Farbschicht über eine Wand in langen gleichmäßigen Bahnen',
      caption: 'Die Wand in langen gleichmäßigen Bahnen streichen — dort wird die gemessene Deckung tatsächlich verbraucht',
      width: PAINT_ROLLER_FIGURE.width,
      height: PAINT_ROLLER_FIGURE.height,
    },
    {
      type: 'table',
      headers: ['Oberfläche (Beispiel)', 'Illustrative Deckung pro Gallone und Schicht'],
      rows: [
        ['Glatte, bereits gestrichene Trockenbauwand', '300–350 ft²'],
        ['Neue oder ungestrichene Trockenbauwand', '225–300 ft²'],
        ['Wände mit leichter Struktur', '250–300 ft²'],
        ['Rauer Mauerwerk oder starke Struktur', '150–250 ft²'],
      ],
    },
    {
      type: 'paragraph',
      text: 'Die obigen Spannen sind Planungsbeispiele, keine Herstellerdaten; verwenden Sie sie, um die Zahl auf Ihrer eigenen Dose zu prüfen. Die Deckung sinkt, wenn die Oberfläche Farbe trinkt (roher Putz, geschliffener Putz, poröser Beton), wenn Struktur schattierte Hohlräume lässt, die die Rolle nicht erreicht, und wenn tiefe oder kräftige Farben zusätzliche Durchgänge zum Verdecken brauchen. Sie steigt auf versiegelten, hellen Oberflächen mit einer hochwertigen Rolle.',
    },
    {
      type: 'callout',
      tone: 'warning',
      title: 'Die Deckung gilt immer pro Schicht',
      body: 'Eine Dose mit der Angabe 350 ft² verspricht keine 350 ft² fertige Farbe in einem einzigen Durchgang über eine beliebige Wand. Es ist die Rate des Herstellers für eine Schicht auf einer definierten Oberfläche. Zwei Schichten verdoppeln die Farbe, nicht die gedeckte Fläche.',
    },
    {
      type: 'heading',
      level: 2,
      id: 'multiple-coats',
      text: 'Wie viel Farbe für zwei Schichten (oder drei)',
    },
    {
      type: 'paragraph',
      text: 'Die meisten Oberflächen werden mit zwei Schichten spezifiziert, und die Deckung gilt für jede davon. Multiplizieren Sie die Nettowandfläche mit der Anzahl der Schichten, bevor Sie teilen:',
    },
    { type: 'formula', expression: 'Deckfläche = Nettowandfläche × Anzahl der Schichten' },
    { type: 'formula', expression: 'Farbmenge = Deckfläche ÷ Deckung' },
    {
      type: 'paragraph',
      text: 'Im durchgehenden Beispiel (333 ft² netto) beträgt die Deckfläche 666 ft² für zwei Schichten und 999 ft² für drei. Bei der illustrativen Deckung von 350 ft² pro Gallone:',
    },
    {
      type: 'table',
      headers: ['Schichten', 'Deckfläche', 'Gallonen bei 350 ft²/gal'],
      rows: [
        ['1', '333 ft²', '0,95'],
        ['2', '666 ft²', '1,90'],
        ['3', '999 ft²', '2,85'],
      ],
    },
    {
      type: 'paragraph',
      text: 'Grundierungen der ersten Schicht gehören nicht in diese Multiplikation. Grundierung ist ein eigenes Produkt mit eigener Deckung und eigener Menge; die häufig gestellten Fragen erklären, wie sie sich zur Lackierschätzung verhält.',
    },
    {
      type: 'heading',
      level: 2,
      id: 'worked-example',
      text: 'Durchgerechnetes Beispiel: ein Raum von 12 ft × 12 ft mit 8 ft Wandhöhe',
    },
    {
      type: 'paragraph',
      text: 'Die gesamte Methode, von Anfang bis Ende, mit jeder Zahl sichtbar. Die Eingaben: ein quadratischer Raum mit 12 ft Seitenlänge, 8 ft Wandhöhe, eine Standardtür, zwei Standardfenster, zwei Farbschichten und eine illustrative Deckung von 350 ft² pro Gallone pro Schicht.',
    },
    { type: 'heading', level: 3, id: 'example-walls', text: 'Schritt 1: Bruttowandfläche' },
    {
      type: 'paragraph',
      text: 'Umfang = 2 × (12 + 12) = 48 ft, und Bruttowandfläche = 48 × 8 = 384 ft².',
    },
    { type: 'heading', level: 3, id: 'example-openings', text: 'Schritt 2: die Öffnungen abziehen' },
    {
      type: 'paragraph',
      text: 'Eine Tür von 21 ft² und zwei Fenster von je 15 ft² ergeben 21 + 30 = 51 ft² Abzüge und lassen eine Nettowandfläche von 384 − 51 = 333 ft².',
    },
    { type: 'heading', level: 3, id: 'example-gallons', text: 'Schritt 3: Schichten und Deckung' },
    {
      type: 'paragraph',
      text: 'Zwei Schichten decken 333 × 2 = 666 ft². Geteilt durch die Beispieldeckung: 666 ÷ 350 = 1,90 Gallonen.',
    },
    { type: 'heading', level: 3, id: 'example-allowance', text: 'Schritt 4: optionaler Zuschlag' },
    {
      type: 'paragraph',
      text: 'Struktur, Absorption, Verluste an den Kanten und ein Reservebetrag für Nachbesserungen stehen nicht in der geometrischen Zahl. Ein optionaler Zuschlag von 10 % auf 1,90 Gallonen ergibt 1,90 × 1,10 = 2,09 Gallonen, gerundet etwa 2,1 Gallonen.',
    },
    {
      type: 'table',
      headers: ['Größe', 'Wert'],
      rows: [
        ['Umfang des Raums', '48 ft'],
        ['Bruttowandfläche', '384 ft²'],
        ['Abzüge für Türen und Fenster', '51 ft²'],
        ['Nettowandfläche', '333 ft²'],
        ['Deckfläche bei zwei Schichten', '666 ft²'],
        ['Farbe ohne Zuschlag (350 ft²/gal)', '1,90 Gallonen'],
        ['Farbe mit optionalem Zuschlag von 10 %', '≈ 2,1 Gallonen'],
      ],
    },
    {
      type: 'paragraph',
      text: 'Farbe wird in ganzen Gebinden verkauft: 1,90 Gallonen sind damit ein Kauf von zwei Gallonen und 2,1 Gallonen ein Kauf von drei, wenn im Regal nur Einzelgallonen stehen. Größere Räume wechseln oft zu Fünf-Gallonen-Eimern, wo die Arithmetik einfach weiterläuft: teilen und auf das nächste volle Gebinde aufrunden.',
    },
    {
      type: 'callout',
      tone: 'note',
      title: 'Das sind gerechnete Werte, keine Normen',
      body: '350 ft² pro Gallone, eine Tür von 21 ft² und ein Fenster von 15 ft² waren die deklarierten Eingaben dieses Beispiels. Die Dose Ihres Produkts, Ihre Öffnungen und Ihre Oberfläche ergeben andere Zahlen: Die Methode ist die Konstante, nicht die Werte.',
    },
    {
      type: 'heading',
      level: 2,
      id: 'ceiling-paint',
      text: 'Deckenfarbe getrennt schätzen',
    },
    {
      type: 'paragraph',
      text: 'Decken sind Flächen und werden in Bodenfläche gemessen, nicht im Umfang. Die Decke desselben Raums von 12 ft × 12 ft misst 12 × 12 = 144 ft², und zwei Schichten brauchen 288 ft² Deckfläche — bei der Beispieldeckung etwa 0,82 Gallonen, in der Praxis also ein Kauf über eine Gallone.',
    },
    { type: 'formula', expression: 'Deckenfläche = Länge × Breite' },
    {
      type: 'paragraph',
      text: 'Die Decke in einer eigenen Zeile zu führen, macht die Schätzung ehrlich: Decken werden meist matt gestrichen, während die Wände den Lackierglanz tragen, beide werden in anderen Mengen gekauft, und eine strukturierte Decke kann spürbar mehr Farbe saugen als eine glatte. Addieren Sie den Deckenwert zu den Wänden erst beim Summieren der Einkaufsliste, niemals in die Formel der Wandfläche.',
    },
    {
      type: 'heading',
      level: 2,
      id: 'allowances',
      text: 'Zuschläge für Struktur, Absorption und Nachbesserungen',
    },
    {
      type: 'paragraph',
      text: 'Die geometrische Rechnung beschreibt einen idealen Raum mit glatten, versiegelten Wänden und einer Rolle, die nichts verschwendet. Die tatsächliche Arbeit weicht von diesem Ideal in mehrere Richtungen zugleich ab, und ein Zuschlag ist die Art, wie die Schätzung diese Lücke anerkennt.',
    },
    {
      type: 'list',
      items: [
        'Oberflächenstruktur: Knockdown- und Orange-Peel-Strukturen sowie dickflächige Rollen nappe lassen Hohlräume, die zusätzliche Durchgänge verlangen.',
        'Absorption: roher Putz, geschliffener Putz und unversiegelter Beton saugen eine erste Schicht, die nie ganz deckt.',
        'Applikationsverluste: Farbe bleibt in der Wanne, an der Rolle und im Eimer des Schneidens; Kanten und Ecken kommen langsamer voran als freie Wände.',
        'Nachbesserungen: Stöße vom Mobiliar, entfernte Schalterblenden und die Wand hinter der Tür verlangen monate später eine kleine Reserve, wenn die ursprüngliche Charge vielleicht nicht mehr im Regal steht.',
      ],
    },
    {
      type: 'paragraph',
      text: 'Ein Zuschlag von 5 bis 10 % ist eine übliche Planungswahl für gewöhnliche Innenräume; stärkere Struktur oder eine erste Schicht auf rohen Oberflächen können mehr rechtfertigen. Im durchgehenden Beispiel bringt 10 % die Wände von 1,90 auf 2,09 Gallonen — günstige Absicherung gegen eine zweite Fahrt und immer noch weit entfernt vom Verschwendens, das Doppeltes zu kaufen. Wählen Sie die Zahl bewusst und halten Sie sie vom geometrischen Ergebnis getrennt, damit beide Werte sichtbar bleiben.',
    },
    {
      type: 'heading',
      level: 2,
      id: 'common-mistakes',
      text: 'Häufige Schätzfehler',
    },
    {
      type: 'list',
      ordered: true,
      items: [
        'Die Bodenfläche als Wandfläche verwenden. Ein 12 × 12-Boden misst 144 ft²; die Wände desselben Raums sind 384 ft² vor Abzügen, fast dreimal so viel.',
        'Zu vergessen, dass Schichten alles multiplizieren. Die Deckung gilt pro Schicht; zwei Schichten verdoppeln die Farbe, nicht die gestrichene Fläche.',
        'Die Deckungszahl der Dose als universell behandeln. Sie beschreibt ein Produkt auf einer definierten Oberfläche; ein anderer Glanz, eine andere Farbe oder eine andere Wand können sie um hundert Quadratfuß oder mehr verschieben.',
        'Türen und Fenster nicht abziehen — oder sie doppelt abziehen, indem auch die Türflächen entfernt werden, die man doch streichen will.',
        'Den Zuschlag überspringen und genau die geometrische Zahl kaufen, dann auf der zweiten Schicht mit einer halben Wand zu kurz kommen.',
        'Einheitensysteme mischen: Liter in eine Gallonenformel oder Quadratmeter in eine Deckung in Quadratfuß.',
        'Die Decke in die Wandfläche einrechnen. Das Ende nähert sich einem ähnlichen Total an, aber die getrennte Menge und das tatsächlich andere Produkt bleiben verborgen.',
      ],
    },
    { type: 'heading', level: 2, id: 'faq', text: 'Häufig gestellte Fragen' },
    {
      type: 'faq',
      items: [
        {
          question: 'Wie viel Farbe brauche ich für einen Raum von 12 ft × 12 ft?',
          answer:
            'Für die Wände etwa 1,9 Gallonen für zwei Schichten bei einer illustrativen Deckung von 350 ft² pro Gallone, nach Abzug einer Tür und zweier Fenster; mit 10 % Zuschlag etwa 2,1 Gallonen. Die Decke fügt etwa eine Gallone hinzu. Ihre Produkt-Dose und Ihre eigenen Öffnungen verschieben diese Werte.',
        },
        {
          question: 'Was ist eine typische Farbdeckung pro Quadratfuß?',
          answer:
            'Glatte, bereits gestrichene Trockenbauwand liegt häufig um 300–350 ft² pro Gallone und Schicht; rohe oder strukturierte Oberflächen darunter. Das sind Planungsbeispiele: Die maßgebliche Zahl ist die auf der Dose gedruckte Deckung des Produkts, das Sie kaufen wollen.',
        },
        {
          question: 'Soll ich Türen und Fenster von der Wandfläche abziehen?',
          answer:
            'Ja, bei jeder Öffnung, die nicht gestrichen wird. Messen Sie die Rahmen (hier im Beispiel etwa 21 ft² für eine Standardtür und 15 ft² für ein gebräuchliches Fenster) und ziehen Sie sie genau einmal ab. Wenn Sie auch die Türflächen streichen, rechnen Sie diese Fläche getrennt anstatt sie abgezogen zu lassen.',
        },
        {
          question: 'Wie viel Farbe brauche ich für zwei Schichten?',
          answer:
            'Verdoppeln Sie die Deckfläche und teilen Sie durch die Deckung. Der Beispielsraum braucht 333 × 2 = 666 ft² Deckfläche, und 666 ÷ 350 = 1,90 Gallonen vor dem Zuschlag.',
        },
        {
          question: 'Soll die Decke in die Wandfläche einbezogen werden?',
          answer:
            'Nein. Messen Sie sie getrennt als Länge × Breite (144 ft² für den Raum von 12 × 12), multiplizieren mit ihrer eigenen Schichtanzahl und addieren zum Einkaufstotal. Decken haben meist einen anderen Glanz und eine andere Menge.',
        },
        {
          question: 'Zählt die Grundierung als eine Farbschicht?',
          answer:
            'Nein. Grundierung ist ein eigenes Produkt mit eigener Deckung und eigener Gebindegröße. Schätzen Sie sie aus derselben Wandfläche, in ihrer eigenen Zeile, und ziehen sie nicht vom Lackierbedarf ab: Die Lackschichten brauchen weiterhin ihre volle Schichtanzahl über der grundierten Oberfläche.',
        },
        {
          question: 'Wie rechne ich Gallonen und Quadratfuß in Liter und Quadratmeter um?',
          answer:
            'Eine US-Gallone sind etwa 3,785 Liter und ein Quadratfuß etwa 0,0929 m². Oder verwenden Sie die metrische Deckung direkt: 333 ft² sind etwa 30,9 m², und bei einer Beispieldeckung von 8,5 m² pro Liter pro Schicht brauchen zwei Schichten 61,8 ÷ 8,5 ≈ 7,3 Liter — nah an den 1,90 Gallonen der imperialen Rechnung, umgerechnet (1,90 × 3,785 ≈ 7,2 Liter). Der kleine Unterschied kommt daher, dass die Beispielsraten keine exakten Umrechnungen voneinander sind.',
        },
      ],
    },
    {
      type: 'heading',
      level: 2,
      id: 'calculator-cta',
      text: 'Farbe für Ihren eigenen Raum berechnen',
    },
    {
      type: 'paragraph',
      text: 'Der obige Durchlauf legt eine Raumgröße fest. Für jede andere Dimension nimmt [der MixTally Farbrechner](/calculators/paint-calculator) Länge, Breite, Wandhöhe, Anzahl der Türen und Fenster, Schichtanzahl und Ihre eigene Deckung auf und meldet in einem einzigen Durchgang Bruttofläche, Abzüge, Nettowandfläche, Deckfläche und den Einkauf in ganzen Gebinden, in Gallonen oder Litern. Das vollständige Verzeichnis der Schätzer liegt im [Rechner-Verzeichnis](/calculators).',
    },
    {
      type: 'calculator-cta',
      view: 'paint-calculator',
      title: 'MixTally Farbrechner',
      body: 'Geben Sie Raummaße, Türen, Fenster, Schichten und Deckung ein, um Wandfläche, Abzüge und Farbmenge in Gallonen oder Litern zu sehen, mit optionalem Einzelpreis für eine Kostenschätzung.',
    },
  ],
};

const paintRoomArticle: ArticleDefinition = {
  lang: 'en',
  translationGroup: 'paint-room-quantity',
  slug: 'how-much-paint-do-i-need-for-a-room',
  category: 'paint',
  title: 'How Much Paint Do I Need for a Room? Formula & Examples',
  description:
    'Learn how to calculate paint for a room using wall area, doors and windows, coverage per coat, and number of coats. Includes a worked example.',
  excerpt:
    'The paint quantity formula worked through on a 12 × 12 ft room: wall area, door and window deductions, coverage per coat, ceiling paint and allowances.',
  publishedAt: '2026-10-09',
  readingTimeMinutes: 10,
  image: PAINT_ROOM_HERO_IMAGE,
  ogImage: PAINT_ROOM_HERO_IMAGE,
  featured: false,
  relatedCalculatorViews: ['paint-calculator'],
  relatedArticleSlugs: ['how-much-does-a-gallon-of-paint-cover', 'how-much-does-it-cost-to-paint-a-room', 'how-much-primer-and-door-paint-do-i-need'],
  blocks: [
    {
      type: 'heading',
      level: 2,
      id: 'why-it-matters',
      text: 'Why accurate paint estimation matters',
    },
    {
      type: 'paragraph',
      text: 'Paint is sold by volume — gallons in the United States, litres almost everywhere else — and every room you paint is a small estimating exercise. Buy too little and the job stops for a second trip; buy far too much and budget sits unopened. A measured estimate turns a store guess into a number you can defend.',
    },
    {
      type: 'paragraph',
      text: 'This article walks through the standard method: measure the room, compute the gross wall area, subtract what will not be painted, divide by the manufacturer\'s coverage, multiply by the number of coats, then add a contingency. The walkthrough uses imperial units and a 12 ft × 12 ft room as the running example; metric builders can follow the same steps with metres and m² per litre. The result is a quantity, not a product specification.',
    },
    {
      type: 'heading',
      level: 2,
      id: 'paint-formula',
      text: 'The basic paint quantity formula',
    },
    {
      type: 'paragraph',
      text: 'Four measurements drive the whole calculation: the room\'s length and width, the wall height, the area of doors and windows you will not paint, and the coverage rate printed on the can. Multiply and divide them in this order:',
    },
    { type: 'formula', expression: 'Perimeter = 2 × (length + width)' },
    { type: 'formula', expression: 'Gross wall area = perimeter × wall height' },
    { type: 'formula', expression: 'Net wall area = gross wall area − doors and windows' },
    {
      type: 'formula',
      expression: 'Paint needed (gallons) = (net wall area × coats) ÷ coverage rate',
    },
    {
      type: 'paragraph',
      text: 'The coverage rate is the manufacturer\'s figure for how many square feet one gallon covers on one coat — a property of that product on a defined surface, not a universal constant. Everything before the division is geometry; everything after it is product behaviour.',
    },
    {
      type: 'callout',
      tone: 'note',
      title: 'Quick answer for a standard room',
      body: 'A 12 ft × 12 ft room with 8 ft walls has 384 sq ft of gross wall area. Deduct one door and two windows (51 sq ft here) and 333 sq ft remains. At an illustrative 350 sq ft per gallon per coat, two coats need 666 coated square feet — 1.90 gallons, or about 2.1 with an optional 10% allowance. Every figure is an example from stated inputs, not a standard for all paints.',
    },
    {
      type: 'heading',
      level: 2,
      id: 'measuring-the-room',
      text: 'Measuring length, width and wall height',
    },
    {
      type: 'paragraph',
      text: 'Three tape measurements are enough: length and width along the floor from wall face to wall face, and wall height from the finished floor to the ceiling line. In older houses, measure twice and use the larger figure where walls are out of parallel.',
    },
    {
      type: 'list',
      items: [
        'Measure at the wall faces rather than along the baseboard, which can stand proud of the drywall.',
        'Take the wall height at a few points; sagging ceilings are rarely uniform.',
        'Note alcoves, chases and built-in shelving separately; each flat wall section is its own rectangle.',
        'Record everything in one unit before any multiplication begins.',
      ],
    },
    {
      type: 'callout',
      tone: 'note',
      title: 'Non-rectangular rooms',
      body: 'An L-shaped room is two rectangles, not a mystery. Measure each leg separately, compute its walls, and add the results. Only the perimeter you walk changes; the arithmetic stays the same.',
    },
    {
      type: 'heading',
      level: 2,
      id: 'wall-area',
      text: 'Calculating the gross wall area',
    },
    {
      type: 'paragraph',
      text: 'The walls of a rectangular room form a band around it. The length of that band is the perimeter, and multiplying it by the wall height gives the gross wall area — before any deductions:',
    },
    { type: 'formula', expression: 'perimeter = 2 × (12 + 12) = 48 ft' },
    { type: 'formula', expression: 'gross wall area = 48 × 8 = 384 sq ft' },
    {
      type: 'paragraph',
      text: 'The same shortcut works for any rectangle. A 10 ft × 10 ft room has a 40 ft perimeter and 320 sq ft of wall at 8 ft height; a 12 ft × 16 ft room has 56 ft and 448 sq ft.',
    },
    {
      type: 'table',
      headers: ['Room (L × W)', 'Perimeter', 'Gross wall area at 8 ft'],
      rows: [
        ['10 ft × 10 ft', '40 ft', '320 sq ft'],
        ['12 ft × 12 ft', '48 ft', '384 sq ft'],
        ['12 ft × 16 ft', '56 ft', '448 sq ft'],
        ['14 ft × 16 ft', '60 ft', '480 sq ft'],
      ],
    },
    {
      type: 'paragraph',
      text: 'Corners consume no paint, so there is no adjustment for them. Ceilings are not part of this figure — they are measured separately, in section 9, because they are usually a different quantity and often a different sheen.',
    },
    {
      type: 'heading',
      level: 2,
      id: 'doors-and-windows',
      text: 'Deducting doors and windows',
    },
    {
      type: 'paragraph',
      text: 'Openings you will not paint subtract from the gross area. Measure the frame of each door and window, not the glass alone. For planning a standard interior door is about 21 sq ft (3 ft × 7 ft) and a common window about 15 sq ft — typical example sizes that the MixTally Paint Calculator uses as overridable defaults. Measure your own openings whenever they differ.',
    },
    {
      type: 'paragraph',
      text: 'The running example has one door and two windows:',
    },
    { type: 'formula', expression: 'deductions = 21 + 2 × 15 = 51 sq ft' },
    { type: 'formula', expression: 'net wall area = 384 − 51 = 333 sq ft' },
    {
      type: 'list',
      items: [
        'Deduct the full frame of doors and windows you will leave untouched.',
        'Do not deduct trim, baseboard or casings you intend to paint — leaving them in the calculation is the conservative choice.',
        'Painting the faces of doors is a separate small takeoff: a standard door face is about 13–15 sq ft each, so two faces add roughly 30 sq ft — about 0.17 gallons over two coats at the example coverage.',
        'Blinds, curtains and wall cabinets cover area too; deduct them only if they stay in place.',
      ],
    },
    {
      type: 'heading',
      level: 2,
      id: 'coverage-per-gallon',
      text: 'Understanding paint coverage per square foot',
    },
    {
      type: 'paragraph',
      text: 'Every can states a coverage figure — square feet per gallon or square metres per litre — and that figure is the divisor in the final step of the formula. It describes how far one container spreads over one coat on a correctly prepared surface. It is a specification of that product, not a rule about paint in general: a dense acrylic on smooth drywall and a textured coating on bare plaster can differ widely.',
    },
    {
      type: 'figure',
      src: PAINT_ROLLER_FIGURE.src,
      alt: PAINT_ROLLER_FIGURE.alt,
      caption: 'Rolling a wall in long even passes — where the measured coverage is actually used',
      width: PAINT_ROLLER_FIGURE.width,
      height: PAINT_ROLLER_FIGURE.height,
    },
    {
      type: 'table',
      headers: ['Surface (example)', 'Illustrative coverage per gallon per coat'],
      rows: [
        ['Smooth, previously painted drywall', '300–350 sq ft'],
        ['New or bare drywall', '225–300 sq ft'],
        ['Lightly textured walls', '250–300 sq ft'],
        ['Rough masonry or heavy texture', '150–250 sq ft'],
      ],
    },
    {
      type: 'paragraph',
      text: 'The ranges above are planning examples, not manufacturer data — use them to sense-check your own can. Coverage falls when the surface drinks paint, when texture leaves hollows the roller cannot reach, and when deep colours require extra passes. It rises on sealed, lightly coloured surfaces with a quality roller.',
    },
    {
      type: 'callout',
      tone: 'warning',
      title: 'Coverage is always per coat',
      body: 'A can that says 350 sq ft is not promising 350 sq ft of finished colour in one pass over an arbitrary wall. It is the rate for one coat on a defined surface. Two coats double the paint, not the covered area.',
    },
    {
      type: 'heading',
      level: 2,
      id: 'multiple-coats',
      text: 'How much paint for two coats (or three)',
    },
    {
      type: 'paragraph',
      text: 'Most finish work is specified at two coats, and the coverage rate applies to each of them. Multiply the net wall area by the number of coats before dividing:',
    },
    { type: 'formula', expression: 'coated area = net wall area × number of coats' },
    { type: 'formula', expression: 'paint needed = coated area ÷ coverage rate' },
    {
      type: 'paragraph',
      text: 'On the running example (333 sq ft net), the coated area is 666 sq ft for two coats and 999 sq ft for three. At the illustrative 350 sq ft per gallon:',
    },
    {
      type: 'table',
      headers: ['Coats', 'Coated area', 'Gallons at 350 sq ft/gal'],
      rows: [
        ['1', '333 sq ft', '0.95'],
        ['2', '666 sq ft', '1.90'],
        ['3', '999 sq ft', '2.85'],
      ],
    },
    {
      type: 'paragraph',
      text: 'First-coat primers do not belong in this multiplication. Primer is a separate product with its own coverage and quantity — the FAQ covers how it interacts with the finish estimate.',
    },
    {
      type: 'heading',
      level: 2,
      id: 'worked-example',
      text: 'Worked example: a 12 × 12 ft room with 8 ft walls',
    },
    {
      type: 'paragraph',
      text: 'The whole method, end to end. The inputs: a square room 12 ft on each side, 8 ft wall height, one standard door, two standard windows, two coats, and an illustrative coverage of 350 sq ft per gallon per coat.',
    },
    { type: 'heading', level: 3, id: 'example-walls', text: 'Step 1: gross wall area' },
    {
      type: 'paragraph',
      text: 'Perimeter = 2 × (12 + 12) = 48 ft, and gross wall area = 48 × 8 = 384 sq ft.',
    },
    { type: 'heading', level: 3, id: 'example-openings', text: 'Step 2: deduct the openings' },
    {
      type: 'paragraph',
      text: 'One door at 21 sq ft and two windows at 15 sq ft each give 21 + 30 = 51 sq ft of deductions, leaving a net wall area of 384 − 51 = 333 sq ft.',
    },
    { type: 'heading', level: 3, id: 'example-gallons', text: 'Step 3: coats and coverage' },
    {
      type: 'paragraph',
      text: 'Two coats cover 333 × 2 = 666 sq ft. Dividing by the example coverage: 666 ÷ 350 = 1.90 gallons.',
    },
    { type: 'heading', level: 3, id: 'example-allowance', text: 'Step 4: optional allowance' },
    {
      type: 'paragraph',
      text: 'Texture, absorption, cutting-in losses and a touch-up reserve are not in the geometric figure. An optional 10% allowance on 1.90 gallons is 1.90 × 1.10 = 2.09 gallons, which rounds to about 2.1 gallons.',
    },
    {
      type: 'table',
      headers: ['Quantity', 'Value'],
      rows: [
        ['Room perimeter', '48 ft'],
        ['Gross wall area', '384 sq ft'],
        ['Door and window deductions', '51 sq ft'],
        ['Net wall area', '333 sq ft'],
        ['Coated area at two coats', '666 sq ft'],
        ['Paint before allowance (350 sq ft/gal)', '1.90 gallons'],
        ['Paint with optional 10% allowance', '≈ 2.1 gallons'],
      ],
    },
    {
      type: 'paragraph',
      text: 'Paint is sold in whole containers, so 1.90 gallons is a two-gallon purchase and 2.1 gallons a three-gallon one if single gallons are all the shelf holds. Larger rooms often cross into five-gallon pails, where the arithmetic simply continues: divide, then round up.',
    },
    {
      type: 'callout',
      tone: 'note',
      title: 'These are worked figures, not standards',
      body: '350 sq ft per gallon, a 21 sq ft door and a 15 sq ft window were the stated inputs here. Your can, your openings and your wall surface will produce different numbers — the method is the constant, not the figures.',
    },
    {
      type: 'heading',
      level: 2,
      id: 'ceiling-paint',
      text: 'Estimating ceiling paint separately',
    },
    {
      type: 'paragraph',
      text: 'Ceilings are flat planes measured in floor area, not perimeter. The ceiling of the same 12 ft × 12 ft room is 12 × 12 = 144 sq ft, and two coats need 288 coated square feet — about 0.82 gallons, realistically a one-gallon purchase.',
    },
    { type: 'formula', expression: 'ceiling area = length × width' },
    {
      type: 'paragraph',
      text: 'Keeping the ceiling on its own line makes the estimate honest: ceilings are usually painted flat while walls carry the finish sheen, and a textured ceiling drinks more paint than a smooth one. Add the ceiling to the walls only when you total the shopping list, never into the wall-area formula.',
    },
    {
      type: 'heading',
      level: 2,
      id: 'allowances',
      text: 'Allowances for texture, absorption and touch-ups',
    },
    {
      type: 'paragraph',
      text: 'The geometric calculation describes an ideal room with smooth, sealed walls and a roller that wastes nothing. Real work departs from that ideal at once in several directions, and an allowance acknowledges the gap.',
    },
    {
      type: 'list',
      items: [
        'Surface texture: knockdown, orange peel and heavy roller naps leave hollows that take extra passes.',
        'Absorption: bare drywall, sanded plaster and raw concrete soak up a first coat that never quite hides.',
        'Application loss: paint stays in the tray, on the roller and in the cut bucket.',
        'Touch-ups: nicks from furniture, removed switch plates and the wall behind a door all call for a small reserve months later, when the original batch may be off the shelf.',
      ],
    },
    {
      type: 'paragraph',
      text: 'A 5–10% allowance is a common planning choice for ordinary interiors; heavier texture or a first coat over bare surfaces can justify more. On the running example, 10% moves the walls from 1.90 to 2.09 gallons — cheap insurance against a second trip. Keep the allowance separate from the geometric result, so both numbers remain visible.',
    },
    {
      type: 'heading',
      level: 2,
      id: 'common-mistakes',
      text: 'Common estimation mistakes',
    },
    {
      type: 'list',
      ordered: true,
      items: [
        'Using the floor area as the wall area. A 12 × 12 floor is 144 sq ft; the walls of the same room are 384 sq ft before deductions.',
        'Forgetting that coats multiply everything. The coverage rate is per coat; two coats double the paint, not the painted area.',
        'Treating the coverage figure on the can as universal. A different sheen, colour or wall can shift it by a hundred square feet or more.',
        'Not deducting doors and windows — or deducting them twice by also removing door faces you plan to paint.',
        'Skipping the allowance, buying the exact geometric figure, then running short on the second coat.',
        'Mixing unit systems: litres into a gallon formula, or square metres into a square-feet coverage rate.',
        'Folding the ceiling into the wall area. The total looks similar, but it hides the separate quantity you must buy.',
      ],
    },
    { type: 'heading', level: 2, id: 'faq', text: 'Frequently asked questions' },
    {
      type: 'faq',
      items: [
        {
          question: 'How much paint do I need for a 12 × 12 ft room?',
          answer:
            'For the walls, about 1.9 gallons for two coats at an illustrative 350 sq ft per gallon after deducting one door and two windows; roughly 2.1 with a 10% allowance. The ceiling adds about one more gallon. Your can and your own openings will shift these figures.',
        },
        {
          question: 'What is a typical paint coverage per square foot?',
          answer:
            'Smooth, previously painted drywall often falls around 300–350 sq ft per gallon per coat; bare or textured surfaces less. Those are planning examples — the authoritative number is the coverage printed on the can.',
        },
        {
          question: 'Do I deduct doors and windows from the wall area?',
          answer:
            'Yes, for every opening you will not paint. Measure the frames (about 21 sq ft for a standard door, 15 sq ft for a common window here) and subtract them once. If you paint the door faces too, count that area separately.',
        },
        {
          question: 'How much paint do I need for two coats?',
          answer:
            'Double the coated area, then divide by coverage: 333 × 2 = 666 coated sq ft, and 666 ÷ 350 = 1.90 gallons before allowance.',
        },
        {
          question: 'Should the ceiling be included in the wall area?',
          answer:
            'No. Measure it separately as length × width (144 sq ft for the 12 × 12 room), multiply by its own coats, and add it to the shopping total. Ceilings are usually a different sheen and quantity.',
        },
        {
          question: 'Does primer count as a coat of paint?',
          answer:
            'No. Primer is a separate product with its own coverage and container size. Estimate it from the same wall area on its own line; the finish coats still need their full number of coats over it.',
        },
        {
          question: 'How do I convert gallons and square feet to litres and square metres?',
          answer:
            'One US gallon is about 3.785 litres, one square foot about 0.0929 square metres. Or use metric coverage directly: 333 sq ft is about 30.9 m², and at an example 8.5 m² per litre per coat, two coats need 61.8 ÷ 8.5 ≈ 7.3 litres — close to the imperial 1.90 gallons converted (≈ 7.2 litres); the gap is the example rates not being exact conversions.',
        },
      ],
    },
    {
      type: 'heading',
      level: 2,
      id: 'calculator-cta',
      text: 'Calculate the paint for your own room',
    },
    {
      type: 'paragraph',
      text: 'The walkthrough above fixes one room size. For any other dimensions, [the MixTally Paint Calculator](/calculators/paint-calculator) takes length, width, wall height, door and window counts, coat number and your own coverage rate, then reports gross area, deductions, net area and the whole-container purchase in one pass. The full catalogue lives on the [calculators directory page](/calculators).',
    },
    {
      type: 'calculator-cta',
      view: 'paint-calculator',
      title: 'MixTally Paint Calculator',
      body: 'Enter room dimensions, doors, windows, coats and coverage to see wall area, deductions and paint quantity in gallons or litres, with an optional unit price for a cost estimate.',
    },
  ],
  localized: {
    es: paintRoomEs,
    pt: paintRoomPt,
    fr: paintRoomFr,
    de: paintRoomDe,
  },
};

// TODO(needs native review)
const losa3x3Article: ArticleDefinition = {
  lang: 'es',
  translationGroup: 'losa-3x3-es',
  slug: 'cuanto-concreto-necesito-para-una-losa-de-3x3-m',
  category: 'concrete',
  title: '¿Cuánto concreto necesito para una losa de 3x3 m?',
  description:
    'Una losa de 3x3 m a 10 cm necesita 0,90 m³ de concreto (0,99 m³ con 10 % de merma). Tabla por espesor, sacos, premezclado y cuánto pedir de más.',
  excerpt:
    'Una losa de 3x3 m a 10 cm necesita 0,90 m³ de concreto (0,99 m³ con 10 % de merma). Tabla por espesor, sacos, premezclado y cómo calcular el volumen paso a paso.',
  publishedAt: '2026-10-18',
  updatedAt: '2026-10-18',
  readingTimeMinutes: 7,
  image: LOSA_3X3_HERO_IMAGE,
  ogImage: LOSA_3X3_HERO_IMAGE,
  includeFaqSchema: true,
  relatedCalculatorViews: ['concrete-slab-calculator'],
  relatedArticleSlugs: [
    'how-to-calculate-concrete-volume-for-a-slab',
    'how-much-concrete-do-i-need-for-a-10x10-slab',
  ],
  blocks: [
    {
      type: 'callout',
      tone: 'note',
      title: 'Respuesta rápida',
      body: 'Una losa de 3 m × 3 m con 10 cm de espesor ocupa 9 m² y necesita 0,90 m³ de concreto. Con 10 % de merma, pide 0,99 m³ (casi 1 m³). Si la haces de 8, 12 o 15 cm, mira la tabla de más abajo.',
    },
    {
      type: 'paragraph',
      text: 'Antes de llamar al proveedor o de comprar sacos necesitas un número claro: cuántos metros cúbicos de concreto pedir. Si pides de menos, te quedas a media colada y aparece una junta fría; si pides de más, pagas material que se va a la basura. Aquí lo calculas paso a paso con una losa de 3x3 m, ves cómo cambia según el espesor y cuántos sacos serían si lo preparas tú.',
    },
    {
      type: 'heading',
      level: 2,
      id: 'como-calcular',
      text: 'Cómo calcular el concreto de una losa',
    },
    {
      type: 'paragraph',
      text: 'El volumen de una losa rectangular es un producto de tres medidas, todas en metros:',
    },
    {
      type: 'formula',
      expression: 'Volumen (m³) = largo (m) × ancho (m) × espesor (m)',
    },
    {
      type: 'list',
      ordered: true,
      items: [
        'Mide el largo y el ancho de la losa por la cara que va a quedar terminada: 3 m y 3 m. Comprueba que las esquinas están a escuadra comparando las dos diagonales; si miden lo mismo, el rectángulo es correcto.',
        'Convierte el espesor a metros. 10 cm = 0,10 m.',
        'Multiplica: 3 × 3 × 0,10 = 0,90 m³.',
        'Agrega la merma (más abajo explicamos por qué): 0,90 × 1,10 = 0,99 m³.',
      ],
    },
    {
      type: 'callout',
      tone: 'warning',
      title: 'El error más común',
      body: 'Poner el espesor en centímetros sin convertirlo. Si multiplicas 3 × 3 × 10 obtienes 90, que es cien veces más de lo que necesitas. Convierte siempre antes de multiplicar.',
    },
    {
      type: 'figure',
      src: LOSA_3X3_CALCULO_FIGURE.src,
      alt: LOSA_3X3_CALCULO_FIGURE.alt,
      caption: 'Cálculo paso a paso del volumen de una losa multiplicando largo, ancho y espesor en metros',
      width: LOSA_3X3_CALCULO_FIGURE.width,
      height: LOSA_3X3_CALCULO_FIGURE.height,
    },
    {
      type: 'heading',
      level: 2,
      id: 'tabla-espesor',
      text: 'Tabla: losa de 3x3 m según el espesor',
    },
    {
      type: 'table',
      headers: ['Espesor', 'Volumen base (m³)', 'Con 5 % de merma (m³)', 'Con 10 % de merma (m³)'],
      rows: [
        ['8 cm', '0,72', '0,76', '0,79'],
        ['10 cm', '0,90', '0,95', '0,99'],
        ['12 cm', '1,08', '1,13', '1,19'],
        ['15 cm', '1,35', '1,42', '1,49'],
      ],
    },
    {
      type: 'paragraph',
      text: 'Fíjate en la proporción: pasar de 10 a 15 cm no suma 5 cm «de más», suma el 50 % de concreto. El espesor es la medida que más pesa en la cantidad final, así que toma el dato del proyecto o de tu maestro de obra y no de una costumbre.',
    },
    {
      type: 'heading',
      level: 2,
      id: 'que-espesor-elegir',
      text: '¿Qué espesor elegir?',
    },
    {
      type: 'paragraph',
      text: 'Como referencia general (siempre manda lo que diga el proyecto o un ingeniero):',
    },
    {
      type: 'list',
      items: [
        '8 a 10 cm: andadores, banquetas y patios de tránsito peatonal.',
        '10 a 12 cm: cocheras de autos ligeros.',
        '15 cm o más, normalmente con armado: tránsito de vehículos pesados o cargas concentradas.',
      ],
    },
    {
      type: 'paragraph',
      text: 'La calculadora entrega cantidades de material; no verifica si una losa es suficiente para su uso. Para cargas importantes consulta a un ingeniero civil o estructural.',
    },
    {
      type: 'heading',
      level: 2,
      id: 'otros-tamanos',
      text: '¿Y si tu losa no mide 3x3 m?',
    },
    {
      type: 'paragraph',
      text: 'Misma fórmula. Estos son otros tamaños frecuentes con 10 cm de espesor:',
    },
    {
      type: 'table',
      headers: ['Medidas', 'Área', 'Volumen base (m³)', 'Con 10 % de merma (m³)'],
      rows: [
        ['3 × 3 m', '9 m²', '0,90', '0,99'],
        ['3 × 4 m', '12 m²', '1,20', '1,32'],
        ['3 × 5 m', '15 m²', '1,50', '1,65'],
        ['4 × 4 m', '16 m²', '1,60', '1,76'],
        ['4 × 5 m', '20 m²', '2,00', '2,20'],
        ['5 × 5 m', '25 m²', '2,50', '2,75'],
      ],
    },
    {
      type: 'heading',
      level: 2,
      id: 'cuantos-sacos-necesitas',
      text: 'Cuántos sacos necesitas si preparas el concreto tú',
    },
    {
      type: 'paragraph',
      text: 'Con la mezcla seca en sacos, la cantidad depende de cuánto concreto rinde cada saco. Con el rendimiento que usa nuestra calculadora (un saco de 80 lb, unos 36,3 kg, rinde alrededor de 0,017 m³), esta losa necesita:',
    },
    {
      type: 'table',
      headers: ['Tipo de saco', 'Losa base (0,90 m³)', 'Con 10 % de merma (0,99 m³)'],
      rows: [
        ['80 lb (36,3 kg)', '53 sacos', '59 sacos'],
        ['25 kg (aprox.)', '77 sacos', '85 sacos'],
        ['40 kg (aprox.)', '49 sacos', '53 sacos'],
        ['50 kg (aprox.)', '39 sacos', '43 sacos'],
      ],
    },
    {
      type: 'paragraph',
      text: 'Los sacos de 25, 40 y 50 kg están calculados por peso con ese mismo rendimiento; es una aproximación. Usa siempre el rendimiento impreso en la etiqueta del saco que vayas a comprar, porque cambia según la marca y el tipo de mezcla. Y redondea siempre hacia arriba: no existe medio saco.',
    },
    {
      type: 'paragraph',
      text: 'Un dato práctico que no se ve en la fórmula: 0,99 m³ de mezcla seca son unas **2,1 toneladas de sacos** que hay que acarrear, abrir, mezclar y colocar antes de que el concreto empiece a fraguar. Con una losa de este tamaño, eso es mucho trabajo para una sola persona.',
    },
    {
      type: 'heading',
      level: 2,
      id: 'premezclado-o-sacos',
      text: 'Premezclado o sacos: cuál conviene',
    },
    {
      type: 'figure',
      src: LOSA_3X3_PREMEZCLADO_VS_SACOS_FIGURE.src,
      alt: LOSA_3X3_PREMEZCLADO_VS_SACOS_FIGURE.alt,
      caption: 'Comparación entre entrega en camión premezclado y sacos de mezcla seca en obra',
      width: LOSA_3X3_PREMEZCLADO_VS_SACOS_FIGURE.width,
      height: LOSA_3X3_PREMEZCLADO_VS_SACOS_FIGURE.height,
    },
    {
      type: 'table',
      headers: ['Criterio', 'Concreto premezclado', 'Sacos de mezcla seca'],
      rows: [
        ['Unidad de pedido', 'Metros cúbicos (m³)', 'Cantidad de sacos'],
        [
          'Cantidad pequeña',
          'Muchos proveedores piden un mínimo o cobran recargo por carga pequeña; confirma cómo funciona en tu zona',
          'Compras exactamente lo que necesitas',
        ],
        ['Mano de obra', 'Llega listo y se descarga', 'Hay que mezclar y acarrear todo en obra'],
        [
          'Tiempo',
          'Hay que colar de una vez',
          'Puedes avanzar por tramos, pero con cuidado en las juntas',
        ],
        ['Sobrantes', 'Se pierde lo que sobre', 'Los sacos cerrados se guardan secos'],
      ],
    },
    {
      type: 'paragraph',
      text: 'Ambas rutas usan la misma cantidad de concreto: la losa necesita 0,99 m³ sin importar cómo lo compres. Cambia el costo, el esfuerzo y la logística. Si preparas el concreto en obra con cemento, arena y grava, la dosificación depende de la resistencia que pida tu proyecto: consúltala con tu ingeniero o proveedor.',
    },
    {
      type: 'heading',
      level: 2,
      id: 'cuanto-pedir-de-mas',
      text: 'Cuánto pedir de más (y por qué)',
    },
    {
      type: 'paragraph',
      text: 'El volumen de la fórmula es el de una caja perfecta. Una losa real consume algo más por varias razones:',
    },
    {
      type: 'list',
      items: [
        'El terreno compactado no queda perfectamente plano y algunas zonas quedan más hondas.',
        'La cimbra (los moldes laterales) se abre un poco por la presión del concreto fresco.',
        'Hay pérdidas al descargar, mover el material y al quedar restos en la revolvedora.',
        'El acabado y el nivelado con regla también consumen volumen.',
      ],
    },
    {
      type: 'paragraph',
      text: 'Como guía: **5 %** si el terreno quedó muy bien nivelado y la cimbra es rígida, **10 %** como valor estándar y **15 % o más** si el terreno es irregular. Pedir justo es lo que más riesgo tiene: quedarte corto a mitad de la colada obliga a hacer una segunda entrega y deja una junta fría, un punto débil donde el concreto nuevo se une a concreto que ya empezó a endurecer.',
    },
    {
      type: 'heading',
      level: 2,
      id: 'errores-comunes',
      text: 'Errores comunes al calcular',
    },
    {
      type: 'list',
      ordered: true,
      items: [
        'No convertir centímetros a metros (el error de «cien veces más»).',
        'Redondear antes de tiempo. Guarda todos los decimales y redondea solo el resultado final. Si usas 0,9 y luego «casi 1» para sacar los sacos, el error se acumula.',
        'Usar un espesor «de costumbre». Un patio, una cochera y la base de un cobertizo pueden medir 3x3 m y necesitar cantidades muy distintas.',
        'Calcular los sacos desde los m³ ya redondeados. Cuenta los sacos desde el volumen exacto y redondea hacia arriba al final.',
        'Olvidar la merma o aplicarla dos veces.',
      ],
    },
    {
      type: 'heading',
      level: 2,
      id: 'preguntas-frecuentes',
      text: 'Preguntas frecuentes',
    },
    {
      type: 'faq',
      items: [
        {
          question: '¿Cuántos m³ de concreto necesito para una losa de 3x3 m?',
          answer:
            'Con 10 cm de espesor, 0,90 m³. Con 10 % de merma, pide 0,99 m³. Con 12 cm son 1,08 m³ (1,19 m³ con 10 %), y con 15 cm, 1,35 m³ (1,49 m³ con 10 %).',
        },
        {
          question: '¿Cuántos sacos de concreto necesito para una losa de 3x3 m?',
          answer:
            'Para 0,99 m³ (10 cm con 10 % de merma): 59 sacos de 80 lb (36,3 kg), o alrededor de 85, 53 o 43 sacos de 25, 40 o 50 kg. Comprueba el rendimiento de tu saco en la etiqueta.',
        },
        {
          question: '¿Qué espesor debe tener una losa de 3x3 m?',
          answer:
            'Depende del uso. Para tránsito peatonal suelen bastar 8 a 10 cm; para un auto ligero, 10 a 12 cm. Para cargas pesadas, el espesor y el armado los define un proyecto.',
        },
        {
          question: '¿Cuánto pesa un metro cúbico de concreto?',
          answer:
            'Aproximadamente 2400 kg cuando está fresco. Una losa de 0,99 m³ pesa unas 2,4 toneladas.',
        },
        {
          question: '¿Cuánto me va a costar el concreto de la losa?',
          answer:
            'Multiplica los m³ que pidas (0,99 en este caso) por el precio por m³ de tu proveedor, y suma flete, bomba o recargos por carga pequeña si los hay. En la calculadora puedes activar la estimación de costo e ingresar la cotización de tu proveedor.',
        },
      ],
    },
    {
      type: 'heading',
      level: 2,
      id: 'calcula-tus-propias-medidas',
      text: 'Calcula tus propias medidas',
    },
    {
      type: 'paragraph',
      text: 'Si tu losa tiene otro tamaño, otro espesor o quieres ver el volumen en 3D, usa la [calculadora de concreto para losa](/calculators/concrete-slab-calculator): ingresas largo, ancho, espesor y merma, y obtienes los m³ y los sacos al instante.',
    },
    {
      type: 'calculator-cta',
      view: 'concrete-slab-calculator',
      title: 'Calculadora de concreto para losa',
      body: 'Introduce largo, ancho, espesor y merma para ver el volumen base en m³, sacos necesarios y una losa 3D interactiva.',
    },
  ],
};

const firePitBricksEs: ArticleTranslation = {
  imageAlt: 'Muro de ladrillo rojo en aparejo de soga con juntas de mortero uniformes',
  ogImageAlt: 'Muro de ladrillo rojo en aparejo de soga con juntas de mortero uniformes',
  title: '¿Cuántos ladrillos necesito para hacer una fogata?',
  description:
    'Una fogata circular de 90 cm (36 in) y 6 hiladas necesita unos 96 ladrillos (106 con 10 % de merma). Fórmula, tabla por diámetro y consejos de seguridad.',
  excerpt:
    'Calcula cuántos ladrillos lleva una fogata circular o cuadrada según su diámetro, altura de hiladas, juntas de mortero y un 10 % de margen para cortes.',
  readingTimeMinutes: 8,
  blocks: [
    {
      type: 'heading',
      level: 2,
      id: 'quick-answer',
      text: 'Respuesta rápida: una fogata estándar de 36 pulgadas (90 cm)',
    },
    {
      type: 'paragraph',
      text: 'Para una fogata circular clásica de 36 pulgadas (91 cm) de diámetro interior y 6 hiladas de altura (unos 40 cm / 15,75 in con juntas de mortero de 3/8 in), necesitas aproximadamente 96 ladrillos modulares estándar (16 ladrillos por hilada). Con un 10 % de margen para cortes y piezas dañadas, pide 106 ladrillos (o redondea a 110).',
    },
    {
      type: 'callout',
      tone: 'note',
      title: 'Resumen del cálculo rápido',
      body: 'Diámetro interior: 36 in (91 cm) · Pared de una hoja (4 in / 10 cm) · Diámetro medio: 40 in · Circunferencia media: 125,7 in · 16 ladrillos por hilada × 6 hiladas = 96 ladrillos base → 106 ladrillos con 10 % de desperdicio.',
    },
    {
      type: 'paragraph',
      text: 'Si tu proyecto es más pequeño, más alto o cuadrado, la cantidad cambia rápido. A continuación tienes la fórmula exacta para cualquier diámetro o forma, una tabla de referencia rápida y las reglas de seguridad térmica para elegir el ladrillo correcto.',
    },
    {
      type: 'heading',
      level: 2,
      id: 'round-fire-pit-formula',
      text: 'Cómo calcular los ladrillos de una fogata circular',
    },
    {
      type: 'paragraph',
      text: 'Una fogata redonda es un cilindro hueco. El error más habitual es medir solo el diámetro interior o solo el exterior. Si usas el diámetro interior te quedarás corto; si usas el exterior comprarás de más y las juntas quedarán muy abiertas. La medida correcta es el diámetro medio (de centro a centro de la pared):',
    },
    {
      type: 'formula',
      expression: 'Diámetro medio = Diámetro interior + Espesor del muro',
      note: 'Para un ladrillo modular estándar de 3,625 in de ancho (4 in nominales), suma 4 in (10 cm) al diámetro interior.',
    },
    {
      type: 'formula',
      expression: 'Circunferencia media = π × Diámetro medio',
    },
    {
      type: 'formula',
      expression: 'Ladrillos por hilada = ⌈ Circunferencia media ÷ Largo efectivo del ladrillo ⌉',
      note: 'Un ladrillo modular de 7,625 in con junta de 3/8 in tiene un largo efectivo de 8 in (20,3 cm).',
    },
    {
      type: 'formula',
      expression: 'Total de ladrillos = (Ladrillos por hilada × Número de hiladas) × (1 + % desperdicio)',
    },
    {
      type: 'list',
      ordered: true,
      items: [
        'Define el diámetro interior libre donde arderá la leña (normalmente entre 30 y 42 pulgadas, o 75 a 105 cm).',
        'Suma el ancho de una hilada (unos 10 cm / 4 in) para obtener el diámetro medio.',
        'Multiplica por 3,1416 para obtener la circunferencia media y divide entre el largo del ladrillo más su junta (8 in o 20,3 cm). Redondea hacia arriba al entero más cercano.',
        'Multiplica por la cantidad de hiladas (4 hiladas ≈ 27 cm, 6 hiladas ≈ 40 cm, 8 hiladas ≈ 53 cm) y añade un 10 % de margen.',
      ],
    },
    {
      type: 'figure',
      src: FIRE_PIT_COURSING_FIGURE.src,
      alt: 'Detalle de hiladas de ladrillo trabadas con juntas horizontales y verticales uniformes',
      caption: 'Las hiladas trabadas (aparejo de soga) reparten el esfuerzo térmico y evitan juntas verticales continuas.',
      width: FIRE_PIT_COURSING_FIGURE.width,
      height: FIRE_PIT_COURSING_FIGURE.height,
    },
    {
      type: 'heading',
      level: 2,
      id: 'bricks-by-diameter-table',
      text: 'Tabla de ladrillos según el diámetro de la fogata',
    },
    {
      type: 'paragraph',
      text: 'Esta tabla asume ladrillos modulares estándar (7,625 × 2,25 × 3,625 in) con juntas de 3/8 in (largo efectivo de 8 in / 20,3 cm) y muro simple de 4 in:',
    },
    {
      type: 'table',
      headers: ['Diámetro interior', 'Ladrillos / hilada', '4 hiladas (~27 cm)', '6 hiladas (~40 cm)', '8 hiladas (~53 cm)', '6 hiladas + 10 %'],
      rows: [
        ['24 in (61 cm)', '11', '44', '66', '88', '73'],
        ['30 in (76 cm)', '14', '56', '84', '112', '93'],
        ['36 in (91 cm)', '16', '64', '96', '128', '106'],
        ['42 in (107 cm)', '18', '72', '108', '144', '119'],
        ['48 in (122 cm)', '21', '84', '126', '168', '139'],
      ],
    },
    {
      type: 'heading',
      level: 2,
      id: 'square-and-rectangular-fire-pits',
      text: 'Fogatas cuadradas y rectangulares',
    },
    {
      type: 'paragraph',
      text: 'Si prefieres líneas rectas y cero juntas en cuña, el cálculo es todavía más sencillo: suma los cuatro lados por su línea media y divide entre el largo efectivo del ladrillo.',
    },
    {
      type: 'formula',
      expression: 'Perímetro medio = 2 × (Largo medio + Ancho medio)',
    },
    {
      type: 'paragraph',
      text: 'Por ejemplo, una fogata cuadrada de 36 × 36 in interiores con muros de 4 in tiene lados medios de 40 × 40 in. Su perímetro medio es 160 in. Dividido entre 8 in da exactamente 20 ladrillos por hilada: 120 ladrillos para 6 hiladas (o 132 con un 10 % de desperdicio). En aparejo trabado, las esquinas alternan el sentido del ladrillo en cada hilada.',
    },
    {
      type: 'calculator-cta',
      view: 'brick-mortar-calculator',
      title: 'Calcula ladrillos y mortero en la calculadora de albañilería',
      body: 'Introduce el perímetro de tu fogata como largo del muro, la altura total deseada y el tamaño de tu ladrillo para obtener piezas y sacos de mortero.',
    },
    {
      type: 'heading',
      level: 2,
      id: 'brick-type-and-heat-safety',
      text: 'Qué tipo de ladrillo usar y seguridad térmica',
    },
    {
      type: 'callout',
      tone: 'warning',
      title: 'No expongas ladrillo común o adoquín de concreto al fuego directo',
      body: 'Los ladrillos de arcilla comunes y los bloques de jardín retienen humedad y pueden astillarse o estallar con el calor directo. Usa ladrillo refractario en la cara interior o instala un anillo metálico protector.',
    },
    {
      type: 'list',
      items: [
        'Ladrillo refractario (9 × 4,5 × 2,5 in): soporta fuego directo sin agrietarse. Úsalo para revestir el interior o construir toda la fogata.',
        'Ladrillo macizo de arcilla cocida: apto para la capa exterior si proteges el interior con un anillo de acero o revestimiento refractario.',
        'Bloques curvos de muro (pavers): ideales para instalación en seco en el anillo exterior, siempre con aro metálico interior.',
      ],
    },
    {
      type: 'heading',
      level: 2,
      id: 'mortar-and-waste-allowance',
      text: 'Mortero necesario y porcentaje de desperdicio',
    },
    {
      type: 'paragraph',
      text: 'Una fogata circular de 36 pulgadas y 6 hiladas tiene unos 13 pies cuadrados (1,2 m²) de muro. Con juntas de 3/8 in necesitarás aproximadamente 2 a 3 sacos de mortero de 80 lb (36 kg). Para las juntas expuestas al fuego, emplea mortero refractario en lugar de mortero Portland común.',
    },
    {
      type: 'paragraph',
      text: 'Si armas la fogata en seco sin mortero, no necesitas sacos, pero añade igualmente un 5 % a 10 % extra de ladrillos para reemplazar piezas desportilladas y ajustar el cierre de cada anillo.',
    },
    {
      type: 'heading',
      level: 2,
      id: 'common-mistakes',
      text: 'Errores frecuentes al estimar ladrillos para una fogata',
    },
    {
      type: 'list',
      items: [
        'Calcular con el diámetro interior en lugar del diámetro medio, lo que deja el anillo corto por 2 o 3 ladrillos por hilada.',
        'Olvidar la altura real de la junta: sin mortero, 6 hiladas miden 13,5 in (34 cm); con juntas de 3/8 in suben a 15,75 in (40 cm).',
        'No dejar ranuras de ventilación en la primera hilada si usas fogata de leña, lo que reduce el tiro y aumenta el humo.',
        'Construir directamente sobre césped sin una base compactada de grava triturada de 10 a 15 cm.',
      ],
    },
    {
      type: 'heading',
      level: 2,
      id: 'faq',
      text: 'Preguntas frecuentes',
    },
    {
      type: 'faq',
      items: [
        {
          question: '¿Cuántos ladrillos lleva una fogata circular de 3 pies?',
          answer:
            'Una fogata de 3 pies (36 in / 91 cm) de diámetro interior y 6 hiladas de alto requiere 96 ladrillos modulares estándar (16 por hilada). Con un 10 % de margen, compra 106 a 110 ladrillos.',
        },
        {
          question: '¿Puedo hacer una fogata sin mortero?',
          answer:
            'Sí, sobre todo con bloques curvos o ladrillo refractario de peso alto sobre una base nivelada de grava, siempre que mantengas una altura moderada (4 a 6 hiladas) y uses un anillo metálico interior.',
        },
        {
          question: '¿Cuántas hiladas debe tener una fogata de ladrillo?',
          answer:
            'Lo habitual es entre 5 y 6 hiladas (33 a 40 cm de altura) para contener bien las brasas sin bloquear el calor hacia quienes están sentados alrededor.',
        },
        {
          question: '¿Puedo usar bloques de muro de contención o adoquines de concreto?',
          answer:
            'Solo para el anillo exterior y si los proteges por dentro con un aro metálico de acero o ladrillo refractario. El concreto y los adoquines comunes pueden astillarse o estallar con el fuego directo.',
        },
        {
          question: '¿A qué distancia de la casa, deck o cerca debe ir una fogata?',
          answer:
            'La mayoría de las ordenanzas locales en EE. UU. y guías de seguridad recomiendan al menos 10 a 25 pies (3 a 7,5 m) de distancia respecto a la vivienda, pérgolas, cercas de madera y ramas bajas.',
        },
        {
          question: '¿Necesito una base de grava debajo de la fogata?',
          answer:
            'Sí. Una cama compactada de 4 a 6 pulgadas (10 a 15 cm) de grava triturada drena el agua de lluvia, evita asentamientos irregulares y reduce las grietas por heladas.',
        },
        {
          question: '¿Cuántos ladrillos trae un pallet y cuánto cuesta el proyecto?',
          answer:
            'Un pallet estándar trae unos 500 a 530 ladrillos modulares, pero para una fogata de 36 pulgadas solo necesitas 106–110 piezas sueltas. A un costo aproximado de $0,75–$1,50 USD por ladrillo de arcilla, el material de ladrillo ronda los $85–$165 USD más $15–$30 USD de mortero y grava.',
        },
      ],
    },
  ],
};

const firePitBricksPt: ArticleTranslation = {
  imageAlt: 'Parede de tijolo vermelho em amarração comum com juntas de argamassa uniformes',
  ogImageAlt: 'Parede de tijolo vermelho em amarração comum com juntas de argamassa uniformes',
  title: 'Quantos tijolos preciso para fazer uma fogueira?',
  description:
    'Uma fogueira circular de 90 cm (36 pol) e 6 fiadas precisa de cerca de 96 tijolos (106 com 10% de perda). Fórmula, tabela por diâmetro e segurança térmica.',
  excerpt:
    'Calcule quantos tijolos vai usar numa fogueira redonda ou quadrada conforme o diâmetro, número de fiadas, junta de argamassa e 10% de margem.',
  readingTimeMinutes: 8,
  blocks: [
    {
      type: 'heading',
      level: 2,
      id: 'quick-answer',
      text: 'Resposta rápida: fogueira padrão de 36 polegadas (90 cm)',
    },
    {
      type: 'paragraph',
      text: 'Para uma fogueira circular padrão de 36 polegadas (91 cm) de diâmetro interno e 6 fiadas de altura (cerca de 40 cm / 15,75 pol com juntas de 3/8 pol), você precisa de aproximadamente 96 tijolos modulares padrão (16 tijolos por fiada). Com 10% de margem para cortes e quebras, compre 106 tijolos (ou arredonde para 110).',
    },
    {
      type: 'callout',
      tone: 'note',
      title: 'Resumo do cálculo rápido',
      body: 'Diâmetro interno: 36 pol (91 cm) · Parede simples (4 pol / 10 cm) · Diâmetro médio: 40 pol · Circunferência média: 125,7 pol · 16 tijolos por fiada × 6 fiadas = 96 tijolos base → 106 tijolos com 10% de perda.',
    },
    {
      type: 'paragraph',
      text: 'Se a sua fogueira for menor, mais alta ou quadrada, a quantidade muda bastante. Abaixo estão a fórmula exata para qualquer medida, uma tabela por diâmetro e os cuidados térmicos na escolha do tijolo.',
    },
    {
      type: 'heading',
      level: 2,
      id: 'round-fire-pit-formula',
      text: 'Como calcular tijolos para uma fogueira redonda',
    },
    {
      type: 'paragraph',
      text: 'Uma fogueira circular é um cilindro oco. Usar só o diâmetro interno subestima o material, enquanto usar o diâmetro externo superestima. O valor correto é o diâmetro médio (centro a centro da parede):',
    },
    {
      type: 'formula',
      expression: 'Diâmetro médio = Diâmetro interno + Espessura da parede',
      note: 'Para um tijolo modular padrão de 3,625 pol de largura (4 pol nominais), some 4 pol (10 cm) ao diâmetro interno.',
    },
    {
      type: 'formula',
      expression: 'Circunferência média = π × Diâmetro médio',
    },
    {
      type: 'formula',
      expression: 'Tijolos por fiada = ⌈ Circunferência média ÷ Comprimento efetivo do tijolo ⌉',
      note: 'Um tijolo modular de 7,625 pol com junta de 3/8 pol tem comprimento efetivo de 8 pol (20,3 cm).',
    },
    {
      type: 'formula',
      expression: 'Total de tijolos = (Tijolos por fiada × Número de fiadas) × (1 + % perda)',
    },
    {
      type: 'list',
      ordered: true,
      items: [
        'Defina o diâmetro interno livre para a lenha (normalmente 30 a 42 pol, ou 75 a 105 cm).',
        'Some a largura da parede (cerca de 10 cm / 4 pol) para achar o diâmetro médio.',
        'Multiplique por 3,1416 para obter a circunferência média e divida pelo comprimento do tijolo com junta (8 pol ou 20,3 cm), arredondando para cima.',
        'Multiplique pelo número de fiadas (4 fiadas ≈ 27 cm, 6 fiadas ≈ 40 cm, 8 fiadas ≈ 53 cm) e acrescente 10% de margem.',
      ],
    },
    {
      type: 'figure',
      src: FIRE_PIT_COURSING_FIGURE.src,
      alt: 'Detalhe de fiadas de tijolos em amarração desencontrada com juntas uniformes',
      caption: 'A amarração desencontrada distribui a dilatação térmica e evita juntas verticais contínuas.',
      width: FIRE_PIT_COURSING_FIGURE.width,
      height: FIRE_PIT_COURSING_FIGURE.height,
    },
    {
      type: 'heading',
      level: 2,
      id: 'bricks-by-diameter-table',
      text: 'Tabela de tijolos por diâmetro da fogueira',
    },
    {
      type: 'paragraph',
      text: 'Valores calculados para tijolos modulares padrão (7,625 × 2,25 × 3,625 pol) com junta de 3/8 pol (comprimento efetivo de 8 pol / 20,3 cm) em parede simples:',
    },
    {
      type: 'table',
      headers: ['Diâmetro interno', 'Tijolos / fiada', '4 fiadas (~27 cm)', '6 fiadas (~40 cm)', '8 fiadas (~53 cm)', '6 fiadas + 10%'],
      rows: [
        ['24 pol (61 cm)', '11', '44', '66', '88', '73'],
        ['30 pol (76 cm)', '14', '56', '84', '112', '93'],
        ['36 pol (91 cm)', '16', '64', '96', '128', '106'],
        ['42 pol (107 cm)', '18', '72', '108', '144', '119'],
        ['48 pol (122 cm)', '21', '84', '126', '168', '139'],
      ],
    },
    {
      type: 'heading',
      level: 2,
      id: 'square-and-rectangular-fire-pits',
      text: 'Fogueiras quadradas e retangulares',
    },
    {
      type: 'paragraph',
      text: 'Em projetos quadrados ou retangulares, basta somar o perímetro médio dos quatro lados e dividir pelo comprimento efetivo do tijolo:',
    },
    {
      type: 'formula',
      expression: 'Perímetro médio = 2 × (Comprimento médio + Largura média)',
    },
    {
      type: 'paragraph',
      text: 'Por exemplo, uma fogueira quadrada com 36 × 36 pol internos e paredes de 4 pol tem lados médios de 40 × 40 pol e perímetro médio de 160 pol. Dividindo por 8 pol, são exatos 20 tijolos por fiada: 120 tijolos para 6 fiadas (ou 132 com 10% de perda).',
    },
    {
      type: 'calculator-cta',
      view: 'brick-mortar-calculator',
      title: 'Calcule tijolos e argamassa na calculadora de alvenaria',
      body: 'Informe o perímetro da fogueira como comprimento da parede e a altura total para obter a quantidade exata de tijolos e sacos de argamassa.',
    },
    {
      type: 'heading',
      level: 2,
      id: 'brick-type-and-heat-safety',
      text: 'Tipo de tijolo e segurança térmica',
    },
    {
      type: 'callout',
      tone: 'warning',
      title: 'Evite tijolo comum ou bloco de concreto sob fogo direto',
      body: 'Tijolos comuns e blocos paisagísticos retêm umidade e podem lascar ou rachar com calor intenso. Use tijolo refratário na face interna ou instale um anel metálico.',
    },
    {
      type: 'list',
      items: [
        'Tijolo refratário (9 × 4,5 × 2,5 pol): resiste ao fogo direto sem trincar; ideal para revestir o interior.',
        'Tijolo maciço de barro cozido: funciona na camada externa quando protegido internamente por anel de aço ou revestimento refratário.',
        'Blocos curvos de muro: práticos para montagem a seco, sempre com anel metálico interno.',
      ],
    },
    {
      type: 'heading',
      level: 2,
      id: 'mortar-and-waste-allowance',
      text: 'Argamassa necessária e margem de perda',
    },
    {
      type: 'paragraph',
      text: 'Uma fogueira de 36 pol com 6 fiadas soma cerca de 1,2 m² (13 sq ft) de alvenaria. Com juntas de 3/8 pol, reserve cerca de 2 a 3 sacos de 36 kg (80 lb) de argamassa. Nas juntas em contato com as chamas, utilize argamassa refratária.',
    },
    {
      type: 'paragraph',
      text: 'Mesmo numa montagem a seco sem argamassa, inclua de 5% a 10% de tijolos extras para substituir peças lascadas e ajustar o fechamento dos anéis.',
    },
    {
      type: 'heading',
      level: 2,
      id: 'common-mistakes',
      text: 'Erros comuns ao calcular tijolos para fogueira',
    },
    {
      type: 'list',
      items: [
        'Usar o diâmetro interno em vez do diâmetro médio, faltando 2 a 3 tijolos por fiada.',
        'Ignorar a espessura da junta na altura final (6 fiadas secas têm ~34 cm; com argamassa chegam a ~40 cm).',
        'Esquecer aberturas de entrada de ar na primeira fiada, o que gera excesso de fumaça.',
        'Assentar os tijolos direto na grama sem base compactada de brita de 10 a 15 cm.',
      ],
    },
    {
      type: 'heading',
      level: 2,
      id: 'faq',
      text: 'Perguntas frequentes',
    },
    {
      type: 'faq',
      items: [
        {
          question: 'Quantos tijolos vai em uma fogueira de 3 pés (90 cm)?',
          answer:
            'Uma fogueira de 36 pol (91 cm) de diâmetro interno com 6 fiadas consome 96 tijolos modulares padrão (16 por fiada). Com 10% de margem, compre de 106 a 110 tijolos.',
        },
        {
          question: 'Posso montar uma fogueira de tijolos sem argamassa?',
          answer:
            'Sim, especialmente com blocos de contenção curvos ou tijolos refratários pesados sobre base nivelada de brita, mantendo altura de 4 a 6 fiadas e um anel metálico interno.',
        },
        {
          question: 'Qual a altura ideal de uma fogueira de tijolos?',
          answer:
            'Entre 5 e 6 fiadas (33 a 40 cm) costuma ser o ideal para conter as brasas com segurança sem bloquear o calor para quem está sentado ao redor.',
        },
        {
          question: 'Posso usar blocos de muro de arrimo ou pavers de concreto?',
          answer:
            'Apenas no anel externo e com um anel de aço ou revestimento refratário por dentro. Blocos de concreto comuns podem lascar ou estourar sob fogo direto.',
        },
        {
          question: 'Qual a distância segura da casa, deck ou cerca?',
          answer:
            'As normas municipais nos EUA e recomendações de segurança geralmente exigem de 10 a 25 pés (3 a 7,5 m) de distância de casas, decks de madeira, cercas e árvores.',
        },
        {
          question: 'Preciso fazer uma base de brita sob a fogueira?',
          answer:
            'Sim. Uma camada compactada de 10 a 15 cm (4 a 6 pol) de brita garante drenagem, evita recalques e reduz trincas no inverno.',
        },
        {
          question: 'Quantos tijolos vêm num pallet e quanto custa?',
          answer:
            'Um pallet padrão nos EUA tem cerca de 500 a 530 tijolos modulares, mas uma fogueira de 36 pol usa apenas 106–110 unidades avulsas — em média US$ 85–165 pelos tijolos de barro, mais US$ 15–30 de argamassa e brita.',
        },
      ],
    },
  ],
};

const firePitBricksFr: ArticleTranslation = {
  imageAlt: 'Mur de briques rouges en appareil à joints décalés avec joints de mortier réguliers',
  ogImageAlt: 'Mur de briques rouges en appareil à joints décalés avec joints de mortier réguliers',
  title: 'Combien de briques faut-il pour construire un foyer extérieur ?',
  description:
    'Un foyer circulaire de 90 cm sur 6 rangs demande environ 96 briques (106 avec 10 % de perte). Formule, tableau des diamètres et sécurité thermique.',
  excerpt:
    'Calculez le nombre exact de briques pour un foyer rond ou carré selon le diamètre, le nombre de rangs, les joints de mortier et 10 % de marge.',
  readingTimeMinutes: 8,
  blocks: [
    {
      type: 'heading',
      level: 2,
      id: 'quick-answer',
      text: 'Réponse rapide : un foyer standard de 36 pouces (90 cm)',
    },
    {
      type: 'paragraph',
      text: 'Pour un foyer circulaire classique de 36 pouces (91 cm) de diamètre intérieur sur 6 rangs de hauteur (environ 40 cm / 15,75 po avec des joints de 3/8 po), il faut environ 96 briques modulaires standard (16 briques par rang). En ajoutant 10 % de marge pour les coupes et la casse, prévoyez 106 briques (ou arrondissez à 110).',
    },
    {
      type: 'callout',
      tone: 'note',
      title: 'Résumé du calcul rapide',
      body: 'Diamètre intérieur : 36 po (91 cm) · Paroi simple (4 po / 10 cm) · Diamètre moyen : 40 po · Circonférence moyenne : 125,7 po · 16 briques par rang × 6 rangs = 96 briques de base → 106 briques avec 10 % de perte.',
    },
    {
      type: 'paragraph',
      text: 'Si votre foyer est plus petit, plus haut ou carré, la quantité change vite. Voici la formule exacte pour toutes les dimensions, un tableau par diamètre et les précautions thermiques essentielles.',
    },
    {
      type: 'heading',
      level: 2,
      id: 'round-fire-pit-formula',
      text: 'Comment calculer les briques d’un foyer circulaire',
    },
    {
      type: 'paragraph',
      text: 'Un foyer rond est un cylindre creux. Calculer uniquement sur le diamètre intérieur sous-estime la quantité ; calculer sur le diamètre extérieur la surestime. Utilisez toujours le diamètre moyen (au centre de la paroi) :',
    },
    {
      type: 'formula',
      expression: 'Diamètre moyen = Diamètre intérieur + Épaisseur de la paroi',
      note: 'Pour une brique modulaire standard de 3,625 po de large (4 po nominaux), ajoutez 4 po (10 cm) au diamètre intérieur.',
    },
    {
      type: 'formula',
      expression: 'Circonférence moyenne = π × Diamètre moyen',
    },
    {
      type: 'formula',
      expression: 'Briques par rang = ⌈ Circonférence moyenne ÷ Longueur utile de la brique ⌉',
      note: 'Une brique modulaire de 7,625 po avec un joint de 3/8 po donne une longueur utile de 8 po (20,3 cm).',
    },
    {
      type: 'formula',
      expression: 'Total de briques = (Briques par rang × Nombre de rangs) × (1 + % de perte)',
    },
    {
      type: 'list',
      ordered: true,
      items: [
        'Choisissez le diamètre intérieur utile pour le feu (en général 30 à 42 po, soit 75 à 105 cm).',
        'Ajoutez l’épaisseur d’une rangée (environ 10 cm / 4 po) pour obtenir le diamètre moyen.',
        'Multipliez par 3,1416 pour trouver la circonférence moyenne, puis divisez par la longueur d’une brique avec joint (8 po ou 20,3 cm) en arrondissant à l’entier supérieur.',
        'Multipliez par le nombre de rangs (4 rangs ≈ 27 cm, 6 rangs ≈ 40 cm, 8 rangs ≈ 53 cm) et ajoutez 10 % de marge.',
      ],
    },
    {
      type: 'figure',
      src: FIRE_PIT_COURSING_FIGURE.src,
      alt: 'Détail de rangs de briques posés à joints décalés avec joints réguliers',
      caption: 'La pose à joints décalés répartit les contraintes thermiques et évite les joints verticaux alignés.',
      width: FIRE_PIT_COURSING_FIGURE.width,
      height: FIRE_PIT_COURSING_FIGURE.height,
    },
    {
      type: 'heading',
      level: 2,
      id: 'bricks-by-diameter-table',
      text: 'Tableau des briques selon le diamètre du foyer',
    },
    {
      type: 'paragraph',
      text: 'Ce tableau suppose des briques modulaires standard (7,625 × 2,25 × 3,625 po) avec joints de 3/8 po (longueur utile 8 po / 20,3 cm) en paroi simple :',
    },
    {
      type: 'table',
      headers: ['Diamètre intérieur', 'Briques / rang', '4 rangs (~27 cm)', '6 rangs (~40 cm)', '8 rangs (~53 cm)', '6 rangs + 10 %'],
      rows: [
        ['24 po (61 cm)', '11', '44', '66', '88', '73'],
        ['30 po (76 cm)', '14', '56', '84', '112', '93'],
        ['36 po (91 cm)', '16', '64', '96', '128', '106'],
        ['42 po (107 cm)', '18', '72', '108', '144', '119'],
        ['48 po (122 cm)', '21', '84', '126', '168', '139'],
      ],
    },
    {
      type: 'heading',
      level: 2,
      id: 'square-and-rectangular-fire-pits',
      text: 'Foyers carrés et rectangulaires',
    },
    {
      type: 'paragraph',
      text: 'Pour un foyer carré ou rectangulaire, additionnez les quatre côtés à l’axe de la paroi et divisez par la longueur utile de la brique :',
    },
    {
      type: 'formula',
      expression: 'Périmètre moyen = 2 × (Longueur moyenne + Largeur moyenne)',
    },
    {
      type: 'paragraph',
      text: 'Par exemple, un foyer carré de 36 × 36 po intérieurs avec des murs de 4 po a des côtés moyens de 40 × 40 po et un périmètre moyen de 160 po. Divisé par 8 po, cela donne exactement 20 briques par rang : 120 briques pour 6 rangs (132 avec 10 % de perte).',
    },
    {
      type: 'calculator-cta',
      view: 'brick-mortar-calculator',
      title: 'Estimez briques et mortier avec le calculateur de maçonnerie',
      body: 'Saisissez le périmètre du foyer comme longueur de mur et la hauteur totale pour obtenir le nombre de briques et de sacs de mortier.',
    },
    {
      type: 'heading',
      level: 2,
      id: 'brick-type-and-heat-safety',
      text: 'Choix des briques et sécurité thermique',
    },
    {
      type: 'callout',
      tone: 'warning',
      title: 'N’exposez pas de brique ordinaire ou de pavé béton au feu direct',
      body: 'Les briques de parement standard et les blocs de jardin retiennent l’humidité et peuvent éclater sous l’effet d’une forte chaleur. Utilisez des briques réfractaires à l’intérieur ou un anneau en acier.',
    },
    {
      type: 'list',
      items: [
        'Brique réfractaire (9 × 4,5 × 2,5 po) : résiste aux flammes directes sans fissurer ; idéale pour le doublage intérieur.',
        'Brique pleine en terre cuite : utilisable pour l’anneau extérieur si l’intérieur est protégé par un anneau métallique ou réfractaire.',
        'Blocs courbes de muret : pratiques pour un montage à sec avec un insert métallique intérieur.',
      ],
    },
    {
      type: 'heading',
      level: 2,
      id: 'mortar-and-waste-allowance',
      text: 'Quantité de mortier et marge de perte',
    },
    {
      type: 'paragraph',
      text: 'Un foyer circulaire de 36 pouces sur 6 rangs représente environ 1,2 m² (13 pi²) de maçonnerie. Avec des joints de 3/8 po, prévoyez 2 à 3 sacs de 36 kg (80 lb) de mortier. Pour les joints exposés au feu, utilisez du mortier réfractaire.',
    },
    {
      type: 'paragraph',
      text: 'Même pour une pose à sec sans mortier, ajoutez 5 % à 10 % de briques supplémentaires pour remplacer les pièces ébréchées et ajuster la fermeture des anneaux.',
    },
    {
      type: 'heading',
      level: 2,
      id: 'common-mistakes',
      text: 'Erreurs courantes lors du calcul',
    },
    {
      type: 'list',
      items: [
        'Calculer sur le diamètre intérieur au lieu du diamètre moyen (il manque 2 à 3 briques par rang).',
        'Oublier l’épaisseur des joints dans la hauteur totale (6 rangs à sec ≈ 34 cm ; avec mortier ≈ 40 cm).',
        'Omettre des ouvertures de tirage d’air au premier rang, ce qui augmente la fumée.',
        'Poser les briques directement sur la pelouse sans lit de gravier compacté de 10 à 15 cm.',
      ],
    },
    {
      type: 'heading',
      level: 2,
      id: 'faq',
      text: 'Foire aux questions',
    },
    {
      type: 'faq',
      items: [
        {
          question: 'Combien de briques pour un foyer de 90 cm (3 pieds) ?',
          answer:
            'Un foyer de 36 po (91 cm) de diamètre intérieur sur 6 rangs demande 96 briques modulaires standard (16 par rang). Avec 10 % de marge, achetez 106 à 110 briques.',
        },
        {
          question: 'Peut-on construire un foyer en briques sans mortier ?',
          answer:
            'Oui, surtout avec des blocs courbes lourds ou des briques réfractaires sur une base de gravier de niveau, en limitant la hauteur à 4–6 rangs et avec un anneau métallique intérieur.',
        },
        {
          question: 'Quelle hauteur prévoir pour un foyer extérieur ?',
          answer:
            'Entre 5 et 6 rangs (33 à 40 cm) offrent un bon compromis pour contenir les braises tout en laissant rayonner la chaleur vers les personnes assises.',
        },
        {
          question: 'Peut-on utiliser des blocs de muret ou pavés en béton ?',
          answer:
            'Uniquement pour l’anneau extérieur, avec un insert en acier ou des briques réfractaires à l’intérieur. Le béton ordinaire peut éclater sous la chaleur directe.',
        },
        {
          question: 'À quelle distance de la maison, terrasse ou clôture l’installer ?',
          answer:
            'La plupart des règlements locaux nord-américains recommandent au moins 10 à 25 pieds (3 à 7,5 m) de toute construction, terrasse en bois, clôture ou branche basse.',
        },
        {
          question: 'Faut-il un lit de gravier sous le foyer en briques ?',
          answer:
            'Oui : une base compactée de 10 à 15 cm (4 à 6 po) de gravier concassé assure le drainage et évite le tassement et les fissures dues au gel.',
        },
        {
          question: 'Combien de briques contient une palette et quel est le coût ?',
          answer:
            'Une palette standard compte environ 500 à 530 briques modulaires, mais un foyer de 36 po n’en demande que 106 à 110 à l’unité — soit environ 85 à 165 $ US de briques, plus 15 à 30 $ US pour le mortier et le gravier.',
        },
      ],
    },
  ],
};

const firePitBricksDe: ArticleTranslation = {
  imageAlt: 'Rote Ziegelmauer im Läuferverband mit gleichmäßigen Mörtelfugen',
  ogImageAlt: 'Rote Ziegelmauer im Läuferverband mit gleichmäßigen Mörtelfugen',
  title: 'Wie viele Steine braucht man für eine Feuerstelle?',
  description:
    'Eine runde Feuerstelle mit 90 cm Innendurchmesser und 6 Lagen braucht ca. 96 Steine (106 mit 10 % Verschnitt). Formel, Tabelle und Hitzeschutz-Tipps.',
  excerpt:
    'Berechnen Sie die genaue Steinzahl für runde oder eckige Feuerstellen nach Durchmesser, Lagenzahl, Fugenbreite und 10 % Reserve.',
  readingTimeMinutes: 8,
  blocks: [
    {
      type: 'heading',
      level: 2,
      id: 'quick-answer',
      text: 'Kurzantwort: Standard-Feuerstelle mit 90 cm (36 Zoll)',
    },
    {
      type: 'paragraph',
      text: 'Für eine klassische runde Feuerstelle mit 36 Zoll (91 cm) Innendurchmesser und 6 Steinlagen Höhe (ca. 40 cm / 15,75 Zoll bei 3/8 Zoll Mörtelfuge) benötigen Sie etwa 96 Standard-Modulziegel (16 Steine pro Lage). Mit 10 % Reserve für Zuschnitt und Bruch bestellen Sie 106 Steine (oder auf 110 aufrunden).',
    },
    {
      type: 'callout',
      tone: 'note',
      title: 'Kurzrechnung im Überblick',
      body: 'Innendurchmesser: 36 Zoll (91 cm) · Einreihige Wand (4 Zoll / 10 cm) · Mittlerer Durchmesser: 40 Zoll · Mittlerer Umfang: 125,7 Zoll · 16 Steine pro Lage × 6 Lagen = 96 Basissteine → 106 Steine mit 10 % Reserve.',
    },
    {
      type: 'paragraph',
      text: 'Bei kleineren, höheren oder quadratischen Feuerstellen ändert sich der Bedarf deutlich. Unten finden Sie die genaue Formel, eine Größentabelle und wichtige Hinweise zur Hitzebeständigkeit.',
    },
    {
      type: 'heading',
      level: 2,
      id: 'round-fire-pit-formula',
      text: 'Steinbedarf für eine runde Feuerstelle berechnen',
    },
    {
      type: 'paragraph',
      text: 'Eine runde Feuerstelle ist ein Hohlzylinder. Wer nur mit dem Innendurchmesser rechnet, kauft zu wenig; der Außendurchmesser führt zu Überschuss. Maßgeblich ist der mittlere Durchmesser (Wandmitte zu Wandmitte):',
    },
    {
      type: 'formula',
      expression: 'Mittlerer Durchmesser = Innendurchmesser + Wandstärke',
      note: 'Bei einem Standard-Modulziegel von 3,625 Zoll Breite (4 Zoll Nennmaß) addieren Sie 4 Zoll (10 cm) zum Innendurchmesser.',
    },
    {
      type: 'formula',
      expression: 'Mittlerer Umfang = π × Mittlerer Durchmesser',
    },
    {
      type: 'formula',
      expression: 'Steine pro Lage = ⌈ Mittlerer Umfang ÷ Effektive Steinlänge ⌉',
      note: 'Ein 7,625-Zoll-Ziegel plus 3/8-Zoll-Mörtelfuge ergibt eine effektive Länge von 8 Zoll (20,3 cm).',
    },
    {
      type: 'formula',
      expression: 'Gesamtsteine = (Steine pro Lage × Lagenzahl) × (1 + Verschnitt-% )',
    },
    {
      type: 'list',
      ordered: true,
      items: [
        'Legen Sie den freien Innendurchmesser für das Feuer fest (meist 30 bis 42 Zoll bzw. 75 bis 105 cm).',
        'Addieren Sie eine Steinbreite (ca. 10 cm / 4 Zoll) für den mittleren Durchmesser.',
        'Multiplizieren Sie mit 3,1416 für den mittleren Umfang und teilen Sie durch die effektive Steinlänge (8 Zoll bzw. 20,3 cm), aufgerundet auf ganze Steine.',
        'Multiplizieren Sie mit der gewünschten Lagenzahl (4 Lagen ≈ 27 cm, 6 Lagen ≈ 40 cm, 8 Lagen ≈ 53 cm) und rechnen Sie 10 % Reserve hinzu.',
      ],
    },
    {
      type: 'figure',
      src: FIRE_PIT_COURSING_FIGURE.src,
      alt: 'Detailaufnahme versetzter Ziegellagen mit gleichmäßigen Lager- und Stoßfugen',
      caption: 'Der versetzte Läuferverband verteilt Wärmespannungen und vermeidet durchgehende Stoßfugen.',
      width: FIRE_PIT_COURSING_FIGURE.width,
      height: FIRE_PIT_COURSING_FIGURE.height,
    },
    {
      type: 'heading',
      level: 2,
      id: 'bricks-by-diameter-table',
      text: 'Steintabelle nach Durchmesser der Feuerstelle',
    },
    {
      type: 'paragraph',
      text: 'Diese Tabelle gilt für Standard-Modulziegel (7,625 × 2,25 × 3,625 Zoll) mit 3/8-Zoll-Fuge (8 Zoll / 20,3 cm effektive Länge) in einreihiger Bauweise:',
    },
    {
      type: 'table',
      headers: ['Innendurchmesser', 'Steine / Lage', '4 Lagen (~27 cm)', '6 Lagen (~40 cm)', '8 Lagen (~53 cm)', '6 Lagen + 10 %'],
      rows: [
        ['24 Zoll (61 cm)', '11', '44', '66', '88', '73'],
        ['30 Zoll (76 cm)', '14', '56', '84', '112', '93'],
        ['36 Zoll (91 cm)', '16', '64', '96', '128', '106'],
        ['42 Zoll (107 cm)', '18', '72', '108', '144', '119'],
        ['48 Zoll (122 cm)', '21', '84', '126', '168', '139'],
      ],
    },
    {
      type: 'heading',
      level: 2,
      id: 'square-and-rectangular-fire-pits',
      text: 'Quadratische und rechteckige Feuerstellen',
    },
    {
      type: 'paragraph',
      text: 'Bei geraden Seiten berechnen Sie den mittleren Umfang aller vier Wände und teilen ihn durch die effektive Steinlänge:',
    },
    {
      type: 'formula',
      expression: 'Mittlerer Umfang = 2 × (Mittlere Länge + Mittlere Breite)',
    },
    {
      type: 'paragraph',
      text: 'Eine quadratische Feuerstelle mit 36 × 36 Zoll Innenmaß und 4-Zoll-Wänden hat z. B. 40 × 40 Zoll Mittelmaß und 160 Zoll Umfang. Geteilt durch 8 Zoll ergibt das genau 20 Steine pro Lage: 120 Steine für 6 Lagen (132 mit 10 % Reserve).',
    },
    {
      type: 'calculator-cta',
      view: 'brick-mortar-calculator',
      title: 'Steine und Mörtel im Mauerwerksrechner prüfen',
      body: 'Geben Sie den Umfang Ihrer Feuerstelle als Wandlänge und die gewünschte Gesamthöhe ein, um Steinzahl und Mörtelsäcke zu berechnen.',
    },
    {
      type: 'heading',
      level: 2,
      id: 'brick-type-and-heat-safety',
      text: 'Steinwahl und Hitzeschutz',
    },
    {
      type: 'callout',
      tone: 'warning',
      title: 'Normale Ziegel oder Betonsteine nicht direkter Flamme aussetzen',
      body: 'Gewöhnliche Vormauerziegel und Gartenbetonsteine speichern Feuchtigkeit und können bei starker Hitze abplatzen oder reißen. Innen Schamottesteine oder einen Stahlring einsetzen.',
    },
    {
      type: 'list',
      items: [
        'Schamottesteine (9 × 4,5 × 2,5 Zoll): halten direktem Feuer ohne Risse stand und eignen sich für die Innenauskleidung.',
        'Volltonziegel (hartgebrannt): für den äußeren Ring geeignet, sofern ein Stahlring oder Schamottefutter die Hitze abschirmt.',
        'Konische Mauersteine: ideal für trockenes Stapeln im Außenring in Kombination mit einem Metall-Feuerring.',
      ],
    },
    {
      type: 'heading',
      level: 2,
      id: 'mortar-and-waste-allowance',
      text: 'Mörtelbedarf und Verschnittzuschlag',
    },
    {
      type: 'paragraph',
      text: 'Eine 36-Zoll-Feuerstelle mit 6 Lagen hat rund 1,2 m² (13 sq ft) Wandfläche. Bei 3/8-Zoll-Fugen benötigen Sie etwa 2 bis 3 Säcke à 36 kg (80 lb) Mörtel. Im direkten Feuerbereich sollten Sie feuerfesten Schamottemörtel verwenden.',
    },
    {
      type: 'paragraph',
      text: 'Auch beim Trockenbau ohne Mörtel empfiehlt sich ein Zuschlag von 5 % bis 10 % für abgeplatzte Kanten und saubere Ringschlüsse.',
    },
    {
      type: 'heading',
      level: 2,
      id: 'common-mistakes',
      text: 'Häufige Fehler bei der Steinberechnung',
    },
    {
      type: 'list',
      items: [
        'Nur den Innendurchmesser statt des mittleren Durchmessers verwenden — es fehlen 2–3 Steine pro Lage.',
        'Fugenhöhe vergessen: 6 Lagen trocken sind ca. 34 cm hoch, mit 3/8-Zoll-Mörtelfugen ca. 40 cm.',
        'Zuluftöffnungen in der untersten Lage weglassen, was zu starker Rauchentwicklung führt.',
        'Ohne verdichtetes 10–15 cm Schotterbett direkt auf Rasen bauen.',
      ],
    },
    {
      type: 'heading',
      level: 2,
      id: 'faq',
      text: 'Häufig gestellte Fragen',
    },
    {
      type: 'faq',
      items: [
        {
          question: 'Wie viele Steine braucht eine 90-cm-Feuerstelle?',
          answer:
            'Eine runde Feuerstelle mit 36 Zoll (91 cm) Innendurchmesser und 6 Lagen benötigt 96 Standard-Modulziegel (16 pro Lage). Mit 10 % Reserve kaufen Sie 106 bis 110 Steine.',
        },
        {
          question: 'Kann man eine Feuerstelle ohne Mörtel bauen?',
          answer:
            'Ja, besonders mit schweren konischen Mauersteinen oder Schamotte auf einem ebenen Schotterbett, solange die Höhe bei 4–6 Lagen bleibt und innen ein Metallring sitzt.',
        },
        {
          question: 'Wie hoch sollte eine gemauerte Feuerstelle sein?',
          answer:
            'Meist sind 5 bis 6 Lagen (33 bis 40 cm) optimal, um Glut sicher einzufassen, ohne die Strahlungswärme für Sitzende abzuschirmen.',
        },
        {
          question: 'Kann man Beton-Pflastersteine oder Mauerblöcke verwenden?',
          answer:
            'Nur für den äußeren Ring und zusammen mit einem Stahleinsatz oder Schamottesteinen innen. Normaler Beton kann bei direkter Flamme abplatzen.',
        },
        {
          question: 'Welcher Abstand zu Haus, Holzterrasse oder Zaun ist nötig?',
          answer:
            'Die meisten US-Gemeindeordnungen und Sicherheitsregeln verlangen mindestens 10 bis 25 Fuß (3 bis 7,5 m) Abstand zu Gebäuden, Holzdecks, Zäunen und Bäumen.',
        },
        {
          question: 'Braucht eine gemauerte Feuerstelle ein Schotterbett?',
          answer:
            'Ja. Ein verdichtetes 10 bis 15 cm (4–6 Zoll) starkes Schotterbett sorgt für Entwässerung und verhindert Setzungen sowie Frostschäden.',
        },
        {
          question: 'Wie viele Steine sind auf einer Palette und was kostet das Projekt?',
          answer:
            'Eine US-Standardpalette fasst etwa 500 bis 530 Modulziegel; für eine 36-Zoll-Feuerstelle reichen 106–110 Einzelsteine (ca. 85–165 US-$ für Tonziegel plus 15–30 US-$ für Mörtel und Schotter).',
        },
      ],
    },
  ],
};

const firePitBricksArticle: ArticleDefinition = {
  lang: 'en',
  translationGroup: 'fire-pit-bricks-quantity',
  slug: 'how-many-bricks-do-i-need-to-make-a-fire-pit',
  category: 'masonry',
  title: 'How Many Bricks Do I Need to Make a Fire Pit?',
  description:
    'A standard 36-inch round fire pit needs about 96 bricks for 6 courses (106 with 10% waste). Formula, diameter chart, square pits, and heat-safety tips.',
  excerpt:
    'Work out the exact brick count for round or square fire pits using centerline circumference, brick size, mortar joints, course height, and a 10% allowance.',
  publishedAt: '2026-12-14',
  readingTimeMinutes: 8,
  image: FIRE_PIT_HERO_IMAGE,
  ogImage: FIRE_PIT_HERO_IMAGE,
  featured: false,
  includeFaqSchema: true,
  relatedCalculatorViews: ['brick-mortar-calculator'],
  relatedArticleSlugs: ['how-many-cinder-blocks-do-i-need'],
  localized: {
    es: firePitBricksEs,
    pt: firePitBricksPt,
    fr: firePitBricksFr,
    de: firePitBricksDe,
  },
  blocks: [
    {
      type: 'heading',
      level: 2,
      id: 'quick-answer',
      text: 'Quick answer: a standard 36-inch round fire pit',
    },
    {
      type: 'paragraph',
      text: 'For a classic 36-inch (3 ft / 91 cm) inside-diameter round fire pit built 6 courses high (about 15.75 inches tall with 3/8-inch mortar joints), you need 96 standard modular bricks — 16 bricks per course. Adding a 10% allowance for cuts, chips, and breakage brings the order to 106 bricks (or 110 rounded up to a clean bundle).',
    },
    {
      type: 'callout',
      tone: 'note',
      title: 'Quick-math summary for a 36-inch pit',
      body: 'Inside diameter: 36 in · Single-wythe wall thickness: 4 in nominal (3.625 in actual) · Centerline diameter: 40 in · Centerline circumference: 125.7 in · 16 bricks per course × 6 courses = 96 base bricks → 106 bricks with 10% waste.',
    },
    {
      type: 'paragraph',
      text: 'If you are building a smaller 24-inch patio pit, a wider 48-inch gathering pit, a square pit, or a taller seating-height wall, the brick count changes quickly. Below is the exact geometry formula, a diameter lookup table, mortar quantities, and critical heat-safety rules.',
    },
    {
      type: 'heading',
      level: 2,
      id: 'round-fire-pit-formula',
      text: 'How to calculate bricks for a round fire pit',
    },
    {
      type: 'paragraph',
      text: 'A round fire pit is a hollow cylinder. Measuring only the inside diameter undercounts the bricks you need; measuring only the outside diameter overcounts and leaves wide gaps on the outer face. The accurate reference is the centerline diameter — halfway through the brick wall:',
    },
    {
      type: 'formula',
      expression: 'Centerline diameter = Inside diameter + Wall thickness',
      note: 'For a standard modular brick (3.625 in wide, 4 in nominal), add 4 inches (10 cm) to your inside diameter.',
    },
    {
      type: 'formula',
      expression: 'Centerline circumference = π × Centerline diameter',
    },
    {
      type: 'formula',
      expression: 'Bricks per course = ⌈ Centerline circumference ÷ Effective brick length ⌉',
      note: 'A 7.625 in modular brick plus a 3/8 in (0.375 in) mortar joint equals an 8 in (203 mm) effective length.',
    },
    {
      type: 'formula',
      expression: 'Total bricks = (Bricks per course × Number of courses) × (1 + Waste %)',
    },
    {
      type: 'list',
      ordered: true,
      items: [
        'Choose your inside fire-bowl diameter (most backyard pits range from 30 to 42 inches).',
        'Add one wall width (4 inches nominal for a single-wythe brick ring) to get the centerline diameter.',
        'Multiply by 3.1416 to find the centerline circumference, then divide by 8 inches (or 7.625 inches if dry-stacking) and round up to a whole brick.',
        'Multiply by the number of courses (4 courses ≈ 10.5 in, 6 courses ≈ 15.75 in, 8 courses ≈ 21 in) and add 10% for waste.',
      ],
    },
    {
      type: 'figure',
      src: FIRE_PIT_COURSING_FIGURE.src,
      alt: FIRE_PIT_COURSING_FIGURE.alt,
      caption: 'Staggered running-bond courses distribute thermal expansion and avoid continuous vertical head joints.',
      width: FIRE_PIT_COURSING_FIGURE.width,
      height: FIRE_PIT_COURSING_FIGURE.height,
    },
    {
      type: 'heading',
      level: 2,
      id: 'bricks-by-diameter-table',
      text: 'Brick count chart by fire pit diameter',
    },
    {
      type: 'paragraph',
      text: 'This reference table uses standard US modular bricks (7.625 × 2.25 × 3.625 in) laid in a single 4-inch wythe with 3/8-inch mortar joints (8-inch effective length, 2.625-inch course height):',
    },
    {
      type: 'table',
      headers: ['Inside diameter', 'Bricks / course', '4 courses (~10.5 in)', '6 courses (~15.75 in)', '8 courses (~21 in)', '6 courses + 10% waste'],
      rows: [
        ['24 in (61 cm)', '11', '44', '66', '88', '73'],
        ['30 in (76 cm)', '14', '56', '84', '112', '93'],
        ['36 in (91 cm)', '16', '64', '96', '128', '106'],
        ['42 in (107 cm)', '18', '72', '108', '144', '119'],
        ['48 in (122 cm)', '21', '84', '126', '168', '139'],
      ],
    },
    {
      type: 'heading',
      level: 2,
      id: 'square-and-rectangular-fire-pits',
      text: 'Square and rectangular fire pits',
    },
    {
      type: 'paragraph',
      text: 'Square and rectangular fire pits avoid wedge-shaped outer gaps and are even simpler to estimate. Compute the centerline perimeter of all four walls and divide by the effective brick length:',
    },
    {
      type: 'formula',
      expression: 'Centerline perimeter = 2 × (Centerline length + Centerline width)',
    },
    {
      type: 'paragraph',
      text: 'For example, a 36 × 36-inch inside square pit with 4-inch walls has centerline sides of 40 × 40 inches, giving a 160-inch perimeter. Divided by 8 inches, that is exactly 20 bricks per course — 120 base bricks for 6 courses, or 132 bricks with a 10% allowance. Alternate the corner overlap on each course to lock the walls together in running bond.',
    },
    {
      type: 'calculator-cta',
      view: 'brick-mortar-calculator',
      title: 'Check brick & mortar quantities in the Brick Calculator',
      body: 'Enter your fire pit centerline perimeter as the wall length and your total course height to get exact brick counts, mortar bags, and cost estimates.',
    },
    {
      type: 'heading',
      level: 2,
      id: 'brick-type-and-heat-safety',
      text: 'Choosing the right brick and heat safety',
    },
    {
      type: 'callout',
      tone: 'warning',
      title: 'Do not expose standard clay bricks or concrete pavers to direct flames',
      body: 'Regular landscaping pavers and porous clay face bricks trap moisture. Under high fire temperatures, trapped steam can cause them to spall, crack, or pop violently. Line the firebox with firebrick or a steel fire pit ring.',
    },
    {
      type: 'list',
      items: [
        'Firebrick (refractory brick, typically 9 × 4.5 × 2.5 in): engineered to withstand direct flame without cracking. Because firebricks are longer (9 in vs 7.625 in), a 36-inch ring uses roughly 14 firebricks per course instead of 16 modular bricks.',
        'Solid clay brick: safe for the outer decorative shell when paired with an interior steel insert or refractory firebrick liner.',
        'Curved retaining-wall blocks: convenient for dry-stacking, provided you install a heavy-gauge steel fire ring inside.',
      ],
    },
    {
      type: 'heading',
      level: 2,
      id: 'mortar-and-waste-allowance',
      text: 'Mortar bags and waste allowance',
    },
    {
      type: 'paragraph',
      text: 'A 36-inch round fire pit standing 6 courses high has roughly 13 sq ft of wall face. With standard 3/8-inch mortar joints, expect to use 2 to 3 bags of 80 lb (36 kg) pre-blended mortar. For any mortar joints directly exposed to fire or lining firebricks, use heat-rated refractory mortar instead of standard Type N or Type S masonry mortar.',
    },
    {
      type: 'paragraph',
      text: 'If you are dry-stacking without mortar, skip the mortar bags but still order 5% to 10% extra bricks so you can discard chipped edges and fine-tune the final closure of each ring.',
    },
    {
      type: 'heading',
      level: 2,
      id: 'common-mistakes',
      text: 'Common mistakes when estimating fire pit bricks',
    },
    {
      type: 'list',
      items: [
        'Using the inside diameter instead of the centerline diameter, which leaves you short by 2 to 3 bricks per course.',
        'Forgetting mortar joint thickness in the height calculation: 6 dry-stacked courses sit at 13.5 inches, whereas 6 mortared courses reach 15.75 inches.',
        'Skipping air-intake gaps in the bottom course for wood-burning pits, which starves the fire of oxygen and creates heavy smoke.',
        'Building directly on grass or topsoil instead of a compacted 4-to-6-inch crushed gravel base, causing uneven settling and cracked joints.',
      ],
    },
    {
      type: 'heading',
      level: 2,
      id: 'faq',
      text: 'Frequently asked questions',
    },
    {
      type: 'faq',
      items: [
        {
          question: 'How many bricks do I need for a 3-foot round fire pit?',
          answer:
            'A 3-foot (36-inch) inside-diameter fire pit that is 6 courses tall requires 96 standard modular bricks (16 per course). Ordering 106 to 110 bricks gives you a safe 10% buffer for cuts and breakage.',
        },
        {
          question: 'Can I build a brick fire pit without mortar?',
          answer:
            'Yes, dry-stacking works well with heavy curved landscape blocks or dense firebricks on a level gravel base, as long as you keep the height modest (4 to 6 courses) and use a steel fire ring liner.',
        },
        {
          question: 'How many courses high should a brick fire pit be?',
          answer:
            'Five to six courses (about 13 to 16 inches high) is the sweet spot for most backyard pits — tall enough to contain embers and block wind, but low enough to let heat reach seated guests.',
        },
        {
          question: 'Can I use Home Depot or Lowe’s retaining wall blocks for a fire pit?',
          answer:
            'Yes for the outer ring, as long as you line the inside with a steel fire pit ring or refractory firebrick. Standard concrete retaining wall blocks and pavers can crack or pop violently if exposed to direct flames.',
        },
        {
          question: 'How far should a brick fire pit be from my house, deck, or fence?',
          answer:
            'Most US city codes, fire departments, and HOAs require at least 10 to 25 feet of clearance from houses, wooden decks, sheds, fences, and low-hanging tree branches. Always check your local municipal burn ordinance before building.',
        },
        {
          question: 'Do I need a gravel base under a brick fire pit?',
          answer:
            'Yes. Laying 4 to 6 inches of compacted crushed gravel (or paver base) over landscape fabric prevents frost heave, keeps rainwater draining properly, and stops mortar joints from cracking over time.',
        },
        {
          question: 'How many bricks are on a pallet, and how much does a brick fire pit cost?',
          answer:
            'A standard US pallet holds roughly 500 to 530 modular bricks, so for a 36-inch fire pit you only need 106 to 110 individual bricks — no full pallet required. At about $0.75 to $1.50 per clay brick, expect $85 to $165 for the bricks plus $15 to $30 for mortar and gravel.',
        },
      ],
    },
  ],
};

/** Every published article, in listing order (featured first, then newest). */
const yardsConcreteEs: ArticleTranslation = {
  imageAlt: 'Ilustración isométrica de vaciado de concreto en losa con fórmula de yardas cúbicas y sacos',
  ogImageAlt: 'Ilustración isométrica de vaciado de concreto en losa con fórmula de yardas cúbicas y sacos',
  title: 'Cómo calcular yardas de concreto: fórmula, sacos y costo',
  description:
    'Aprende a calcular yardas cúbicas de concreto con la fórmula ÷ 27, convierte a sacos de 60 y 80 lb, estima el costo y consulta la tabla por medidas.',
  excerpt:
    'Calcula exactamente cuántas yardas de concreto necesitas para cualquier losa o base, convierte a sacos de 60/80 lb y estima el costo del concreto premezclado.',
  readingTimeMinutes: 7,
  blocks: [
    { type: 'heading', level: 2, id: 'quick-formula', text: 'Fórmula rápida para calcular yardas de concreto' },
    {
      type: 'paragraph',
      text: 'En Estados Unidos el concreto premezclado se pide por yarda cúbica (27 pies cúbicos). Para calcular cuántas yardas necesitas, convierte el espesor de pulgadas a pies, multiplica las tres medidas y divide entre 27:',
    },
    { type: 'formula', expression: 'Pies cúbicos = Largo (ft) × Ancho (ft) × (Espesor (in) ÷ 12)' },
    { type: 'formula', expression: 'Yardas cúbicas = Pies cúbicos ÷ 27' },
    {
      type: 'callout',
      tone: 'note',
      title: 'Regla rápida para losas de 4 pulgadas',
      body: 'Una losa de 4 pulgadas equivale a 0,333 pies de espesor. Divide el área en pies cuadrados entre 81 para obtener las yardas cúbicas base al instante (por ejemplo, 200 sq ft ÷ 81 = 2,47 yardas cúbicas). Añade siempre 10 % de margen.',
    },
    { type: 'heading', level: 2, id: 'step-by-step-slab-yards', text: 'Ejemplo paso a paso: losa de 20 × 10 pies' },
    {
      type: 'list',
      ordered: true,
      items: [
        'Mide el largo y ancho: 20 ft × 10 ft = 200 pies cuadrados.',
        'Convierte el espesor de 4 in a pies: 4 ÷ 12 = 0,3333 ft.',
        'Calcula el volumen en pies cúbicos: 200 × 0,3333 = 66,67 ft³.',
        'Divide entre 27 para obtener yardas cúbicas: 66,67 ÷ 27 = 2,47 yd³.',
        'Suma 10 % por desperdicio y desniveles: 2,47 × 1,10 = 2,72 yd³ (pide 2,75 a 3 yardas).',
      ],
    },
    { type: 'heading', level: 2, id: 'yards-to-bags-and-cost', text: 'Conversión a sacos y costo estimado' },
    {
      type: 'paragraph',
      text: 'Una yarda cúbica equivale aproximadamente a 45 sacos de 80 lb (0,60 ft³ cada uno) o 60 sacos de 60 lb (0,45 ft³). Para proyectos menores a 1,5 yardas suele convenir usar sacos; a partir de 2 yardas el camión de premezclado ahorra trabajo y dinero.',
    },
    {
      type: 'paragraph',
      text: 'Como referencia de costo en EE. UU., el concreto premezclado suele rondar $140–$185 USD por yarda cúbica más cargos por pedido mínimo si pides menos de 3 a 5 yardas.',
    },
    {
      type: 'calculator-cta',
      view: 'concrete-slab-calculator',
      title: 'Calcula yardas, sacos y costo en la calculadora 3D',
      body: 'Ingresa largo, ancho, espesor y precio por yarda para obtener yardas cúbicas, sacos de 60/80 lb y costo total.',
    },
    { type: 'heading', level: 2, id: 'common-slab-yardage-table', text: 'Tabla de yardas y sacos para losas de 4 pulgadas' },
    {
      type: 'table',
      headers: ['Medidas (4 in espesor)', 'Área (sq ft)', 'Yardas base', 'Con 10 % merma', 'Sacos 80 lb (+10 %)'],
      rows: [
        ['10 × 10 ft', '100', '1,23 yd³', '1,36 yd³', '62 sacos'],
        ['12 × 10 ft', '120', '1,48 yd³', '1,63 yd³', '74 sacos'],
        ['20 × 10 ft', '200', '2,47 yd³', '2,72 yd³', '123 sacos'],
        ['20 × 20 ft', '400', '4,94 yd³', '5,43 yd³', 'Premezclado'],
        ['24 × 20 ft', '480', '5,93 yd³', '6,52 yd³', 'Premezclado'],
      ],
    },
    { type: 'heading', level: 2, id: 'ordering-and-delivery-checklist', text: 'Pedir concreto: entrega, cargas mínimas y día del colado' },
    {
      type: 'paragraph',
      text: 'Cuando ya conoces las yardas cúbicas, el siguiente paso es pedir el concreto correctamente. Las plantas venden concreto premezclado en incrementos de 0,25 o 0,5 yarda, así que redondea 2,72 yd³ a 2,75 o 3,0 yd³ en lugar de 2,7. Pregunta por el tamaño mínimo y el cargo por carga corta antes de confirmar; muchas plantas cobran entre $50 y $150 extra cuando el pedido es menor a 3 o 5 yardas cúbicas.',
    },
    {
      type: 'list',
      items: [
        'Confirma la mezcla: 3000 a 3500 PSI para patios y andadores, 4000 PSI para cocheras y zonas de vehículos.',
        'Pregunta el horario de entrega y cuánto alcanza el canal de descarga (normalmente de 12 a 16 pies).',
        'Ten listos dos o tres ayudantes, carretillas, un fratás alargado (bull float), una regla y una manguera de curado antes de que llegue el camión.',
        'Planea juntas de expansión cada 8 a 10 pies y juntas de control cada 2 o 3 veces el espesor de la losa.',
        'Humedece la base antes del colado para que el suelo seco no absorba el agua del concreto.',
      ],
    },
    {
      type: 'callout',
      tone: 'warning',
      title: 'Nunca agregues agua al camión',
      body: 'Agregar agua en obra facilita el extendido pero reduce la resistencia. Si el colado se retrasa en un día caliente, pide un retardante al hacer el pedido.',
    },
    {
      type: 'paragraph',
      text: 'El concreto empieza a endurecerse entre 30 y 45 minutos después de mezclado, así que un colado de 2 a 3 yardas debe colocarse, nivelarse y alisarse en aproximadamente una hora con un equipo pequeño. En clima caluroso empieza temprano y cura la losa con compuesto de curado o plástico durante las primeras 24 horas; luego mantenla húmeda 7 días para alcanzar su resistencia completa.',
    },
    { type: 'heading', level: 2, id: 'faq', text: 'Preguntas frecuentes' },
    {
      type: 'faq',
      items: [
        {
          question: '¿Cuántos pies cuadrados cubre 1 yarda de concreto a 4 pulgadas?',
          answer: 'Una yarda cúbica (27 ft³) a 4 pulgadas de espesor cubre exactamente 81 pies cuadrados antes de aplicar margen de merma.',
        },
        {
          question: '¿Cuánto concreto debo pedir de más?',
          answer: 'Añade un 10 % en losas normales y hasta 12–15 % si la subbase tiene irregularidades o bordes engrosados.',
        },
        {
          question: '¿Conviene pedir camión o mezclar sacos?',
          answer: 'Para menos de 1 a 1,5 yardas (unos 45 a 68 sacos de 80 lb) los sacos son prácticos. Desde 2 yardas o más, el concreto premezclado es más rápido y uniforme.',
        },
        {
          question: '¿Cuántas yardas cúbicas caben en un camión de concreto?',
          answer: 'Un camión premezclador estándar lleva unas 10 yardas cúbicas. Los camiones pequeños llevan de 5 a 7 yardas para accesos estrechos, y los pedidos menores a 3 o 5 yardas suelen tener cargo por carga corta.',
        },
        {
          question: '¿Cuánto tarda colar 3 yardas de concreto?',
          answer: 'Un equipo de dos o tres personas suele colocar y terminar 3 yardas cúbicas en 1 o 2 horas, incluyendo extendido, nivelado y bordes.',
        },
      ],
    },
  ],
};

const yardsConcretePt: ArticleTranslation = {
  imageAlt: 'Ilustração isométrica de concretagem de laje com fórmula de jardas cúbicas e sacos',
  ogImageAlt: 'Ilustração isométrica de concretagem de laje com fórmula de jardas cúbicas e sacos',
  title: 'Como calcular jardas de concreto: fórmula, sacos e custo',
  description:
    'Aprenda a calcular jardas cúbicas de concreto com a fórmula ÷ 27, converta em sacos de 60 e 80 lb e veja a tabela de consumo por medida.',
  excerpt:
    'Calcule exatamente quantas jardas ou metros cúbicos de concreto sua laje precisa, converta em sacos e planeje o orçamento sem desperdícios.',
  readingTimeMinutes: 7,
  blocks: [
    { type: 'heading', level: 2, id: 'quick-formula', text: 'Fórmula rápida para calcular jardas de concreto' },
    {
      type: 'paragraph',
      text: 'Nos Estados Unidos, o concreto usinado é vendido por jarda cúbica (27 pés cúbicos). Converta a espessura de polegadas para pés, multiplique as três dimensões e divida por 27:',
    },
    { type: 'formula', expression: 'Pés cúbicos = Comprimento (ft) × Largura (ft) × (Espessura (in) ÷ 12)' },
    { type: 'formula', expression: 'Jardas cúbicas = Pés cúbicos ÷ 27' },
    {
      type: 'callout',
      tone: 'note',
      title: 'Atalho para lajes de 4 polegadas',
      body: 'Uma espessura de 4 pol equivale a 0,333 pé. Basta dividir a área em pés quadrados por 81 para achar as jardas base (ex.: 200 sq ft ÷ 81 = 2,47 jardas cúbicas) e somar 10% de perda.',
    },
    { type: 'heading', level: 2, id: 'step-by-step-slab-yards', text: 'Exemplo passo a passo: laje de 20 × 10 pés' },
    {
      type: 'list',
      ordered: true,
      items: [
        'Meça comprimento e largura: 20 ft × 10 ft = 200 sq ft.',
        'Converta 4 pol em pés: 4 ÷ 12 = 0,3333 ft.',
        'Multiplique para achar pés cúbicos: 200 × 0,3333 = 66,67 ft³.',
        'Divida por 27 para obter jardas cúbicas: 66,67 ÷ 27 = 2,47 yd³.',
        'Adicione 10% de margem: 2,47 × 1,10 = 2,72 yd³ (peça 2,75 a 3 jardas).',
      ],
    },
    { type: 'heading', level: 2, id: 'yards-to-bags-and-cost', text: 'Conversão em sacos e estimativa de custo' },
    {
      type: 'paragraph',
      text: 'Uma jarda cúbica equivale a cerca de 45 sacos de 80 lb (0,60 ft³ cada) ou 60 sacos de 60 lb (0,45 ft³). Projetos abaixo de 1,5 jarda costumam usar sacos; a partir de 2 jardas o caminhão betoneira é mais vantajoso.',
    },
    {
      type: 'paragraph',
      text: 'Como referência nos EUA, o concreto usinado custa em torno de US$ 140–185 por jarda cúbica, além de eventual taxa de pedido mínimo abaixo de 3–5 jardas.',
    },
    {
      type: 'calculator-cta',
      view: 'concrete-slab-calculator',
      title: 'Calcule jardas, sacos e custo na calculadora 3D',
      body: 'Digite comprimento, largura, espessura e preço por unidade para ver o volume em 3D e os sacos necessários.',
    },
    { type: 'heading', level: 2, id: 'common-slab-yardage-table', text: 'Tabela de jardas e sacos para lajes de 4 polegadas' },
    {
      type: 'table',
      headers: ['Medidas (4 pol)', 'Área (sq ft)', 'Jardas base', 'Com 10% perda', 'Sacos 80 lb (+10%)'],
      rows: [
        ['10 × 10 ft', '100', '1,23 yd³', '1,36 yd³', '62 sacos'],
        ['12 × 10 ft', '120', '1,48 yd³', '1,63 yd³', '74 sacos'],
        ['20 × 10 ft', '200', '2,47 yd³', '2,72 yd³', '123 sacos'],
        ['20 × 20 ft', '400', '4,94 yd³', '5,43 yd³', 'Usinado'],
        ['24 × 20 ft', '480', '5,93 yd³', '6,52 yd³', 'Usinado'],
      ],
    },
    { type: 'heading', level: 2, id: 'ordering-and-delivery-checklist', text: 'Encomendar concreto: entrega, cargas mínimas e dia da concretagem' },
    {
      type: 'paragraph',
      text: 'Com o volume em jardas cúbicas em mãos, encomende o concreto usinado em incrementos de 0,25 ou 0,5 jarda. Arredonde 2,72 yd³ para 2,75 ou 3,0 yd³ e confirme a carga mínima e a taxa de carga curta, comum abaixo de 3 a 5 jardas.',
    },
    {
      type: 'list',
      items: [
        'Confirme a resistência: 3000 a 3500 PSI para pátios e calçadas; 4000 PSI para garagens.',
        'Pergunte a janela de entrega e o alcance da calha do caminhão (cerca de 4 a 5 m).',
        'Tenha ajudantes, carrinhos, desempenadeira, régua e mangueira de cura prontos antes da chegada.',
        'Planeje juntas de dilatação a cada 2,5 a 3 m.',
      ],
    },
    {
      type: 'callout',
      tone: 'warning',
      title: 'Nunca adicione água ao concreto no local',
      body: 'Isso facilita o espalhamento, mas reduz a resistência final. Em dias quentes, peça retardador no pedido.',
    },
    {
      type: 'paragraph',
      text: 'O concreto começa a endurecer 30 a 45 minutos após a mistura. Com equipe pequena, 2 a 3 jardas são lançadas e acabadas em cerca de uma hora. Inicie cedo em dias quentes e mantenha a laje úmida por 7 dias.',
    },
    { type: 'heading', level: 2, id: 'faq', text: 'Perguntas frequentes' },
    {
      type: 'faq',
      items: [
        {
          question: 'Quantos pés quadrados rende 1 jarda de concreto a 4 polegadas?',
          answer: 'Uma jarda cúbica (27 ft³) a 4 polegadas de espessura cobre exatamente 81 pés quadrados antes da margem de perda.',
        },
        {
          question: 'Quanto de margem devo acrescentar ao pedido?',
          answer: 'Acrescente 10% em lajes comuns e 12–15% se o terreno for irregular ou houver vigas de borda.',
        },
        {
          question: 'Quando vale a pena pedir caminhão betoneira?',
          answer: 'Acima de 1,5 a 2 jardas cúbicas, o concreto usinado economiza tempo e garante mistura uniforme em toda a laje.',
        },
        {
          question: 'Quantas jardas cúbicas cabem em um caminhão?',
          answer: 'Um caminhão betoneira padrão leva cerca de 10 jardas cúbicas (7,6 m³). Caminhões menores levam 5 a 7 jardas.',
        },
        {
          question: 'Quanto tempo leva para concretar 3 jardas?',
          answer: 'Uma equipe de duas ou três pessoas lança e acaba 3 jardas cúbicas em 1 a 2 horas.',
        },
      ],
    },
  ],
};

const yardsConcreteFr: ArticleTranslation = {
  imageAlt: 'Illustration isométrique d’un coulage de dalle en béton avec formule en verges cubes',
  ogImageAlt: 'Illustration isométrique d’un coulage de dalle en béton avec formule en verges cubes',
  title: 'Comment calculer le volume et les verges cubes de béton',
  description:
    'Calculez vos verges cubes de béton avec la formule ÷ 27, convertissez en sacs de 60 et 80 lb, estimez le coût et consultez le tableau par surface.',
  excerpt:
    'Méthode complète pour estimer le volume d’une dalle en verges cubes ou mètres cubes, convertir en sacs et prévoir le budget sans manque.',
  readingTimeMinutes: 7,
  blocks: [
    { type: 'heading', level: 2, id: 'quick-formula', text: 'Formule rapide pour calculer les verges de béton' },
    {
      type: 'paragraph',
      text: 'En Amérique du Nord, le béton prêt à l’emploi se commande en verges cubes (27 pieds cubes). Convertissez l’épaisseur en pieds, multipliez les trois dimensions puis divisez par 27 :',
    },
    { type: 'formula', expression: 'Pieds cubes = Longueur (pi) × Largeur (pi) × (Épaisseur (po) ÷ 12)' },
    { type: 'formula', expression: 'Verges cubes = Pieds cubes ÷ 27' },
    {
      type: 'callout',
      tone: 'note',
      title: 'Raccourci pour une dalle de 4 pouces',
      body: 'Une épaisseur de 4 po équivaut à 0,333 pied. Divisez simplement la surface en pieds carrés par 81 pour obtenir le volume de base (ex. : 200 pi² ÷ 81 = 2,47 verges cubes), puis ajoutez 10 % de perte.',
    },
    { type: 'heading', level: 2, id: 'step-by-step-slab-yards', text: 'Exemple détaillé : dalle de 20 × 10 pieds' },
    {
      type: 'list',
      ordered: true,
      items: [
        'Calculez la surface : 20 pi × 10 pi = 200 pieds carrés.',
        'Convertissez 4 pouces en pieds : 4 ÷ 12 = 0,3333 pi.',
        'Multipliez pour obtenir les pieds cubes : 200 × 0,3333 = 66,67 pi³.',
        'Divisez par 27 pour les verges cubes : 66,67 ÷ 27 = 2,47 vg³.',
        'Ajoutez 10 % de marge : 2,47 × 1,10 = 2,72 vg³ (commandez 2,75 à 3 verges).',
      ],
    },
    { type: 'heading', level: 2, id: 'yards-to-bags-and-cost', text: 'Conversion en sacs et estimation du coût' },
    {
      type: 'paragraph',
      text: 'Une verge cube correspond à environ 45 sacs de 80 lb (0,60 pi³ par sac) ou 60 sacs de 60 lb (0,45 pi³). Sous 1,5 verge, les sacs restent pratiques ; à partir de 2 verges, la toupie est préférable.',
    },
    {
      type: 'paragraph',
      text: 'Côté budget en Amérique du Nord, comptez environ 140 à 185 $ US par verge cube livrée, hors frais de petit chargement sous 3 à 5 verges.',
    },
    {
      type: 'calculator-cta',
      view: 'concrete-slab-calculator',
      title: 'Calculez volume, sacs et coût dans l’outil 3D',
      body: 'Entrez longueur, largeur, épaisseur et tarif unitaire pour obtenir le volume exact et le nombre de sacs.',
    },
    { type: 'heading', level: 2, id: 'common-slab-yardage-table', text: 'Tableau des verges et sacs pour dalles de 4 pouces' },
    {
      type: 'table',
      headers: ['Dimensions (4 po)', 'Surface (pi²)', 'Volume de base', 'Avec 10 % perte', 'Sacs 80 lb (+10 %)'],
      rows: [
        ['10 × 10 pi', '100', '1,23 vg³', '1,36 vg³', '62 sacs'],
        ['12 × 10 pi', '120', '1,48 vg³', '1,63 vg³', '74 sacs'],
        ['20 × 10 pi', '200', '2,47 vg³', '2,72 vg³', '123 sacs'],
        ['20 × 20 pi', '400', '4,94 vg³', '5,43 vg³', 'Toupie'],
        ['24 × 20 pi', '480', '5,93 vg³', '6,52 vg³', 'Toupie'],
      ],
    },
    { type: 'heading', level: 2, id: 'ordering-and-delivery-checklist', text: 'Commander le béton : livraison, petites charges et jour de coulage' },
    {
      type: 'paragraph',
      text: 'Une fois le volume en verges cubes connu, commandez le béton prêt à l’emploi par paliers de 0,25 ou 0,5 verge. Arrondissez 2,72 vg³ à 2,75 ou 3,0 vg³ et demandez le minimum de facturation ainsi que le supplément petite charge, fréquent sous 3 à 5 verges.',
    },
    {
      type: 'list',
      items: [
        'Confirmez la résistance : 3000 à 3500 PSI pour terrasses et allées, 4000 PSI pour allées carrossables.',
        'Demandez l’horaire de livraison et la portée de la goulotte (12 à 16 pieds en général).',
        'Préparez aide, brouettes, règle, taloche et tuyau d’arrosage avant l’arrivée du camion.',
        'Prévoyez des joints de dilatation tous les 8 à 10 pieds.',
      ],
    },
    {
      type: 'callout',
      tone: 'warning',
      title: 'N’ajoutez jamais d’eau au camion',
      body: 'Cela facilite la mise en place mais réduit la résistance. Par forte chaleur, demandez un retardateur à la commande.',
    },
    {
      type: 'paragraph',
      text: 'Le béton commence à prendre 30 à 45 minutes après le malaxage : 2 à 3 verges se placent et se finissent en une heure environ avec une petite équipe. Par temps chaud, coulez tôt et gardez la dalle humide 7 jours.',
    },
    { type: 'heading', level: 2, id: 'faq', text: 'Foire aux questions' },
    {
      type: 'faq',
      items: [
        {
          question: 'Quelle surface couvre 1 verge cube à 4 pouces d’épaisseur ?',
          answer: 'Une verge cube (27 pi³) à 4 pouces couvre exactement 81 pieds carrés avant la marge de perte.',
        },
        {
          question: 'Quelle marge de perte faut-il ajouter ?',
          answer: 'Prévoyez 10 % pour une dalle standard et 12 à 15 % si le fond de fouille est irrégulier.',
        },
        {
          question: 'Faut-il commander une toupie ou mélanger des sacs ?',
          answer: 'Au-delà de 1,5 à 2 verges cubes, la livraison par toupie fait gagner beaucoup de temps et assure une résistance homogène.',
        },
        {
          question: 'Combien de verges un camion toupie transporte-t-il ?',
          answer: 'Un camion standard transporte environ 10 verges cubes. Les petits camions en prennent 5 à 7 pour les accès étroits.',
        },
        {
          question: 'Combien de temps pour couler 3 verges de béton ?',
          answer: 'Une équipe de deux à trois personnes place et finit 3 verges cubes en 1 à 2 heures environ.',
        },
      ],
    },
  ],
};

const yardsConcreteDe: ArticleTranslation = {
  imageAlt: 'Isometrische Darstellung eines Betonplattengusses mit Kubikyard-Formel',
  ogImageAlt: 'Isometrische Darstellung eines Betonplattengusses mit Kubikyard-Formel',
  title: 'Beton in Kubikyard & Kubikmeter berechnen: Formel, Säcke & Kosten',
  description:
    'Berechnen Sie Kubikyard Beton mit der ÷27-Formel, rechnen Sie in 60- und 80-lb-Säcke um und planen Sie Kosten mit unserer Größentabelle.',
  excerpt:
    'Schritt-für-Schritt-Anleitung für Betonplatten: Kubikyard und Kubikmeter genau ermitteln, Sackbedarf berechnen und Transportbeton-Kosten planen.',
  readingTimeMinutes: 7,
  blocks: [
    { type: 'heading', level: 2, id: 'quick-formula', text: 'Schnellformel für Kubikyard Beton' },
    {
      type: 'paragraph',
      text: 'In den USA wird Transportbeton in Kubikyard (27 Kubikfuß) bestellt. Rechnen Sie die Plattendicke von Zoll in Fuß um, multiplizieren Sie alle drei Maße und teilen Sie durch 27:',
    },
    { type: 'formula', expression: 'Kubikfuß = Länge (ft) × Breite (ft) × (Dicke (in) ÷ 12)' },
    { type: 'formula', expression: 'Kubikyard = Kubikfuß ÷ 27' },
    {
      type: 'callout',
      tone: 'note',
      title: 'Kurzregel für 4-Zoll-Platten',
      body: '4 Zoll entsprechen 0,333 Fuß. Teilen Sie die Fläche in Quadratfuß einfach durch 81 (z. B. 200 sq ft ÷ 81 = 2,47 Kubikyard) und addieren Sie 10 % Reserve.',
    },
    { type: 'heading', level: 2, id: 'step-by-step-slab-yards', text: 'Rechenbeispiel: 20 × 10 ft Betonplatte' },
    {
      type: 'list',
      ordered: true,
      items: [
        'Fläche berechnen: 20 ft × 10 ft = 200 Quadratfuß.',
        'Dicke von 4 in in Fuß umrechnen: 4 ÷ 12 = 0,3333 ft.',
        'Volumen in Kubikfuß: 200 × 0,3333 = 66,67 ft³.',
        'Durch 27 teilen: 66,67 ÷ 27 = 2,47 yd³.',
        '10 % Zuschlag addieren: 2,47 × 1,10 = 2,72 yd³ (2,75–3 Kubikyard bestellen).',
      ],
    },
    { type: 'heading', level: 2, id: 'yards-to-bags-and-cost', text: 'Umrechnung in Säcke und geschätzte Kosten' },
    {
      type: 'paragraph',
      text: 'Ein Kubikyard entspricht rund 45 Säcken à 80 lb (je 0,60 ft³) oder 60 Säcken à 60 lb (je 0,45 ft³). Unter 1,5 Kubikyard lohnen sich Säcke; ab 2 Kubikyard ist der Fahrmischer meist wirtschaftlicher.',
    },
    {
      type: 'paragraph',
      text: 'Als US-Richtwert kostet Transportbeton etwa 140–185 US-$ pro Kubikyard (zuzüglich Mindermengenzuschlag unter 3–5 Kubikyard).',
    },
    {
      type: 'calculator-cta',
      view: 'concrete-slab-calculator',
      title: 'Kubikyard, Säcke & Kosten im 3D-Rechner prüfen',
      body: 'Geben Sie Länge, Breite, Dicke und Kubikpreis ein, um Volumen, Sackzahl und Materialkosten direkt zu berechnen.',
    },
    { type: 'heading', level: 2, id: 'common-slab-yardage-table', text: 'Referenztabelle für 4-Zoll-Betonplatten' },
    {
      type: 'table',
      headers: ['Maße (4 Zoll)', 'Fläche (sq ft)', 'Basisvolumen', 'Mit 10 % Reserve', '80-lb-Säcke (+10 %)'],
      rows: [
        ['10 × 10 ft', '100', '1,23 yd³', '1,36 yd³', '62 Säcke'],
        ['12 × 10 ft', '120', '1,48 yd³', '1,63 yd³', '74 Säcke'],
        ['20 × 10 ft', '200', '2,47 yd³', '2,72 yd³', '123 Säcke'],
        ['20 × 20 ft', '400', '4,94 yd³', '5,43 yd³', 'Fahrmischer'],
        ['24 × 20 ft', '480', '5,93 yd³', '6,52 yd³', 'Fahrmischer'],
      ],
    },
    { type: 'heading', level: 2, id: 'ordering-and-delivery-checklist', text: 'Beton bestellen: Lieferung, Mindestmengen und Betontag' },
    {
      type: 'paragraph',
      text: 'Bestellen Sie Transportbeton in Schritten von 0,25 oder 0,5 Kubikyard und runden Sie 2,72 yd³ auf 2,75 oder 3,0 yd³ auf. Fragen Sie vor der Bestellung nach Mindestmenge und Kurzladungszuschlag, der häufig unter 3 bis 5 Kubikyard anfällt.',
    },
    {
      type: 'list',
      items: [
        'Festigkeit bestätigen: 3000–3500 PSI für Terrassen und Gehwege, 4000 PSI für Einfahrten.',
        'Lieferzeitfenster und Reichweite der Rutsche (meist 3,5 bis 5 m) erfragen.',
        'Helfer, Schubkarren, Abziehbohle, Glättkelle und Wasserschlauch vor Ankunft bereitstellen.',
        'Dehnungsfugen alle 2,5 bis 3 m planen.',
      ],
    },
    {
      type: 'callout',
      tone: 'warning',
      title: 'Nie Wasser in den Mischer geben',
      body: 'Das erleichtert das Verteilen, senkt aber die Festigkeit. Bei Hitze schon bei der Bestellung Verzögerer anfordern.',
    },
    {
      type: 'paragraph',
      text: 'Beton beginnt nach 30 bis 45 Minuten zu erstarren; 2 bis 3 Kubikyard sind mit kleiner Mannschaft in etwa einer Stunde eingebaut und geglättet. Bei Hitze früh starten und die Platte 7 Tage feucht halten.',
    },
    { type: 'heading', level: 2, id: 'faq', text: 'Häufig gestellte Fragen' },
    {
      type: 'faq',
      items: [
        {
          question: 'Wie viel Fläche deckt 1 Kubikyard Beton bei 4 Zoll Dicke?',
          answer: 'Ein Kubikyard (27 ft³) reicht bei 4 Zoll Plattendicke für genau 81 Quadratfuß vor Verschnittzuschlag.',
        },
        {
          question: 'Wie viel Reserve sollte man einplanen?',
          answer: 'Planen Sie 10 % bei ebenem Unterbau ein und 12–15 % bei unebenem Schotterbett oder Randverstärkungen.',
        },
        {
          question: 'Wann ist Transportbeton besser als Sackware?',
          answer: 'Ab rund 1,5 bis 2 Kubikyard spart der Fahrmischer erhebliche Mischzeit und liefert gleichmäßige Festigkeit.',
        },
        {
          question: 'Wie viele Kubikyard passen in einen Betonmischer?',
          answer: 'Ein Standardmischer fasst etwa 10 Kubikyard. Kleinere Fahrzeuge transportieren 5 bis 7 Kubikyard für enge Zufahrten.',
        },
        {
          question: 'Wie lange dauert das Einbringen von 3 Kubikyard?',
          answer: 'Zwei bis drei Personen schaffen 3 Kubikyard in etwa 1 bis 2 Stunden einschließlich Verteilen und Abziehen.',
        },
      ],
    },
  ],
};

const yardsConcreteArticle: ArticleDefinition = {
  lang: 'en',
  translationGroup: 'yards-of-concrete',
  slug: 'how-to-calculate-yards-of-concrete',
  category: 'concrete',
  title: 'How to Calculate Yards of Concrete (Formula, Cost & Bag Chart)',
  description:
    'Learn how to calculate cubic yards of concrete with the ÷ 27 formula, convert yards to 60 lb and 80 lb bags, estimate slab cost, and check our chart.',
  excerpt:
    'Work out cubic yards for any slab, pad, or patio using the length × width × thickness ÷ 27 formula, with bag conversions, cost estimates, and a quick-lookup table.',
  publishedAt: '2026-12-16',
  readingTimeMinutes: 5,
  image: YARDS_CONCRETE_HERO_IMAGE,
  ogImage: YARDS_CONCRETE_HERO_IMAGE,
  featured: false,
  includeFaqSchema: true,
  relatedCalculatorViews: ['concrete-slab-calculator'],
  relatedArticleSlugs: ['how-much-concrete-do-i-need-for-a-10x10-slab', 'how-many-bags-of-concrete-for-a-fence-post', 'concrete-mix-ratio-calculator-guide'],
  localized: { es: yardsConcreteEs, pt: yardsConcretePt, fr: yardsConcreteFr, de: yardsConcreteDe },
  blocks: [
    { type: 'heading', level: 2, id: 'quick-formula', text: 'The quick formula for cubic yards of concrete' },
    {
      type: 'paragraph',
      text: 'Ready-mix concrete in the United States is sold by the cubic yard (27 cubic feet). Because slab thickness is measured in inches while length and width are measured in feet, convert thickness to feet first, multiply all three dimensions, and divide by 27:',
    },
    { type: 'formula', expression: 'Cubic Feet = Length (ft) × Width (ft) × (Thickness (in) ÷ 12)' },
    { type: 'formula', expression: 'Cubic Yards = Cubic Feet ÷ 27' },
    {
      type: 'callout',
      tone: 'note',
      title: 'Fast mental shortcut for 4-inch slabs and pads',
      body: 'A 4-inch slab is 0.333 feet thick. Divide your square footage by 81 to get base cubic yards immediately (for example, 200 sq ft ÷ 81 = 2.47 yd³). For a 6-inch driveway or garage slab, divide square footage by 54. Always add 10% for waste.',
    },
    { type: 'heading', level: 2, id: 'step-by-step-slab-yards', text: 'Step-by-step example: 20 × 10 ft concrete slab' },
    {
      type: 'list',
      ordered: true,
      items: [
        'Measure length and width in feet: 20 ft × 10 ft = 200 sq ft.',
        'Convert 4-inch thickness to feet: 4 ÷ 12 = 0.3333 ft.',
        'Multiply to get cubic feet: 200 × 0.3333 = 66.67 ft³.',
        'Divide by 27 to get cubic yards: 66.67 ÷ 27 = 2.47 yd³.',
        'Add a 10% waste and subgrade allowance: 2.47 × 1.10 = 2.72 yd³ (order 2.75 to 3 yards).',
      ],
    },
    { type: 'heading', level: 2, id: 'yards-to-bags-and-cost', text: 'Converting cubic yards to bags and estimating cost' },
    {
      type: 'paragraph',
      text: 'One cubic yard equals roughly 45 bags of 80 lb concrete (each yielding 0.60 ft³) or 60 bags of 60 lb concrete (0.45 ft³ per bag). If your project is under 1.5 cubic yards—such as a small 10×10 patio pad or walkway—premixed bags are practical. Above 2 cubic yards, ordering a ready-mix truck avoids mixing fatigue and cold joints.',
    },
    {
      type: 'paragraph',
      text: 'For concrete slab cost planning in the US, ready-mix typically runs $140 to $185 per cubic yard, plus short-load fees if you order under 3 to 5 yards. Bagged 80 lb concrete costs roughly $6 to $7 per bag ($270 to $315 per cubic yard equivalent).',
    },
    {
      type: 'calculator-cta',
      view: 'concrete-slab-calculator',
      title: 'Calculate cubic yards, bags & slab cost in 3D',
      body: 'Enter length, width, thickness, and your supplier price per yard to compute cubic yards, 60 lb and 80 lb bag counts, and estimated material cost.',
    },
    { type: 'heading', level: 2, id: 'common-slab-yardage-table', text: 'Yardage & bag chart for 4-inch concrete slabs' },
    {
      type: 'table',
      headers: ['Slab size (4 in thick)', 'Area (sq ft)', 'Base cubic yards', 'With 10% waste', '80 lb bags (+10%)'],
      rows: [
        ['10 × 10 ft', '100', '1.23 yd³', '1.36 yd³', '62 bags'],
        ['12 × 10 ft', '120', '1.48 yd³', '1.63 yd³', '74 bags'],
        ['20 × 10 ft', '200', '2.47 yd³', '2.72 yd³', '123 bags'],
        ['20 × 20 ft', '400', '4.94 yd³', '5.43 yd³', 'Ready-mix truck'],
        ['24 × 20 ft', '480', '5.93 yd³', '6.52 yd³', 'Ready-mix truck'],
      ],
    },
    { type: 'heading', level: 2, id: 'ordering-and-delivery-checklist', text: 'Ordering concrete: delivery, short loads & pour day' },
    {
      type: 'paragraph',
      text: 'Once you know the cubic yards, the next step is to order the concrete correctly. Suppliers sell ready-mix in 0.25 or 0.5 yard increments, so round 2.72 yd³ up to 2.75 or 3.0 yd³ rather than 2.7. Ask about the minimum load size and short-load fee before you confirm; many plants charge an extra $50 to $150 when the order is under 3 to 5 cubic yards.',
    },
    {
      type: 'list',
      items: [
        'Confirm the mix: 3,000 to 3,500 PSI for patios and walkways, 4,000 PSI for driveways and vehicle pads.',
        'Ask for the delivery window and how far the truck chute can reach (usually 12 to 16 feet).',
        'Have two or three helpers, wheelbarrows, a bull float, a straightedge, and a curing hose ready before the truck arrives.',
        'Plan expansion joints every 8 to 10 feet and control joints no more than 2 to 3 times the slab thickness apart.',
        'Keep the subgrade damp before the pour so dry soil does not pull water out of the concrete.',
      ],
    },
    {
      type: 'callout',
      tone: 'warning',
      title: 'Never add water to the truck',
      body: 'Adding water on site makes the mix easier to spread but lowers strength. If the pour is running late on a hot day, ask the plant for a retarder when ordering.',
    },
    {
      type: 'paragraph',
      text: 'Concrete starts to stiffen about 30 to 45 minutes after mixing, so a 2 to 3 yard pour should be placed, leveled, and edged in about one hour with a small crew. In hot weather, start early in the morning and mist the slab with curing compound or plastic sheeting for the first 24 hours, then keep it damp for 7 days for full strength.',
    },
    { type: 'heading', level: 2, id: 'faq', text: 'Frequently asked questions' },
    {
      type: 'faq',
      items: [
        {
          question: 'How many square feet does 1 yard of concrete cover at 4 inches thick?',
          answer: 'One cubic yard (27 cubic feet) covers exactly 81 square feet at 4 inches thick before adding a waste allowance.',
        },
        {
          question: 'How much extra concrete should I order for waste?',
          answer: 'Add 10% for standard slabs on a compacted gravel base, and 12% to 15% if the subgrade is uneven or you have thickened edges.',
        },
        {
          question: 'How many 60 lb or 80 lb bags are in a yard of concrete?',
          answer: 'One cubic yard requires 45 bags of 80 lb concrete (0.60 ft³ each) or 60 bags of 60 lb concrete (0.45 ft³ each).',
        },
        {
          question: 'How many cubic yards does a concrete truck hold?',
          answer: 'A standard ready-mix truck carries about 10 cubic yards. Smaller trucks carry 5 to 7 cubic yards for tight driveways, and loads under 3 to 5 yards often carry a short-load fee.',
        },
        {
          question: 'How long does it take to pour 3 yards of concrete?',
          answer: 'A crew of two or three people usually places and finishes 3 cubic yards in about 1 to 2 hours, including spreading, screeding, and edging.',
        },
      ],
    },
  ],
};

const fencePostEs: ArticleTranslation = {
  imageAlt: 'Corte de poste de cerca 4x4 en concreto dentro de hoyo de 10 por 30 pulgadas sobre base de grava',
  ogImageAlt: 'Corte de poste de cerca 4x4 en concreto dentro de hoyo de 10 por 30 pulgadas sobre base de grava',
  title: '¿Cuántos sacos de concreto necesito para un poste de cerca?',
  description:
    'Un poste 4×4 en un hoyo de 10 × 30 pulgadas necesita 2 sacos de 80 lb (o 3 de 60 lb). Fórmula cilíndrica, tabla por diámetro y consejos de drenaje.',
  excerpt:
    'Calcula exactamente cuántos sacos de 60 o 80 lb lleva cada poste de cerca según el diámetro del hoyo, profundidad y tamaño del poste.',
  readingTimeMinutes: 5,
  blocks: [
    { type: 'heading', level: 2, id: 'quick-answer', text: 'Respuesta rápida por tamaño de poste' },
    {
      type: 'paragraph',
      text: 'Para un poste estándar de 4×4 pulgadas en un hoyo típico de 10 pulgadas de diámetro y 30 pulgadas de concreto (más 4–6 in de grava en el fondo), necesitas 2 sacos de concreto de 80 lb o 3 sacos de 60 lb por poste.',
    },
    {
      type: 'callout',
      tone: 'note',
      title: 'Regla práctica para cercas en EE. UU.',
      body: 'El diámetro del hoyo debe ser 3 veces el ancho del poste (10–12 in para postes 4×4) y la profundidad entre 1/3 y 1/2 de la altura sobre el suelo, llegando siempre por debajo de la línea de heladas.',
    },
    { type: 'heading', level: 2, id: 'post-hole-formula', text: 'Fórmula del volumen del hoyo descontando el poste' },
    {
      type: 'paragraph',
      text: 'Calcula el volumen del cilindro del hoyo y resta el volumen que ocupa el poste enterrado:',
    },
    { type: 'formula', expression: 'Volumen del hoyo (ft³) = π × (Radio (in)²) × Profundidad (in) ÷ 1728' },
    { type: 'formula', expression: 'Concreto neto (ft³) = Volumen del hoyo − Volumen del poste' },
    {
      type: 'paragraph',
      text: 'En un hoyo de 10 in de diámetro (radio 5 in) y 30 in de concreto: π × 25 × 30 ÷ 1728 = 1,36 ft³. Restando un poste 4×4 real (3,5 × 3,5 × 30 ÷ 1728 = 0,21 ft³), quedan 1,15 ft³. Dividido entre 0,60 ft³ por saco de 80 lb da 1,92 → 2 sacos de 80 lb.',
    },
    {
      type: 'calculator-cta',
      view: 'concrete-slab-calculator',
      title: '¿Vas a vaciar también una base o banqueta? Usa la calculadora 3D',
      body: 'Calcula volumen exacto y sacos de 60/80 lb para losas, zapatas y aceras.',
    },
    { type: 'heading', level: 2, id: 'bags-by-post-and-hole-table', text: 'Tabla de sacos por diámetro y profundidad del hoyo' },
    {
      type: 'table',
      headers: ['Poste', 'Diámetro del hoyo', 'Profundidad de concreto', 'Concreto neto', 'Sacos 80 lb', 'Sacos 60 lb'],
      rows: [
        ['4×4', '8 in', '24 in', '0,53 ft³', '1 saco', '2 sacos'],
        ['4×4', '10 in', '30 in', '1,15 ft³', '2 sacos', '3 sacos'],
        ['4×4', '12 in', '36 in', '2,10 ft³', '4 sacos', '5 sacos'],
        ['6×6', '12 in', '36 in', '1,73 ft³', '3 sacos', '4 sacos'],
      ],
    },
    { type: 'heading', level: 2, id: 'installation-tips', text: 'Consejos clave para que los postes no se pudran ni se inclinen' },
    {
      type: 'list',
      items: [
        'Coloca de 4 a 6 pulgadas de grava triturada en el fondo del hoyo para drenar el agua bajo la madera.',
        'Da forma de pendiente ligera en la parte superior del concreto para alejar el agua de lluvia del poste.',
        'En postes de esquina o portón, usa hoyos de 12 pulgadas de diámetro y mayor profundidad.',
      ],
    },
    { type: 'heading', level: 2, id: 'hole-layout-and-mixing', text: 'Trazar los postes, mezclar concreto y calcular los sacos totales' },
    {
      type: 'paragraph',
      text: 'Separa los postes de 6 a 8 pies entre ejes en la mayoría de cercas de madera y coloca los postes de portón más juntos, con hoyos más profundos. Tiende una cuerda tensa para que todos los postes queden alineados y llama al 811 antes de cavar para marcar servicios subterráneos. En terrenos inclinados, baja la cuerda en tramos nivelados en lugar de seguir la pendiente.',
    },
    {
      type: 'list',
      items: [
        'Mezcla cada tanda con el agua indicada en el saco, no a ojo; el exceso de agua debilita el collarín.',
        'Con mezclas de fraguado rápido, vierte la mezcla seca alrededor del poste, agrega agua y golpéala con una varilla.',
        'Con concreto estándar, mezcla en carretilla o tina y vierte por capas, pinchando cada capa para sacar el aire.',
        'Verifica la plomada con nivel en dos caras y arriostra el poste con estacas hasta que fragüe.',
        'Deja el concreto ligeramente sobre el nivel del suelo con pendiente hacia afuera para escurrir el agua.',
        'Espera al menos 24 horas antes de colgar paneles y 48 horas antes de tensar un portón pesado.',
      ],
    },
    {
      type: 'callout',
      tone: 'note',
      title: 'Rendimiento por saco para todo el trabajo',
      body: 'Un saco de 80 lb rinde 0,60 ft³, uno de 60 lb 0,45 ft³, uno de 50 lb 0,375 ft³ y uno de 40 lb 0,30 ft³. Multiplica los sacos por poste por el número de postes y compra un saco extra por cada 5 a 10 postes.',
    },
    {
      type: 'paragraph',
      text: 'Para estimar toda la cerca, cuenta por separado postes intermedios, de esquina y de portón. Por ejemplo, 12 postes intermedios con 2 sacos de 80 lb cada uno necesitan 24 sacos; agrega uno extra y llegas a 25 sacos. Compra todos los sacos del mismo lote cuando puedas y guárdalos bajo una lona seca, separados del suelo.',
    },
    { type: 'heading', level: 2, id: 'faq', text: 'Preguntas frecuentes' },
    {
      type: 'faq',
      items: [
        {
          question: '¿Cuántos sacos de 50 lb necesito para un poste de cerca?',
          answer: 'Cada saco de 50 lb rinde alrededor de 0,375 ft³, por lo que un hoyo típico de 10 × 30 in (1,15 ft³) necesita 3 a 4 sacos de 50 lb.',
        },
        {
          question: '¿Conviene usar mezcla de fraguado rápido o estándar?',
          answer: 'El concreto de fraguado rápido (como Quikrete rojo) ahorra tiempo porque no requiere mezclar antes en carretilla para postes ligeros; para portones pesados es mejor mezclar concreto estándar en húmedo.',
        },
        {
          question: '¿Cuántos sacos de concreto necesito para 10 postes de cerca?',
          answer: 'Diez postes estándar de 4×4 en hoyos de 10×30 pulgadas necesitan 20 sacos de 80 lb (2 por poste) o 30 sacos de 60 lb. Compra 21 o 22 sacos de 80 lb para cubrir desperdicios.',
        },
        {
          question: '¿Qué tan profundo debe ir un poste de cerca en concreto?',
          answer: 'Entierra de un tercio a la mitad de la altura del poste y siempre por debajo de la línea de congelación local. Una cerca de 6 pies suele pedir de 30 a 36 pulgadas de concreto, con 24 pulgadas como mínimo práctico en zonas sin heladas.',
        },
      ],
    },
  ],
};

const fencePostPt: ArticleTranslation = {
  imageAlt: 'Corte de mourão 4x4 concretado em buraco de 10 por 30 polegadas sobre base de brita',
  ogImageAlt: 'Corte de mourão 4x4 concretado em buraco de 10 por 30 polegadas sobre base de brita',
  title: 'Quantos sacos de concreto preciso para um poste de cerca?',
  description:
    'Um poste 4×4 em buraco de 10 × 30 pol usa 2 sacos de 80 lb (ou 3 de 60 lb). Fórmula do cilindro, tabela por profundidade e dicas de drenagem.',
  excerpt:
    'Calcule exatamente quantos sacos de concreto usar por mourão ou poste conforme o diâmetro do buraco, profundidade e seção da madeira.',
  readingTimeMinutes: 5,
  blocks: [
    { type: 'heading', level: 2, id: 'quick-answer', text: 'Resposta rápida por tamanho de poste' },
    {
      type: 'paragraph',
      text: 'Para um poste padrão 4×4 em um buraco de 10 polegadas de diâmetro com 30 polegadas de concreto (sobre 4–6 pol de brita drenante), são necessários 2 sacos de 80 lb ou 3 sacos de 60 lb por poste.',
    },
    {
      type: 'callout',
      tone: 'note',
      title: 'Regra prática de instalação',
      body: 'O diâmetro do buraco deve ter 3 vezes a largura do poste (10–12 pol para 4×4) e profundidade entre 1/3 e 1/2 da altura visível, abaixo da linha de geada.',
    },
    { type: 'heading', level: 2, id: 'post-hole-formula', text: 'Fórmula do volume descontando o poste' },
    {
      type: 'paragraph',
      text: 'Calcule o cilindro do buraco e subtraia o volume ocupado pelo poste:',
    },
    { type: 'formula', expression: 'Volume do buraco (ft³) = π × (Raio (in)²) × Profundidade (in) ÷ 1728' },
    { type: 'formula', expression: 'Concreto líquido (ft³) = Volume do buraco − Volume do poste' },
    {
      type: 'paragraph',
      text: 'Para diâmetro de 10 pol (raio 5 pol) e 30 pol de altura: π × 25 × 30 ÷ 1728 = 1,36 ft³. Subtraindo o poste 4×4 real (0,21 ft³), restam 1,15 ft³ — ou 2 sacos de 80 lb (0,60 ft³ cada).',
    },
    {
      type: 'calculator-cta',
      view: 'concrete-slab-calculator',
      title: 'Precisa calcular também uma laje ou calçada? Use a calculadora 3D',
      body: 'Veja o volume exato e sacos de 60/80 lb com visualização 3D.',
    },
    { type: 'heading', level: 2, id: 'bags-by-post-and-hole-table', text: 'Tabela de sacos por diâmetro e profundidade' },
    {
      type: 'table',
      headers: ['Poste', 'Diâmetro', 'Profundidade', 'Concreto líquido', 'Sacos 80 lb', 'Sacos 60 lb'],
      rows: [
        ['4×4', '8 in', '24 in', '0,53 ft³', '1 saco', '2 sacos'],
        ['4×4', '10 in', '30 in', '1,15 ft³', '2 sacos', '3 sacos'],
        ['4×4', '12 in', '36 in', '2,10 ft³', '4 sacos', '5 sacos'],
        ['6×6', '12 in', '36 in', '1,73 ft³', '3 sacos', '4 sacos'],
      ],
    },
    { type: 'heading', level: 2, id: 'installation-tips', text: 'Dicas para evitar apodrecimento e inclinação' },
    {
      type: 'list',
      items: [
        'Coloque 10–15 cm (4–6 pol) de brita no fundo para drenar a umidade.',
        'Faça um pequeno caimento no topo do concreto para afastar a água da madeira.',
        'Em postes de canto e portão, adote diâmetro mínimo de 12 pol.',
      ],
    },
    { type: 'heading', level: 2, id: 'hole-layout-and-mixing', text: 'Marcar postes, misturar concreto e estimar sacos' },
    {
      type: 'paragraph',
      text: 'Espaçe os postes de 1,8 a 2,4 m entre eixos em cercas de madeira e deixe postes de portão mais próximos, com buracos mais fundos. Use uma linha esticada para alinhar todos os postes e ligue para marcar serviços subterrâneos antes de cavar. Em terreno inclinado, desça a linha em trechos nivelados.',
    },
    {
      type: 'list',
      items: [
        'Misture com a água indicada no saco; excesso de água enfraquece o concreto.',
        'Em misturas de pega rápida, despeje o pó seco ao redor do poste, adicione água e socade com uma varinha.',
        'No concreto comum, misture em carrinho e despeje em camadas, removendo o ar.',
        'Confira o prumo em duas faces e escore o poste com estacas até endurecer.',
        'Deixe o concreto um pouco acima do solo, inclinado para fora.',
        'Espere 24 horas para fixar painéis e 48 horas para tensionar portões pesados.',
      ],
    },
    {
      type: 'callout',
      tone: 'note',
      title: 'Rendimento por saco',
      body: 'Saco de 80 lb rende 0,60 ft³; 60 lb, 0,45 ft³; 50 lb, 0,375 ft³; 40 lb, 0,30 ft³. Multiplique pelos postes e compre um saco extra a cada 5 a 10 postes.',
    },
    {
      type: 'paragraph',
      text: 'Conte separadamente postes intermediários, de canto e de portão. Doze postes intermediários com 2 sacos de 80 lb cada exigem 24 sacos; com uma reserva, compre 25. Guarde os sacos secos e fora do chão.',
    },
    { type: 'heading', level: 2, id: 'faq', text: 'Perguntas frequentes' },
    {
      type: 'faq',
      items: [
        {
          question: 'Quantos sacos de 50 lb vão em um poste?',
          answer: 'Um saco de 50 lb rende cerca de 0,375 ft³, portanto um buraco de 10 × 30 pol (1,15 ft³) leva de 3 a 4 sacos de 50 lb.',
        },
        {
          question: 'Posso usar concreto de pega rápida?',
          answer: 'Sim para postes comuns de cerca; para portões pesados recomenda-se mistura convencional bem homogeneizada.',
        },
        {
          question: 'Quantos sacos de concreto para 10 postes de cerca?',
          answer: 'Dez postes 4×4 em buracos de 10×30 polegadas pedem 20 sacos de 80 lb (2 por poste) ou 30 sacos de 60 lb. Compre 21 a 22 sacos de 80 lb.',
        },
        {
          question: 'Qual a profundidade do poste no concreto?',
          answer: 'Enterre de um terço à metade da altura do poste e sempre abaixo da linha de congelamento. Uma cerca de 1,8 m costuma exigir 75 a 90 cm de concreto.',
        },
      ],
    },
  ],
};

const fencePostFr: ArticleTranslation = {
  imageAlt: 'Coupe d’un poteau 4x4 scellé dans le béton sur lit de gravier dans un trou de 10 sur 30 pouces',
  ogImageAlt: 'Coupe d’un poteau 4x4 scellé dans le béton sur lit de gravier dans un trou de 10 sur 30 pouces',
  title: 'Combien de sacs de béton faut-il pour un poteau de clôture ?',
  description:
    'Un poteau 4×4 dans un trou de 10 × 30 po demande 2 sacs de 80 lb (ou 3 de 60 lb). Formule cylindrique, tableau par diamètre et conseils de drainage.',
  excerpt:
    'Calculez le nombre exact de sacs de béton de 60 ou 80 lb par poteau selon le diamètre du trou, la profondeur et la taille du poteau.',
  readingTimeMinutes: 5,
  blocks: [
    { type: 'heading', level: 2, id: 'quick-answer', text: 'Réponse rapide selon la taille du poteau' },
    {
      type: 'paragraph',
      text: 'Pour un poteau standard 4×4 dans un trou de 10 pouces de diamètre et 30 pouces de béton (sur 4–6 po de gravier drainant), prévoyez 2 sacs de 80 lb ou 3 sacs de 60 lb par poteau.',
    },
    {
      type: 'callout',
      tone: 'note',
      title: 'Règle de dimensionnement',
      body: 'Le diamètre du trou doit mesurer environ 3 fois la largeur du poteau (10–12 po pour du 4×4) avec une profondeur égale à 1/3–1/2 de la hauteur hors sol, sous la ligne de gel.',
    },
    { type: 'heading', level: 2, id: 'post-hole-formula', text: 'Formule du volume du trou moins le poteau' },
    {
      type: 'paragraph',
      text: 'Calculez le volume du cylindre puis soustrayez le volume déplacé par le poteau enterré :',
    },
    { type: 'formula', expression: 'Volume du trou (pi³) = π × (Rayon (po)²) × Profondeur (po) ÷ 1728' },
    { type: 'formula', expression: 'Béton net (pi³) = Volume du trou − Volume du poteau' },
    {
      type: 'paragraph',
      text: 'Pour un trou de 10 po (rayon 5 po) sur 30 po de hauteur : π × 25 × 30 ÷ 1728 = 1,36 pi³. Moins un poteau 4×4 réel (0,21 pi³), il faut 1,15 pi³ de béton, soit 2 sacs de 80 lb (0,60 pi³ chacun).',
    },
    {
      type: 'calculator-cta',
      view: 'concrete-slab-calculator',
      title: 'Besoin d’estimer une dalle ou allée ? Utilisez l’outil 3D',
      body: 'Calculez le volume exact et les sacs de 60/80 lb avec aperçu 3D.',
    },
    { type: 'heading', level: 2, id: 'bags-by-post-and-hole-table', text: 'Tableau des sacs par diamètre et profondeur' },
    {
      type: 'table',
      headers: ['Poteau', 'Diamètre', 'Profondeur', 'Béton net', 'Sacs 80 lb', 'Sacs 60 lb'],
      rows: [
        ['4×4', '8 po', '24 po', '0,53 pi³', '1 sac', '2 sacs'],
        ['4×4', '10 po', '30 po', '1,15 pi³', '2 sacs', '3 sacs'],
        ['4×4', '12 po', '36 po', '2,10 pi³', '4 sacs', '5 sacs'],
        ['6×6', '12 po', '36 po', '1,73 pi³', '3 sacs', '4 sacs'],
      ],
    },
    { type: 'heading', level: 2, id: 'installation-tips', text: 'Conseils pour éviter le pourrissement et le basculement' },
    {
      type: 'list',
      items: [
        'Déposez 10 à 15 cm (4–6 po) de gravier au fond du trou pour assurer le drainage.',
        'Formez un léger dôme en surface afin d’éloigner l’eau de pluie du bois.',
        'Pour les poteaux d’angle et de portail, passez à un trou de 12 pouces.',
      ],
    },
    { type: 'heading', level: 2, id: 'hole-layout-and-mixing', text: 'Tracer les poteaux, gâcher le béton et estimer le total de sacs' },
    {
      type: 'paragraph',
      text: 'Espacez les poteaux de 6 à 8 pieds d’axe pour une clôture en bois et rapprochez les poteaux de portail avec des trous plus profonds. Tendez une corde pour aligner les poteaux et faites repérer les réseaux avant de creuser. En pente, descendez la corde par paliers horizontaux.',
    },
    {
      type: 'list',
      items: [
        'Gâchez avec la quantité d’eau indiquée sur le sac, jamais à l’œil.',
        'Béton à prise rapide : versez le mélange sec autour du poteau, ajoutez l’eau et piquez avec une tige.',
        'Béton classique : mélangez dans une brouette et coulez par couches en piquant pour chasser l’air.',
        'Vérifiez l’aplomb sur deux faces et étayez le poteau jusqu’à la prise.',
        'Formez un léger dôme incliné vers l’extérieur pour évacuer l’eau.',
        'Attendez 24 heures avant de poser les panneaux et 48 heures avant de tendre un portail lourd.',
      ],
    },
    {
      type: 'callout',
      tone: 'note',
      title: 'Rendement par sac',
      body: 'Un sac de 80 lb donne 0,60 pi³, 60 lb 0,45 pi³, 50 lb 0,375 pi³ et 40 lb 0,30 pi³. Multipliez par le nombre de poteaux et ajoutez un sac pour 5 à 10 poteaux.',
    },
    {
      type: 'paragraph',
      text: 'Comptez séparément poteaux courants, d’angle et de portail. Douze poteaux courants à 2 sacs de 80 lb demandent 24 sacs ; avec une réserve, prévoyez 25 sacs. Stockez-les au sec, surélevés.',
    },
    { type: 'heading', level: 2, id: 'faq', text: 'Foire aux questions' },
    {
      type: 'faq',
      items: [
        {
          question: 'Combien de sacs de 50 lb faut-il par poteau ?',
          answer: 'Un sac de 50 lb produit environ 0,375 pi³, donc un trou de 10 × 30 po (1,15 pi³) demande 3 à 4 sacs de 50 lb.',
        },
        {
          question: 'Béton à prise rapide ou béton standard ?',
          answer: 'Le béton à prise rapide est pratique pour des poteaux courants ; pour un portail lourd, privilégiez un béton standard malaxé.',
        },
        {
          question: 'Combien de sacs de béton pour 10 poteaux de clôture ?',
          answer: 'Dix poteaux 4×4 dans des trous de 10×30 pouces demandent 20 sacs de 80 lb (2 par poteau) ou 30 sacs de 60 lb. Prévoyez 21 à 22 sacs de 80 lb.',
        },
        {
          question: 'Quelle profondeur pour un poteau dans le béton ?',
          answer: 'Enterrez un tiers à la moitié de la hauteur et toujours sous la ligne de gel locale. Une clôture de 6 pieds demande souvent 30 à 36 pouces de béton.',
        },
      ],
    },
  ],
};

const fencePostDe: ArticleTranslation = {
  imageAlt: 'Querschnitt eines 4x4-Zaunpfostens im Betonfundament mit Drainageschotter im 10x30-Zoll-Loch',
  ogImageAlt: 'Querschnitt eines 4x4-Zaunpfostens im Betonfundament mit Drainageschotter im 10x30-Zoll-Loch',
  title: 'Wie viele Säcke Beton braucht man für einen Zaunpfosten?',
  description:
    'Ein 4×4-Pfosten im 10 × 30 Zoll Loch braucht 2 Säcke à 80 lb (oder 3 à 60 lb). Zylinderformel, Tabelle nach Tiefe und Drainage-Tipps.',
  excerpt:
    'Berechnen Sie die genaue Sackzahl (60 oder 80 lb) pro Zaunpfosten anhand von Lochdurchmesser, Tiefe und Pfostenstärke.',
  readingTimeMinutes: 5,
  blocks: [
    { type: 'heading', level: 2, id: 'quick-answer', text: 'Kurzantwort nach Pfostengröße' },
    {
      type: 'paragraph',
      text: 'Für einen Standard-4×4-Holzpfosten in einem 10-Zoll-Loch mit 30 Zoll Betontiefe (über 4–6 Zoll Drainageschotter) benötigen Sie 2 Säcke à 80 lb oder 3 Säcke à 60 lb pro Pfosten.',
    },
    {
      type: 'callout',
      tone: 'note',
      title: 'Faustregel für Zaunfundamente',
      body: 'Der Lochdurchmesser sollte etwa das Dreifache der Pfostenbreite betragen (10–12 Zoll bei 4×4), die Tiefe 1/3 bis 1/2 der sichtbaren Zaunhöhe bis unter die Frostgrenze.',
    },
    { type: 'heading', level: 2, id: 'post-hole-formula', text: 'Formel für Lochvolumen abzüglich Pfosten' },
    {
      type: 'paragraph',
      text: 'Berechnen Sie das Zylindervolumen des Lochs und ziehen Sie den eingegrabenen Pfosten ab:',
    },
    { type: 'formula', expression: 'Lochvolumen (ft³) = π × (Radius (in)²) × Tiefe (in) ÷ 1728' },
    { type: 'formula', expression: 'Netto-Beton (ft³) = Lochvolumen − Pfostenvolumen' },
    {
      type: 'paragraph',
      text: 'Bei 10 Zoll Durchmesser (Radius 5 in) und 30 Zoll Betontiefe: π × 25 × 30 ÷ 1728 = 1,36 ft³. Abzüglich des 4×4-Pfostens (0,21 ft³) bleiben 1,15 ft³ — das entspricht 2 Säcken à 80 lb (je 0,60 ft³).',
    },
    {
      type: 'calculator-cta',
      view: 'concrete-slab-calculator',
      title: 'Auch eine Platte oder einen Weg berechnen? 3D-Rechner öffnen',
      body: 'Ermitteln Sie Volumen und 60-/80-lb-Säcke direkt in der 3D-Ansicht.',
    },
    { type: 'heading', level: 2, id: 'bags-by-post-and-hole-table', text: 'Sacktabelle nach Lochdurchmesser und Tiefe' },
    {
      type: 'table',
      headers: ['Pfosten', 'Durchmesser', 'Tiefe', 'Netto-Beton', '80-lb-Säcke', '60-lb-Säcke'],
      rows: [
        ['4×4', '8 in', '24 in', '0,53 ft³', '1 Sack', '2 Säcke'],
        ['4×4', '10 in', '30 in', '1,15 ft³', '2 Säcke', '3 Säcke'],
        ['4×4', '12 in', '36 in', '2,10 ft³', '4 Säcke', '5 Säcke'],
        ['6×6', '12 in', '36 in', '1,73 ft³', '3 Säcke', '4 Säcke'],
      ],
    },
    { type: 'heading', level: 2, id: 'installation-tips', text: 'Tipps gegen Fäulnis und Frosthebung' },
    {
      type: 'list',
      items: [
        '10–15 cm (4–6 Zoll) Schotter unter das Pfostenende füllen, damit Wasser abfließt.',
        'Die Betonoberfläche leicht kegelförmig vom Holz weg abziehen.',
        'Für Eck- und Torpfosten mindestens 12 Zoll Durchmesser einplanen.',
      ],
    },
    { type: 'heading', level: 2, id: 'hole-layout-and-mixing', text: 'Pfosten setzen, Beton mischen und Gesamtsäcke schätzen' },
    {
      type: 'paragraph',
      text: 'Setzen Sie Pfosten bei Holzlattenzäunen im Abstand von 1,8 bis 2,4 m und Torpfosten enger mit tieferen Löchern. Spannen Sie eine Schnur zur Ausrichtung und lassen Sie vor dem Graben Versorgungsleitungen markieren. An Hängen die Schnur in waagerechten Abschnitten führen.',
    },
    {
      type: 'list',
      items: [
        'Wasser genau nach Säckenangabe zugeben, nie nach Gefühl.',
        'Schnellbeton trocken um den Pfosten füllen, Wasser zugeben und mit einem Stock verdichten.',
        'Normalbeton in der Schubkarre mischen und lagenweise einfüllen, dabei Luft mit einem Stock entfernen.',
        'Lot mit der Wasserwaage an zwei Seiten prüfen und den Pfosten bis zum Erhärten abstützen.',
        'Oberfläche leicht über Gelände anhäufen und vom Pfosten weglaufen lassen.',
        '24 Stunden vor dem Montieren der Felder warten, 48 Stunden vor schweren Toren.',
      ],
    },
    {
      type: 'callout',
      tone: 'note',
      title: 'Ergiebigkeit pro Sack',
      body: '80 lb ergeben 0,60 ft³, 60 lb 0,45 ft³, 50 lb 0,375 ft³ und 40 lb 0,30 ft³. Mit der Pfostenzahl multiplizieren und einen Extrasack je 5 bis 10 Pfosten einplanen.',
    },
    {
      type: 'paragraph',
      text: 'Zählen Sie Mittel-, Eck- und Torpfosten getrennt. Zwölf Mittelpfosten mit je 2 Säcken à 80 lb brauchen 24 Säcke; mit Reserve 25. Säcke trocken und auf Paletten lagern.',
    },
    { type: 'heading', level: 2, id: 'faq', text: 'Häufig gestellte Fragen' },
    {
      type: 'faq',
      items: [
        {
          question: 'Wie viele 50-lb-Säcke braucht man pro Pfosten?',
          answer: 'Ein 50-lb-Sack ergibt etwa 0,375 ft³, daher benötigt ein 10 × 30 Zoll Loch (1,15 ft³) etwa 3 bis 4 Säcke à 50 lb.',
        },
        {
          question: 'Schnellbeton oder normalen Beton verwenden?',
          answer: 'Schnellbeton spart Zeit bei Standardpfosten; für schwere Tore ist feucht angemischter Standardbeton stabiler.',
        },
        {
          question: 'Wie viele Säcke Beton für 10 Zaunpfosten?',
          answer: 'Zehn 4×4-Pfosten in 10×30-Zoll-Löchern brauchen 20 Säcke à 80 lb (2 pro Pfosten) oder 30 Säcke à 60 lb. Planen Sie 21 bis 22 Säcke à 80 lb ein.',
        },
        {
          question: 'Wie tief muss ein Zaunpfosten im Beton stehen?',
          answer: 'Ein Drittel bis die Hälfte der Pfostenhöhe einbetten und immer unter die lokale Frostgrenze gehen. Ein 6-Fuß-Zaun braucht meist 30 bis 36 Zoll Beton.',
        },
      ],
    },
  ],
};

const fencePostConcreteArticle: ArticleDefinition = {
  lang: 'en',
  translationGroup: 'fence-post-concrete-bags',
  slug: 'how-many-bags-of-concrete-for-a-fence-post',
  category: 'concrete',
  title: 'How Many Bags of Concrete Do I Need for a Fence Post?',
  description:
    'A standard 4×4 fence post in a 10×30-inch hole needs 2 bags of 80 lb concrete (or 3 bags of 60 lb). Includes cylinder formula, depth chart, and drainage tips.',
  excerpt:
    'Find the exact number of 60 lb or 80 lb concrete bags per fence post using post-hole diameter, depth, wood displacement, and a quick-reference table.',
  publishedAt: '2026-12-16',
  readingTimeMinutes: 5,
  image: FENCE_POST_HERO_IMAGE,
  ogImage: FENCE_POST_HERO_IMAGE,
  featured: false,
  includeFaqSchema: true,
  relatedCalculatorViews: ['concrete-slab-calculator'],
  relatedArticleSlugs: ['how-to-calculate-yards-of-concrete', 'concrete-mix-ratio-calculator-guide'],
  localized: { es: fencePostEs, pt: fencePostPt, fr: fencePostFr, de: fencePostDe },
  blocks: [
    { type: 'heading', level: 2, id: 'quick-answer', text: 'Quick answer by fence post size' },
    {
      type: 'paragraph',
      text: 'For a standard 4×4 wood fence post set in a 10-inch diameter hole with 30 inches of concrete (above a 4–6 inch gravel drainage bed), you need 2 bags of 80 lb concrete or 3 bags of 60 lb concrete per post.',
    },
    {
      type: 'callout',
      tone: 'note',
      title: 'US fence post sizing rule of thumb',
      body: 'Dig the post hole diameter roughly 3 times the post width (10–12 inches for a 4×4 post), and bury 1/3 to 1/2 of the post’s above-ground height—always extending below your local frost line.',
    },
    { type: 'heading', level: 2, id: 'post-hole-formula', text: 'Post-hole concrete formula (minus post displacement)' },
    {
      type: 'paragraph',
      text: 'To avoid buying too much concrete, compute the cylindrical hole volume and subtract the buried volume of the post itself:',
    },
    { type: 'formula', expression: 'Hole Volume (ft³) = π × (Radius (in)²) × Concrete Depth (in) ÷ 1728' },
    { type: 'formula', expression: 'Net Concrete (ft³) = Hole Volume − Post Volume' },
    {
      type: 'paragraph',
      text: 'For a 10-inch hole (5-inch radius) filled 30 inches deep: π × 25 × 30 ÷ 1728 = 1.36 ft³. A nominal 4×4 post measures 3.5 × 3.5 inches, displacing 3.5 × 3.5 × 30 ÷ 1728 = 0.21 ft³. Net concrete = 1.36 − 0.21 = 1.15 ft³. Divided by 0.60 ft³ per 80 lb bag equals 1.92 → 2 bags of 80 lb concrete (or 1.15 ÷ 0.45 = 2.56 → 3 bags of 60 lb).',
    },
    {
      type: 'calculator-cta',
      view: 'concrete-slab-calculator',
      title: 'Pouring a fence footing or patio pad too? Check our 3D Calculator',
      body: 'Compute cubic yards and 60 lb / 80 lb bag counts for any concrete pad, curb, or walkway.',
    },
    { type: 'heading', level: 2, id: 'bags-by-post-and-hole-table', text: 'Bags per fence post by hole size & depth' },
    {
      type: 'table',
      headers: ['Post size', 'Hole diameter', 'Concrete depth', 'Net concrete', '80 lb bags', '60 lb bags'],
      rows: [
        ['4×4', '8 in', '24 in', '0.53 ft³', '1 bag', '2 bags'],
        ['4×4', '10 in', '30 in', '1.15 ft³', '2 bags', '3 bags'],
        ['4×4', '12 in', '36 in', '2.10 ft³', '4 bags', '5 bags'],
        ['6×6', '12 in', '36 in', '1.73 ft³', '3 bags', '4 bags'],
      ],
    },
    { type: 'heading', level: 2, id: 'installation-tips', text: 'Tips to prevent post rot and leaning' },
    {
      type: 'list',
      items: [
        'Add 4 to 6 inches of crushed gravel at the bottom of the hole so groundwater drains away from the wood end-grain.',
        'Trowel a slight upward slope on the concrete collar at ground level so rainwater sheds away from the post.',
        'Upgrade corner, end, and gate posts to 12-inch holes (3–4 bags of 80 lb) to resist lateral gate torque.',
      ],
    },
    { type: 'heading', level: 2, id: 'hole-layout-and-mixing', text: 'Laying out posts, mixing concrete & total bag estimate' },
    {
      type: 'paragraph',
      text: 'Space posts 6 to 8 feet apart on center for most wood privacy fences, and set gate posts closer with deeper holes. Run a taut string line so every post sits in one straight plane, and call 811 before digging to mark underground utilities. On sloped ground, step the string line down in level runs rather than following the slope.',
    },
    {
      type: 'list',
      items: [
        'Mix each batch to the water amount on the bag, not by eye; too much water weakens the collar.',
        'For fast-setting mixes, pour the dry mix around the post, add water, and rod it with a stick.',
        'For standard concrete, mix in a wheelbarrow or tub and pour in lifts, poking each lift to release air pockets.',
        'Check plumb with a level on two faces and brace the post with stakes until the concrete sets.',
        'Mound the concrete slightly above grade and slope it away from the post to shed water.',
        'Wait at least 24 hours before hanging fence panels, and 48 hours before tightening a heavy gate.',
      ],
    },
    {
      type: 'callout',
      tone: 'note',
      title: 'Bag yields to estimate the whole job',
      body: 'An 80 lb bag yields 0.60 ft³, a 60 lb bag 0.45 ft³, a 50 lb bag 0.375 ft³, and a 40 lb bag 0.30 ft³. Multiply bags per post by the number of posts, then buy one extra bag for every 5 to 10 posts for spillage.',
    },
    {
      type: 'paragraph',
      text: 'To estimate a whole fence, count line posts, corner posts, and gate posts separately. For example, 12 line posts at 2 bags of 80 lb each need 24 bags; add one extra bag and you are at 25 bags. Buy all bags from the same batch when possible and store them off the ground under a dry tarp.',
    },
    { type: 'heading', level: 2, id: 'faq', text: 'Frequently asked questions' },
    {
      type: 'faq',
      items: [
        {
          question: 'How many 50 lb bags of concrete do I need for a fence post?',
          answer: 'One 50 lb bag yields about 0.375 cubic feet, so a standard 10×30-inch 4×4 post hole (1.15 ft³) needs 3 to 4 bags of 50 lb concrete.',
        },
        {
          question: 'Should I use fast-setting concrete or regular concrete for fence posts?',
          answer: 'Fast-setting mix (dry-poured with water) saves time for standard line posts, while wet-mixed standard concrete gives higher strength and fewer voids on heavy gate and corner posts.',
        },
        {
          question: 'How many bags of concrete for 10 fence posts?',
          answer: 'Ten standard 4×4 posts in 10×30-inch holes need 20 bags of 80 lb concrete (2 per post), or 30 bags of 60 lb concrete. Buy 21 to 22 bags of 80 lb to cover spillage.',
        },
        {
          question: 'How deep should a fence post be in concrete?',
          answer: 'Bury one-third to one-half of the post height and always extend below the local frost line. A 6-foot fence usually calls for 30 to 36 inches of concrete, with 24 inches the practical minimum in frost-free areas.',
        },
      ],
    },
  ],
};

const mixRatioEs: ArticleTranslation = {
  imageAlt: 'Infografía isométrica de dosificación de concreto 1-2-3 con cemento, arena y grava',
  ogImageAlt: 'Infografía isométrica de dosificación de concreto 1-2-3 con cemento, arena y grava',
  title: 'Guía de dosificación de concreto: proporciones 1-2-3, 1-2-4 y PSI',
  description:
    'Aprende a usar las proporciones de mezcla de concreto 1-2-3 y 1-2-4 por volumen, cuánta agua agregar y calcula sacos de cemento, arena y grava.',
  excerpt:
    'Tabla completa de proporciones 1-2-3, 1-2-4 y 1-1,5-3 según resistencia PSI, factor de contracción 1,54 y relación agua-cemento.',
  readingTimeMinutes: 5,
  blocks: [
    { type: 'heading', level: 2, id: 'mix-ratios-explained', text: 'Qué significan las proporciones 1-2-3 y 1-2-4' },
    {
      type: 'paragraph',
      text: 'Las dosificaciones tradicionales se expresan en partes por volumen en el orden Cemento : Arena : Grava. Por ejemplo, una mezcla 1-2-3 lleva 1 parte de cemento Portland, 2 partes de arena limpia y 3 partes de grava triturada, alcanzando unos 3000 a 3500 PSI.',
    },
    {
      type: 'callout',
      tone: 'note',
      title: 'La regla rápida 1-2-3 para proyectos residenciales',
      body: 'La proporción 1-2-3 (6 partes en total) es el estándar versátil para losas de patio, cocheras ligeras, aceras y zapatas residenciales.',
    },
    { type: 'heading', level: 2, id: 'ratio-and-psi-table', text: 'Tabla de proporciones y resistencia aproximada (PSI)' },
    {
      type: 'table',
      headers: ['Proporción (C:A:G)', 'Resistencia aprox.', 'Uso típico', 'Cemento / yd³ (94 lb)', 'Arena / yd³', 'Grava / yd³'],
      rows: [
        ['1 : 2 : 4', '~2500 PSI', 'Andadores y pisos ligeros', '6 sacos', '12 ft³', '24 ft³'],
        ['1 : 2 : 3', '~3000–3500 PSI', 'Losas, patios y zapatas', '7 sacos', '14 ft³', '21 ft³'],
        ['1 : 1,5 : 3', '~4000 PSI', 'Cocheras y cargas pesadas', '7,5 sacos', '11,5 ft³', '22,5 ft³'],
      ],
    },
    { type: 'heading', level: 2, id: 'how-to-calculate-ingredients', text: 'Cómo calcular cemento, arena y grava con el factor 1,54' },
    {
      type: 'paragraph',
      text: 'Los materiales secos tienen huecos de aire que se llenan al mezclar con agua, por eso necesitas aproximadamente 1,54 veces el volumen húmedo final:',
    },
    { type: 'formula', expression: 'Volumen seco = Volumen húmedo × 1,54' },
    { type: 'formula', expression: 'Cada ingrediente = Volumen seco × (Partes del ingrediente ÷ Suma total de partes)' },
    {
      type: 'paragraph',
      text: 'Para 1 yarda cúbica (27 ft³) de mezcla 1-2-3 (6 partes): Volumen seco = 27 × 1,54 = 41,6 ft³. Cemento (1/6) = 6,9 ft³ (unos 7 sacos de 94 lb); Arena (2/6) = 13,9 ft³; Grava (3/6) = 20,8 ft³.',
    },
    {
      type: 'calculator-cta',
      view: 'concrete-slab-calculator',
      title: 'Calcula primero el volumen exacto de tu losa en 3D',
      body: 'Obtén el volumen base y con merma antes de dosificar cemento, arena y grava.',
    },
    { type: 'heading', level: 2, id: 'water-cement-ratio', text: 'Cuánta agua añadir (relación agua-cemento)' },
    {
      type: 'paragraph',
      text: 'Mantén la relación agua-cemento entre 0,45 y 0,55 en peso — aproximadamente 5 a 6 galones (19 a 23 litros) de agua limpia por cada saco de cemento de 94 lb, ajustando si la arena ya está húmeda. Agregar agua en exceso vuelve la mezcla fácil de extender pero reduce drásticamente el PSI final y provoca grietas.',
    },
    { type: 'heading', level: 2, id: 'batching-and-curing', text: 'Mezcla, orden de mezclado y curado del concreto' },
    {
      type: 'paragraph',
      text: 'Mide cada ingrediente con el mismo balde o caja para que la proporción no cambie entre tandas. Un balde estándar de 5 galones contiene unos 0,67 ft³, así que úsalo como tu “parte” y cuenta baldes llenos de cemento, arena y grava. Para colados pequeños mezcla sobre una superficie firme y limpia o en carretilla; arriba de 1 yarda cúbica, renta una revolvedora.',
    },
    {
      type: 'list',
      ordered: true,
      items: [
        'Mide 1 balde de cemento, 2 de arena y 3 de grava para una tanda 1-2-3.',
        'Mezcla primero los ingredientes secos hasta que el color sea uniforme.',
        'Agrega la mayor parte del agua y ajusta poco a poco hasta tener una mezcla trabajable, no aguada.',
        'Coloca el concreto dentro de los 30 minutos posteriores a la mezcla y compáctalo con una varilla.',
        'Nivela, aplana y perfila el borde antes de que endurezca.',
        'Cura manteniendo la superficie húmeda al menos 7 días.',
      ],
    },
    {
      type: 'callout',
      tone: 'note',
      title: '¿Cuánto cemento hay en 1 ft³ de concreto?',
      body: 'Con proporción 1-2-3, un pie cúbico de concreto terminado necesita unos 1,54 ft³ de materiales secos; el cemento es 1,54 ÷ 6 = 0,26 ft³, aproximadamente 24 lb de cemento Portland (cerca de un cuarto de saco de 94 lb).',
    },
    {
      type: 'paragraph',
      text: 'El curado importa tanto como la proporción. El concreto gana la mayor parte de su resistencia en la primera semana y necesita humedad para lograrlo. Cubre la losa con plástico, humedécela a diario o aplica compuesto de curado, y evita colar por debajo de 40°F (5°C) salvo que uses agua caliente y mantas aislantes.',
    },
    { type: 'heading', level: 2, id: 'faq', text: 'Preguntas frecuentes' },
    {
      type: 'faq',
      items: [
        {
          question: '¿Cuál es la mejor proporción para una losa de concreto?',
          answer: 'Para la mayoría de las losas residenciales, patios y aceras, la mezcla 1-2-3 ofrece un equilibrio ideal entre trabajabilidad y 3000–3500 PSI.',
        },
        {
          question: '¿Por qué multiplicar el volumen húmedo por 1,54?',
          answer: 'Porque el cemento y la arena rellenan los huecos entre las piedras de grava; sin el factor 1,54 te quedarías corto de volumen final.',
        },
        {
          question: '¿Cuántos baldes de 5 galones hay en una yarda cúbica?',
          answer: 'Unos 40 baldes, porque 27 ft³ ÷ 0,67 ft³ por balde = 40,3. Para una yarda 1-2-3 necesitas cerca de 7 baldes de cemento, 14 de arena y 21 de grava, más el agua.',
        },
        {
          question: '¿Puedo usar arena de albañilería o arena de playa?',
          answer: 'Usa arena limpia y angulosa para concreto. La arena de albañilería suele ser demasiado fina y la de playa es redondeada y salada; ambas piden más agua y dan concreto más débil.',
        },
      ],
    },
  ],
};

const mixRatioPt: ArticleTranslation = {
  imageAlt: 'Infográfico isométrico de traço de concreto 1-2-3 com cimento, areia e brita',
  ogImageAlt: 'Infográfico isométrico de traço de concreto 1-2-3 com cimento, areia e brita',
  title: 'Guia de traço de concreto: proporções 1-2-3, 1-2-4 e PSI',
  description:
    'Entenda os traços de concreto 1-2-3 e 1-2-4 em volume, quanta água adicionar e como calcular sacos de cimento, areia e brita.',
  excerpt:
    'Tabela prática de traços 1-2-3, 1-2-4 e 1-1,5-3 por resistência PSI, fator de rendimento 1,54 e relação água-cimento.',
  readingTimeMinutes: 5,
  blocks: [
    { type: 'heading', level: 2, id: 'mix-ratios-explained', text: 'O que significam os traços 1-2-3 e 1-2-4' },
    {
      type: 'paragraph',
      text: 'Os traços tradicionais indicam partes em volume na ordem Cimento : Areia : Brita. Uma mistura 1-2-3 usa 1 parte de cimento Portland, 2 partes de areia média lavada e 3 partes de brita, atingindo cerca de 3000 a 3500 PSI.',
    },
    {
      type: 'callout',
      tone: 'note',
      title: 'Regra prática 1-2-3 para obras residenciais',
      body: 'O traço 1-2-3 (6 partes no total) é o padrão versátil para lajes de pátio, calçadas, garagens leves e sapatas residenciais.',
    },
    { type: 'heading', level: 2, id: 'ratio-and-psi-table', text: 'Tabela de traços e resistência aproximada (PSI)' },
    {
      type: 'table',
      headers: ['Traço (C:A:B)', 'Resistência aprox.', 'Uso típico', 'Cimento / yd³ (94 lb)', 'Areia / yd³', 'Brita / yd³'],
      rows: [
        ['1 : 2 : 4', '~2500 PSI', 'Calçadas e contrapisos', '6 sacos', '12 ft³', '24 ft³'],
        ['1 : 2 : 3', '~3000–3500 PSI', 'Lajes, pátios e sapatas', '7 sacos', '14 ft³', '21 ft³'],
        ['1 : 1,5 : 3', '~4000 PSI', 'Garagens e cargas pesadas', '7,5 sacos', '11,5 ft³', '22,5 ft³'],
      ],
    },
    { type: 'heading', level: 2, id: 'how-to-calculate-ingredients', text: 'Como calcular ingredientes com o fator 1,54' },
    {
      type: 'paragraph',
      text: 'Os agregados secos têm vazios de ar que são preenchidos na mistura; por isso utiliza-se cerca de 1,54 vez o volume úmido desejado:',
    },
    { type: 'formula', expression: 'Volume seco = Volume úmido × 1,54' },
    { type: 'formula', expression: 'Ingrediente = Volume seco × (Partes do ingrediente ÷ Soma das partes)' },
    {
      type: 'paragraph',
      text: 'Para 1 jarda cúbica (27 ft³) no traço 1-2-3 (6 partes): Volume seco = 27 × 1,54 = 41,6 ft³ → 7 sacos de cimento (94 lb), 13,9 ft³ de areia e 20,8 ft³ de brita.',
    },
    {
      type: 'calculator-cta',
      view: 'concrete-slab-calculator',
      title: 'Calcule primeiro o volume da sua laje em 3D',
      body: 'Descubra o volume exato com margem antes de dosar cimento, areia e brita.',
    },
    { type: 'heading', level: 2, id: 'water-cement-ratio', text: 'Quanta água adicionar (fator água-cimento)' },
    {
      type: 'paragraph',
      text: 'Mantenha a relação água-cimento entre 0,45 e 0,55 em peso (cerca de 19 a 23 litros por saco de 94 lb), descontando a umidade da areia. Água em excesso enfraquece a resistência final e causa fissuras.',
    },
    { type: 'heading', level: 2, id: 'batching-and-curing', text: 'Mistura, ordem de mistura e cura do concreto' },
    {
      type: 'paragraph',
      text: 'Meça todos os ingredientes com o mesmo balde para manter a proporção. Um balde de 5 galões tem cerca de 0,67 ft³; use-o como “parte”. Para volumes acima de 1 jarda cúbica, alugue uma betoneira.',
    },
    {
      type: 'list',
      ordered: true,
      items: [
        'Meça 1 balde de cimento, 2 de areia e 3 de brita para o traço 1-2-3.',
        'Misture primeiro os materiais secos até a cor ficar uniforme.',
        'Adicione a maior parte da água e ajuste aos poucos até obter mistura trabalhável.',
        'Lance o concreto em até 30 minutos após a mistura e adense com uma haste.',
        'Nivele, desempenhe e arremate as bordas antes de endurecer.',
        'Cure mantendo a superfície úmida por pelo menos 7 dias.',
      ],
    },
    {
      type: 'callout',
      tone: 'note',
      title: 'Quanto cimento em 1 ft³?',
      body: 'No traço 1-2-3, 1 ft³ pronto exige cerca de 1,54 ft³ de materiais secos; o cimento é 1,54 ÷ 6 = 0,26 ft³, cerca de 24 lb (um quarto de saco de 94 lb).',
    },
    {
      type: 'paragraph',
      text: 'A cura é tão importante quanto o traço: o concreto ganha a maior parte da resistência na primeira semana. Cubra com plástico ou molhe diariamente por 7 dias e evite concretar abaixo de 4°C sem água aquecida.',
    },
    { type: 'heading', level: 2, id: 'faq', text: 'Perguntas frequentes' },
    {
      type: 'faq',
      items: [
        {
          question: 'Qual o melhor traço para laje residencial?',
          answer: 'O traço 1-2-3 atende a maioria das lajes residenciais, calçadas e pátios com boa trabalhabilidade e 3000–3500 PSI.',
        },
        {
          question: 'Por que multiplicar o volume úmido por 1,54?',
          answer: 'Porque cimento e areia preenchem os vazios entre as pedras da brita quando molhados e adensados.',
        },
        {
          question: 'Quantos baldes de 5 galões em uma jarda cúbica?',
          answer: 'Cerca de 40 baldes (27 ft³ ÷ 0,67 ft³). Para 1 jarda no traço 1-2-3, são aproximadamente 7 baldes de cimento, 14 de areia e 21 de brita.',
        },
        {
          question: 'Posso usar areia de praia ou de assentamento?',
          answer: 'Use areia grossa e lavada para concreto. Areia fina ou de praia redonda e salgada exige mais água e reduz a resistência.',
        },
      ],
    },
  ],
};

const mixRatioFr: ArticleTranslation = {
  imageAlt: 'Infographie isométrique du dosage béton 1-2-3 avec ciment, sable et gravier',
  ogImageAlt: 'Infographie isométrique du dosage béton 1-2-3 avec ciment, sable et gravier',
  title: 'Guide de dosage du béton : proportions 1-2-3, 1-2-4 et PSI',
  description:
    'Apprenez les dosages béton 1-2-3 et 1-2-4 en volume, la quantité d’eau idéale et comment calculer ciment, sable et gravier.',
  excerpt:
    'Tableau des dosages 1-2-3, 1-2-4 et 1-1,5-3 selon la résistance PSI, coefficient de foisonnement 1,54 et rapport eau/ciment.',
  readingTimeMinutes: 5,
  blocks: [
    { type: 'heading', level: 2, id: 'mix-ratios-explained', text: 'Que signifient les dosages 1-2-3 et 1-2-4 ?' },
    {
      type: 'paragraph',
      text: 'Les dosages traditionnels s’expriment en volumes dans l’ordre Ciment : Sable : Gravier. Un mélange 1-2-3 associe 1 part de ciment Portland, 2 parts de sable propre et 3 parts de gravier concassé pour environ 3000 à 3500 PSI.',
    },
    {
      type: 'callout',
      tone: 'note',
      title: 'La règle polyvalente 1-2-3',
      body: 'Le dosage 1-2-3 (6 parts au total) est la référence standard pour dalles de terrasse, allées, fondations légères et entrées résidentielles.',
    },
    { type: 'heading', level: 2, id: 'ratio-and-psi-table', text: 'Tableau des dosages et résistances (PSI)' },
    {
      type: 'table',
      headers: ['Dosage (C:S:G)', 'Résistance env.', 'Usage courant', 'Ciment / vg³ (94 lb)', 'Sable / vg³', 'Gravier / vg³'],
      rows: [
        ['1 : 2 : 4', '~2500 PSI', 'Allées piétonnes et chapes', '6 sacs', '12 pi³', '24 pi³'],
        ['1 : 2 : 3', '~3000–3500 PSI', 'Dalles, terrasses et semelles', '7 sacs', '14 pi³', '21 pi³'],
        ['1 : 1,5 : 3', '~4000 PSI', 'Garages et fortes charges', '7,5 sacs', '11,5 pi³', '22,5 pi³'],
      ],
    },
    { type: 'heading', level: 2, id: 'how-to-calculate-ingredients', text: 'Calculer les matériaux avec le facteur 1,54' },
    {
      type: 'paragraph',
      text: 'Les granulats secs comportent des vides comblés lors du gâchage ; on multiplie donc le volume fini par 1,54 :',
    },
    { type: 'formula', expression: 'Volume sec = Volume humide × 1,54' },
    { type: 'formula', expression: 'Ingrédient = Volume sec × (Parts de l’ingrédient ÷ Total des parts)' },
    {
      type: 'paragraph',
      text: 'Pour 1 verge cube (27 pi³) en 1-2-3 (6 parts) : Volume sec = 27 × 1,54 = 41,6 pi³ → environ 7 sacs de ciment (94 lb), 13,9 pi³ de sable et 20,8 pi³ de gravier.',
    },
    {
      type: 'calculator-cta',
      view: 'concrete-slab-calculator',
      title: 'Estimez d’abord le volume de votre dalle en 3D',
      body: 'Obtenez le volume exact avec perte avant de doser ciment, sable et gravier.',
    },
    { type: 'heading', level: 2, id: 'water-cement-ratio', text: 'Quelle quantité d’eau ajouter ?' },
    {
      type: 'paragraph',
      text: 'Visez un rapport eau/ciment de 0,45 à 0,55 en masse (environ 19 à 23 litres par sac de 94 lb), en tenant compte de l’humidité du sable. Trop d’eau fragilise le béton et favorise le faïençage.',
    },
    { type: 'heading', level: 2, id: 'batching-and-curing', text: 'Gâchage, ordre de mélange et cure du béton' },
    {
      type: 'paragraph',
      text: 'Mesurez chaque ingrédient avec le même seau pour garder le dosage constant. Un seau de 5 gallons contient environ 0,67 pi³ : servez-vous-en comme « part ». Au-delà d’une verge cube, louez une bétonnière.',
    },
    {
      type: 'list',
      ordered: true,
      items: [
        'Mesurez 1 seau de ciment, 2 de sable et 3 de gravier pour un gâchage 1-2-3.',
        'Mélangez d’abord les matériaux secs jusqu’à obtenir une teinte uniforme.',
        'Ajoutez l’essentiel de l’eau puis ajustez jusqu’à une consistance pâteuse, pas liquide.',
        'Mettez en place dans les 30 minutes et piquez pour compacter.',
        'Tirez à la règle, lissez et arasez les bords avant la prise.',
        'Curez en gardant la surface humide au moins 7 jours.',
      ],
    },
    {
      type: 'callout',
      tone: 'note',
      title: 'Quelle quantité de ciment par pied cube ?',
      body: 'En 1-2-3, 1 pi³ de béton fini demande environ 1,54 pi³ de matériaux secs, dont 0,26 pi³ de ciment, soit près de 24 lb (un quart de sac de 94 lb).',
    },
    {
      type: 'paragraph',
      text: 'La cure compte autant que le dosage : le béton acquiert l’essentiel de sa résistance la première semaine. Couvrez d’un film, humectez chaque jour ou appliquez un produit de cure, et évitez de couler sous 5 °C sans eau chaude.',
    },
    { type: 'heading', level: 2, id: 'faq', text: 'Foire aux questions' },
    {
      type: 'faq',
      items: [
        {
          question: 'Quel dosage choisir pour une dalle de jardin ?',
          answer: 'Le dosage 1-2-3 offre un excellent compromis pour les dalles de terrasse, allées et petits socles autour de 3000–3500 PSI.',
        },
        {
          question: 'Pourquoi multiplier le volume humide par 1,54 ?',
          answer: 'Parce que les grains fins et la pâte de ciment remplissent les vides entre les graviers une fois mouillés.',
        },
        {
          question: 'Combien de seaux de 5 gallons dans une verge cube ?',
          answer: 'Environ 40 seaux (27 pi³ ÷ 0,67 pi³). Pour une verge en 1-2-3, prévoyez 7 seaux de ciment, 14 de sable et 21 de gravier.',
        },
        {
          question: 'Puis-je utiliser du sable de maçonnerie ou de plage ?',
          answer: 'Utilisez un sable propre et anguleux. Le sable de maçonnerie est souvent trop fin et le sable de plage arrondi et salé : ils demandent plus d’eau et affaiblissent le béton.',
        },
      ],
    },
  ],
};

const mixRatioDe: ArticleTranslation = {
  imageAlt: 'Isometrische Infografik zum 1-2-3 Betonmischungsverhältnis mit Zement, Sand und Kies',
  ogImageAlt: 'Isometrische Infografik zum 1-2-3 Betonmischungsverhältnis mit Zement, Sand und Kies',
  title: 'Betonmischungsverhältnis: 1-2-3, 1-2-4 & Druckfestigkeit (PSI)',
  description:
    'Erklärung der Betonmischungsverhältnisse 1-2-3 und 1-2-4 nach Volumen, richtige Wassermenge sowie Berechnung von Zement, Sand und Kies.',
  excerpt:
    'Übersichtstabelle für 1-2-3-, 1-2-4- und 1-1,5-3-Mischungen, Umrechnungsfaktor 1,54 für Trockenvolumen und Wasser-Zement-Wert.',
  readingTimeMinutes: 5,
  blocks: [
    { type: 'heading', level: 2, id: 'mix-ratios-explained', text: 'Was bedeuten die Verhältnisse 1-2-3 und 1-2-4?' },
    {
      type: 'paragraph',
      text: 'Klassische Betonrezepte werden als Raumteile in der Reihenfolge Zement : Sand : Kies angegeben. Eine 1-2-3-Mischung enthält 1 Teil Portlandzement, 2 Teile scharfen Sand und 3 Teile Kies und erreicht etwa 3000–3500 PSI.',
    },
    {
      type: 'callout',
      tone: 'note',
      title: 'Die vielseitige 1-2-3-Standardmischung',
      body: 'Das Verhältnis 1-2-3 (insgesamt 6 Teile) ist der bewährte Allrounder für Terrassenplatten, Gehwege, Gartenfundamente und leichte Einfahrten.',
    },
    { type: 'heading', level: 2, id: 'ratio-and-psi-table', text: 'Mischungstabelle und ungefähre Festigkeit (PSI)' },
    {
      type: 'table',
      headers: ['Verhältnis (Z:S:K)', 'Festigkeit ca.', 'Typische Anwendung', 'Zement / yd³ (94 lb)', 'Sand / yd³', 'Kies / yd³'],
      rows: [
        ['1 : 2 : 4', '~2500 PSI', 'Gehwege und leichte Böden', '6 Säcke', '12 ft³', '24 ft³'],
        ['1 : 2 : 3', '~3000–3500 PSI', 'Platten, Terrassen, Fundamente', '7 Säcke', '14 ft³', '21 ft³'],
        ['1 : 1,5 : 3', '~4000 PSI', 'Garagen und hohe Lasten', '7,5 Säcke', '11,5 ft³', '22,5 ft³'],
      ],
    },
    { type: 'heading', level: 2, id: 'how-to-calculate-ingredients', text: 'Einzelmengen mit Faktor 1,54 berechnen' },
    {
      type: 'paragraph',
      text: 'Trockene Zuschläge enthalten Hohlräume, die beim Anmischen verdichtet werden. Rechnen Sie deshalb mit rund dem 1,54-fachen Nassvolumen:',
    },
    { type: 'formula', expression: 'Trockenvolumen = Nassvolumen × 1,54' },
    { type: 'formula', expression: 'Zutat = Trockenvolumen × (Anteile der Zutat ÷ Summe aller Anteile)' },
    {
      type: 'paragraph',
      text: 'Für 1 Kubikyard (27 ft³) im Verhältnis 1-2-3 (6 Teile): Trockenvolumen = 27 × 1,54 = 41,6 ft³ → ca. 7 Säcke Zement (94 lb), 13,9 ft³ Sand und 20,8 ft³ Kies.',
    },
    {
      type: 'calculator-cta',
      view: 'concrete-slab-calculator',
      title: 'Plattenvolumen vorab im 3D-Betonrechner bestimmen',
      body: 'Ermitteln Sie Ihr genaues Nassvolumen inklusive Reserve, bevor Sie Zement und Zuschläge dosieren.',
    },
    { type: 'heading', level: 2, id: 'water-cement-ratio', text: 'Wie viel Wasser zugeben (W/Z-Wert)?' },
    {
      type: 'paragraph',
      text: 'Halten Sie den Wasser-Zement-Wert zwischen 0,45 und 0,55 nach Gewicht (etwa 19 bis 23 Liter pro 94-lb-Zementsack, abzüglich Eigenfeuchte des Sands). Zu viel Wasser senkt die Endfestigkeit erheblich.',
    },
    { type: 'heading', level: 2, id: 'batching-and-curing', text: 'Mischen, Reihenfolge und Nachbehandlung' },
    {
      type: 'paragraph',
      text: 'Messen Sie alle Zutaten mit demselben Eimer, damit das Verhältnis konstant bleibt. Ein 5-Gallon-Eimer fasst rund 0,67 ft³ und dient als „Teil“. Ab etwa 1 Kubikyard lohnt sich ein Mischer.',
    },
    {
      type: 'list',
      ordered: true,
      items: [
        '1 Eimer Zement, 2 Eimer Sand und 3 Eimer Kies für eine 1-2-3-Mischung abmessen.',
        'Zuerst die trockenen Zutaten mischen, bis die Farbe gleichmäßig ist.',
        'Den Großteil des Wassers zugeben und in kleinen Mengen nachjustieren, bis die Mischung gut verarbeitbar ist.',
        'Beton innerhalb von 30 Minuten einbauen und mit einem Stock verdichten.',
        'Abziehen, glätten und Kanten formen, bevor er erstarrt.',
        'Mindestens 7 Tage feucht nachbehandeln.',
      ],
    },
    {
      type: 'callout',
      tone: 'note',
      title: 'Wie viel Zement in 1 ft³?',
      body: 'Bei 1-2-3 braucht 1 ft³ Fertigbeton etwa 1,54 ft³ Trockenstoffe; Zement ist 1,54 ÷ 6 = 0,26 ft³, also rund 24 lb (etwa ein Viertel eines 94-lb-Sacks).',
    },
    {
      type: 'paragraph',
      text: 'Die Nachbehandlung ist so wichtig wie das Mischverhältnis: In der ersten Woche erreicht Beton den Großteil seiner Festigkeit. Abdecken, täglich befeuchten oder ein Nachbehandlungsmittel auftragen; unter 5 °C nur mit warmem Wasser und Abdeckung arbeiten.',
    },
    { type: 'heading', level: 2, id: 'faq', text: 'Häufig gestellte Fragen' },
    {
      type: 'faq',
      items: [
        {
          question: 'Welches Mischungsverhältnis eignet sich für eine Betonplatte?',
          answer: 'Für die meisten Terrassen-, Schuppen- und Gehwegplatten ist 1-2-3 mit rund 3000–3500 PSI optimal.',
        },
        {
          question: 'Warum multipliziert man das Nassvolumen mit 1,54?',
          answer: 'Weil Zementleim und Sand beim Verdichten die Lücken zwischen dem groben Kies ausfüllen.',
        },
        {
          question: 'Wie viele 5-Gallon-Eimer sind ein Kubikyard?',
          answer: 'Etwa 40 Eimer (27 ft³ ÷ 0,67 ft³). Für einen Kubikyard in 1-2-3 braucht man rund 7 Eimer Zement, 14 Eimer Sand und 21 Eimer Kies.',
        },
        {
          question: 'Kann ich Mauersand oder Strandsand verwenden?',
          answer: 'Verwenden Sie sauberen, scharfen Betonsand. Mauersand ist oft zu fein, Strandsand rund und salzhaltig; beides braucht mehr Wasser und ergibt schwächeren Beton.',
        },
      ],
    },
  ],
};

const concreteMixRatioArticle: ArticleDefinition = {
  lang: 'en',
  translationGroup: 'concrete-mix-ratios',
  slug: 'concrete-mix-ratio-calculator-guide',
  category: 'concrete',
  title: 'Concrete Mix Ratio Guide: 1-2-3, 1-2-4 & PSI Strength',
  description:
    'Learn 1-2-3 and 1-2-4 concrete mix ratios by volume, water-to-cement ratio, and how to calculate Portland cement bags, sand, and gravel for any project.',
  excerpt:
    'Complete reference for 1-2-3, 1-2-4, and 1-1.5-3 concrete mix ratios, target PSI strength, the 1.54 dry-volume factor, and water-cement guidelines.',
  publishedAt: '2026-12-16',
  readingTimeMinutes: 5,
  image: MIX_RATIO_HERO_IMAGE,
  ogImage: MIX_RATIO_HERO_IMAGE,
  featured: false,
  includeFaqSchema: true,
  relatedCalculatorViews: ['concrete-slab-calculator'],
  relatedArticleSlugs: ['how-to-calculate-yards-of-concrete', 'how-many-bags-of-concrete-for-a-fence-post'],
  localized: { es: mixRatioEs, pt: mixRatioPt, fr: mixRatioFr, de: mixRatioDe },
  blocks: [
    { type: 'heading', level: 2, id: 'mix-ratios-explained', text: 'What 1-2-3 and 1-2-4 concrete mix ratios mean' },
    {
      type: 'paragraph',
      text: 'Traditional site-mixed concrete ratios are written by volume in the order Cement : Sand : Gravel. A classic 1-2-3 concrete mix uses 1 part Portland cement, 2 parts clean sharp sand, and 3 parts crushed stone or gravel, typically yielding 3,000 to 3,500 PSI once properly cured.',
    },
    {
      type: 'callout',
      tone: 'note',
      title: 'The versatile 1-2-3 rule for DIY & residential slabs',
      body: 'A 1-2-3 ratio (6 total parts) is the go-to general-purpose mix for patio slabs, walkways, shed pads, and residential footings.',
    },
    { type: 'heading', level: 2, id: 'ratio-and-psi-table', text: 'Concrete mix ratio & PSI strength chart' },
    {
      type: 'table',
      headers: ['Mix ratio (C:S:G)', 'Approx. strength', 'Best uses', 'Cement / yd³ (94 lb)', 'Sand / yd³', 'Gravel / yd³'],
      rows: [
        ['1 : 2 : 4', '~2,500 PSI', 'Walkways & light sub-slabs', '6 bags', '12 ft³', '24 ft³'],
        ['1 : 2 : 3', '~3,000–3,500 PSI', 'Patios, slabs & footings', '7 bags', '14 ft³', '21 ft³'],
        ['1 : 1.5 : 3', '~4,000 PSI', 'Driveways & garage slabs', '7.5 bags', '11.5 ft³', '22.5 ft³'],
      ],
    },
    { type: 'heading', level: 2, id: 'how-to-calculate-ingredients', text: 'How to calculate cement, sand & gravel (the 1.54 factor)' },
    {
      type: 'paragraph',
      text: 'Loose dry sand and gravel contain air voids that disappear once water and cement paste fill the gaps. To get 1 cubic yard of finished wet concrete, you must measure roughly 1.54 times that volume in loose dry ingredients:',
    },
    { type: 'formula', expression: 'Dry Volume = Wet Concrete Volume × 1.54' },
    { type: 'formula', expression: 'Ingredient Volume = Dry Volume × (Ingredient Parts ÷ Sum of Parts)' },
    {
      type: 'paragraph',
      text: 'For 1 cubic yard (27 ft³) of 1-2-3 concrete (6 parts total): Dry Volume = 27 × 1.54 = 41.58 ft³. Cement (1/6) = 6.93 ft³ (about 7 bags of 94 lb Portland cement at 1 ft³ per bag); Sand (2/6) = 13.9 ft³; Gravel (3/6) = 20.8 ft³.',
    },
    {
      type: 'calculator-cta',
      view: 'concrete-slab-calculator',
      title: 'Calculate your exact slab volume in 3D first',
      body: 'Get total cubic yards, cubic feet, and waste allowance before batching Portland cement, sand, and gravel.',
    },
    { type: 'heading', level: 2, id: 'water-cement-ratio', text: 'How much water to add (water-to-cement ratio)' },
    {
      type: 'paragraph',
      text: 'Target a water-to-cement ratio of 0.45 to 0.55 by weight—roughly 5 to 6 gallons of clean water per 94 lb bag of Portland cement, reducing slightly if your sand is damp. Adding extra water to make concrete easier to pour drastically reduces cured PSI strength and increases surface shrinkage cracking.',
    },
    { type: 'heading', level: 2, id: 'batching-and-curing', text: 'Batching, mixing order & curing the concrete' },
    {
      type: 'paragraph',
      text: 'Measure every ingredient with the same bucket or box so the ratio stays constant from batch to batch. A standard 5-gallon bucket holds about 0.67 cubic feet, so use it as your “part” and count full buckets of cement, sand, and gravel. For small pours, mix on a clean hard surface or in a wheelbarrow; for anything above about 1 cubic yard, rent a drum mixer.',
    },
    {
      type: 'list',
      ordered: true,
      items: [
        'Measure 1 bucket cement, 2 buckets sand, and 3 buckets gravel for a 1-2-3 batch.',
        'Mix the dry ingredients first until the color is uniform.',
        'Add most of the water, then adjust in small amounts until the mix is workable but not soupy.',
        'Place the concrete within 30 minutes of mixing and compact it with a stick or vibrating tool.',
        'Screed, float, and edge the surface before it stiffens.',
        'Cure by keeping the surface damp for at least 7 days.',
      ],
    },
    {
      type: 'callout',
      tone: 'note',
      title: 'How much cement is in 1 cubic foot?',
      body: 'At 1-2-3, one cubic foot of finished concrete needs about 1.54 ft³ of dry ingredients, so cement is 1.54 ÷ 6 = 0.26 ft³ — roughly 24 lb of Portland cement (about a quarter of a 94 lb bag).',
    },
    {
      type: 'paragraph',
      text: 'Curing is as important as the ratio. Concrete gains most of its strength in the first week, and it needs moisture to do so. Cover the slab with plastic, sprinkle it daily, or apply a curing compound, and avoid pouring when the temperature is below 40°F (5°C) unless you use heated water and insulated blankets.',
    },
    { type: 'heading', level: 2, id: 'faq', text: 'Frequently asked questions' },
    {
      type: 'faq',
      items: [
        {
          question: 'What is the best concrete mix ratio for a slab or patio?',
          answer: 'A 1-2-3 mix ratio (1 part cement, 2 parts sand, 3 parts gravel) delivers roughly 3,000–3,500 PSI and is ideal for patios, walkways, and shed pads. For driveways, step up to 1-1.5-3 (~4,000 PSI).',
        },
        {
          question: 'Why do you multiply wet concrete volume by 1.54?',
          answer: 'Dry aggregate has air gaps between stones; when mixed with water and cement paste, the fines fill those voids, shrinking the total bulk volume by about 35%.',
        },
        {
          question: 'How many 5-gallon buckets are in a cubic yard?',
          answer: 'About 40 buckets, since 27 ft³ ÷ 0.67 ft³ per bucket = 40.3. For 1 cubic yard of 1-2-3 concrete you need roughly 7 buckets of cement, 14 of sand, and 21 of gravel, plus water.',
        },
        {
          question: 'Can I use masonry sand or beach sand in concrete?',
          answer: 'Use clean sharp concrete sand. Masonry sand is often too fine and beach sand is rounded and salty; both need more water and produce weaker concrete.',
        },
      ],
    },
  ],
};

const cmuBlockEs: ArticleTranslation = {
  imageAlt: 'Diagrama de muro de bloques de concreto CMU 8x8x16 con cálculo por pie cuadrado',
  ogImageAlt: 'Diagrama de muro de bloques de concreto CMU 8x8x16 con cálculo por pie cuadrado',
  title: 'Calculadora de bloques de concreto (CMU 8×8×16): cantidad, mortero y relleno',
  description:
    'Calcula cuántos bloques de concreto 8×8×16 necesitas multiplicando el área por 1,125, estima sacos de mortero y concreto de relleno para los huecos.',
  excerpt:
    'Fórmula exacta de 1,125 bloques por pie cuadrado, ejemplo de muro de 10×8 ft, tabla por medidas, mortero y concreto de relleno.',
  readingTimeMinutes: 5,
  blocks: [
    { type: 'heading', level: 2, id: 'quick-formula', text: 'Fórmula rápida para bloques de concreto 8×8×16' },
    {
      type: 'paragraph',
      text: 'Un bloque estándar CMU de 8×8×16 pulgadas mide en realidad 15-5/8 × 7-5/8 pulgadas; con una junta de mortero de 3/8 in ocupa exactamente 16 × 8 pulgadas (128 pulgadas cuadradas, o 0,8889 pies cuadrados). Dividiendo 144 entre 128 se obtiene 1,125 bloques por pie cuadrado.',
    },
    { type: 'formula', expression: 'Bloques base = Área del muro (sq ft) × 1,125' },
    { type: 'formula', expression: 'Total a pedir = Bloques base × 1,05 (margen del 5 %)' },
    {
      type: 'callout',
      tone: 'note',
      title: 'Respuesta rápida: muro de 10 × 8 pies',
      body: 'Un muro de 10 × 8 ft (80 sq ft) necesita 80 × 1,125 = 90 bloques base. Con un 5 % de desperdicio por cortes y roturas, pide 95 bloques CMU y unos 3 sacos de mortero de 80 lb.',
    },
    { type: 'heading', level: 2, id: 'worked-wall-example', text: 'Ejemplo paso a paso con descuento de aberturas' },
    {
      type: 'list',
      ordered: true,
      items: [
        'Calcula el área bruta del muro: Largo × Alto (ej. 20 ft × 8 ft = 160 sq ft).',
        'Resta puertas o ventanas si existen (ej. una ventana de 3 × 4 ft = 12 sq ft → área neta 148 sq ft).',
        'Multiplica por 1,125: 148 × 1,125 = 166,5 → 167 bloques base.',
        'Suma 5 % a 10 % para cortes y esquinas: 167 × 1,05 = 176 bloques.',
      ],
    },
    { type: 'heading', level: 2, id: 'block-count-chart', text: 'Tabla de bloques de concreto según tamaño del muro' },
    {
      type: 'table',
      headers: ['Tamaño del muro', 'Área (sq ft)', 'Bloques base', 'Con 5 % merma', 'Sacos mortero (80 lb)'],
      rows: [
        ['8 × 4 ft', '32', '36', '38', '1–2 sacos'],
        ['10 × 8 ft', '80', '90', '95', '3 sacos'],
        ['20 × 8 ft', '160', '180', '189', '6 sacos'],
        ['30 × 8 ft', '240', '270', '284', '9 sacos'],
      ],
    },
    { type: 'heading', level: 2, id: 'core-fill-and-mortar', text: 'Sacos de mortero y relleno de concreto en los huecos' },
    {
      type: 'paragraph',
      text: 'Para las juntas usa unos 3 sacos de mortero de 80 lb (Tipo S o N) por cada 100 bloques. Si vas a rellenar los huecos con concreto y varilla, cada bloque CMU de 8 pulgadas consume unos 0,25 ft³ (0,0093 yd³) de concreto (unos 25 ft³ por cada 100 bloques, según NCMA TEK 9-4A): unos 4 sacos de 80 lb por cada 10 bloques o 0,93 yd³ por cada 100 bloques.',
    },
    {
      type: 'calculator-cta',
      view: 'brick-mortar-calculator',
      title: 'Calcula bloques CMU y mortero en la calculadora 3D',
      body: 'Selecciona el preajuste CMU Block (15⅝"×7⅝") en la calculadora de albañilería para ver tu muro en 3D.',
    },
    { type: 'heading', level: 2, id: 'wall-layout-reinforcement-delivery', text: 'Planear un muro de bloque: aparejo, refuerzo y entrega' },
    {
      type: 'paragraph',
      text: 'Un muro de bloque de concreto se coloca a hiladas alternadas (running bond): cada hilada se desplaza medio bloque para que las juntas verticales no coincidan. Empieza cada esquina con un bloque completo y marca la línea del muro sobre una zapata de concreto o una base de grava compactada. En muros de más de 20 a 25 pies, planea juntas de control para que las grietas de contracción aparezcan donde tú quieras. Cualquier muro de más de 4 pies, o que contenga tierra, necesita refuerzo y a menudo permiso.',
    },
    {
      type: 'list',
      items: [
        'Muros de jardín huecos: bloque de 8 pulgadas con varilla #4 vertical inyectada cada 4 pies y alambre tipo escalera cada segunda hilada.',
        'Muros de contención: diseña para la presión del suelo con zapata reforzada bajo la línea de congelación, capa de grava drenante y agujeros de drenaje en la base.',
        'Muros de cerca y privacidad: agrega pilastras cada 8 a 12 pies, porque los muros delgados se agrietan con el viento.',
        'Antes de pedir, confirma el tipo de bloque (portante, ligero o cara partida) y si las celdas se rellenarán con concreto.',
        'Pregunta cuántos bloques hay por tarima: una tarima estándar lleva de 72 a 90 bloques y 100 bloques pesan aproximadamente 3,500 a 4,000 lb.',
      ],
    },
    {
      type: 'callout',
      tone: 'warning',
      title: 'Un muro de contención no es un muro de cerca',
      body: 'La tierra y el agua empujan de lado. Un muro de contención necesita zapata calculada, grava drenante y agujeros de drenaje; copiar el diseño de un muro de jardín puede causar derrumbes y reparaciones más caras que la obra original.',
    },
    {
      type: 'paragraph',
      text: 'Entrega los bloques lo más cerca posible del área de trabajo, pero deja la tarima sobre suelo firme para que no se hunda. Apila los bloques sobrantes con un máximo de cuatro de altura y mantenlos secos si vas a usar mortero de pega superficial. Revisa la primera hilada con nivel en ambos sentidos antes de que fragüe el mortero, porque todas las hiladas siguientes la siguen.',
    },
    { type: 'heading', level: 2, id: 'faq', text: 'Preguntas frecuentes' },
    {
      type: 'faq',
      items: [
        {
          question: '¿Cuántos bloques de 8×8×16 entran en un pie cuadrado?',
          answer: 'Con juntas de 3/8 de pulgada, exactamente 1,125 bloques por pie cuadrado (9 bloques cada 8 pies cuadrados).',
        },
        {
          question: '¿Cuántos bloques trae un pallet?',
          answer: 'Un pallet estándar en EE. UU. trae entre 72 y 90 bloques huecos de 8×8×16 pulgadas.',
        },
        {
          question: '¿Cuántos bloques de 8×8×16 necesito para 100 pies cuadrados?',
          answer: 'Multiplica 100 pies cuadrados por 1,125 bloques por pie cuadrado: 112,5 bloques base. Suma 5% por cortes y roturas y pide 119 bloques (unas 2 tarimas).',
        },
        {
          question: '¿Cuánto pesa un bloque de concreto de 8×8×16?',
          answer: 'Un bloque hueco pesa entre 35 y 40 lb. Rellenar la celda con concreto agrega unos 30 a 35 lb por bloque, algo importante al planear camión, patín hidráulico o la zapata del muro.',
        },
      ],
    },
  ],
};

const cmuBlockPt: ArticleTranslation = {
  imageAlt: 'Diagrama de muro de blocos de concreto CMU 8x8x16 com cálculo por pé quadrado',
  ogImageAlt: 'Diagrama de muro de blocos de concreto CMU 8x8x16 com cálculo por pé quadrado',
  title: 'Calculadora de blocos de concreto (CMU 8×8×16): quantidade e argamassa',
  description:
    'Calcule quantos blocos de concreto 8×8×16 você precisa multiplicando a área por 1,125, além de sacos de argamassa e grauteamento dos furos.',
  excerpt:
    'Fórmula prática de 1,125 blocos por pé quadrado, exemplo de muro 10×8 ft, tabela por medidas e cálculo de argamassa e enchimento.',
  readingTimeMinutes: 5,
  blocks: [
    { type: 'heading', level: 2, id: 'quick-formula', text: 'Fórmula rápida para blocos de concreto 8×8×16' },
    {
      type: 'paragraph',
      text: 'Um bloco CMU padrão de 8×8×16 pol tem dimensão real de 15-5/8 × 7-5/8 pol; com junta de 3/8 pol ocupa 16 × 8 pol (0,8889 sq ft), ou seja, 1,125 blocos por pé quadrado.',
    },
    { type: 'formula', expression: 'Blocos base = Área da parede (sq ft) × 1,125' },
    { type: 'formula', expression: 'Total a pedir = Blocos base × 1,05 (margem de 5%)' },
    {
      type: 'callout',
      tone: 'note',
      title: 'Resposta rápida: parede de 10 × 8 pés',
      body: 'Uma parede de 10 × 8 ft (80 sq ft) consome 80 × 1,125 = 90 blocos base, ou 95 blocos com 5% de margem, mais cerca de 3 sacos de argamassa de 80 lb.',
    },
    { type: 'heading', level: 2, id: 'worked-wall-example', text: 'Exemplo passo a passo descontando aberturas' },
    {
      type: 'list',
      ordered: true,
      items: [
        'Calcule a área bruta: Comprimento × Altura (ex.: 20 ft × 8 ft = 160 sq ft).',
        'Desconte janelas ou portas (ex.: janela 3 × 4 ft = 12 sq ft → área líquida 148 sq ft).',
        'Multiplique por 1,125: 148 × 1,125 = 167 blocos base.',
        'Acrescente 5% a 10% para cortes: 167 × 1,05 = 176 blocos.',
      ],
    },
    { type: 'heading', level: 2, id: 'block-count-chart', text: 'Tabela de blocos por tamanho da parede' },
    {
      type: 'table',
      headers: ['Tamanho da parede', 'Área (sq ft)', 'Blocos base', 'Com 5% perda', 'Sacos argamassa (80 lb)'],
      rows: [
        ['8 × 4 ft', '32', '36', '38', '1–2 sacos'],
        ['10 × 8 ft', '80', '90', '95', '3 sacos'],
        ['20 × 8 ft', '160', '180', '189', '6 sacos'],
        ['30 × 8 ft', '240', '270', '284', '9 sacos'],
      ],
    },
    { type: 'heading', level: 2, id: 'core-fill-and-mortar', text: 'Argamassa e concreto para preenchimento dos furos' },
    {
      type: 'paragraph',
      text: 'Reserve cerca de 3 sacos de argamassa de 80 lb para cada 100 blocos. Para preencher os vazios com concreto estrutural, cada bloco CMU de 8 pol leva cerca de 0,25 ft³ (0,0093 yd³) — cerca de 4 sacos de 80 lb a cada 10 blocos, ou 0,93 yd³ a cada 100 blocos.',
    },
    {
      type: 'calculator-cta',
      view: 'brick-mortar-calculator',
      title: 'Calcule blocos CMU e argamassa na calculadora 3D',
      body: 'Escolha a opção Bloco CMU (15⅝"×7⅝") na calculadora de alvenaria para visualizar a parede em 3D.',
    },
    { type: 'heading', level: 2, id: 'wall-layout-reinforcement-delivery', text: 'Planejar parede de bloco: amarração, reforço e entrega' },
    {
      type: 'paragraph',
      text: 'A parede de bloco de concreto é assentada em amarração, deslocando meia peça a cada fiada para as juntas verticais não coincidirem. Comece cada canto com bloco inteiro e marque a linha sobre sapata de concreto ou base de brita compactada. Em paredes acima de 6 a 7,5 m, preveja juntas de controle. Paredes com mais de 1,2 m ou que contenham terra precisam de reforço e, muitas vezes, autorização.',
    },
    {
      type: 'list',
      items: [
        'Muros de jardim vazados: bloco de 8 polegadas com barra #4 vertical grauteada a cada 1,2 m e tela escalonada a cada segunda fiada.',
        'Muros de contenção: sapata reforçada abaixo da linha de congelamento, brita drenante e drenos na base.',
        'Muros de vedação: pilastras a cada 2,5 a 3,5 m, pois paredes esbeltas fissuram com o vento.',
        'Confirme o tipo de bloco (estrutural, leve ou face dividida) e se as células serão grauteadas.',
        'Pergunte quantos blocos há por palete: 72 a 90 blocos, e 100 blocos pesam cerca de 1 600 a 1 800 kg.',
      ],
    },
    {
      type: 'callout',
      tone: 'warning',
      title: 'Muro de contenção não é muro de cerca',
      body: 'Terra e água empurram de lado. O muro de contenção exige sapata calculada, drenagem e drenos; copiar um muro de jardim pode causar desabamento e prejuízo maior que a obra.',
    },
    {
      type: 'paragraph',
      text: 'Entregue os blocos perto da área de trabalho, mas mantenha o palete em solo firme. Empilhe sobras com no máximo quatro blocos de altura e mantenha tudo seco se usar argamassa de aderência superficial. Confira a primeira fiada com nível nos dois sentidos antes de a argamassa secar.',
    },
    { type: 'heading', level: 2, id: 'faq', text: 'Perguntas frequentes' },
    {
      type: 'faq',
      items: [
        {
          question: 'Quantos blocos 8×8×16 vão por pé quadrado?',
          answer: 'Com junta de 3/8 pol, são exatos 1,125 blocos por pé quadrado.',
        },
        {
          question: 'Quantos blocos vêm em um pallet?',
          answer: 'Um pallet padrão nos EUA traz de 72 a 90 blocos vazados de 8×8×16 pol.',
        },
        {
          question: 'Quantos blocos 8×8×16 para 100 pés quadrados?',
          answer: 'Multiplique 100 sq ft por 1,125 bloco por sq ft: 112,5 blocos base. Acrescente 5% para cortes e quebras e peça 119 blocos (cerca de 2 paletes).',
        },
        {
          question: 'Quanto pesa um bloco de concreto 8×8×16?',
          answer: 'Um bloco vazado pesa de 16 a 18 kg. Preencher a célula com graute adiciona cerca de 14 a 16 kg por bloco.',
        },
      ],
    },
  ],
};

const cmuBlockFr: ArticleTranslation = {
  imageAlt: 'Schéma d’un mur en parpaings CMU 8x8x16 avec calcul par pied carré',
  ogImageAlt: 'Schéma d’un mur en parpaings CMU 8x8x16 avec calcul par pied carré',
  title: 'Calculateur de blocs de béton (CMU 8×8×16) : quantité et mortier',
  description:
    'Calculez le nombre de blocs de béton 8×8×16 en multipliant la surface par 1,125, plus les sacs de mortier et le béton de remplissage.',
  excerpt:
    'Formule exacte de 1,125 bloc par pied carré, exemple de mur 10×8 pi, tableau par dimensions, mortier et remplissage des alvéoles.',
  readingTimeMinutes: 5,
  blocks: [
    { type: 'heading', level: 2, id: 'quick-formula', text: 'Formule rapide pour blocs de béton 8×8×16' },
    {
      type: 'paragraph',
      text: 'Un bloc CMU standard 8×8×16 po mesure 15-5/8 × 7-5/8 po réels ; avec un joint de 3/8 po il couvre 16 × 8 po (0,8889 pi²), soit exactement 1,125 bloc par pied carré.',
    },
    { type: 'formula', expression: 'Blocs de base = Surface du mur (pi²) × 1,125' },
    { type: 'formula', expression: 'Total à commander = Blocs de base × 1,05 (marge 5 %)' },
    {
      type: 'callout',
      tone: 'note',
      title: 'Réponse rapide : mur de 10 × 8 pieds',
      body: 'Un mur de 10 × 8 pi (80 pi²) demande 80 × 1,125 = 90 blocs de base, soit 95 blocs avec 5 % de perte et environ 3 sacs de mortier de 80 lb.',
    },
    { type: 'heading', level: 2, id: 'worked-wall-example', text: 'Exemple chiffré avec déduction d’ouverture' },
    {
      type: 'list',
      ordered: true,
      items: [
        'Calculez la surface brute : Longueur × Hauteur (ex. 20 pi × 8 pi = 160 pi²).',
        'Déduisez portes et fenêtres (ex. fenêtre 3 × 4 pi = 12 pi² → 148 pi² nets).',
        'Multipliez par 1,125 : 148 × 1,125 = 167 blocs de base.',
        'Ajoutez 5 % pour les coupes : 167 × 1,05 = 176 blocs.',
      ],
    },
    { type: 'heading', level: 2, id: 'block-count-chart', text: 'Tableau des blocs selon la taille du mur' },
    {
      type: 'table',
      headers: ['Dimensions du mur', 'Surface (pi²)', 'Blocs de base', 'Avec 5 % perte', 'Sacs mortier (80 lb)'],
      rows: [
        ['8 × 4 pi', '32', '36', '38', '1–2 sacs'],
        ['10 × 8 pi', '80', '90', '95', '3 sacs'],
        ['20 × 8 pi', '160', '180', '189', '6 sacs'],
        ['30 × 8 pi', '240', '270', '284', '9 sacs'],
      ],
    },
    { type: 'heading', level: 2, id: 'core-fill-and-mortar', text: 'Quantité de mortier et béton de remplissage' },
    {
      type: 'paragraph',
      text: 'Prévoyez environ 3 sacs de mortier de 80 lb pour 100 blocs. Pour remplir les alvéoles de béton, comptez environ 0,25 pi³ (0,0093 vg³) par bloc (environ 25 pi³ par 100 blocs, selon NCMA TEK 9-4A), soit ~4 sacs de béton de 80 lb pour 10 blocs ou 0,93 vg³ par 100 blocs.',
    },
    {
      type: 'calculator-cta',
      view: 'brick-mortar-calculator',
      title: 'Estimez vos blocs CMU et le mortier en 3D',
      body: 'Sélectionnez le format Parpaing CMU (15⅝"×7⅝") dans l’outil de maçonnerie pour voir votre mur en 3D.',
    },
    { type: 'heading', level: 2, id: 'wall-layout-reinforcement-delivery', text: 'Concevoir un mur en blocs : appareillage, armatures et livraison' },
    {
      type: 'paragraph',
      text: 'Un mur en blocs béton se monte en appareil à joints décalés : chaque rangée est décalée d’un demi-bloc pour que les joints verticaux ne se superposent pas. Commencez chaque angle par un bloc entier et tracez la ligne sur une semelle béton ou un lit de gravier compacté. Au-delà de 20 à 25 pieds, prévoyez des joints de contrôle. Tout mur de plus de 4 pieds, ou retenant de la terre, demande des armatures et souvent un permis.',
    },
    {
      type: 'list',
      items: [
        'Murs de jardin creux : blocs de 8 pouces avec barre #4 verticale scellée tous les 4 pieds et treillis en échelle tous les deux rangs.',
        'Murs de soutènement : semelle armée sous la ligne de gel, lit de gravier drainant et barbacanes en pied.',
        'Murs clôture : piliers tous les 8 à 12 pieds, car les murs minces se fissurent au vent.',
        'Confirmez le type de bloc (porteur, léger ou face éclatée) et le remplissage des alvéoles.',
        'Demandez le nombre de blocs par palette : 72 à 90, et 100 blocs pèsent environ 3 500 à 4 000 lb.',
      ],
    },
    {
      type: 'callout',
      tone: 'warning',
      title: 'Un mur de soutènement n’est pas un mur de clôture',
      body: 'La terre et l’eau poussent latéralement. Il faut une semelle calculée, un drainage et des barbacanes ; copier un mur de jardin peut provoquer un effondrement.',
    },
    {
      type: 'paragraph',
      text: 'Livrez les blocs au plus près du chantier, palette sur sol ferme. Empilez les surplus sur quatre blocs de haut au maximum et gardez-les au sec pour un mortier à prise superficielle. Vérifiez le premier rang au niveau dans les deux sens avant la prise.',
    },
    { type: 'heading', level: 2, id: 'faq', text: 'Foire aux questions' },
    {
      type: 'faq',
      items: [
        {
          question: 'Combien de blocs 8×8×16 par pied carré ?',
          answer: 'Avec un joint de 3/8 po, il faut exactement 1,125 bloc par pied carré.',
        },
        {
          question: 'Combien de blocs contient une palette ?',
          answer: 'Une palette standard en Amérique du Nord contient entre 72 et 90 blocs creux 8×8×16 po.',
        },
        {
          question: 'Combien de blocs 8×8×16 pour 100 pieds carrés ?',
          answer: 'Multipliez 100 pi² par 1,125 bloc par pi² : 112,5 blocs de base. Ajoutez 5 % pour coupes et casse : commandez 119 blocs (environ 2 palettes).',
        },
        {
          question: 'Combien pèse un bloc béton 8×8×16 ?',
          answer: 'Un bloc creux pèse environ 35 à 40 lb. Le remplissage au coulis ajoute 30 à 35 lb par bloc.',
        },
      ],
    },
  ],
};

const cmuBlockDe: ArticleTranslation = {
  imageAlt: 'Diagramm einer 8x8x16-CMU-Betonsteinwand mit Bedarfsberechnung pro Quadratfuß',
  ogImageAlt: 'Diagramm einer 8x8x16-CMU-Betonsteinwand mit Bedarfsberechnung pro Quadratfuß',
  title: 'Betonstein-Rechner (8×8×16 CMU): Steinbedarf, Mörtel & Kernfüllung',
  description:
    'Berechnen Sie 8×8×16 Betonsteine (CMU) mit dem Faktor 1,125 pro Quadratfuß plus Mörtelsäcke und Beton zum Ausgießen der Hohlkammern.',
  excerpt:
    'Exakte Formel mit 1,125 Steinen je sq ft, Rechenbeispiel für eine 10×8-ft-Mauer, Maßtabelle sowie Mörtel- und Füllbetonbedarf.',
  readingTimeMinutes: 5,
  blocks: [
    { type: 'heading', level: 2, id: 'quick-formula', text: 'Schnellformel für 8×8×16-Betonsteine' },
    {
      type: 'paragraph',
      text: 'Ein US-Standard-CMU-Stein (8×8×16 Zoll Nennmaß) misst real 15-5/8 × 7-5/8 Zoll; mit 3/8-Zoll-Mörtelfuge deckt er 16 × 8 Zoll (0,8889 sq ft), also exakt 1,125 Steine pro Quadratfuß.',
    },
    { type: 'formula', expression: 'Basissteine = Wandfläche (sq ft) × 1,125' },
    { type: 'formula', expression: 'Bestellmenge = Basissteine × 1,05 (5 % Reserve)' },
    {
      type: 'callout',
      tone: 'note',
      title: 'Kurzantwort: 10 × 8 ft Wand',
      body: 'Eine 10 × 8 ft Wand (80 sq ft) benötigt 80 × 1,125 = 90 Basissteine bzw. 95 Steine mit 5 % Reserve und ca. 3 Säcke à 80 lb Mörtel.',
    },
    { type: 'heading', level: 2, id: 'worked-wall-example', text: 'Rechenbeispiel mit Fensterabzug' },
    {
      type: 'list',
      ordered: true,
      items: [
        'Bruttofläche berechnen: Länge × Höhe (z. B. 20 ft × 8 ft = 160 sq ft).',
        'Öffnungen abziehen (z. B. Fenster 3 × 4 ft = 12 sq ft → 148 sq ft netto).',
        'Mit 1,125 multiplizieren: 148 × 1,125 = 167 Basissteine.',
        '5 % für Zuschnitt addieren: 167 × 1,05 = 176 Steine.',
      ],
    },
    { type: 'heading', level: 2, id: 'block-count-chart', text: 'Bedarfstabelle nach Wandgröße' },
    {
      type: 'table',
      headers: ['Wandgröße', 'Fläche (sq ft)', 'Basissteine', 'Mit 5 % Reserve', '80-lb-Mörtelsäcke'],
      rows: [
        ['8 × 4 ft', '32', '36', '38', '1–2 Säcke'],
        ['10 × 8 ft', '80', '90', '95', '3 Säcke'],
        ['20 × 8 ft', '160', '180', '189', '6 Säcke'],
        ['30 × 8 ft', '240', '270', '284', '9 Säcke'],
      ],
    },
    { type: 'heading', level: 2, id: 'core-fill-and-mortar', text: 'Mörtelmenge und Beton für Hohlkammern' },
    {
      type: 'paragraph',
      text: 'Rechnen Sie pro 100 Steine mit rund 3 Säcken à 80 lb Mauermörtel. Werden die Kammern mit Beton verfüllt, benötigt ein 8-Zoll-CMU-Block etwa 0,25 ft³ (0,0093 yd³) Füllbeton (rund 25 ft³ pro 100 Steine, nach NCMA TEK 9-4A) — ca. 4 Säcke à 80 lb pro 10 Steine bzw. 0,93 yd³ pro 100 Steine.',
    },
    {
      type: 'calculator-cta',
      view: 'brick-mortar-calculator',
      title: 'Betonsteine & Mörtel direkt im 3D-Rechner ermitteln',
      body: 'Wählen Sie im Mauerwerksrechner die Vorlage Betonstein (15⅝"×7⅝"), um Ihre Wand in 3D zu berechnen.',
    },
    { type: 'heading', level: 2, id: 'wall-layout-reinforcement-delivery', text: 'Blockwand planen: Verband, Bewehrung und Lieferung' },
    {
      type: 'paragraph',
      text: 'Eine Betonblockwand wird im Läuferverband gesetzt: Jede Reihe ist um einen halben Block versetzt, damit Fugen nicht übereinanderliegen. Jede Ecke beginnt mit einem ganzen Block; die Wandlinie wird auf einem Betonfundament oder verdichtetem Kiesbett angerissen. Bei Längen über 20 bis 25 Fuß Kontrollfugen einplanen. Wände über 4 Fuß Höhe oder mit Erddruck brauchen Bewehrung und oft eine Genehmigung.',
    },
    {
      type: 'list',
      items: [
        'Hohle Gartenmauern: 8-Zoll-Blöcke mit vertikalem #4-Stab, alle 4 Fuß vergossen, und Leiterdraht in jeder zweiten Reihe.',
        'Stützwände: bewehrtes Fundament unter der Frostgrenze, Drainagekies und Ablauföffnungen am Fuß.',
        'Sichtschutzwände: Pfeiler alle 8 bis 12 Fuß, da schlanke Wände im Wind reißen.',
        'Vor der Bestellung Blockart (tragend, leicht, gespaltene Sichtfläche) und Verfüllung klären.',
        'Palettenanzahl erfragen: 72 bis 90 Blöcke; 100 Blöcke wiegen etwa 3 500 bis 4 000 lb.',
      ],
    },
    {
      type: 'callout',
      tone: 'warning',
      title: 'Stützwände sind keine Gartenmauern',
      body: 'Erde und Wasser drücken seitlich. Eine Stützwand braucht berechnetes Fundament, Drainage und Ablauföffnungen; das Kopieren einer Gartenmauer kann zum Einsturz führen.',
    },
    {
      type: 'paragraph',
      text: 'Blöcke so nah wie möglich an die Arbeitsstelle liefern, die Palette aber auf festen Boden stellen. Reste höchstens vier Blöcke hoch stapeln und trocken halten, wenn mit oberflächenhaftendem Mörtel gearbeitet wird. Den ersten Ring vor dem Abbinden in beide Richtungen mit der Wasserwaage prüfen.',
    },
    { type: 'heading', level: 2, id: 'faq', text: 'Häufig gestellte Fragen' },
    {
      type: 'faq',
      items: [
        {
          question: 'Wie viele 8×8×16-Steine gehen auf einen Quadratfuß?',
          answer: 'Bei 3/8-Zoll-Fuge sind es genau 1,125 Steine pro Quadratfuß.',
        },
        {
          question: 'Wie viele Betonsteine sind auf einer Palette?',
          answer: 'Eine US-Standardpalette enthält meist 72 bis 90 Hohlblocksteine im Format 8×8×16 Zoll.',
        },
        {
          question: 'Wie viele 8×8×16-Blöcke für 100 Quadratfuß?',
          answer: '100 sq ft × 1,125 Blöcke pro sq ft = 112,5 Grundblöcke. 5 % für Schnitte und Bruch zugeben: 119 Blöcke bestellen (rund 2 Paletten).',
        },
        {
          question: 'Wie schwer ist ein 8×8×16-Betonblock?',
          answer: 'Ein Hohlblock wiegt etwa 35 bis 40 lb. Vergussfüllung erhöht das Gewicht um rund 30 bis 35 lb pro Block.',
        },
      ],
    },
  ],
};

const cmuBlockArticle: ArticleDefinition = {
  lang: 'en',
  translationGroup: 'cmu-concrete-block-calculator',
  slug: 'how-many-cinder-blocks-do-i-need',
  category: 'masonry',
  title: 'Concrete Block Calculator Guide: 8×8×16 Blocks, Mortar & Core Fill',
  description:
    'Calculate how many 8×8×16 concrete blocks (CMU) you need by multiplying wall sq ft by 1.125, plus mortar bags and concrete core fill estimates.',
  excerpt:
    'Exact 1.125 blocks-per-sq-ft formula for 8×8×16 cinder blocks, a 10×8 ft worked wall example, quick-lookup table, mortar bags, and solid core fill math.',
  publishedAt: '2026-12-16',
  readingTimeMinutes: 5,
  image: CMU_BLOCK_HERO_IMAGE,
  ogImage: CMU_BLOCK_HERO_IMAGE,
  featured: false,
  includeFaqSchema: true,
  relatedCalculatorViews: ['brick-mortar-calculator', 'concrete-slab-calculator'],
  relatedArticleSlugs: ['how-many-bricks-do-i-need-to-make-a-fire-pit', 'sonotube-and-concrete-footing-calculator-guide'],
  localized: { es: cmuBlockEs, pt: cmuBlockPt, fr: cmuBlockFr, de: cmuBlockDe },
  blocks: [
    { type: 'heading', level: 2, id: 'quick-formula', text: 'Quick formula for 8×8×16 concrete blocks (CMU)' },
    {
      type: 'paragraph',
      text: 'A standard 8×8×16 concrete block (CMU or cinder block) actually measures 15-5/8 × 7-5/8 inches. Laid with a 3/8-inch mortar joint, each block occupies 16 × 8 inches (128 sq in, or 0.8889 sq ft). Dividing 144 sq in per square foot by 128 sq in gives the standard factor: 1.125 blocks per square foot.',
    },
    { type: 'formula', expression: 'Base Blocks = Net Wall Area (sq ft) × 1.125' },
    { type: 'formula', expression: 'Order Quantity = Base Blocks × 1.05 (5% cut & waste allowance)' },
    {
      type: 'callout',
      tone: 'note',
      title: 'Quick answer: 10 × 8 ft concrete block wall',
      body: 'A 10 ft long × 8 ft tall wall (80 sq ft) needs 80 × 1.125 = 90 base blocks. Adding 5% for corner cuts and breakage brings the order to 95 blocks and about 3 bags of 80 lb mortar.',
    },
    { type: 'heading', level: 2, id: 'worked-wall-example', text: 'Step-by-step wall calculation (with window deduction)' },
    {
      type: 'list',
      ordered: true,
      items: [
        'Measure gross wall area: Length × Height (for example, 20 ft × 8 ft = 160 sq ft).',
        'Subtract doors and windows (for example, one 3 × 4 ft window = 12 sq ft → 148 sq ft net area).',
        'Multiply by 1.125 blocks/sq ft: 148 × 1.125 = 166.5 → 167 base blocks.',
        'Add 5% to 10% for half-blocks and cuts: 167 × 1.05 = 176 concrete blocks.',
      ],
    },
    { type: 'heading', level: 2, id: 'block-count-chart', text: 'Concrete block count chart by wall size' },
    {
      type: 'table',
      headers: ['Wall size', 'Wall area (sq ft)', 'Base 8×8×16 blocks', 'With 5% waste', '80 lb mortar bags'],
      rows: [
        ['8 × 4 ft', '32', '36', '38', '1–2 bags'],
        ['10 × 8 ft', '80', '90', '95', '3 bags'],
        ['20 × 8 ft', '160', '180', '189', '6 bags'],
        ['30 × 8 ft', '240', '270', '284', '9 bags'],
      ],
    },
    { type: 'heading', level: 2, id: 'core-fill-and-mortar', text: 'Mortar bags & concrete core fill calculator math' },
    {
      type: 'paragraph',
      text: 'Plan on roughly 3 bags of 80 lb Type S or Type N mortar per 100 standard 8×8×16 blocks (about 33 blocks per bag). If your wall or retaining wall requires solid concrete core fill around rebar, each 8-inch hollow block holds about 0.25 cubic feet (0.0093 yd³) of grout/concrete (about 25 cubic feet per 100 blocks, per NCMA TEK 9-4A) — roughly 4 bags of 80 lb concrete per 10 blocks, or about 0.93 cubic yards per 100 blocks.',
    },
    {
      type: 'calculator-cta',
      view: 'brick-mortar-calculator',
      title: 'Calculate concrete blocks & mortar in our 3D Masonry Calculator',
      body: 'Click the CMU Block (15⅝"×7⅝") preset in our Masonry Calculator to estimate block counts, mortar bags, and total wall cost with a live 3D model.',
    },
    { type: 'heading', level: 2, id: 'wall-layout-reinforcement-delivery', text: 'Planning a block wall: layout, reinforcement & delivery' },
    {
      type: 'paragraph',
      text: 'A concrete block wall is laid in a running bond, with each course shifted half a block so vertical joints never line up. Start every corner with a full block and mark the wall line on a concrete footing or a compacted gravel pad. For walls longer than 20 to 25 feet, plan control joints so shrinkage cracks form where you want them. Any wall taller than 4 feet, or any wall that holds back soil, needs reinforcement and often a permit.',
    },
    {
      type: 'list',
      items: [
        'Hollow garden walls: 8-inch CMU with vertical #4 rebar grouted every 4 feet and horizontal ladder wire in every second course.',
        'Retaining walls: design for soil pressure with a reinforced footing below frost, a drainage gravel layer, and weep holes near the base.',
        'Fence and privacy walls: add pilasters every 8 to 12 feet because slender walls crack in wind.',
        'Before ordering, confirm block type (load-bearing, lightweight, or split-face) and whether cells will be grouted.',
        'Ask for the pallet count: a standard pallet holds 72 to 90 blocks, and 100 blocks weigh roughly 3,500 to 4,000 lb.',
      ],
    },
    {
      type: 'callout',
      tone: 'warning',
      title: 'Retaining walls are not fence walls',
      body: 'Soil and water push sideways. A retaining wall needs an engineered footing, drainage stone, and weep holes; copying a garden wall design can lead to collapse and repair costs that exceed the original build.',
    },
    {
      type: 'paragraph',
      text: 'Deliver blocks as close to the work area as possible, but keep the pallet on firm ground so it does not sink. Stack extra blocks no more than four high, and keep them dry if you plan to use surface-bonded mortar. Check the first course with a level in both directions before the mortar sets, because every later course follows it.',
    },
    { type: 'heading', level: 2, id: 'faq', text: 'Frequently asked questions' },
    {
      type: 'faq',
      items: [
        {
          question: 'How many 8×8×16 cinder blocks are in a square foot?',
          answer: 'With standard 3/8-inch mortar joints, there are exactly 1.125 concrete blocks per square foot (9 blocks per 8 sq ft).',
        },
        {
          question: 'How many concrete blocks come on a pallet?',
          answer: 'A standard US pallet holds 72 to 90 hollow 8×8×16 CMU blocks depending on manufacturer and block weight.',
        },
        {
          question: 'How many 8×8×16 blocks do I need for 100 square feet?',
          answer: 'Multiply 100 sq ft by 1.125 blocks per sq ft to get 112.5 base blocks, then add 5% for cuts and breakage: order 119 blocks (about 2 pallets).',
        },
        {
          question: 'How much does one 8×8×16 concrete block weigh?',
          answer: 'A hollow block weighs about 35 to 40 lb. Filling the core with concrete grout adds roughly 30 to 35 lb per block, which matters when planning a truck, pallet jack, or wall footing.',
        },
      ],
    },
  ],
};

const slabCostEs: ArticleTranslation = {
  imageAlt: 'Losa de cochera de concreto y tabla comparativa de costos por pie cuadrado y yarda cúbica',
  ogImageAlt: 'Losa de cochera de concreto y tabla comparativa de costos por pie cuadrado y yarda cúbica',
  title: 'Guía de costos de losas y cocheras de concreto: precio por pie² y yarda³',
  description:
    'Calcula cuánto cuesta una losa o cochera de concreto en EE. UU.: precio del premezclado por yarda ($140–$185), mano de obra ($6–$12/sq ft) y tabla de precios.',
  excerpt:
    'Desglose real de costos de concreto por yarda cúbica y por pie cuadrado instalado para losas 10×10, patios 12×12 y cocheras 20×20.',
  readingTimeMinutes: 5,
  blocks: [
    { type: 'heading', level: 2, id: 'average-slab-cost', text: 'Cuánto cuesta una losa o cochera de concreto en EE. UU.' },
    {
      type: 'paragraph',
      text: 'En EE. UU., una losa estándar de 4 pulgadas instalada con acabado liso o escobillado cuesta entre $6 y $12 USD por pie cuadrado (material + mano de obra). Si compras solo el concreto premezclado para hacerlo tú mismo, el precio suele ubicarse entre $140 y $185 USD por yarda cúbica.',
    },
    {
      type: 'callout',
      tone: 'note',
      title: 'Presupuesto rápido de referencia',
      body: 'Base de 10 × 10 ft (4 in): $190–$250 solo concreto o $750–$1200 instalado. Cochera de 20 × 20 ft (4–6 in): $800–$1500 solo concreto o $3200–$6000 instalado.',
    },
    { type: 'heading', level: 2, id: 'material-vs-installed', text: 'Costo de material vs. losa instalada llave en mano' },
    {
      type: 'list',
      items: [
        'Concreto premezclado: $140–$185 USD por yarda cúbica (más $50–$150 de cargo por carga pequeña si pides menos de 3–5 yardas).',
        'Sacos de 80 lb (proyectos pequeños): $6–$7 por saco (~$270–$315 por yarda cúbica equivalente).',
        'Refuerzo y base: malla o varilla ($0,60–$1,20/sq ft) y cama de grava compactada ($1–$2/sq ft).',
        'Acabados decorativos: estampado o color integral suma $4–$10 USD adicionales por pie cuadrado.',
      ],
    },
    { type: 'heading', level: 2, id: 'cost-by-size-table', text: 'Tabla de costos estimados por tamaño de losa' },
    {
      type: 'table',
      headers: ['Tamaño (4 in)', 'Área (sq ft)', 'Yardas (+10 %)', 'Solo material', 'Instalado ($6–$12/sq ft)'],
      rows: [
        ['10 × 10 ft', '100', '1,36 yd³', '$190–$250', '$750–$1200'],
        ['12 × 12 ft', '144', '1,96 yd³', '$275–$365', '$900–$1750'],
        ['20 × 10 ft', '200', '2,72 yd³', '$380–$505', '$1200–$2400'],
        ['20 × 20 ft', '400', '5,43 yd³', '$760–$1005', '$2400–$4800'],
      ],
    },
    { type: 'calculator-cta', view: 'concrete-slab-calculator', title: 'Calcula el costo exacto de tu losa en 3D', body: 'Activa la estimación de costo en la calculadora para multiplicar yardas por el precio de tu proveedor.' },
    { type: 'heading', level: 2, id: 'ways-to-save', text: 'Cómo ahorrar sin sacrificar resistencia' },
    {
      type: 'list',
      items: [
        'Compacta y nivela tú mismo la grava antes de que llegue el camión para evitar pedir volumen extra por desnivel.',
        'Agrupa vaciados (por ejemplo patio + banqueta el mismo día) para superar el mínimo del camión y evitar recargos.',
        'Mantén 4 pulgadas en patios peatonales y reserva 5–6 pulgadas con varilla solo para zonas de vehículos.',
      ],
    },
    { type: 'heading', level: 2, id: 'quotes-permits-hidden-costs', text: 'Permisos, presupuestos y costos ocultos antes de colar' },
    {
      type: 'paragraph',
      text: 'Los presupuestos escritos para la misma losa pueden variar 30% o más, así que compara partida por partida y no solo el total. Pide a cada contratista detallar preparación de base, cimbras, refuerzo, espesor y resistencia del concreto, acabado y limpieza. Un presupuesto bajo suele omitir nivelación, retiro del concreto viejo o el cargo de bomba, y esos extras aparecen después como cargos adicionales.',
    },
    {
      type: 'list',
      items: [
        'Permisos: muchas ciudades los exigen para cocheras, patios unidos a la casa y losas que soportan estructuras; las plataformas pequeñas separadas suelen estar exentas. Presupuesta $50 a $300 cuando se requiera.',
        'Camión bomba: $400 a $800 cuando el camión no alcanza con su canal de descarga.',
        'Retiro de losa vieja: $1 a $3 por pie cuadrado, más tarifas del relleno sanitario.',
        'Bordes engrosados, zapatas, escalones o cenefa estampada aumentan material y mano de obra.',
        'Suelos blandos o de relleno pueden exigir excavación y sustitución por grava antes del colado.',
      ],
    },
    {
      type: 'callout',
      tone: 'note',
      title: 'Por qué varían tanto los precios',
      body: 'El costo depende del precio local del concreto premezclado, combustible, disponibilidad de cuadrillas y acceso a la obra. Usa estos rangos como guía y confirma con dos o tres proveedores y contratistas locales.',
    },
    {
      type: 'paragraph',
      text: 'Programa el colado en clima templado cuando puedas; muchas mezclas se colocan bien entre 50°F y 80°F. El calor acelera el fraguado y puede requerir retardante o empezar temprano, mientras que el frío exige agua caliente, mantas y costo extra. Confirma también quién llama al 811 para marcar servicios antes de excavar.',
    },
    { type: 'heading', level: 2, id: 'faq', text: 'Preguntas frecuentes' },
    {
      type: 'faq',
      items: [
        {
          question: '¿Cuánto cuesta una losa de concreto de 10×10?',
          answer: 'Una losa de 10×10 a 4 pulgadas requiere unas 1,36 yardas cúbicas (con 10 % de merma): entre $190 y $250 de material o $750–$1200 instalada profesionalmente.',
        },
        {
          question: '¿Cuánto sube el precio pasar de 4 a 6 pulgadas?',
          answer: 'Pasar de 4 a 6 pulgadas aumenta el volumen de concreto en un 50 % exacto, lo que suele sumar entre $2 y $4 por pie cuadrado al presupuesto.',
        },
        {
          question: '¿Una cochera de concreto es más barata que una de asfalto?',
          answer: 'El asfalto cuesta normalmente $3 a $7 por pie cuadrado instalado y el concreto $6 a $12, pero el concreto dura más y exige menos mantenimiento. En 25 a 30 años, el concreto suele ser el costo total más bajo.',
        },
        {
          question: '¿Necesito permiso para una losa de concreto?',
          answer: 'Depende del tamaño y del uso. Las cocheras, plataformas estructurales y patios unidos a la casa suelen requerir permiso; las plataformas pequeñas separadas pueden no necesitarlo. Llama al departamento de construcción local antes de pedir concreto.',
        },
        {
          question: '¿Cuánto cuesta una losa de concreto de 20×20 pies?',
          answer: 'Una losa de 20×20 pies a 4 pulgadas de espesor necesita 5,43 yardas cúbicas con 10% de desperdicio: entre $760 y $1,005 solo de material premezclado, o entre $2,400 y $4,800 instalada por un profesional.',
        },
      ],
    },
  ],
};

const slabCostPt: ArticleTranslation = {
  imageAlt: 'Laje de garagem em concreto e comparativo de custos por pé quadrado e jarda cúbica',
  ogImageAlt: 'Laje de garagem em concreto e comparativo de custos por pé quadrado e jarda cúbica',
  title: 'Guia de custos de lajes e entradas de concreto: preço por m² e jarda',
  description:
    'Estime quanto custa uma laje ou entrada de concreto nos EUA: concreto usinado por jarda ($140–$185), mão de obra ($6–$12/sq ft) e tabela por tamanho.',
  excerpt:
    'Comparativo de preços entre material e obra instalada para lajes 10×10, pátios 12×12 e garagens 20×20.',
  readingTimeMinutes: 5,
  blocks: [
    { type: 'heading', level: 2, id: 'average-slab-cost', text: 'Quanto custa uma laje ou entrada de concreto' },
    {
      type: 'paragraph',
      text: 'Nos EUA, uma laje padrão de 4 polegadas instalada custa em média de US$ 6 a US$ 12 por pé quadrado (material + mão de obra). Comprando apenas o concreto usinado, o valor fica em torno de US$ 140 a US$ 185 por jarda cúbica.',
    },
    {
      type: 'callout',
      tone: 'note',
      title: 'Resumo de orçamento rápido',
      body: 'Base 10 × 10 ft (4 pol): US$ 190–250 só material ou US$ 750–1200 instalada. Garagem 20 × 20 ft: US$ 760–1500 só concreto ou US$ 2400–6000 instalada.',
    },
    { type: 'heading', level: 2, id: 'material-vs-installed', text: 'Custo apenas do material vs. obra instalada' },
    {
      type: 'list',
      items: [
        'Concreto usinado: US$ 140–185 por jarda cúbica (além de taxa de entrega fracionada abaixo de 3–5 jardas).',
        'Sacos de 80 lb: cerca de US$ 6–7 por saco (equivalente a US$ 270–315 por jarda cúbica).',
        'Armação e sub-base: tela/vergalhão (US$ 0,60–1,20/sq ft) e brita compactada (US$ 1–2/sq ft).',
        'Acabamento estampado ou colorido: adiciona US$ 4–10 por pé quadrado.',
      ],
    },
    { type: 'heading', level: 2, id: 'cost-by-size-table', text: 'Tabela de custos por tamanho de laje (4 pol)' },
    {
      type: 'table',
      headers: ['Tamanho (4 pol)', 'Área (sq ft)', 'Jardas (+10%)', 'Só material', 'Instalado ($6–$12/sq ft)'],
      rows: [
        ['10 × 10 ft', '100', '1,36 yd³', '$190–$250', '$750–$1200'],
        ['12 × 12 ft', '144', '1,96 yd³', '$275–$365', '$900–$1750'],
        ['20 × 10 ft', '200', '2,72 yd³', '$380–$505', '$1200–$2400'],
        ['20 × 20 ft', '400', '5,43 yd³', '$760–$1005', '$2400–$4800'],
      ],
    },
    { type: 'calculator-cta', view: 'concrete-slab-calculator', title: 'Calcule o custo da sua laje na calculadora 3D', body: 'Ative a estimativa de custo na calculadora para multiplicar o volume pelo preço do seu fornecedor.' },
    { type: 'heading', level: 2, id: 'ways-to-save', text: 'Como economizar mantendo a qualidade' },
    {
      type: 'list',
      items: [
        'Nivele e compacte a brita antes da entrega para evitar desperdício de concreto em buracos.',
        'Combine concretagens no mesmo dia para atingir o volume mínimo do caminhão sem taxas extras.',
        'Use 4 polegadas em calçadas e pátios e 5–6 polegadas apenas onde passam veículos.',
      ],
    },
    { type: 'heading', level: 2, id: 'quotes-permits-hidden-costs', text: 'Alvarás, orçamentos e custos ocultos antes de concretar' },
    {
      type: 'paragraph',
      text: 'Orçamentos para a mesma laje podem variar 30% ou mais; compare item por item. Peça a discriminação de preparo da base, fôrmas, armadura, espessura e resistência do concreto, acabamento e limpeza. O preço baixo costuma omitir terraplenagem, remoção do concreto antigo ou taxa de bomba, que aparecem depois como aditivos.',
    },
    {
      type: 'list',
      items: [
        'Alvará: muitas cidades exigem para garagens, pátios ligados à casa e lajes que suportam estruturas; pequenas plataformas isoladas frequentemente são isentas. Reserve de $50 a $300 quando exigido.',
        'Bomba de concreto: $400 a $800 quando o caminhão não alcança com a calha.',
        'Remoção de laje antiga: $1 a $3 por pé quadrado, mais taxa de entulho.',
        'Bordas engrossadas, sapatas, degraus ou faixa estampada aumentam material e mão de obra.',
        'Solo mole ou aterro pode exigir escavação e substituição por brita.',
      ],
    },
    {
      type: 'callout',
      tone: 'note',
      title: 'Por que os preços variam tanto',
      body: 'O custo depende do concreto usinado local, diesel, disponibilidade de equipes e acesso à obra. Use os valores como referência e confirme com dois ou três fornecedores locais.',
    },
    {
      type: 'paragraph',
      text: 'Agende a concretagem em clima ameno, entre 10°C e 27°C. Calor acelera a pega e pode exigir retardador ou início pela manhã; frio exige água aquecida e mantas, com custo extra. Confirme também quem aciona o serviço de marcação de redes antes da escavação.',
    },
    { type: 'heading', level: 2, id: 'faq', text: 'Perguntas frequentes' },
    {
      type: 'faq',
      items: [
        {
          question: 'Quanto custa uma laje de concreto 10×10?',
          answer: 'Uma laje 10×10 de 4 pol usa cerca de 1,36 jarda cúbica (com 10% de perda): cerca de US$ 190–250 em material ou US$ 750–1200 instalada.',
        },
        {
          question: 'Quanto aumenta o custo ao passar de 4 para 6 polegadas?',
          answer: 'Aumentar de 4 para 6 pol eleva o volume de concreto em 50%, somando cerca de US$ 2–4 por pé quadrado.',
        },
        {
          question: 'Garagem de concreto é mais barata que asfalto?',
          answer: 'O asfalto custa cerca de $3 a $7 por pé quadrado instalado e o concreto $6 a $12, mas dura mais e exige menos manutenção. Em 25 a 30 anos, o concreto costuma ser mais econômico.',
        },
        {
          question: 'Preciso de alvará para uma laje de concreto?',
          answer: 'Depende do tamanho e do uso. Garagens, bases estruturais e pátios ligados à casa costumam exigir; pequenas plataformas isoladas podem ser isentas. Consulte a prefeitura antes de encomendar.',
        },
        {
          question: 'Quanto custa uma laje de concreto de 20×20 pés?',
          answer: 'Uma laje de 20×20 pés com 4 polegadas precisa de 5,43 jardas cúbicas com 10% de perda: cerca de $760 a $1 005 só de concreto usinado, ou $2 400 a $4 800 instalada por profissional.',
        },
      ],
    },
  ],
};

const slabCostFr: ArticleTranslation = {
  imageAlt: 'Dalle d’allée en béton avec repères de prix au pied carré et à la verge cube',
  ogImageAlt: 'Dalle d’allée en béton avec repères de prix au pied carré et à la verge cube',
  title: 'Guide des coûts de dalle et allée en béton : prix au pi² et verge³',
  description:
    'Estimez le coût d’une dalle en béton en Amérique du Nord : toupie par verge ($140–$185), pose complète ($6–$12/pi²) et tableau par surface.',
  excerpt:
    'Détail des coûts matériau vs pose clé en main pour une dalle 10×10, terrasse 12×12 et entrée de garage 20×20.',
  readingTimeMinutes: 5,
  blocks: [
    { type: 'heading', level: 2, id: 'average-slab-cost', text: 'Coût moyen d’une dalle ou allée en béton' },
    {
      type: 'paragraph',
      text: 'En Amérique du Nord, une dalle de 4 pouces posée revient généralement entre 6 et 12 $ US par pied carré (matériaux et main-d’œuvre). Pour le béton prêt à l’emploi seul, comptez environ 140 à 185 $ US par verge cube.',
    },
    {
      type: 'callout',
      tone: 'note',
      title: 'Repères budgétaires rapides',
      body: 'Dalle 10 × 10 pi (4 po) : 190–250 $ en matériau ou 750–1200 $ posée. Entrée 20 × 20 pi : 760–1500 $ en matériau ou 2400–6000 $ posée.',
    },
    { type: 'heading', level: 2, id: 'material-vs-installed', text: 'Matériau seul vs dalle posée par un pro' },
    {
      type: 'list',
      items: [
        'Béton en toupie : 140–185 $ US / vg³ (plus frais de petit chargement sous 3 à 5 verges).',
        'Sacs de 80 lb : environ 6–7 $ par sac (~270–315 $ par verge cube équivalente).',
        'Armature et assise : treillis ou barres (0,60–1,20 $/pi²) et gravier compacté (1–2 $/pi²).',
        'Finition décorative : béton estampé ou teinté ajoute 4–10 $ US par pied carré.',
      ],
    },
    { type: 'heading', level: 2, id: 'cost-by-size-table', text: 'Tableau des coûts par taille de dalle (4 po)' },
    {
      type: 'table',
      headers: ['Dimensions (4 po)', 'Surface (pi²)', 'Verges (+10 %)', 'Matériau seul', 'Posée ($6–$12/pi²)'],
      rows: [
        ['10 × 10 pi', '100', '1,36 vg³', '$190–$250', '$750–$1200'],
        ['12 × 12 pi', '144', '1,96 vg³', '$275–$365', '$900–$1750'],
        ['20 × 10 pi', '200', '2,72 vg³', '$380–$505', '$1200–$2400'],
        ['20 × 20 pi', '400', '5,43 vg³', '$760–$1005', '$2400–$4800'],
      ],
    },
    { type: 'calculator-cta', view: 'concrete-slab-calculator', title: 'Estimez le coût exact de votre dalle en 3D', body: 'Activez le module de coût dans notre calculateur pour multiplier le volume par votre tarif local.' },
    { type: 'heading', level: 2, id: 'ways-to-save', text: 'Comment réduire le budget sans perdre en solidité' },
    {
      type: 'list',
      items: [
        'Nivelez et compactez le gravier vous-même avant la livraison afin d’éviter toute surconsommation.',
        'Regroupez terrasse et allée dans une seule livraison pour éviter les frais de petit volume.',
        'Gardez 4 pouces pour les zones piétonnes et 5–6 pouces armés uniquement pour les véhicules.',
      ],
    },
    { type: 'heading', level: 2, id: 'quotes-permits-hidden-costs', text: 'Permis, devis et coûts cachés avant de couler' },
    {
      type: 'paragraph',
      text: 'Pour une même dalle, les devis écrits varient de 30 % ou plus : comparez ligne par ligne. Demandez le détail du terrassement, du coffrage, des armatures, de l’épaisseur et de la résistance du béton, de la finition et du nettoyage. Un devis bas omet souvent le nivellement, l’évacuation de l’ancienne dalle ou la pompe, facturés ensuite en avenants.',
    },
    {
      type: 'list',
      items: [
        'Permis : souvent exigé pour allées carrossables, terrasses attenantes et dalles portant une structure ; les petites dalles isolées sont parfois dispensées. Prévoir 50 à 300 $ si nécessaire.',
        'Pompe à béton : 400 à 800 $ quand le camion n’atteint pas la zone avec sa goulotte.',
        'Démolition de l’ancienne dalle : 1 à 3 $ par pied carré, plus frais de décharge.',
        'Nervures, semelles, marches ou bordure imprimée augmentent matériaux et main-d’œuvre.',
        'Un sol mou ou remblayé peut exiger excavation et remplacement par du gravier.',
      ],
    },
    {
      type: 'callout',
      tone: 'note',
      title: 'Pourquoi les prix varient autant',
      body: 'Le coût dépend du béton local, du carburant, des équipes disponibles et de l’accès. Utilisez ces fourchettes comme repère puis confirmez avec deux ou trois fournisseurs locaux.',
    },
    {
      type: 'paragraph',
      text: 'Coulez par temps doux, idéalement entre 50 °F et 80 °F. La chaleur accélère la prise et peut imposer un retardateur ou un départ matinal ; le gel exige eau chaude et couvertures, donc un surcoût. Vérifiez aussi qui fait repérer les réseaux avant les travaux.',
    },
    { type: 'heading', level: 2, id: 'faq', text: 'Foire aux questions' },
    {
      type: 'faq',
      items: [
        {
          question: 'Combien coûte une dalle de béton de 10×10 pi ?',
          answer: 'Une dalle de 10×10 à 4 po demande 1,36 verge cube (avec 10 % de perte) : environ 190–250 $ en béton seul ou 750–1200 $ posée.',
        },
        {
          question: 'Quel surcoût pour passer de 4 à 6 pouces ?',
          answer: 'Passer à 6 po augmente le volume de béton de 50 %, soit environ 2 à 4 $ US supplémentaires par pied carré.',
        },
        {
          question: 'Une allée en béton coûte-t-elle moins cher qu’en asphalte ?',
          answer: 'L’asphalte coûte environ 3 à 7 $ par pied carré posé, le béton 6 à 12 $, mais il dure plus longtemps avec moins d’entretien. Sur 25 à 30 ans, le béton revient souvent moins cher.',
        },
        {
          question: 'Faut-il un permis pour une dalle béton ?',
          answer: 'Cela dépend de la taille et de l’usage. Allées carrossables, dalles porteuses et terrasses attenantes en demandent souvent un ; les petites dalles isolées peuvent en être dispensées. Renseignez-vous auprès de la mairie.',
        },
        {
          question: 'Combien coûte une dalle béton de 20 × 20 pieds ?',
          answer: 'Une dalle de 20 × 20 pieds sur 4 pouces demande 5,43 verges cubes avec 10 % de perte : environ 760 à 1 005 $ de béton prêt à l’emploi seul, ou 2 400 à 4 800 $ posée par un professionnel.',
        },
      ],
    },
  ],
};

const slabCostDe: ArticleTranslation = {
  imageAlt: 'Beton-Einfahrtsplatte mit US-Kostenrichtwerten pro Quadratfuß und Kubikyard',
  ogImageAlt: 'Beton-Einfahrtsplatte mit US-Kostenrichtwerten pro Quadratfuß und Kubikyard',
  title: 'Betonplatten- & Einfahrtskosten: Preis pro Quadratfuß & Kubikyard',
  description:
    'Was kostet eine Betonplatte oder Einfahrt in den USA? Transportbeton (140–185 $/yd³), Einbau (6–12 $/sq ft) und Kostenübersicht nach Größe.',
  excerpt:
    'Material- vs. Einbaukosten für 10×10-Fundamente, 12×12-Terrassen und 20×20-Einfahrten inklusive Zuschlägen und Spartipps.',
  readingTimeMinutes: 5,
  blocks: [
    { type: 'heading', level: 2, id: 'average-slab-cost', text: 'Durchschnittskosten für Betonplatten & Einfahrten' },
    {
      type: 'paragraph',
      text: 'Eine fachgerecht verlegte 4-Zoll-Betonplatte kostet in den USA typischerweise 6 bis 12 US-$ pro Quadratfuß (Material + Arbeit). Reiner Transportbeton liegt meist bei 140 bis 185 US-$ pro Kubikyard.',
    },
    {
      type: 'callout',
      tone: 'note',
      title: 'Schnelle Budget-Richtwerte',
      body: '10 × 10 ft Platte (4 Zoll): 190–250 $ nur Beton oder 750–1200 $ eingebaut. 20 × 20 ft Einfahrt: 760–1500 $ nur Beton oder 2400–6000 $ komplett.',
    },
    { type: 'heading', level: 2, id: 'material-vs-installed', text: 'Reine Materialkosten vs. schlüsselfertiger Einbau' },
    {
      type: 'list',
      items: [
        'Transportbeton: 140–185 $ pro Kubikyard (zuzüglich Mindermengengebühr unter 3–5 yd³).',
        '80-lb-Sackware: ca. 6–7 $ pro Sack (entspricht ~270–315 $ pro Kubikyard).',
        'Bewehrung & Unterbau: Baustahlmatte/Bewehrung (0,60–1,20 $/sq ft) und verdichteter Schotter (1–2 $/sq ft).',
        'Stempelbeton / Dekor: erhöht den Preis um 4–10 $ pro Quadratfuß.',
      ],
    },
    { type: 'heading', level: 2, id: 'cost-by-size-table', text: 'Kostentabelle nach Plattengröße (4 Zoll Dicke)' },
    {
      type: 'table',
      headers: ['Größe (4 Zoll)', 'Fläche (sq ft)', 'Kubikyard (+10 %)', 'Nur Material', 'Eingebaut ($6–$12/sq ft)'],
      rows: [
        ['10 × 10 ft', '100', '1,36 yd³', '$190–$250', '$750–$1200'],
        ['12 × 12 ft', '144', '1,96 yd³', '$275–$365', '$900–$1750'],
        ['20 × 10 ft', '200', '2,72 yd³', '$380–$505', '$1200–$2400'],
        ['20 × 20 ft', '400', '5,43 yd³', '$760–$1005', '$2400–$4800'],
      ],
    },
    { type: 'calculator-cta', view: 'concrete-slab-calculator', title: 'Betonkosten direkt im 3D-Rechner ermitteln', body: 'Aktivieren Sie die Kostenschätzung, um Bestellvolumen und Lieferantenpreis sofort zu berechnen.' },
    { type: 'heading', level: 2, id: 'ways-to-save', text: 'So sparen Sie ohne Qualitätseinbußen' },
    {
      type: 'list',
      items: [
        'Schotterbett selbst sauber abziehen und verdichten, damit keine Mehrkubikmeter durch Unebenheiten anfallen.',
        'Mehrere Teilflächen am selben Tag gießen, um Mindermengenzuschläge zu vermeiden.',
        'Gehwege bei 4 Zoll belassen und nur befahrene Einfahrten mit 5–6 Zoll und Bewehrung ausführen.',
      ],
    },
    { type: 'heading', level: 2, id: 'quotes-permits-hidden-costs', text: 'Genehmigungen, Angebote und versteckte Kosten' },
    {
      type: 'paragraph',
      text: 'Angebote für dieselbe Platte können um 30 % oder mehr abweichen; vergleichen Sie Position für Position. Lassen Sie Untergrundvorbereitung, Schalung, Bewehrung, Dicke und Festigkeit des Betons, Oberfläche und Reinigung einzeln auflisten. Günstige Angebote lassen oft Planieren, Abtransport der alten Platte oder Pumpenkosten weg, die später als Nachträge kommen.',
    },
    {
      type: 'list',
      items: [
        'Genehmigung: Städte verlangen sie häufig für Einfahrten, hausnahe Terrassen und Platten unter Bauwerken; kleine freistehende Flächen sind oft ausgenommen. 50 bis 300 $ einplanen.',
        'Betonpumpe: 400 bis 800 $, wenn der Mischer die Fläche mit der Rutsche nicht erreicht.',
        'Abbruch alter Platten: 1 bis 3 $ pro Quadratfuß plus Deponiekosten.',
        'Verstärkte Ränder, Fundamente, Stufen oder Stempelmuster erhöhen Material und Arbeit.',
        'Weicher oder aufgefüllter Boden kann Austausch gegen Kies erfordern.',
      ],
    },
    {
      type: 'callout',
      tone: 'note',
      title: 'Warum die Preise so schwanken',
      body: 'Der Preis hängt von lokalem Transportbeton, Treibstoff, verfügbaren Teams und Zugang ab. Nutzen Sie die Spannen als Orientierung und fragen Sie zwei bis drei lokale Anbieter.',
    },
    {
      type: 'paragraph',
      text: 'Planen Sie bei mildem Wetter, idealerweise 10 bis 27 °C. Hitze beschleunigt das Erstarren und erfordert Verzögerer oder frühen Start; Frost braucht warmes Wasser und Abdeckung und kostet mehr. Klären Sie auch, wer vor dem Aushub Leitungen markieren lässt.',
    },
    { type: 'heading', level: 2, id: 'faq', text: 'Häufig gestellte Fragen' },
    {
      type: 'faq',
      items: [
        {
          question: 'Was kostet eine 10×10-Betonplatte?',
          answer: 'Bei 4 Zoll Dicke benötigt eine 10×10-Platte rund 1,36 Kubikyard (inkl. 10 % Reserve): etwa 190–250 $ für Beton oder 750–1200 $ komplett verlegt.',
        },
        {
          question: 'Wie viel teurer sind 6 Zoll statt 4 Zoll Dicke?',
          answer: '6 Zoll erfordern genau 50 % mehr Beton, was etwa 2–4 $ pro Quadratfuß Mehrkosten bedeutet.',
        },
        {
          question: 'Ist eine Betoneinfahrt günstiger als Asphalt?',
          answer: 'Asphalt kostet etwa 3 bis 7 $ pro Quadratfuß, Beton 6 bis 12 $, hält aber länger und braucht weniger Pflege. Über 25 bis 30 Jahre ist Beton oft insgesamt günstiger.',
        },
        {
          question: 'Brauche ich eine Genehmigung für eine Betonplatte?',
          answer: 'Das hängt von Größe und Nutzung ab. Einfahrten, tragende Platten und hausnahe Terrassen brauchen oft eine Genehmigung; kleine freistehende Flächen manchmal nicht. Fragen Sie vor der Bestellung beim Bauamt nach.',
        },
        {
          question: 'Was kostet eine Betonplatte von 20 × 20 Fuß?',
          answer: 'Eine Platte von 20 × 20 Fuß in 4 Zoll Dicke braucht 5,43 Kubikyard mit 10 % Reserve: etwa 760 bis 1 005 $ nur für Transportbeton oder 2 400 bis 4 800 $ schlüsselfertig verlegt.',
        },
      ],
    },
  ],
};

const slabCostArticle: ArticleDefinition = {
  lang: 'en',
  translationGroup: 'concrete-slab-cost-guide',
  slug: 'concrete-slab-and-driveway-cost-guide',
  category: 'concrete',
  title: 'Concrete Slab & Driveway Cost Guide: Price Per Sq Ft & Yard',
  description:
    'Estimate concrete slab, pad, and driveway costs: ready-mix price per cubic yard ($140–$185), installed cost per sq ft ($6–$12), and size-by-size chart.',
  excerpt:
    'Compare ready-mix material costs vs. installed contractor pricing ($6–$12/sq ft) for 10×10 pads, 12×12 patios, and 20×20 driveways, plus tips to avoid short-load fees.',
  publishedAt: '2026-12-16',
  readingTimeMinutes: 2,
  image: SLAB_COST_HERO_IMAGE,
  ogImage: SLAB_COST_HERO_IMAGE,
  featured: false,
  includeFaqSchema: true,
  relatedCalculatorViews: ['concrete-slab-calculator'],
  relatedArticleSlugs: ['how-to-calculate-yards-of-concrete', 'how-much-concrete-do-i-need-for-a-10x10-slab'],
  localized: { es: slabCostEs, pt: slabCostPt, fr: slabCostFr, de: slabCostDe },
  blocks: [
    { type: 'heading', level: 2, id: 'average-slab-cost', text: 'Average concrete slab, pad & driveway cost' },
    {
      type: 'paragraph',
      text: 'In the United States, a professionally poured 4-inch concrete slab or patio pad typically costs $6 to $12 per square foot installed (including grading, formwork, concrete, and a broom finish). If you only buy ready-mix concrete for a DIY pour, expect $140 to $185 per cubic yard.',
    },
    {
      type: 'callout',
      tone: 'note',
      title: 'Quick cost benchmarks by project',
      body: '10 × 10 ft pad (4 in): $190–$250 ready-mix material or $750–$1,200 installed. 20 × 20 ft driveway (4–6 in): $760–$1,500 ready-mix material or $2,400–$6,000 installed.',
    },
    { type: 'heading', level: 2, id: 'material-vs-installed', text: 'Material-only vs. installed concrete slab cost' },
    {
      type: 'list',
      items: [
        'Ready-mix concrete delivery: $140–$185 per cubic yard, plus a $50–$150 short-load fee if ordering under 3 to 5 yards.',
        'Bagged 80 lb concrete (for small pads under 1.5 yd³): $6–$7 per bag (~$270–$315 per cubic yard equivalent).',
        'Rebar / wire mesh & gravel base: add $0.60–$1.20/sq ft for steel reinforcement and $1–$2/sq ft for a 4-inch compacted stone subbase.',
        'Decorative finishes: stamped, colored, or exposed aggregate concrete typically adds $4–$10/sq ft.',
      ],
    },
    { type: 'heading', level: 2, id: 'cost-by-size-table', text: 'Concrete slab cost chart by dimensions (4 in thick)' },
    {
      type: 'table',
      headers: ['Slab / pad size', 'Area (sq ft)', 'Yards (+10% waste)', 'Material only', 'Installed ($6–$12/sq ft)'],
      rows: [
        ['10 × 10 ft', '100', '1.36 yd³', '$190–$250', '$750–$1,200'],
        ['12 × 12 ft', '144', '1.96 yd³', '$275–$365', '$900–$1,750'],
        ['20 × 10 ft', '200', '2.72 yd³', '$380–$505', '$1,200–$2,400'],
        ['20 × 20 ft', '400', '5.43 yd³', '$760–$1,005', '$2,400–$4,800'],
      ],
    },
    {
      type: 'calculator-cta',
      view: 'concrete-slab-calculator',
      title: 'Calculate your exact concrete slab cost in 3D',
      body: 'Enter your slab dimensions and check "Estimate Material Cost" to multiply total cubic yards (with waste) by your local supplier price.',
    },
    { type: 'heading', level: 2, id: 'ways-to-save', text: 'How to lower your concrete slab cost safely' },
    {
      type: 'list',
      items: [
        'Prep and compact the gravel base accurately yourself so uneven low spots do not eat extra concrete.',
        'Combine a patio pad and walkway into a single pour to clear minimum truckload thresholds and avoid short-load fees.',
        'Use 4 inches for walkways and shed pads, reserving 5–6 inch reinforced pours for driveways and heavy vehicles.',
      ],
    },
    { type: 'heading', level: 2, id: 'quotes-permits-hidden-costs', text: 'Permits, quotes & hidden costs to check before you pour' },
    {
      type: 'paragraph',
      text: 'Written quotes for the same slab can differ by 30% or more, so compare line by line rather than by the final number. Ask each contractor to list base preparation, formwork, reinforcement, concrete thickness and strength, finish, and cleanup separately. A low quote often leaves out grading, hauling away old concrete, or a pump fee, and those extras appear later as change orders.',
    },
    {
      type: 'list',
      items: [
        'Permits: many cities require a permit for driveways, patios attached to a house, and any slab that supports a structure; small detached pads are often exempt. Budget $50 to $300 where a permit is required.',
        'Pump truck: $400 to $800 when the truck cannot reach the pour area with its chute.',
        'Old slab removal: $1 to $3 per square foot, plus dump fees.',
        'Thickened edges, footings, steps, or a stamped border add to both material and labor.',
        'Soil problems such as soft clay or fill may require excavation and gravel replacement before the pour.',
      ],
    },
    {
      type: 'callout',
      tone: 'note',
      title: 'Why concrete prices vary so much',
      body: 'Concrete cost depends on local ready-mix prices, fuel surcharges, crew availability, and access to the site. Use the ranges here as a planning guide, then confirm with two or three local suppliers and contractors.',
    },
    {
      type: 'paragraph',
      text: 'Schedule the pour for mild weather when possible; most mixes place well between 50°F and 80°F. Hot weather speeds up setting and may need a retarder or an early-morning start, while freezing weather requires heated water, blankets, and extra cost. Also confirm who is responsible for calling 811 to mark utility lines before excavation.',
    },
    { type: 'heading', level: 2, id: 'faq', text: 'Frequently asked questions' },
    {
      type: 'faq',
      items: [
        {
          question: 'How much does a 10×10 concrete slab cost?',
          answer: 'A 10×10 slab at 4 inches thick uses 1.36 cubic yards (with 10% waste): roughly $190–$250 for ready-mix material only, or $750–$1,200 professionally installed.',
        },
        {
          question: 'How much more does a 6-inch driveway cost than a 4-inch slab?',
          answer: 'Stepping up from 4 to 6 inches increases concrete volume by exactly 50%, adding roughly $2 to $4 per square foot to total project cost.',
        },
        {
          question: 'Is a concrete driveway cheaper than asphalt?',
          answer: 'Asphalt usually costs $3 to $7 per square foot installed and concrete $6 to $12, but concrete lasts longer with less maintenance. Over 25 to 30 years, concrete is often the lower total cost.',
        },
        {
          question: 'Do I need a permit for a concrete slab?',
          answer: 'It depends on size and use. Driveways, structural pads, and patios attached to a house often need a permit, while small detached pads may not. Call your local building department before you order concrete.',
        },
        {
          question: 'How much does a 20×20 concrete slab cost?',
          answer: 'A 20×20 ft slab at 4 inches thick needs 5.43 cubic yards with 10% waste: about $760 to $1,005 for ready-mix material only, or $2,400 to $4,800 professionally installed.',
        },
      ],
    },
  ],
};

const sonotubeEs: ArticleTranslation = {
  imageAlt: 'Corte de pilares cilíndricos Sonotube de 8, 10 y 12 pulgadas junto a zapata corrida con varilla',
  ogImageAlt: 'Corte de pilares cilíndricos Sonotube de 8, 10 y 12 pulgadas junto a zapata corrida con varilla',
  title: 'Calculadora de Sonotube y zapatas de concreto: pilares, profundidad y sacos',
  description:
    'Calcula el concreto y los sacos de 60 y 80 lb para tubos Sonotube de 8, 10 y 12 pulgadas y zapatas corridas con nuestra fórmula cilíndrica y tabla.',
  excerpt:
    'Volumen por pie de altura para Sonotubes de 8, 10 y 12 pulgadas, cálculo de zapatas corridas de cimentación y consejos sobre línea de heladas.',
  readingTimeMinutes: 2,
  blocks: [
    { type: 'heading', level: 2, id: 'sonotube-formula', text: 'Fórmula de concreto para tubos Sonotube (pilares)' },
    {
      type: 'paragraph',
      text: 'Un tubo Sonotube es un cilindro. Multiplica π (3,1416) por el radio al cuadrado (la mitad del diámetro) y por la profundidad del pilar para obtener el volumen:',
    },
    { type: 'formula', expression: 'Volumen (ft³) = π × (Radio (in)²) × Profundidad (in) ÷ 1728' },
    { type: 'formula', expression: 'Sacos de 80 lb = Volumen (ft³) ÷ 0,60' },
    { type: 'heading', level: 2, id: 'trench-footing-formula', text: 'Cómo calcular zapatas corridas de cimentación' },
    {
      type: 'paragraph',
      text: 'Para una zapata corrida rectangular (como cimentación de muro o cochera), multiplica Largo × Ancho × Profundidad en pies y divide entre 27: por ejemplo, 40 ft × 1,5 ft (18 in) × 1 ft (12 in) = 60 ft³ ÷ 27 = 2,22 yd³ (2,44 yd³ con 10 % de merma).',
    },
    {
      type: 'calculator-cta',
      view: 'concrete-slab-calculator',
      title: 'Calcula zapatas rectangulares al instante en la calculadora 3D',
      body: 'Introduce largo, ancho y altura de la zapata como espesor para obtener yardas y sacos.',
    },
    { type: 'heading', level: 2, id: 'sonotube-bag-chart', text: 'Tabla de sacos por diámetro de Sonotube (4 pies de profundidad)' },
    {
      type: 'table',
      headers: ['Diámetro', 'ft³ por pie de alto', 'Volumen a 4 ft', 'Sacos 80 lb (4 ft)', 'Sacos 60 lb (4 ft)'],
      rows: [
        ['8 in', '0,35 ft³', '1,40 ft³', '3 sacos', '4 sacos'],
        ['10 in', '0,55 ft³', '2,18 ft³', '4 sacos', '5 sacos'],
        ['12 in', '0,79 ft³', '3,14 ft³', '6 sacos', '7 sacos'],
      ],
    },
    { type: 'heading', level: 2, id: 'frost-depth-and-rebar', text: 'Profundidad de heladas y refuerzo con varilla' },
    {
      type: 'list',
      items: [
        'Excava siempre hasta quedar por debajo de la línea de heladas local (36–48 pulgadas en climas fríos) para evitar levantamientos.',
        'Coloca 2 a 4 varillas verticales del #4 en pilares de 10–12 in y dos varillas corridas del #4 en zapatas de cimentación.',
      ],
    },
    { type: 'heading', level: 2, id: 'tube-sizing-and-pouring', text: 'Elegir diámetro de Sonotube, arriostrar y colar' },
    {
      type: 'paragraph',
      text: 'Los tubos Sonotube se venden en diámetros de 8, 10, 12, 14 y 16 pulgadas. Para un poste de 4×4, un tubo de 10 o 12 pulgadas deja suficiente concreto alrededor del poste y la varilla; un poste de 6×6 suele pedir tubo de 12 pulgadas. Cava el hoyo más ancho que el tubo para poder rellenar y arriostrar, y apoya el fondo sobre una capa firme de grava. Deja la parte superior del tubo sobre el nivel del suelo para que la madera nunca quede en tierra húmeda.',
    },
    {
      type: 'list',
      items: [
        'Consulta la profundidad de congelación local y entierra el pilar al menos 6 pulgadas por debajo, o más si lo exige tu departamento de construcción.',
        'Arriostra el tubo a plomo en dos direcciones con estacas y tornillos o cinchos antes de colar.',
        'Vierte por capas de 12 a 18 pulgadas y golpea cada capa con una varilla para sacar el aire y evitar huecos.',
        'Deja 2 a 3 pulgadas de tubo sobre el nivel previsto de concreto y luego enrasa la superficie o dale una ligera pendiente.',
        'Fija una base metálica para poste en el concreto fresco o anclada al pilar curado para que la madera quede sobre el agua.',
        'Espera al menos 24 a 48 horas antes de cargar y respeta el tiempo de curado del saco para la resistencia completa.',
      ],
    },
    {
      type: 'callout',
      tone: 'warning',
      title: 'La profundidad de congelación la fija tu código local',
      body: 'Va de menos de 12 pulgadas en zonas cálidas del sur a 48 pulgadas o más en estados del norte. Pregunta al departamento de construcción local la profundidad requerida antes de cortar el tubo o pedir concreto.',
    },
    {
      type: 'paragraph',
      text: 'Para estimar una terraza completa, multiplica el volumen por pilar por el número de pilares y suma 10% por desperdicio y fondos irregulares. El volumen crece con el cuadrado del diámetro: un tubo de 12 pulgadas contiene unas 2,25 veces más concreto por pie que uno de 8 pulgadas. Pide los sacos después de confirmar diámetro, profundidad y cantidad.',
    },
    { type: 'heading', level: 2, id: 'faq', text: 'Preguntas frecuentes' },
    {
      type: 'faq',
      items: [
        {
          question: '¿Cuántos sacos de concreto lleva un Sonotube de 12 pulgadas por 4 pies?',
          answer: 'Un tubo de 12 pulgadas y 4 pies (48 in) contiene 3,14 ft³ de concreto, equivalentes a 6 sacos de 80 lb o 7 sacos de 60 lb.',
        },
        {
          question: '¿Cuántos sacos lleva un Sonotube de 8 pulgadas por 4 pies?',
          answer: 'Un tubo de 8 pulgadas y 4 pies necesita 1,40 ft³ de concreto: 3 sacos de 80 lb o 4 sacos de 60 lb.',
        },
        {
          question: '¿Cuántos sacos de concreto para un Sonotube de 10 pulgadas y 4 pies de profundidad?',
          answer: 'Un tubo de 10 pulgadas lleno 4 pies contiene unos 2,18 pies cúbicos, es decir 4 sacos de 80 lb o 5 sacos de 60 lb. Agrega un saco extra si el fondo del hoyo es irregular.',
        },
        {
          question: '¿Puedo apoyar el poste de la terraza sobre un pilar de concreto en vez de enterrarlo?',
          answer: 'Sí. Una base metálica anclada al pilar mantiene la madera arriba del concreto y lejos del agua estancada, lo que reduce la pudrición. Deja un pequeño drenaje y fija la base con los anclajes aprobados del fabricante.',
        },
      ],
    },
  ],
};

const sonotubePt: ArticleTranslation = {
  imageAlt: 'Corte de tubulões Sonotube de 8, 10 e 12 polegadas ao lado de sapata corrida armada',
  ogImageAlt: 'Corte de tubulões Sonotube de 8, 10 e 12 polegadas ao lado de sapata corrida armada',
  title: 'Calculadora de Sonotube e sapatas de concreto: pilares e sacos',
  description:
    'Calcule o concreto e sacos de 60 e 80 lb para tubos Sonotube de 8, 10 e 12 polegadas e sapatas corridas com fórmula cilíndrica e tabela.',
  excerpt:
    'Volume por pé de altura para tubos de 8, 10 e 12 pol, cálculo de sapatas corridas e orientações sobre profundidade de geada e aço.',
  readingTimeMinutes: 2,
  blocks: [
    { type: 'heading', level: 2, id: 'sonotube-formula', text: 'Fórmula de concreto para tubos Sonotube (pilares)' },
    {
      type: 'paragraph',
      text: 'Um tubo Sonotube é um cilindro: multiplique π (3,1416) pelo raio ao quadrado e pela altura preenchida para achar o volume exato:',
    },
    { type: 'formula', expression: 'Volume (ft³) = π × (Raio (in)²) × Profundidade (in) ÷ 1728' },
    { type: 'formula', expression: 'Sacos de 80 lb = Volume (ft³) ÷ 0,60' },
    { type: 'heading', level: 2, id: 'trench-footing-formula', text: 'Como calcular sapatas corridas de fundação' },
    {
      type: 'paragraph',
      text: 'Para uma sapata retangular contínua, multiplique Comprimento × Largura × Altura em pés e divida por 27. Exemplo: 40 ft × 1,5 ft (18 in) × 1 ft (12 in) = 60 ft³ ÷ 27 = 2,22 yd³ (2,44 yd³ com 10% de perda).',
    },
    {
      type: 'calculator-cta',
      view: 'concrete-slab-calculator',
      title: 'Calcule sapatas retangulares na calculadora 3D',
      body: 'Insira comprimento, largura e altura da sapata para obter jardas e sacos instantaneamente.',
    },
    { type: 'heading', level: 2, id: 'sonotube-bag-chart', text: 'Tabela de sacos por diâmetro (4 pés de profundidade)' },
    {
      type: 'table',
      headers: ['Diâmetro', 'ft³ por pé', 'Volume em 4 ft', 'Sacos 80 lb (4 ft)', 'Sacos 60 lb (4 ft)'],
      rows: [
        ['8 in', '0,35 ft³', '1,40 ft³', '3 sacos', '4 sacos'],
        ['10 in', '0,55 ft³', '2,18 ft³', '4 sacos', '5 sacos'],
        ['12 in', '0,79 ft³', '3,14 ft³', '6 sacos', '7 sacos'],
      ],
    },
    { type: 'heading', level: 2, id: 'frost-depth-and-rebar', text: 'Profundidade e armadura de aço' },
    {
      type: 'list',
      items: [
        'Apoie sempre a base abaixo da linha de congelamento local (36–48 pol em regiões frias).',
        'Utilize 2 a 4 barras verticais #4 nos pilares de 10–12 pol e duas barras contínuas #4 nas sapatas corridas.',
      ],
    },
    { type: 'heading', level: 2, id: 'tube-sizing-and-pouring', text: 'Escolher diâmetro do Sonotube, escorar e concretar' },
    {
      type: 'paragraph',
      text: 'Os tubos Sonotube vêm em diâmetros de 8, 10, 12, 14 e 16 polegadas. Para poste de 4×4, um tubo de 10 ou 12 polegadas deixa concreto suficiente ao redor do poste e da barra; poste de 6×6 pede tubo de 12 polegadas. Cave mais largo que o tubo para reaterrar e escorar, e apoie o fundo em brita firme. Deixe o topo do tubo acima do nível do solo para a madeira não ficar em terra úmida.',
    },
    {
      type: 'list',
      items: [
        'Confira a profundidade de congelamento local e enterre a base pelo menos 15 cm abaixo dela, ou mais se a prefeitura exigir.',
        'Escore o tubo em prumo em duas direções com estacas e parafusos ou cintas antes de concretar.',
        'Despeje em camadas de 30 a 45 cm e socade cada uma com haste para eliminar bolhas.',
        'Deixe 5 a 8 cm de tubo acima do nível previsto e depois desempenhe a superfície levemente inclinada.',
        'Fixe uma base metálica para poste no concreto fresco ou chumbada ao pilar curado.',
        'Espere 24 a 48 horas antes de carregar e siga o tempo de cura do saco.',
      ],
    },
    {
      type: 'callout',
      tone: 'warning',
      title: 'A profundidade de congelamento vem do código local',
      body: 'Varia de menos de 30 cm em regiões quentes a 1,2 m ou mais em regiões frias. Pergunte à prefeitura antes de cortar o tubo ou encomendar concreto.',
    },
    {
      type: 'paragraph',
      text: 'Para estimar o deck, multiplique o volume por pilar pelo número de pilares e acrescente 10% para perdas e fundos irregulares. O volume cresce com o quadrado do diâmetro: um tubo de 12 polegadas contém cerca de 2,25 vezes mais concreto por pé que um de 8 polegadas. Encomende os sacos após confirmar diâmetro, profundidade e quantidade.',
    },
    { type: 'heading', level: 2, id: 'faq', text: 'Perguntas frequentes' },
    {
      type: 'faq',
      items: [
        {
          question: 'Quantos sacos vão em um Sonotube de 12 pol por 4 pés?',
          answer: 'Um tubo de 12 pol com 4 ft de altura exige 3,14 ft³ de concreto — cerca de 6 sacos de 80 lb ou 7 sacos de 60 lb.',
        },
        {
          question: 'Quantos sacos vão em um Sonotube de 8 pol por 4 pés?',
          answer: 'São necessários 1,40 ft³ de concreto, o que equivale a 3 sacos de 80 lb ou 4 sacos de 60 lb.',
        },
        {
          question: 'Quantos sacos para um Sonotube de 10 polegadas com 4 pés?',
          answer: 'O tubo contém cerca de 2,18 ft³, ou 4 sacos de 80 lb / 5 sacos de 60 lb. Acrescente um saco se o fundo do buraco for irregular.',
        },
        {
          question: 'Posso apoiar o poste sobre o pilar de concreto em vez de enterrar?',
          answer: 'Sim. Uma base metálica chumbada mantém a madeira acima do concreto e longe de água parada, reduzindo a podridão. Deixe um vão de drenagem e use os chumbadores aprovados pelo fabricante.',
        },
      ],
    },
  ],
};

const sonotubeFr: ArticleTranslation = {
  imageAlt: 'Coupe de piliers Sonotube de 8, 10 et 12 pouces à côté d’une semelle filante armée',
  ogImageAlt: 'Coupe de piliers Sonotube de 8, 10 et 12 pouces à côté d’une semelle filante armée',
  title: 'Calculateur Sonotube et semelles béton : piliers, profondeur et sacs',
  description:
    'Calculez le volume et les sacs de 60 et 80 lb pour tubes Sonotube de 8, 10 et 12 pouces et semelles filantes avec formule cylindrique et tableau.',
  excerpt:
    'Volume par pied de hauteur pour tubes Sonotube 8, 10 et 12 po, calcul de semelle filante et repères de hors-gel.',
  readingTimeMinutes: 2,
  blocks: [
    { type: 'heading', level: 2, id: 'sonotube-formula', text: 'Formule béton pour tubes Sonotube (piliers)' },
    {
      type: 'paragraph',
      text: 'Un coffrage Sonotube est un cylindre : multipliez π (3,1416) par le rayon au carré puis par la hauteur coulée :',
    },
    { type: 'formula', expression: 'Volume (pi³) = π × (Rayon (po)²) × Profondeur (po) ÷ 1728' },
    { type: 'formula', expression: 'Sacs de 80 lb = Volume (pi³) ÷ 0,60' },
    { type: 'heading', level: 2, id: 'trench-footing-formula', text: 'Calculer une semelle filante en tranchée' },
    {
      type: 'paragraph',
      text: 'Pour une semelle rectangulaire continue, multipliez Longueur × Largeur × Hauteur en pieds et divisez par 27 : ex. 40 pi × 1,5 pi (18 po) × 1 pi (12 po) = 60 pi³ ÷ 27 = 2,22 vg³ (2,44 vg³ avec 10 % de perte).',
    },
    {
      type: 'calculator-cta',
      view: 'concrete-slab-calculator',
      title: 'Estimez vos semelles rectangulaires dans l’outil 3D',
      body: 'Saisissez longueur, largeur et hauteur de la semelle pour obtenir verges et sacs.',
    },
    { type: 'heading', level: 2, id: 'sonotube-bag-chart', text: 'Tableau des sacs par diamètre (profondeur 4 pieds)' },
    {
      type: 'table',
      headers: ['Diamètre', 'pi³ par pied', 'Volume à 4 pi', 'Sacs 80 lb (4 pi)', 'Sacs 60 lb (4 pi)'],
      rows: [
        ['8 po', '0,35 pi³', '1,40 pi³', '3 sacs', '4 sacs'],
        ['10 po', '0,55 pi³', '2,18 pi³', '4 sacs', '5 sacs'],
        ['12 po', '0,79 pi³', '3,14 pi³', '6 sacs', '7 sacs'],
      ],
    },
    { type: 'heading', level: 2, id: 'frost-depth-and-rebar', text: 'Profondeur hors-gel et ferraillage' },
    {
      type: 'list',
      items: [
        'Descendez toujours sous la profondeur de gel locale (36–48 po en climat froid).',
        'Ajoutez 2 à 4 barres verticales #4 dans les piliers de 10–12 po et deux barres filantes #4 en semelle.',
      ],
    },
    { type: 'heading', level: 2, id: 'tube-sizing-and-pouring', text: 'Choisir le diamètre du Sonotube, étayer et couler' },
    {
      type: 'paragraph',
      text: 'Les tubes Sonotube existent en 8, 10, 12, 14 et 16 pouces de diamètre. Pour un poteau 4×4, un tube de 10 ou 12 pouces laisse assez de béton autour du poteau et de l’armature ; un poteau 6×6 demande plutôt 12 pouces. Creusez plus large que le tube pour remblayer et étayer, et posez le fond sur une couche ferme de gravier. Le haut du tube doit dépasser le sol pour que le bois ne reste pas dans la terre humide.',
    },
    {
      type: 'list',
      items: [
        'Vérifiez la profondeur de gel locale et enterrez le fût au moins 6 pouces en dessous, ou plus si la mairie l’exige.',
        'Étayez le tube d’aplomb dans deux directions avec piquets et vis ou sangles avant le coulage.',
        'Coulez par couches de 12 à 18 pouces et piquez chacune pour chasser l’air.',
        'Laissez 2 à 3 pouces de tube au-dessus du niveau prévu, puis arasez ou donnez une légère pente.',
        'Fixez un support métallique dans le béton frais ou ancré au fût durci pour garder le poteau hors de l’eau.',
        'Attendez 24 à 48 heures avant de charger et respectez le temps de cure indiqué sur le sac.',
      ],
    },
    {
      type: 'callout',
      tone: 'warning',
      title: 'La profondeur de gel dépend de votre code local',
      body: 'Elle va de moins de 12 pouces dans les régions chaudes à 48 pouces ou plus dans le nord. Demandez la profondeur exigée à votre service d’urbanisme avant de couper le tube ou de commander.',
    },
    {
      type: 'paragraph',
      text: 'Pour une terrasse complète, multipliez le volume par fût par le nombre de fûts et ajoutez 10 % pour pertes et fonds irréguliers. Le volume varie avec le carré du diamètre : un tube de 12 pouces contient environ 2,25 fois plus de béton par pied qu’un tube de 8 pouces. Commandez après avoir confirmé diamètre, profondeur et nombre.',
    },
    { type: 'heading', level: 2, id: 'faq', text: 'Foire aux questions' },
    {
      type: 'faq',
      items: [
        {
          question: 'Combien de sacs pour un Sonotube de 12 po sur 4 pieds ?',
          answer: 'Un tube de 12 po sur 4 pi contient 3,14 pi³ de béton, soit 6 sacs de 80 lb ou 7 sacs de 60 lb.',
        },
        {
          question: 'Combien de sacs pour un Sonotube de 8 po sur 4 pieds ?',
          answer: 'Il faut 1,40 pi³ de béton, soit 3 sacs de 80 lb ou 4 sacs de 60 lb.',
        },
        {
          question: 'Combien de sacs pour un Sonotube de 10 pouces sur 4 pieds ?',
          answer: 'Le tube contient environ 2,18 pi³, soit 4 sacs de 80 lb ou 5 sacs de 60 lb. Ajoutez un sac si le fond du trou est irrégulier.',
        },
        {
          question: 'Peut-on poser le poteau sur le fût béton au lieu de l’enterrer ?',
          answer: 'Oui. Un support métallique ancré au fût garde le bois au-dessus du béton et de l’eau stagnante, ce qui limite la pourriture. Prévoyez un petit drainage et utilisez les ancrages du fabricant.',
        },
      ],
    },
  ],
};

const sonotubeDe: ArticleTranslation = {
  imageAlt: 'Querschnitt von 8-, 10- und 12-Zoll-Sonotube-Punktfundamenten neben einem Streifenfundament',
  ogImageAlt: 'Querschnitt von 8-, 10- und 12-Zoll-Sonotube-Punktfundamenten neben einem Streifenfundament',
  title: 'Sonotube- & Fundament-Betonrechner: Punktfundamente, Tiefe & Säcke',
  description:
    'Berechnen Sie Betonvolumen und 60-/80-lb-Säcke für 8-, 10- und 12-Zoll-Sonotube-Schalungsrohre sowie Streifenfundamente mit Tabelle.',
  excerpt:
    'Volumen pro Fuß Höhe für 8-, 10- und 12-Zoll-Sonotubes, Streifenfundament-Formel sowie Tipps zu Frosttiefe und Bewehrung.',
  readingTimeMinutes: 2,
  blocks: [
    { type: 'heading', level: 2, id: 'sonotube-formula', text: 'Betonformel für Sonotube-Schalungsrohre' },
    {
      type: 'paragraph',
      text: 'Ein Sonotube ist ein Zylinder: Multiplizieren Sie π (3,1416) mit dem Quadrat des Radius und der Füllhöhe:',
    },
    { type: 'formula', expression: 'Volumen (ft³) = π × (Radius (in)²) × Tiefe (in) ÷ 1728' },
    { type: 'formula', expression: '80-lb-Säcke = Volumen (ft³) ÷ 0,60' },
    { type: 'heading', level: 2, id: 'trench-footing-formula', text: 'Streifenfundament berechnen' },
    {
      type: 'paragraph',
      text: 'Für ein rechteckiges Streifenfundament multiplizieren Sie Länge × Breite × Tiefe in Fuß und teilen durch 27: z. B. 40 ft × 1,5 ft (18 in) × 1 ft (12 in) = 60 ft³ ÷ 27 = 2,22 yd³ (2,44 yd³ mit 10 % Reserve).',
    },
    {
      type: 'calculator-cta',
      view: 'concrete-slab-calculator',
      title: 'Streifenfundamente direkt im 3D-Rechner berechnen',
      body: 'Geben Sie Länge, Breite und Tiefe als Dicke ein, um Kubikyard und Säcke zu erhalten.',
    },
    { type: 'heading', level: 2, id: 'sonotube-bag-chart', text: 'Sacktabelle nach Sonotube-Durchmesser (4 ft Tiefe)' },
    {
      type: 'table',
      headers: ['Durchmesser', 'ft³ pro Fuß', 'Volumen bei 4 ft', '80-lb-Säcke (4 ft)', '60-lb-Säcke (4 ft)'],
      rows: [
        ['8 in', '0,35 ft³', '1,40 ft³', '3 Säcke', '4 Säcke'],
        ['10 in', '0,55 ft³', '2,18 ft³', '4 Säcke', '5 Säcke'],
        ['12 in', '0,79 ft³', '3,14 ft³', '6 Säcke', '7 Säcke'],
      ],
    },
    { type: 'heading', level: 2, id: 'frost-depth-and-rebar', text: 'Frosttiefe und Bewehrungsstahl' },
    {
      type: 'list',
      items: [
        'Gründen Sie immer frostfrei unterhalb der lokalen Frostgrenze (36–48 Zoll in kalten Regionen).',
        'Setzen Sie bei 10–12-Zoll-Rohren 2–4 vertikale #4-Bewehrungsstäbe und im Streifenfundament zwei durchlaufende #4-Stäbe ein.',
      ],
    },
    { type: 'heading', level: 2, id: 'tube-sizing-and-pouring', text: 'Sonotube-Durchmesser wählen, abstützen und füllen' },
    {
      type: 'paragraph',
      text: 'Sonotube-Hüllen gibt es mit 8, 10, 12, 14 und 16 Zoll Durchmesser. Für einen 4×4-Pfosten bietet ein 10- oder 12-Zoll-Rohr genug Beton um Pfosten und Stab; ein 6×6-Pfosten braucht meist 12 Zoll. Das Loch breiter graben als das Rohr, um verfüllen und abstützen zu können, und den Boden auf festen Kies setzen. Das Rohr oben über Gelände enden lassen, damit Holz nie in nassem Boden steht.',
    },
    {
      type: 'list',
      items: [
        'Lokale Frosttiefe prüfen und das Fundament mindestens 6 Zoll darunter setzen, oder tiefer nach Vorgabe des Bauamts.',
        'Das Rohr in zwei Richtungen mit Pfählen und Schrauben oder Bändern lotrecht abstützen.',
        'In Lagen von 12 bis 18 Zoll füllen und jede Lage mit einem Stock verdichten.',
        '2 bis 3 Zoll Rohr über dem geplanten Betonniveau stehen lassen, dann abziehen oder leicht anböschen.',
        'Einen Metall-Pfostenschuh in den Frischbeton setzen oder am erhärteten Fundament verankern.',
        '24 bis 48 Stunden vor Belastung warten und die Aushärtezeit des Sacks beachten.',
      ],
    },
    {
      type: 'callout',
      tone: 'warning',
      title: 'Die Frosttiefe gibt der örtliche Code vor',
      body: 'Sie reicht von unter 12 Zoll in warmen Regionen bis 48 Zoll oder mehr im Norden. Fragen Sie vor dem Zuschnitt oder der Bestellung beim Bauamt nach der geforderten Tiefe.',
    },
    {
      type: 'paragraph',
      text: 'Für ein komplettes Deck das Volumen pro Fundament mit der Anzahl multiplizieren und 10 % für Verluste und unebene Lochsohlen zugeben. Das Volumen wächst mit dem Quadrat des Durchmessers: Ein 12-Zoll-Rohr hält pro Fuß etwa 2,25-mal so viel Beton wie ein 8-Zoll-Rohr. Säcke erst nach Bestätigung von Durchmesser, Tiefe und Anzahl bestellen.',
    },
    { type: 'heading', level: 2, id: 'faq', text: 'Häufig gestellte Fragen' },
    {
      type: 'faq',
      items: [
        {
          question: 'Wie viele Säcke braucht ein 12-Zoll-Sonotube bei 4 ft Tiefe?',
          answer: 'Ein 12-Zoll-Rohr mit 4 ft Höhe benötigt 3,14 ft³ Beton — etwa 6 Säcke à 80 lb oder 7 Säcke à 60 lb.',
        },
        {
          question: 'Wie viele Säcke braucht ein 8-Zoll-Sonotube bei 4 ft Tiefe?',
          answer: 'Es werden 1,40 ft³ Beton benötigt: 3 Säcke à 80 lb oder 4 Säcke à 60 lb.',
        },
        {
          question: 'Wie viele Säcke für ein 10-Zoll-Sonotube, 4 Fuß tief?',
          answer: 'Das Rohr fasst etwa 2,18 ft³, also 4 Säcke à 80 lb oder 5 Säcke à 60 lb. Bei unebenem Lochboden einen Extrasack einplanen.',
        },
        {
          question: 'Kann der Pfosten auf dem Betonfundament stehen statt eingegraben zu werden?',
          answer: 'Ja. Ein am Fundament verankerter Metallschuh hält das Holz über dem Beton und aus stehendem Wasser, was Fäulnis reduziert. Einen kleinen Wasserablauf lassen und die Anker des Herstellers verwenden.',
        },
      ],
    },
  ],
};

const sonotubeFootingArticle: ArticleDefinition = {
  lang: 'en',
  translationGroup: 'sonotube-footing-calculator',
  slug: 'sonotube-and-concrete-footing-calculator-guide',
  category: 'concrete',
  title: 'Sonotube & Concrete Footing Calculator Guide: Piers, Depth & Bags',
  description:
    'Calculate concrete volume and 60 lb or 80 lb bags for 8-inch, 10-inch, and 12-inch Sonotube piers and continuous trench footings with our chart.',
  excerpt:
    'Cylinder volume math for 8", 10", and 12" Sonotube deck piers, continuous trench footing formula, frost-line depth rules, and an instant bag lookup chart.',
  publishedAt: '2026-12-16',
  readingTimeMinutes: 2,
  image: SONOTUBE_FOOTING_HERO_IMAGE,
  ogImage: SONOTUBE_FOOTING_HERO_IMAGE,
  featured: false,
  includeFaqSchema: true,
  relatedCalculatorViews: ['concrete-slab-calculator'],
  relatedArticleSlugs: ['how-many-bags-of-concrete-for-a-fence-post', 'how-to-calculate-yards-of-concrete'],
  localized: { es: sonotubeEs, pt: sonotubePt, fr: sonotubeFr, de: sonotubeDe },
  blocks: [
    { type: 'heading', level: 2, id: 'sonotube-formula', text: 'Sonotube concrete volume formula (cylindrical piers)' },
    {
      type: 'paragraph',
      text: 'A Sonotube deck pier or column form is a cylinder. Multiply π (3.1416) by the square of the tube radius (half its diameter) and the poured depth to find cubic feet, then divide by 0.60 for 80 lb bags:',
    },
    { type: 'formula', expression: 'Volume (ft³) = π × (Radius (in)²) × Depth (in) ÷ 1728' },
    { type: 'formula', expression: '80 lb Bags = Volume (ft³) ÷ 0.60   (or ÷ 0.45 for 60 lb bags)' },
    { type: 'heading', level: 2, id: 'trench-footing-formula', text: 'How to calculate continuous trench footings' },
    {
      type: 'paragraph',
      text: 'For a rectangular wall or garage foundation footing, multiply Length × Width × Depth in feet and divide by 27 for cubic yards. For example, a 40 ft footing that is 18 inches (1.5 ft) wide and 12 inches (1.0 ft) deep equals 40 × 1.5 × 1.0 = 60 ft³ ÷ 27 = 2.22 yd³ (2.44 yd³ with 10% waste).',
    },
    {
      type: 'calculator-cta',
      view: 'concrete-slab-calculator',
      title: 'Calculate rectangular concrete footings in our 3D Calculator',
      body: 'Enter your trench footing length, width, and depth to get cubic yards, 60 lb / 80 lb bags, and cost estimates.',
    },
    { type: 'heading', level: 2, id: 'sonotube-bag-chart', text: 'Sonotube concrete bag chart (at 4 ft / 48 in depth)' },
    {
      type: 'table',
      headers: ['Tube diameter', 'ft³ per vertical ft', 'Volume at 4 ft', '80 lb bags (4 ft)', '60 lb bags (4 ft)'],
      rows: [
        ['8 in', '0.35 ft³', '1.40 ft³', '3 bags', '4 bags'],
        ['10 in', '0.55 ft³', '2.18 ft³', '4 bags', '5 bags'],
        ['12 in', '0.79 ft³', '3.14 ft³', '6 bags', '7 bags'],
      ],
    },
    { type: 'heading', level: 2, id: 'frost-depth-and-rebar', text: 'Frost-line depth and rebar placement' },
    {
      type: 'list',
      items: [
        'Always dig deck piers and foundation footings below your local frost line (often 36 to 48 inches in northern US states) to prevent frost heave.',
        'Place 2 to 4 vertical #4 rebar sticks inside 10-inch and 12-inch piers, and run two continuous #4 rebar bars along trench footings.',
      ],
    },
    { type: 'heading', level: 2, id: 'tube-sizing-and-pouring', text: 'Choosing Sonotube diameter, bracing & pouring' },
    {
      type: 'paragraph',
      text: 'Sonotube forms are sold in 8, 10, 12, 14, and 16 inch diameters. For a 4×4 deck post, a 10 or 12 inch tube gives enough concrete around the post and rebar; a 6×6 post usually calls for a 12 inch tube. Dig the hole wider than the tube so you can backfill and brace it, and set the bottom on a firm layer of gravel. The top of the tube should finish above grade so wood never sits in wet soil.',
    },
    {
      type: 'list',
      items: [
        'Check local frost depth and embed the pier at least 6 inches below it, or deeper if your building department requires it.',
        'Brace the tube plumb in two directions with stakes and screws or straps before pouring.',
        'Pour in lifts of 12 to 18 inches and rod each lift to remove air pockets and avoid voids.',
        'Leave 2 to 3 inches of tube above the planned concrete level, then strike the top level or slightly domed.',
        'Set a metal post base bracket into the wet concrete or anchor it to the cured pier so the post stays above water.',
        'Wait at least 24 to 48 hours before placing heavy loads, and follow the bag’s cure time for full strength.',
      ],
    },
    {
      type: 'callout',
      tone: 'warning',
      title: 'Frost depth is set by your local code',
      body: 'Frost depth ranges from less than 12 inches in warm southern areas to 48 inches or more in northern states. Ask your local building department for the required depth before you cut a tube or order concrete.',
    },
    {
      type: 'paragraph',
      text: 'To estimate a whole deck, multiply the volume per pier by the number of piers, then add 10% for spillage and uneven excavation bottoms. Volume rises with the square of the diameter: a 12 inch tube holds about 2.25 times as much concrete per foot as an 8 inch tube. Order bags after you have confirmed tube diameter, depth, and count.',
    },
    { type: 'heading', level: 2, id: 'faq', text: 'Frequently asked questions' },
    {
      type: 'faq',
      items: [
        {
          question: 'How many bags of concrete do I need for a 12-inch Sonotube 4 feet deep?',
          answer: 'A 12-inch diameter Sonotube filled 4 feet (48 inches) deep holds 3.14 cubic feet of concrete, which requires 6 bags of 80 lb concrete or 7 bags of 60 lb concrete.',
        },
        {
          question: 'How many bags of concrete for an 8-inch Sonotube 4 feet deep?',
          answer: 'An 8-inch Sonotube 4 feet deep holds 1.40 cubic feet of concrete, requiring 3 bags of 80 lb concrete or 4 bags of 60 lb concrete.',
        },
        {
          question: 'How many bags of concrete for a 10-inch Sonotube 4 feet deep?',
          answer: 'A 10 inch tube filled 4 feet deep holds about 2.18 cubic feet, which takes 4 bags of 80 lb concrete or 5 bags of 60 lb concrete. Add one extra bag if the bottom of the hole is uneven.',
        },
        {
          question: 'Can I put a deck post on top of a concrete pier instead of burying it?',
          answer: 'Yes. A metal post base anchored to the pier keeps the wood above the concrete and away from standing water, which reduces rot. Leave a small gap so water drains and fasten the base with the manufacturer’s approved anchors.',
        },
      ],
    },
  ],
};

const stepsEs: ArticleTranslation = {
  imageAlt: 'Diagrama en corte de escalera sólida de concreto de 3 peldaños con fórmula por prisma',
  ogImageAlt: 'Diagrama en corte de escalera sólida de concreto de 3 peldaños con fórmula por prisma',
  title: 'Calculadora de escaleras y peldaños de concreto: volumen, yardas y sacos',
  description:
    'Aprende a calcular yardas cúbicas y sacos de 60 y 80 lb para escaleras de concreto sumando el volumen de cada peldaño. Ejemplo de 3 escalones y tabla.',
  excerpt:
    'Cómo dividir una escalera de concreto en prismas rectangulares por huella y contrahuella, ejemplo resuelto de 3 peldaños y tabla rápida.',
  readingTimeMinutes: 2,
  blocks: [
    { type: 'heading', level: 2, id: 'steps-formula', text: 'Fórmula para calcular concreto en escaleras y peldaños' },
    {
      type: 'paragraph',
      text: 'Para una escalera maciza de concreto sobre el suelo, cada peldaño forma un prisma rectangular cuya altura total se acumula desde el suelo hasta su huella. Calcula el volumen de cada peldaño y súmalos:',
    },
    { type: 'formula', expression: 'Volumen de cada peldaño (ft³) = Ancho (in) × Huella (in) × Altura acumulada (in) ÷ 1728' },
    { type: 'formula', expression: 'Yardas cúbicas = Volumen total (ft³) ÷ 27' },
    { type: 'heading', level: 2, id: 'worked-3-step-example', text: 'Ejemplo resuelto: escalera de 3 peldaños (36 in de ancho)' },
    {
      type: 'list',
      ordered: true,
      items: [
        'Peldaño 1 (7 in de alto × 11 in de huella × 36 in ancho): 2772 in³.',
        'Peldaño 2 (14 in altura acumulada × 11 in × 36 in): 5544 in³.',
        'Peldaño 3 con descanso de 24 in (21 in altura acumulada × 24 in × 36 in): 18 144 in³.',
        'Suma total: 26 460 in³ ÷ 1728 = 15,31 ft³ = 0,57 yd³ (0,62 yd³ con 10 % de merma → 28 sacos de 80 lb).',
      ],
    },
    {
      type: 'calculator-cta',
      view: 'concrete-slab-calculator',
      title: '¿Vas a vaciar también la banqueta o el descanso? Usa la calculadora 3D',
      body: 'Estima yardas cúbicas y sacos de 60/80 lb para la losa de apoyo y el descanso.',
    },
    { type: 'heading', level: 2, id: 'steps-volume-table', text: 'Tabla rápida para escaleras de concreto (36 in de ancho)' },
    {
      type: 'table',
      headers: ['Peldaños (7" alto × 11" huella)', 'Ancho', 'Volumen base', 'Con 10 % merma', 'Sacos 80 lb (+10 %)'],
      rows: [
        ['2 peldaños (sin descanso)', '36 in', '4,81 ft³ (0,18 yd³)', '0,20 yd³', '9 sacos'],
        ['3 peldaños (con descanso 24")', '36 in', '15,31 ft³ (0,57 yd³)', '0,62 yd³', '28 sacos'],
        ['4 peldaños (sin descanso)', '48 in', '21,39 ft³ (0,79 yd³)', '0,87 yd³', '40 sacos'],
      ],
    },
    { type: 'heading', level: 2, id: 'pouring-tips', text: 'Consejos al cimbrar y vaciar escaleras de concreto' },
    {
      type: 'list',
      items: [
        'Usa una mezcla más seca (menor revenimiento) para que el concreto no se desborde por los contrahuellas inferiores.',
        'Ancla la escalera con varilla del #4 a la losa existente y descansa la base sobre grava compactada.',
      ],
    },
    { type: 'heading', level: 2, id: 'measuring-rise-and-run', text: 'Medir la altura total, huella y contrahuella, y límites del código' },
    {
      type: 'paragraph',
      text: 'Antes de calcular el concreto, define cuántos escalones necesitas y de qué tamaño. Mide la altura total desde el suelo terminado o la banqueta hasta la parte superior del porche o descanso. Divide esa altura entre 7 pulgadas para estimar el número de escalones, redondea a un número entero y vuelve a dividir para que todas las contrahuellas sean iguales. Los códigos residenciales limitan la contrahuella a 7-3/4 pulgadas y suelen exigir huellas de al menos 10 pulgadas.',
    },
    {
      type: 'list',
      items: [
        'Ejemplo: 22 pulgadas de altura total ÷ 7 = 3,14, así que usa 3 contrahuellas de 7-1/3 pulgadas en lugar de 4 escalones desiguales.',
        'Mantén todas las contrahuellas dentro de 3/8 de pulgada entre sí; un escalón más alto o más bajo es un tropiezo seguro.',
        'Mide la huella desde el frente del escalón inferior hasta el fondo del descanso superior, incluyendo un descanso de al menos 36 pulgadas o lo que abra la puerta.',
        'Usa huellas de 11 a 12 pulgadas para comodidad exterior, con una pendiente ligera de 1/4 de pulgada por pie para drenar.',
        'Revisa el código local para barandales cuando la altura total sea de 30 pulgadas o más.',
      ],
    },
    {
      type: 'callout',
      tone: 'note',
      title: 'Incluye el descanso superior en el colado',
      body: 'Un descanso de 4 por 4 pies se termina más fácil en el mismo colado que los escalones. Necesita la misma profundidad de base y una junta de expansión contra la pared de la casa.',
    },
    {
      type: 'paragraph',
      text: 'Coloca las cimbras sobre una base de grava compactada de 4 a 6 pulgadas, nunca sobre tierra suelta. Si los escalones se unen a una losa existente, perfora e incrusta varillas #4 con epoxi en el borde de la losa y llévalas al escalón superior, luego aplica puente de adherencia en la junta. Después del colado, cubre con plástico y mantén húmedo al menos 3 días antes de pisar.',
    },
    { type: 'heading', level: 2, id: 'faq', text: 'Preguntas frecuentes' },
    {
      type: 'faq',
      items: [
        {
          question: '¿Cuánto concreto necesita una escalera de 3 peldaños?',
          answer: 'Un conjunto típico de 3 peldaños de 36 in de ancho con descanso de 24 in requiere unos 15,3 ft³ (0,57 yd³ base o 28 sacos de 80 lb con 10 % de merma).',
        },
        {
          question: '¿Cuál es la medida estándar de contrahuella y huella?',
          answer: 'La mayoría de los códigos residenciales en EE. UU. establecen una contrahuella máxima de 7-3/4 in (habitualmente 7 in) y una huella mínima de 10–11 in.',
        },
        {
          question: '¿Cuántos escalones necesito para una altura de 3 pies?',
          answer: '36 pulgadas ÷ 7 = 5,14, así que construye 5 contrahuellas de 7-1/5 pulgadas cada una. Cinco contrahuellas crean cuatro huellas entre el suelo y el descanso superior.',
        },
        {
          question: '¿Puedo colar escalones sobre una escalera de concreto existente?',
          answer: 'Solo si la base existente está sana y unes la capa nueva con varillas y puente de adherencia. El concreto nuevo debe tener al menos 4 pulgadas de espesor; las capas delgadas se agrietan y se separan.',
        },
      ],
    },
  ],
};

const stepsPt: ArticleTranslation = {
  imageAlt: 'Corte de escada sólida de concreto com 3 degraus mostrando cálculo por prismas',
  ogImageAlt: 'Corte de escada sólida de concreto com 3 degraus mostrando cálculo por prismas',
  title: 'Calculadora de escadas e degraus de concreto: volume, jardas e sacos',
  description:
    'Calcule jardas cúbicas e sacos de 60 e 80 lb para escadas de concreto somando o volume de cada degrau. Exemplo prático de 3 degraus e tabela.',
  excerpt:
    'Como calcular escada maciça de concreto dividindo cada degrau em prismas retangulares, com exemplo de 3 degraus e quantidade de sacos.',
  readingTimeMinutes: 2,
  blocks: [
    { type: 'heading', level: 2, id: 'steps-formula', text: 'Fórmula para calcular concreto em escadas e degraus' },
    {
      type: 'paragraph',
      text: 'Em uma escada maciça de concreto apoiada no solo, cada degrau forma um prisma retangular com altura acumulada até o piso de cada degrau. Calcule cada degrau e some todos:',
    },
    { type: 'formula', expression: 'Volume do degrau (ft³) = Largura (in) × Piso (in) × Altura acumulada (in) ÷ 1728' },
    { type: 'formula', expression: 'Jardas cúbicas = Volume total (ft³) ÷ 27' },
    { type: 'heading', level: 2, id: 'worked-3-step-example', text: 'Exemplo prático: escada de 3 degraus (36 in de largura)' },
    {
      type: 'list',
      ordered: true,
      items: [
        'Degrau 1 (7 in altura × 11 in piso × 36 in largura): 2772 in³.',
        'Degrau 2 (14 in altura acumulada × 11 in × 36 in): 5544 in³.',
        'Degrau 3 com patamar de 24 in (21 in altura × 24 in × 36 in): 18 144 in³.',
        'Soma total: 26 460 in³ ÷ 1728 = 15,31 ft³ = 0,57 yd³ (0,62 yd³ com 10% de perda → 28 sacos de 80 lb).',
      ],
    },
    {
      type: 'calculator-cta',
      view: 'concrete-slab-calculator',
      title: 'Vai concretar também o patamar ou calçada? Use a calculadora 3D',
      body: 'Calcule o volume e sacos de 60/80 lb da base de apoio em segundos.',
    },
    { type: 'heading', level: 2, id: 'steps-volume-table', text: 'Tabela rápida para escadas de concreto (36 in largura)' },
    {
      type: 'table',
      headers: ['Degraus (7" espelho × 11" piso)', 'Largura', 'Volume base', 'Com 10% perda', 'Sacos 80 lb (+10%)'],
      rows: [
        ['2 degraus (sem patamar)', '36 in', '4,81 ft³ (0,18 yd³)', '0,20 yd³', '9 sacos'],
        ['3 degraus (com patamar 24")', '36 in', '15,31 ft³ (0,57 yd³)', '0,62 yd³', '28 sacos'],
        ['4 degraus (sem patamar)', '48 in', '21,39 ft³ (0,79 yd³)', '0,87 yd³', '40 sacos'],
      ],
    },
    { type: 'heading', level: 2, id: 'pouring-tips', text: 'Dicas de concretagem para escadas' },
    {
      type: 'list',
      items: [
        'Use um concreto com abatimento mais firme para não estufar os espelhos inferiores.',
        'Ancore com barras #4 na laje existente e prepare uma sub-base de brita compactada.',
      ],
    },
    { type: 'heading', level: 2, id: 'measuring-rise-and-run', text: 'Medir altura total, pisada e espelho e limites do código' },
    {
      type: 'paragraph',
      text: 'Antes de calcular o concreto, defina o número e o tamanho dos degraus. Meça a altura total do piso acabado até o topo da varanda. Divida por 7 polegadas para estimar os degraus, arredonde e divida novamente para igualar os espelhos. Códigos residenciais limitam o espelho a 7-3/4 polegadas e costumam exigir pisada mínima de 10 polegadas.',
    },
    {
      type: 'list',
      items: [
        'Exemplo: 22 polegadas ÷ 7 = 3,14, então use 3 espelhos de 7-1/3 polegadas em vez de 4 degraus desiguais.',
        'Mantenha todos os espelhos com diferença máxima de 3/8 de polegada.',
        'Meça a pisada do degrau inferior até o fundo do patamar superior, com patamar de pelo menos 36 polegadas.',
        'Use pisadas de 11 a 12 polegadas com inclinação de 1/4 de polegada por pé para drenar.',
        'Verifique a exigência de corrimão para altura total de 30 polegadas ou mais.',
      ],
    },
    {
      type: 'callout',
      tone: 'note',
      title: 'Inclua o patamar na mesma concretagem',
      body: 'Um patamar de 1,2 por 1,2 m facilita o acabamento junto com os degraus. Use a mesma base e junta de dilatação contra a parede.',
    },
    {
      type: 'paragraph',
      text: 'Monte as fôrmas sobre brita compactada de 10 a 15 cm, nunca sobre terra solta. Se os degraus encostam numa laje existente, fixe barras #4 com epóxi e avance para o degrau superior, aplicando ponte de aderência. Após concretar, cubra com plástico e mantenha úmido por pelo menos 3 dias.',
    },
    { type: 'heading', level: 2, id: 'faq', text: 'Perguntas frequentes' },
    {
      type: 'faq',
      items: [
        {
          question: 'Quanto concreto vai em uma escada de 3 degraus?',
          answer: 'Uma escada de 3 degraus com 36 in de largura e patamar de 24 in consome cerca de 15,3 ft³ (0,57 yd³ base ou 28 sacos de 80 lb com 10% de margem).',
        },
        {
          question: 'Qual a medida padrão de espelho e piso?',
          answer: 'Os códigos residenciais nos EUA geralmente adotam espelho de até 7-3/4 in (comum 7 in) e piso mínimo de 10–11 in.',
        },
        {
          question: 'Quantos degraus para 90 cm de altura?',
          answer: '90 cm ÷ 18 cm ≈ 5, então faça 5 espelhos iguais de cerca de 18 cm. Cinco espelhos geram quatro pisadas entre o solo e o patamar.',
        },
        {
          question: 'Posso concretar degraus sobre uma escada existente?',
          answer: 'Só se a base estiver firme e a nova camada tiver no mínimo 10 cm, ligada com barras e ponte de aderência. Camadas finas fissuram e soltam.',
        },
      ],
    },
  ],
};

const stepsFr: ArticleTranslation = {
  imageAlt: 'Coupe d’un escalier plein en béton à 3 marches avec calcul par prismes rectangulaires',
  ogImageAlt: 'Coupe d’un escalier plein en béton à 3 marches avec calcul par prismes rectangulaires',
  title: 'Calculateur d’escalier et marches en béton : volume, verges et sacs',
  description:
    'Calculez les verges cubes et sacs de 60 et 80 lb pour un escalier en béton en additionnant chaque marche. Exemple à 3 marches et tableau.',
  excerpt:
    'Méthode par prismes rectangulaires pour marches en béton pleines, exemple chiffré à 3 marches et tableau des sacs nécessaires.',
  readingTimeMinutes: 2,
  blocks: [
    { type: 'heading', level: 2, id: 'steps-formula', text: 'Formule pour calculer le béton d’un escalier' },
    {
      type: 'paragraph',
      text: 'Pour un escalier plein posé sur terre-plein, chaque marche forme un prisme rectangulaire dont la hauteur cumulée part du sol. Additionnez le volume de chaque marche :',
    },
    { type: 'formula', expression: 'Volume par marche (pi³) = Largeur (po) × Giron (po) × Hauteur cumulée (po) ÷ 1728' },
    { type: 'formula', expression: 'Verges cubes = Volume total (pi³) ÷ 27' },
    { type: 'heading', level: 2, id: 'worked-3-step-example', text: 'Exemple chiffré : escalier 3 marches (largeur 36 po)' },
    {
      type: 'list',
      ordered: true,
      items: [
        'Marche 1 (7 po hauteur × 11 po giron × 36 po largeur) : 2772 po³.',
        'Marche 2 (14 po hauteur cumulée × 11 po × 36 po) : 5544 po³.',
        'Marche 3 avec palier de 24 po (21 po hauteur × 24 po × 36 po) : 18 144 po³.',
        'Total : 26 460 po³ ÷ 1728 = 15,31 pi³ = 0,57 vg³ (0,62 vg³ avec 10 % de perte → 28 sacs de 80 lb).',
      ],
    },
    {
      type: 'calculator-cta',
      view: 'concrete-slab-calculator',
      title: 'Vous coulez aussi le palier ou l’allée ? Ouvrez l’outil 3D',
      body: 'Estimez le volume et les sacs pour la dalle d’appui en quelques secondes.',
    },
    { type: 'heading', level: 2, id: 'steps-volume-table', text: 'Tableau rapide pour marches en béton (largeur 36 po)' },
    {
      type: 'table',
      headers: ['Marches (7" haut × 11" giron)', 'Largeur', 'Volume de base', 'Avec 10 % perte', 'Sacs 80 lb (+10 %)'],
      rows: [
        ['2 marches (sans palier)', '36 po', '4,81 pi³ (0,18 vg³)', '0,20 vg³', '9 sacs'],
        ['3 marches (palier 24")', '36 po', '15,31 pi³ (0,57 vg³)', '0,62 vg³', '28 sacs'],
        ['4 marches (sans palier)', '48 po', '21,39 pi³ (0,79 vg³)', '0,87 vg³', '40 sacs'],
      ],
    },
    { type: 'heading', level: 2, id: 'pouring-tips', text: 'Conseils de coffrage et coulage' },
    {
      type: 'list',
      items: [
        'Utilisez un béton ferme (faible affaissement) afin d’éviter que le béton ne déborde des contremarches basses.',
        'Ancrez l’escalier avec des barres #4 dans la dalle existante sur un lit de gravier compacté.',
      ],
    },
    { type: 'heading', level: 2, id: 'measuring-rise-and-run', text: 'Mesurer la hauteur totale, hauteur de marche et giron, limites du code' },
    {
      type: 'paragraph',
      text: 'Avant de calculer le béton, fixez le nombre et la taille des marches. Mesurez la hauteur totale du sol fini au haut de la terrasse. Divisez par 7 pouces pour estimer le nombre de marches, arrondissez puis divisez à nouveau pour égaliser les hauteurs. Les codes résidentiels limitent la marche à 7-3/4 pouces et exigent souvent un giron d’au moins 10 pouces.',
    },
    {
      type: 'list',
      items: [
        'Exemple : 22 pouces ÷ 7 = 3,14, donc 3 marches de 7-1/3 pouces plutôt que 4 marches inégales.',
        'Tolérance maximale de 3/8 de pouce entre les hauteurs de marches.',
        'Mesurez le giron du bas de la première marche au fond du palier supérieur, avec un palier d’au moins 36 pouces.',
        'Prévoyez des girons de 11 à 12 pouces avec une pente de 1/4 de pouce par pied pour l’écoulement.',
        'Vérifiez l’obligation de garde-corps au-delà de 30 pouces de hauteur totale.',
      ],
    },
    {
      type: 'callout',
      tone: 'note',
      title: 'Intégrez le palier supérieur au coulage',
      body: 'Un palier de 4 par 4 pieds se finit plus facilement dans le même coulage que les marches. Même profondeur de base et joint de dilatation contre le mur.',
    },
    {
      type: 'paragraph',
      text: 'Posez les coffrages sur un lit de gravier compacté de 4 à 6 pouces, jamais sur de la terre meuble. Si les marches touchent une dalle existante, scellez des barres #4 au mortier époxy dans la dalle et prolongez-les dans la marche supérieure, puis appliquez un primaire d’accrochage. Après le coulage, couvrez d’un film et gardez humide au moins 3 jours avant de marcher.',
    },
    { type: 'heading', level: 2, id: 'faq', text: 'Foire aux questions' },
    {
      type: 'faq',
      items: [
        {
          question: 'Combien de béton pour un escalier de 3 marches ?',
          answer: 'Un escalier de 3 marches large de 36 po avec palier de 24 po demande environ 15,3 pi³ (0,57 vg³ de base, soit 28 sacs de 80 lb avec 10 % de perte).',
        },
        {
          question: 'Quelles sont les dimensions standards d’une marche ?',
          answer: 'Les normes nord-américaines prévoient une contremarche max de 7-3/4 po (souvent 7 po) et un giron minimal de 10 à 11 po.',
        },
        {
          question: 'Combien de marches pour 3 pieds de hauteur ?',
          answer: '36 pouces ÷ 7 ≈ 5,14 : prévoyez 5 marches d’environ 7-1/5 pouces. Cinq marches créent quatre girons entre le sol et le palier.',
        },
        {
          question: 'Peut-on couler des marches sur un perron existant ?',
          answer: 'Seulement si le support est sain, avec une couche neuve d’au moins 4 pouces, des barres et un primaire d’accrochage. Les couches minces se fissurent et se détachent.',
        },
      ],
    },
  ],
};

const stepsDe: ArticleTranslation = {
  imageAlt: 'Querschnitt einer 3-stufigen massiven Betontreppe mit Prismen-Volumenberechnung',
  ogImageAlt: 'Querschnitt einer 3-stufigen massiven Betontreppe mit Prismen-Volumenberechnung',
  title: 'Betontreppen- & Stufen-Rechner: Volumen, Kubikyard & Säcke',
  description:
    'Berechnen Sie Betonvolumen und 60-/80-lb-Säcke für massive Betontreppen, indem Sie jede Stufe als Quader addieren. Mit 3-Stufen-Beispiel.',
  excerpt:
    'Treppenvolumen Schritt für Schritt berechnen: Auftritt und Steigung je Stufe addieren, inklusive 3-Stufen-Rechenbeispiel und Sacktabelle.',
  readingTimeMinutes: 2,
  blocks: [
    { type: 'heading', level: 2, id: 'steps-formula', text: 'Formel für Betontreppen und Podeststufen' },
    {
      type: 'paragraph',
      text: 'Bei einer massiv gegossenen Betontreppe bildet jede Stufe einen eigenen Quader mit aufsummierter Gesamthöhe bis zur Trittfläche. Addieren Sie die Einzelvolumina aller Stufen:',
    },
    { type: 'formula', expression: 'Stufenvolumen (ft³) = Breite (in) × Auftritt (in) × Gesamthöhe (in) ÷ 1728' },
    { type: 'formula', expression: 'Kubikyard = Gesamtvolumen (ft³) ÷ 27' },
    { type: 'heading', level: 2, id: 'worked-3-step-example', text: 'Rechenbeispiel: 3-stufige Treppe (36 in Breite)' },
    {
      type: 'list',
      ordered: true,
      items: [
        'Stufe 1 (7 in Höhe × 11 in Auftritt × 36 in Breite): 2772 in³.',
        'Stufe 2 (14 in Gesamthöhe × 11 in × 36 in): 5544 in³.',
        'Stufe 3 inkl. 24-in-Podest (21 in Gesamthöhe × 24 in × 36 in): 18 144 in³.',
        'Summe: 26 460 in³ ÷ 1728 = 15,31 ft³ = 0,57 yd³ (0,62 yd³ mit 10 % Reserve → 28 Säcke à 80 lb).',
      ],
    },
    {
      type: 'calculator-cta',
      view: 'concrete-slab-calculator',
      title: 'Auch Podest oder Zugangsweg gießen? 3D-Rechner nutzen',
      body: 'Berechnen Sie Kubikyard und Säcke für die Bodenplatte direkt online.',
    },
    { type: 'heading', level: 2, id: 'steps-volume-table', text: 'Schnelltabelle für Betontreppen (36 in Breite)' },
    {
      type: 'table',
      headers: ['Stufen (7" Steigung × 11" Auftritt)', 'Breite', 'Basisvolumen', 'Mit 10 % Reserve', '80-lb-Säcke (+10 %)'],
      rows: [
        ['2 Stufen (ohne Podest)', '36 in', '4,81 ft³ (0,18 yd³)', '0,20 yd³', '9 Säcke'],
        ['3 Stufen (24"-Podest)', '36 in', '15,31 ft³ (0,57 yd³)', '0,62 yd³', '28 Säcke'],
        ['4 Stufen (ohne Podest)', '48 in', '21,39 ft³ (0,79 yd³)', '0,87 yd³', '40 Säcke'],
      ],
    },
    { type: 'heading', level: 2, id: 'pouring-tips', text: 'Schalungs- und Betoniertipps für Treppen' },
    {
      type: 'list',
      items: [
        'Mischen Sie den Beton etwas steifer an, damit er nicht unter den unteren Setzstufen hervorquillt.',
        'Verdübeln Sie die Treppe mit #4-Bewehrungsstäben an der bestehenden Platte auf verdichtetem Schotter.',
      ],
    },
    { type: 'heading', level: 2, id: 'measuring-rise-and-run', text: 'Gesamthöhe, Steigung und Auftritt messen sowie Code-Grenzen' },
    {
      type: 'paragraph',
      text: 'Legen Sie vor der Betonberechnung Anzahl und Größe der Stufen fest. Messen Sie die Gesamthöhe vom Fertigboden bis zur Terrassenkante. Teilen Sie durch 7 Zoll, runden Sie auf eine ganze Zahl und teilen Sie erneut, damit alle Steigungen gleich sind. Vorschriften begrenzen Steigungen auf 7-3/4 Zoll und verlangen meist mindestens 10 Zoll Auftritt.',
    },
    {
      type: 'list',
      items: [
        'Beispiel: 22 Zoll ÷ 7 = 3,14, also 3 Steigungen von je 7-1/3 Zoll statt 4 ungleicher Stufen.',
        'Alle Steigungen dürfen höchstens 3/8 Zoll voneinander abweichen.',
        'Auftritt von der Vorderkante der untersten Stufe bis zur Hinterkante des oberen Podests messen, Podest mindestens 36 Zoll tief.',
        '11 bis 12 Zoll Auftritt für draußen, mit 1/4 Zoll Gefälle pro Fuß zum Haus hin.',
        'Örtliche Vorschrift zu Handläufen ab 30 Zoll Gesamthöhe prüfen.',
      ],
    },
    {
      type: 'callout',
      tone: 'note',
      title: 'Oberes Podest mit einplanen',
      body: 'Ein Podest von 4 mal 4 Fuß lässt sich im selben Guss wie die Stufen sauber ausführen. Gleiche Basis und Dehnungsfuge zur Hauswand.',
    },
    {
      type: 'paragraph',
      text: 'Setzen Sie die Schalung auf 4 bis 6 Zoll verdichteten Kies, nie auf lockere Erde. Trifft die Treppe auf eine bestehende Platte, Stäbe #4 mit Epoxid in die Plattenkante setzen und in die obere Stufe führen, Fuge mit Haftbrücke bestreichen. Nach dem Guss mit Folie abdecken und mindestens 3 Tage feucht halten, bevor begangen wird.',
    },
    { type: 'heading', level: 2, id: 'faq', text: 'Häufig gestellte Fragen' },
    {
      type: 'faq',
      items: [
        {
          question: 'Wie viel Beton braucht eine 3-stufige Betontreppe?',
          answer: 'Eine typische 36 Zoll breite 3-Stufen-Treppe mit 24-Zoll-Podest benötigt rund 15,3 ft³ (0,57 yd³ bzw. 28 Säcke à 80 lb mit 10 % Reserve).',
        },
        {
          question: 'Welche Steigungs- und Auftrittsmaße sind üblich?',
          answer: 'US-Bauvorschriften erlauben meist maximal 7-3/4 Zoll Steigung (üblich 7 in) und mindestens 10–11 Zoll Auftritt.',
        },
        {
          question: 'Wie viele Stufen bei 3 Fuß Höhenunterschied?',
          answer: '36 Zoll ÷ 7 ≈ 5,14, also 5 Steigungen von etwa 7-1/5 Zoll. Fünf Steigungen ergeben vier Auftritte zwischen Boden und Podest.',
        },
        {
          question: 'Kann ich Stufen auf eine vorhandene Betontreppe gießen?',
          answer: 'Nur wenn der Untergrund fest ist und die neue Schicht mindestens 4 Zoll dick, mit Stäben und Haftbrücke verbunden wird. Dünne Schichten reißen und lösen sich.',
        },
      ],
    },
  ],
};

const concreteStepsArticle: ArticleDefinition = {
  lang: 'en',
  translationGroup: 'concrete-steps-stairs-calculator',
  slug: 'how-to-calculate-concrete-for-steps-and-stairs',
  category: 'concrete',
  title: 'Concrete Step & Stair Calculator Guide: Volume, Yards & Bags',
  description:
    'Calculate concrete volume, cubic yards, and 60 lb or 80 lb bags for solid concrete porch steps and stairs using the prism method, 3-step example, and chart.',
  excerpt:
    'Break solid concrete stairs into stacked rectangular prisms using rise, tread run, and width—with a worked 3-step porch example and quick-lookup bag chart.',
  publishedAt: '2026-12-16',
  readingTimeMinutes: 2,
  image: CONCRETE_STEPS_HERO_IMAGE,
  ogImage: CONCRETE_STEPS_HERO_IMAGE,
  featured: false,
  includeFaqSchema: true,
  relatedCalculatorViews: ['concrete-slab-calculator'],
  relatedArticleSlugs: ['how-to-calculate-yards-of-concrete', 'concrete-slab-and-driveway-cost-guide'],
  localized: { es: stepsEs, pt: stepsPt, fr: stepsFr, de: stepsDe },
  blocks: [
    { type: 'heading', level: 2, id: 'steps-formula', text: 'How to calculate concrete for steps and stairs' },
    {
      type: 'paragraph',
      text: 'For solid ground-supported concrete porch steps, each step forms a rectangular prism extending all the way down to the base slab or gravel pad. Compute each step individually using its cumulative height from the ground and add them together:',
    },
    { type: 'formula', expression: 'Step Volume (ft³) = Width (in) × Tread Run (in) × Cumulative Rise (in) ÷ 1,728' },
    { type: 'formula', expression: 'Cubic Yards = Total Cubic Feet ÷ 27' },
    { type: 'heading', level: 2, id: 'worked-3-step-example', text: 'Worked example: 3-step concrete porch (36 in wide)' },
    {
      type: 'list',
      ordered: true,
      items: [
        'Step 1 (7 in rise × 11 in run × 36 in wide): 2,772 in³.',
        'Step 2 (14 in cumulative rise × 11 in run × 36 in wide): 5,544 in³.',
        'Step 3 with 24 in top landing (21 in cumulative rise × 24 in run × 36 in wide): 18,144 in³.',
        'Total volume: 26,460 in³ ÷ 1,728 = 15.31 ft³ = 0.57 yd³ (0.62 yd³ with 10% waste → 28 bags of 80 lb concrete).',
      ],
    },
    {
      type: 'calculator-cta',
      view: 'concrete-slab-calculator',
      title: 'Pouring a landing pad or sidewalk with your steps? Use our 3D Calculator',
      body: 'Compute exact cubic yards and 60 lb / 80 lb concrete bags for the supporting pad or landing.',
    },
    { type: 'heading', level: 2, id: 'steps-volume-table', text: 'Quick concrete step volume & bag chart' },
    {
      type: 'table',
      headers: ['Steps (7" rise × 11" run)', 'Width', 'Base volume', 'With 10% waste', '80 lb bags (+10%)'],
      rows: [
        ['2 steps (no landing)', '36 in', '4.81 ft³ (0.18 yd³)', '0.20 yd³', '9 bags'],
        ['3 steps (24" top landing)', '36 in', '15.31 ft³ (0.57 yd³)', '0.62 yd³', '28 bags'],
        ['4 steps (no landing)', '48 in', '21.39 ft³ (0.79 yd³)', '0.87 yd³', '40 bags'],
      ],
    },
    { type: 'heading', level: 2, id: 'pouring-tips', text: 'Forming and pouring tips for concrete steps' },
    {
      type: 'list',
      items: [
        'Mix concrete slightly stiffer (lower slump) so concrete does not bulge out beneath lower riser boards.',
        'Pin the step pour to an existing slab with #4 rebar dowels and rest the bottom step on compacted crushed gravel.',
      ],
    },
    { type: 'heading', level: 2, id: 'measuring-rise-and-run', text: 'Measuring total rise, rise and run, and code limits' },
    {
      type: 'paragraph',
      text: 'Before you calculate concrete, decide the number and size of steps. Measure the total rise from the finished ground or sidewalk to the top of the porch or landing. Divide that height by 7 inches to get a first step count, then round to a whole number and divide again to make every riser equal. Building codes limit residential risers to 7-3/4 inches and usually require treads at least 10 inches deep.',
    },
    {
      type: 'list',
      items: [
        'Example: a 22-inch total rise divided by 7 gives 3.14, so use 3 risers of 7-1/3 inches each instead of 4 uneven steps.',
        'Keep every riser within 3/8 inch of the others; tripping hazards come from one tall or short step.',
        'Measure the run from the front of the bottom step to the back of the top landing, including a landing at least as deep as the door swing or 36 inches.',
        'Set tread depth at 11 to 12 inches for outdoor comfort, with a slight 1/4 inch per foot slope away from the house for drainage.',
        'Check local code for handrail requirements when the total rise is 30 inches or more.',
      ],
    },
    {
      type: 'callout',
      tone: 'note',
      title: 'Make the top landing part of the pour',
      body: 'A 4 by 4 foot landing is easier to finish in one pour with the steps. It needs the same base depth and expansion joint against the house wall.',
    },
    {
      type: 'paragraph',
      text: 'Set the forms on a compacted gravel base 4 to 6 inches thick, never on loose topsoil. If the steps meet an existing slab, drill and epoxy #4 rebar dowels into the slab edge and extend them into the top step, then coat the joint with bonding agent. After the pour, cover the steps with plastic and keep them damp for at least 3 days before walking on them.',
    },
    { type: 'heading', level: 2, id: 'faq', text: 'Frequently asked questions' },
    {
      type: 'faq',
      items: [
        {
          question: 'How much concrete do I need for 3 steps?',
          answer: 'A standard 36-inch-wide 3-step porch with a 24-inch top landing takes 15.31 cubic feet (0.57 cubic yards base, or 28 bags of 80 lb concrete with a 10% waste allowance).',
        },
        {
          question: 'What is the standard rise and run for concrete steps?',
          answer: 'Most US residential building codes limit stair rise to a maximum of 7-3/4 inches (7 inches is standard) and require a minimum tread run of 10 to 11 inches.',
        },
        {
          question: 'How many steps do I need for a 3-foot rise?',
          answer: 'A 36-inch rise divided by 7 inches is about 5.14, so build 5 risers of 7-1/5 inches each. Five risers create four tread runs between the ground and the top landing.',
        },
        {
          question: 'Can I pour concrete steps over an existing concrete stoop?',
          answer: 'Only if the existing stoop is sound and you bond the new layer with dowels and bonding agent. The new concrete should be at least 4 inches thick; thin overlays crack and separate.',
        },
      ],
    },
  ],
};

const paintGallonEs: ArticleTranslation = {
  imageAlt: 'Comparativa de envases de pintura de cuarto, 1 galón y 5 galones con su rendimiento',
  ogImageAlt: 'Comparativa de envases de pintura de cuarto, 1 galón y 5 galones con su rendimiento',
  title: '¿Cuánto cubre un galón de pintura? Tamaños de envase y rendimiento',
  description:
    'Un galón de pintura cubre de 350 a 400 pies cuadrados por mano. Revisa tamaños de envase (cuarto, 1 galón, cubeta de 5 galones) y tabla por superficie.',
  excerpt:
    'Rendimiento exacto por cuarto, galón y cubeta de 5 galones según textura de pared, peso del galón y fórmula para calcular tus envases.',
  readingTimeMinutes: 2,
  blocks: [
    { type: 'heading', level: 2, id: 'quick-answer', text: 'Respuesta rápida: rendimiento por galón de pintura' },
    {
      type: 'paragraph',
      text: 'Un galón estándar de pintura látex interior cubre entre 350 y 400 pies cuadrados (unos 32 a 37 m²) en una sola mano sobre pared lisa previamente pintada. Para dos manos, calcula unos 175 a 200 pies cuadrados de pared por galón.',
    },
    {
      type: 'callout',
      tone: 'note',
      title: 'Equivalencias rápidas de envases en EE. UU.',
      body: '1 cuarto (quart, 32 oz) cubre 85–100 sq ft · 1 galón cubre 350–400 sq ft · 1 cubeta de 5 galones cubre 1750–2000 sq ft por mano.',
    },
    { type: 'heading', level: 2, id: 'paint-can-sizes-chart', text: 'Tamaños de latas de pintura y área cubierta' },
    {
      type: 'table',
      headers: ['Envase', 'Volumen', 'Cobertura (1 mano)', 'Cobertura (2 manos)', 'Uso ideal'],
      rows: [
        ['1 pinta (pint)', '16 oz (0,47 L)', '40–50 sq ft', '20–25 sq ft', 'Muestras y retoques'],
        ['1 cuarto (quart)', '32 oz (0,95 L)', '85–100 sq ft', '42–50 sq ft', 'Puertas, molduras y baños'],
        ['1 galón', '128 oz (3,79 L)', '350–400 sq ft', '175–200 sq ft', 'Una habitación estándar'],
        ['Cubeta 5 galones', '640 oz (18,9 L)', '1750–2000 sq ft', '875–1000 sq ft', 'Varios cuartos o exteriores'],
      ],
    },
    { type: 'heading', level: 2, id: 'surface-texture-coverage', text: 'Cómo cambia el rendimiento según la textura' },
    {
      type: 'list',
      items: [
        'Tablaroca lisa sellada o pared ya pintada: 350–400 sq ft por galón.',
        'Tablaroca nueva sin imprimar o texturizado ligero: 250–300 sq ft por galón.',
        'Estuco rugoso, ladrillo o bloque de concreto (CMU): 200–275 sq ft por galón.',
      ],
    },
    { type: 'heading', level: 2, id: 'how-to-calculate-gallons', text: 'Fórmula para convertir área a galones' },
    { type: 'formula', expression: 'Galones = (Área neta de pared × Número de manos) ÷ Rendimiento por galón' },
    {
      type: 'calculator-cta',
      view: 'paint-calculator',
      title: 'Calcula galones y cubetas al instante en 3D',
      body: 'Introduce dimensiones de la habitación, puertas, ventanas y manos para obtener latas de 1 galón y cubetas de 5 galones.',
    },
    { type: 'heading', level: 2, id: 'worked-gallon-examples', text: 'Ejemplos resueltos: galones para paredes, techos y molduras' },
    {
      type: 'paragraph',
      text: 'Un dormitorio estándar de 12 × 10 pies con techo de 8 pies tiene un perímetro de pared de 44 pies, es decir 352 pies cuadrados antes de descuentos. Resta una puerta de 21 pies cuadrados y una ventana de 15 para obtener 316 pies cuadrados. Para dos capas a 375 pies cuadrados por galón: 316 × 2 ÷ 375 = 1,69 galones, así que compra 2 galones. Redondea siempre al galón entero siguiente para evitar una segunda tanda que pueda variar ligeramente de color.',
    },
    {
      type: 'list',
      items: [
        'Techo: un techo de 12 × 10 pies tiene 120 pies cuadrados. Dos capas necesitan 240 ÷ 375 = 0,64 galones, así que 1 galón lo cubre con sobrante para retoques.',
        'Molduras y zócalos: aproximadamente 1 cuarto de galón cubre de 40 a 50 pies cuadrados de moldura con dos capas, lo típico de un dormitorio.',
        'Puertas: una puerta estándar, ambas caras y marco, necesita cerca de 1 cuarto de galón para dos capas.',
        'Imprimador: sobre tablaroca nueva usa 300 pies cuadrados por galón; una habitación de 333 pies cuadrados necesita unos 1,1 galones de imprimador.',
        'Colores oscuros o vivos: rojo, amarillo y azul marino intenso suelen necesitar imprimador pigmentado y 3 capas en lugar de 2.',
      ],
    },
    {
      type: 'callout',
      tone: 'warning',
      title: 'Compra toda la pintura del mismo lote',
      body: 'La pintura se mezcla por lotes y las diferencias leves de color se notan en paredes grandes. Anota el código de tintado y compra 10% extra para retoques del mismo lote.',
    },
    {
      type: 'paragraph',
      text: 'Guarda la pintura sobrante bien cerrada en un lugar fresco, sin congelarse. Anota en la tapa la habitación, el código de color y la fecha. La pintura de látex entre 50°F y 80°F suele durar varios años; si huele agria o tiene grumos que no se disuelven, reemplázala. Para retoques, prueba primero en un punto oculto porque la pintura se oscurece un poco al curar.',
    },
    { type: 'heading', level: 2, id: 'faq', text: 'Preguntas frecuentes' },
    {
      type: 'faq',
      items: [
        {
          question: '¿Cuánto pesa un galón de pintura?',
          answer: 'Un galón de pintura látex interior pesa entre 10,5 y 12 libras (4,8 a 5,4 kg); una cubeta de 5 galones pesa entre 52 y 60 libras.',
        },
        {
          question: '¿Cuánto cubre una cubeta de 5 galones de pintura?',
          answer: 'Una cubeta de 5 galones rinde aproximadamente 1750 a 2000 pies cuadrados en una mano o 875 a 1000 pies cuadrados a dos manos.',
        },
        {
          question: '¿Cuánta pared cubren 2 galones de pintura?',
          answer: 'Dos galones cubren de 700 a 800 pies cuadrados a una capa, o de 350 a 400 pies cuadrados a dos capas sobre tablaroca lisa y previamente pintada.',
        },
        {
          question: '¿Necesito dos capas en el techo?',
          answer: 'Sí, para un acabado uniforme. La pintura plana para techo suele aplicar una capa sobre imprimador y una capa final, con un rendimiento similar al de paredes, de 350 a 400 pies cuadrados por galón.',
        },
      ],
    },
  ],
};

const paintGallonPt: ArticleTranslation = {
  imageAlt: 'Comparativo de tamanhos de lata de tinta (quarto, 1 galão e 5 galões) e rendimento',
  ogImageAlt: 'Comparativo de tamanhos de lata de tinta (quarto, 1 galão e 5 galões) e rendimento',
  title: 'Quanto rende um galão de tinta? Tamanhos de embalagem e cobertura',
  description:
    'Um galão de tinta cobre de 350 a 400 pés quadrados por demão. Veja os tamanhos de lata (quarto, 1 galão, 5 galões) e rendimento por superfície.',
  excerpt:
    'Tabela de cobertura para quarto, galão e balde de 5 galões, rendimento em superfícies lisas ou rugosas, peso do galão e fórmula exata.',
  readingTimeMinutes: 2,
  blocks: [
    { type: 'heading', level: 2, id: 'quick-answer', text: 'Resposta rápida: cobertura por galão de tinta' },
    {
      type: 'paragraph',
      text: 'Um galão padrão americano de tinta látex rende cerca de 350 a 400 pés quadrados (32 a 37 m²) em uma demão sobre parede lisa já pintada, ou 175 a 200 pés quadrados com duas demãos.',
    },
    {
      type: 'callout',
      tone: 'note',
      title: 'Referência rápida por tamanho de lata',
      body: '1 quarto (32 oz) cobre 85–100 sq ft · 1 galão cobre 350–400 sq ft · 1 balde de 5 galões cobre 1750–2000 sq ft por demão.',
    },
    { type: 'heading', level: 2, id: 'paint-can-sizes-chart', text: 'Tamanhos de lata de tinta e área coberta' },
    {
      type: 'table',
      headers: ['Embalagem', 'Volume', 'Cobertura (1 demão)', 'Cobertura (2 demãos)', 'Uso ideal'],
      rows: [
        ['1 pinta (pint)', '16 oz (0,47 L)', '40–50 sq ft', '20–25 sq ft', 'Testes de cor e retoques'],
        ['1 quarto (quart)', '32 oz (0,95 L)', '85–100 sq ft', '42–50 sq ft', 'Portas, rodapés e lavabos'],
        ['1 galão', '128 oz (3,79 L)', '350–400 sq ft', '175–200 sq ft', 'Um quarto padrão'],
        ['Balde 5 galões', '640 oz (18,9 L)', '1750–2000 sq ft', '875–1000 sq ft', 'Vários ambientes e fachadas'],
      ],
    },
    { type: 'heading', level: 2, id: 'surface-texture-coverage', text: 'Como a textura da parede muda o rendimento' },
    {
      type: 'list',
      items: [
        'Drywall selado liso ou parede já pintada: 350–400 sq ft por galão.',
        'Drywall novo sem selador ou textura leve: 250–300 sq ft por galão.',
        'Reboco rústico, tijolo ou bloco aparente: 200–275 sq ft por galão.',
      ],
    },
    { type: 'heading', level: 2, id: 'how-to-calculate-gallons', text: 'Fórmula para calcular latas e galões' },
    { type: 'formula', expression: 'Galões = (Área líquida de parede × Número de demãos) ÷ Rendimento por galão' },
    {
      type: 'calculator-cta',
      view: 'paint-calculator',
      title: 'Calcule galões e latas na calculadora 3D',
      body: 'Digite medidas do ambiente, portas, janelas e demãos para ver o volume e a combinação ideal de embalagens.',
    },
    { type: 'heading', level: 2, id: 'worked-gallon-examples', text: 'Exemplos práticos: galões para paredes, tetos e rodapés' },
    {
      type: 'paragraph',
      text: 'Um quarto de 12 × 10 pés com pé-direito de 8 pés tem perímetro de 44 pés, ou 352 sq ft antes dos descontos. Subtraia uma porta de 21 sq ft e uma janela de 15 sq ft e restam 316 sq ft. Para duas demãos a 375 sq ft por galão: 316 × 2 ÷ 375 = 1,69 galões; compre 2 galões. Arredonde sempre para o galão inteiro seguinte.',
    },
    {
      type: 'list',
      items: [
        'Teto: 120 sq ft; duas demãos pedem 240 ÷ 375 = 0,64 galão, então 1 galão cobre com sobra para retoques.',
        'Rodapés e molduras: cerca de 1 quarto de galão cobre 40 a 50 sq ft com duas demãos.',
        'Portas: uma porta padrão, dois lados e batente, usa cerca de 1 quarto de galão para duas demãos.',
        'Selador: em drywall novo, 300 sq ft por galão; um quarto de 333 sq ft precisa de cerca de 1,1 galão.',
        'Cores escuras ou vivas: vermelho, amarelo e azul-marinho pedem selador pigmentado e 3 demãos.',
      ],
    },
    {
      type: 'callout',
      tone: 'warning',
      title: 'Compre toda a tinta do mesmo lote',
      body: 'A tinta é misturada em lotes e diferenças leves aparecem em paredes grandes. Anote o código de cor e compre 10% a mais para retoques.',
    },
    {
      type: 'paragraph',
      text: 'Guarde a sobra bem fechada em local fresco, sem congelar, e anote na tampa o ambiente, o código e a data. Látex entre 10°C e 27°C dura vários anos; se cheirar mal ou tiver grumos, descarte. Teste retoques em local pouco visível, pois a cor escurece levemente ao curar.',
    },
    { type: 'heading', level: 2, id: 'faq', text: 'Perguntas frequentes' },
    {
      type: 'faq',
      items: [
        {
          question: 'Quanto pesa um galão de tinta?',
          answer: 'Um galão de tinta látex pesa entre 10,5 e 12 lb (4,8 a 5,4 kg); um balde de 5 galões pesa de 52 a 60 lb.',
        },
        {
          question: 'Quanto rende um balde de 5 galões?',
          answer: 'Um balde de 5 galões cobre cerca de 1750 a 2000 sq ft em 1 demão ou 875 a 1000 sq ft em 2 demãos.',
        },
        {
          question: 'Quanto 2 galões de tinta cobrem?',
          answer: 'Dois galões cobrem 700 a 800 sq ft com uma demão, ou 350 a 400 sq ft com duas demãos em drywall liso já pintado.',
        },
        {
          question: 'Preciso de duas demãos no teto?',
          answer: 'Sim, para acabamento uniforme. Tinta fosca para teto costuma levar uma demão sobre selador e uma final, com rendimento de 350 a 400 sq ft por galão.',
        },
      ],
    },
  ],
};

const paintGallonFr: ArticleTranslation = {
  imageAlt: 'Comparatif des formats de pots de peinture (quart, 1 gallon et 5 gallons)',
  ogImageAlt: 'Comparatif des formats de pots de peinture (quart, 1 gallon et 5 gallons)',
  title: 'Quelle surface couvre un gallon de peinture ? Formats et rendement',
  description:
    'Un gallon de peinture couvre 350 à 400 pi² par couche. Tableau des formats (pinte, quart, 1 gallon, 5 gallons) et ajustements par surface.',
  excerpt:
    'Rendement réel d’un quart, d’un gallon et d’un seau de 5 gallons selon la porosité du mur, poids d’un gallon et formule de calcul.',
  readingTimeMinutes: 2,
  blocks: [
    { type: 'heading', level: 2, id: 'quick-answer', text: 'Réponse rapide : surface couverte par 1 gallon' },
    {
      type: 'paragraph',
      text: 'Un gallon standard de peinture au latex couvre 350 à 400 pieds carrés (32 à 37 m²) en une couche sur un mur lisse déjà peint, soit environ 175 à 200 pi² en deux couches.',
    },
    {
      type: 'callout',
      tone: 'note',
      title: 'Repères par format de pot',
      body: '1 quart (32 oz) couvre 85–100 pi² · 1 gallon couvre 350–400 pi² · 1 seau de 5 gallons couvre 1750–2000 pi² en 1 couche.',
    },
    { type: 'heading', level: 2, id: 'paint-can-sizes-chart', text: 'Tableau des formats de pots de peinture' },
    {
      type: 'table',
      headers: ['Format', 'Contenance', 'Surface (1 couche)', 'Surface (2 couches)', 'Usage courant'],
      rows: [
        ['1 pinte (pint)', '16 oz (0,47 L)', '40–50 pi²', '20–25 pi²', 'Échantillons et retouches'],
        ['1 quart', '32 oz (0,95 L)', '85–100 pi²', '42–50 pi²', 'Portes, boiseries, WC'],
        ['1 gallon', '128 oz (3,79 L)', '350–400 pi²', '175–200 pi²', 'Une chambre standard'],
        ['Seau 5 gallons', '640 oz (18,9 L)', '1750–2000 pi²', '875–1000 pi²', 'Plusieurs pièces ou façade'],
      ],
    },
    { type: 'heading', level: 2, id: 'surface-texture-coverage', text: 'Variation selon la texture du support' },
    {
      type: 'list',
      items: [
        'Placo lisse apprêté ou mur déjà peint : 350–400 pi² par gallon.',
        'Placo brut ou crépi léger : 250–300 pi² par gallon.',
        'Stuc rugueux, brique ou parpaing : 200–275 pi² par gallon.',
      ],
    },
    { type: 'heading', level: 2, id: 'how-to-calculate-gallons', text: 'Formule pour calculer vos gallons' },
    { type: 'formula', expression: 'Gallons = (Surface nette à peindre × Nombre de couches) ÷ Rendement par gallon' },
    {
      type: 'calculator-cta',
      view: 'paint-calculator',
      title: 'Calculez vos gallons et seaux dans l’outil 3D',
      body: 'Saisissez longueur, largeur, hauteur, portes et fenêtres pour obtenir le nombre exact de pots.',
    },
    { type: 'heading', level: 2, id: 'worked-gallon-examples', text: 'Exemples chiffrés : gallons pour murs, plafonds et boiseries' },
    {
      type: 'paragraph',
      text: 'Une chambre de 12 × 10 pieds avec 8 pieds de hauteur a un périmètre de 44 pieds, soit 352 pi² avant déductions. Retirez une porte de 21 pi² et une fenêtre de 15 pi² pour obtenir 316 pi². Pour deux couches à 375 pi² par gallon : 316 × 2 ÷ 375 = 1,69 gallon, achetez donc 2 gallons. Arrondissez toujours au gallon supérieur pour éviter un second lot légèrement différent.',
    },
    {
      type: 'list',
      items: [
        'Plafond : 12 × 10 pi = 120 pi². Deux couches demandent 240 ÷ 375 = 0,64 gallon ; 1 gallon suffit avec un reste pour les retouches.',
        'Plinthes et moulures : environ 1 quart couvre 40 à 50 pi² en deux couches, typique d’une chambre.',
        'Portes : une porte standard, deux faces et cadre, demande environ 1 quart pour deux couches.',
        'Primaire : sur plâtre neuf, comptez 300 pi² par gallon, soit environ 1,1 gallon pour 333 pi².',
        'Couleurs foncées ou vives : rouge, jaune et bleu marine demandent souvent un primaire teinté et 3 couches.',
      ],
    },
    {
      type: 'callout',
      tone: 'warning',
      title: 'Achetez toute la peinture du même lot',
      body: 'La peinture est préparée par lots et de légères différences se voient sur un grand mur. Notez le code teinte et prenez 10 % de plus pour les retouches.',
    },
    {
      type: 'paragraph',
      text: 'Conservez les restes bien fermés au frais, sans congélation, et notez sur le couvercle la pièce, le code et la date. Une peinture acrylique entre 50 °F et 80 °F se garde plusieurs années ; si elle sent aigre ou reste grumeleuse, remplacez-la. Testez les retouches dans un endroit caché car la teinte fonce légèrement en séchant.',
    },
    { type: 'heading', level: 2, id: 'faq', text: 'Foire aux questions' },
    {
      type: 'faq',
      items: [
        {
          question: 'Combien pèse un gallon de peinture ?',
          answer: 'Un gallon de peinture acrylique/latex pèse environ 10,5 à 12 livres (4,8 à 5,4 kg) ; un seau de 5 gallons pèse 52 à 60 livres.',
        },
        {
          question: 'Quelle surface couvre un seau de 5 gallons ?',
          answer: 'Un seau de 5 gallons couvre 1750 à 2000 pi² en une couche ou 875 à 1000 pi² en deux couches.',
        },
        {
          question: 'Quelle surface couvrent 2 gallons de peinture ?',
          answer: 'Deux gallons couvrent 700 à 800 pi² en une couche, ou 350 à 400 pi² en deux couches sur plâtre lisse déjà peint.',
        },
        {
          question: 'Faut-il deux couches au plafond ?',
          answer: 'Oui pour un fini uniforme. Une peinture mate plafond s’applique en une couche sur primaire et une couche de finition, avec environ 350 à 400 pi² par gallon.',
        },
      ],
    },
  ],
};

const paintGallonDe: ArticleTranslation = {
  imageAlt: 'Übersicht zu Farbdosengrößen (Quart, 1 Gallone, 5 Gallonen) und Deckkraft',
  ogImageAlt: 'Übersicht zu Farbdosengrößen (Quart, 1 Gallone, 5 Gallonen) und Deckkraft',
  title: 'Wie viel Fläche deckt 1 Gallone Farbe? Gebindegrößen & Verbrauch',
  description:
    'Eine Gallone Wandfarbe deckt 350–400 sq ft pro Anstrich. Übersicht aller Gebindegrößen (Quart, 1 Gallone, 5-Gallonen-Eimer) nach Untergrund.',
  excerpt:
    'Reichweite für Quart, 1-Gallonen-Dose und 5-Gallonen-Eimer je nach Wandstruktur, Gewicht einer Gallone und Berechnungsformel.',
  readingTimeMinutes: 2,
  blocks: [
    { type: 'heading', level: 2, id: 'quick-answer', text: 'Kurzantwort: Reichweite pro Gallone Farbe' },
    {
      type: 'paragraph',
      text: 'Eine US-Gallone Latexfarbe deckt auf glatten, bereits gestrichenen Innenwänden etwa 350 bis 400 Quadratfuß (32–37 m²) bei einem Anstrich ab — bei zwei Anstrichen rund 175 bis 200 Quadratfuß.',
    },
    {
      type: 'callout',
      tone: 'note',
      title: 'Schnellübersicht nach Gebindegröße',
      body: '1 Quart (32 oz) deckt 85–100 sq ft · 1 Gallone deckt 350–400 sq ft · 1 5-Gallonen-Eimer deckt 1750–2000 sq ft je Anstrich.',
    },
    { type: 'heading', level: 2, id: 'paint-can-sizes-chart', text: 'Farbdosengrößen und Flächenleistung' },
    {
      type: 'table',
      headers: ['Gebinde', 'Inhalt', 'Fläche (1 Anstrich)', 'Fläche (2 Anstriche)', 'Einsatzbereich'],
      rows: [
        ['1 Pint', '16 oz (0,47 L)', '40–50 sq ft', '20–25 sq ft', 'Farbmuster & Ausbesserungen'],
        ['1 Quart', '32 oz (0,95 L)', '85–100 sq ft', '42–50 sq ft', 'Türen, Leisten & kleine Bäder'],
        ['1 Gallone', '128 oz (3,79 L)', '350–400 sq ft', '175–200 sq ft', 'Standard-Wohnraum'],
        ['5-Gallonen-Eimer', '640 oz (18,9 L)', '1750–2000 sq ft', '875–1000 sq ft', 'Mehrere Räume & Fassaden'],
      ],
    },
    { type: 'heading', level: 2, id: 'surface-texture-coverage', text: 'Einfluss der Wandstruktur auf die Deckkraft' },
    {
      type: 'list',
      items: [
        'Glatter, grundierter Gipskarton oder Altanstrich: 350–400 sq ft pro Gallone.',
        'Unbehandelter Gipskarton oder leichte Struktur: 250–300 sq ft pro Gallone.',
        'Rauer Putz, Ziegel oder Betonstein: 200–275 sq ft pro Gallone.',
      ],
    },
    { type: 'heading', level: 2, id: 'how-to-calculate-gallons', text: 'Formel zur Farbbedarfsberechnung' },
    { type: 'formula', expression: 'Gallonen = (Netto-Wandfläche × Anstriche) ÷ Reichweite pro Gallone' },
    {
      type: 'calculator-cta',
      view: 'paint-calculator',
      title: 'Farbbedarf direkt im 3D-Raumrechner bestimmen',
      body: 'Geben Sie Raummaße, Türen, Fenster und Anstriche ein, um Liter/Gallonen und Gebinde genau zu berechnen.',
    },
    { type: 'heading', level: 2, id: 'worked-gallon-examples', text: 'Rechenbeispiele: Gallonen für Wände, Decken und Leisten' },
    {
      type: 'paragraph',
      text: 'Ein Schlafzimmer von 12 × 10 Fuß mit 8 Fuß Deckenhöhe hat 44 Fuß Umfang, also 352 sq ft vor Abzügen. Ziehen Sie eine Tür mit 21 sq ft und ein Fenster mit 15 sq ft ab: 316 sq ft. Für zwei Anstriche bei 375 sq ft pro Gallone: 316 × 2 ÷ 375 = 1,69 Gallonen, kaufen Sie 2 Gallonen. Immer auf die nächste ganze Gallone aufrunden, damit kein zweiter Farbtopf mit leicht abweichendem Ton nötig wird.',
    },
    {
      type: 'list',
      items: [
        'Decke: 120 sq ft; zwei Anstriche brauchen 240 ÷ 375 = 0,64 Gallonen, 1 Gallone reicht mit Reserve für Ausbesserungen.',
        'Leisten und Sockel: etwa 1 Quart reicht für 40 bis 50 sq ft Leistenfläche in zwei Anstrichen.',
        'Türen: eine Standardtür beidseitig mit Rahmen braucht etwa 1 Quart für zwei Anstriche.',
        'Grundierung: auf neuem Gipskarton 300 sq ft pro Gallone, ein Raum mit 333 sq ft braucht etwa 1,1 Gallonen.',
        'Dunkle oder kräftige Farben: Rot, Gelb und Dunkelblau brauchen oft getönte Grundierung plus 3 Anstriche.',
      ],
    },
    {
      type: 'callout',
      tone: 'warning',
      title: 'Alle Farben aus derselben Charge kaufen',
      body: 'Farbe wird in Chargen gemischt; leichte Tonunterschiede zeigen sich auf großen Wänden. Mischcode notieren und 10 % mehr kaufen.',
    },
    {
      type: 'paragraph',
      text: 'Reste gut verschlossen an einem kühlen Ort ohne Frost lagern und Deckel mit Raum, Farbcode und Datum beschriften. Dispersionsfarbe hält bei 50 bis 80 °F mehrere Jahre; riecht sie sauer oder bleiben Klumpen, ersetzen. Ausbesserungen zuerst an einer verdeckten Stelle testen, da Farbe beim Trocknen leicht nachdunkelt.',
    },
    { type: 'heading', level: 2, id: 'faq', text: 'Häufig gestellte Fragen' },
    {
      type: 'faq',
      items: [
        {
          question: 'Wie viel wiegt eine Gallone Farbe?',
          answer: 'Eine Gallone Dispersions-/Latexfarbe wiegt etwa 10,5 bis 12 Pfund (4,8–5,4 kg); ein 5-Gallonen-Eimer wiegt 52–60 lb.',
        },
        {
          question: 'Wie weit reicht ein 5-Gallonen-Eimer Farbe?',
          answer: 'Ein 5-Gallonen-Eimer deckt rund 1750–2000 sq ft bei einem Anstrich bzw. 875–1000 sq ft bei zwei Anstrichen.',
        },
        {
          question: 'Wie viel Fläche decken 2 Gallonen Farbe?',
          answer: 'Zwei Gallonen decken 700 bis 800 sq ft in einem Anstrich oder 350 bis 400 sq ft in zwei Anstrichen auf glattem, bereits gestrichenem Gipskarton.',
        },
        {
          question: 'Braucht die Decke zwei Anstriche?',
          answer: 'Ja für ein gleichmäßiges Ergebnis. Matte Deckenfarbe wird in einem Anstrich auf Grundierung plus einem Deckanstrich aufgetragen, bei 350 bis 400 sq ft pro Gallone.',
        },
      ],
    },
  ],
};

const paintGallonCoverageArticle: ArticleDefinition = {
  lang: 'en',
  translationGroup: 'paint-gallon-coverage-can-sizes',
  slug: 'how-much-does-a-gallon-of-paint-cover',
  category: 'paint',
  title: 'How Much Does a Gallon of Paint Cover? (Can Sizes & Chart)',
  description:
    'One gallon of paint covers 350–400 sq ft per coat. Compare quart, 1-gallon, and 5-gallon paint can sizes, surface textures, and gallon weight.',
  excerpt:
    'Exact square-foot coverage for pint, quart, 1-gallon, and 5-gallon paint cans across drywall, stucco, and brick—plus how much a gallon of paint weighs.',
  publishedAt: '2026-12-16',
  readingTimeMinutes: 2,
  image: PAINT_COVERAGE_HERO_IMAGE,
  ogImage: PAINT_COVERAGE_HERO_IMAGE,
  featured: false,
  includeFaqSchema: true,
  relatedCalculatorViews: ['paint-calculator'],
  relatedArticleSlugs: ['how-much-paint-do-i-need-for-a-room', 'how-much-does-it-cost-to-paint-a-room', 'how-much-primer-and-door-paint-do-i-need'],
  localized: { es: paintGallonEs, pt: paintGallonPt, fr: paintGallonFr, de: paintGallonDe },
  blocks: [
    { type: 'heading', level: 2, id: 'quick-answer', text: 'Quick answer: how much 1 gallon of paint covers' },
    {
      type: 'paragraph',
      text: 'One standard gallon of interior latex paint covers 350 to 400 square feet in a single coat on smooth, previously painted drywall. When applying two coats (recommended for uniform color and durability), plan on roughly 175 to 200 square feet of wall area per gallon.',
    },
    {
      type: 'callout',
      tone: 'note',
      title: 'Quick paint can coverage guide',
      body: '1 Quart (32 oz) covers 85–100 sq ft · 1 Gallon (128 oz) covers 350–400 sq ft · 5-Gallon Pail covers 1,750–2,000 sq ft per coat.',
    },
    { type: 'heading', level: 2, id: 'paint-can-sizes-chart', text: 'Paint can sizes & square-foot coverage chart' },
    {
      type: 'table',
      headers: ['Paint can size', 'Volume', '1-coat coverage', '2-coat coverage', 'Best uses'],
      rows: [
        ['1 Pint', '16 oz (0.47 L)', '40–50 sq ft', '20–25 sq ft', 'Color samples & small touch-ups'],
        ['1 Quart', '32 oz (0.95 L)', '85–100 sq ft', '42–50 sq ft', 'Doors, baseboards & half baths'],
        ['1 Gallon', '128 oz (3.79 L)', '350–400 sq ft', '175–200 sq ft', 'Single bedroom or accent walls'],
        ['5-Gallon Bucket', '640 oz (18.9 L)', '1,750–2,000 sq ft', '875–1,000 sq ft', 'Whole-home interiors & exteriors'],
      ],
    },
    { type: 'heading', level: 2, id: 'surface-texture-coverage', text: 'How wall texture affects paint coverage per gallon' },
    {
      type: 'list',
      items: [
        'Smooth primed drywall or previously painted walls: 350–400 sq ft per gallon.',
        'Unprimed drywall, popcorn ceilings, or orange-peel texture: 250–300 sq ft per gallon.',
        'Rough stucco, raw wood siding, brick, or concrete block (CMU): 200–275 sq ft per gallon.',
      ],
    },
    { type: 'heading', level: 2, id: 'how-to-calculate-gallons', text: 'How to calculate gallons needed for your wall area' },
    { type: 'formula', expression: 'Gallons Needed = (Net Wall Sq Ft × Number of Coats) ÷ Coverage Rate (sq ft/gal)' },
    {
      type: 'calculator-cta',
      view: 'paint-calculator',
      title: 'Calculate exact gallons & 5-gallon pails in our 3D Paint Calculator',
      body: 'Enter your room dimensions, doors, windows, and coat count to get exact gallon and bucket recommendations.',
    },
    { type: 'heading', level: 2, id: 'worked-gallon-examples', text: 'Worked examples: gallons for walls, ceilings and trim' },
    {
      type: 'paragraph',
      text: 'A standard 12 × 10 ft bedroom with 8 ft ceilings has a wall perimeter of 44 ft, or 352 sq ft before deductions. Subtract a 21 sq ft door and a 15 sq ft window to get 316 sq ft. For two coats at 375 sq ft per gallon: 316 × 2 ÷ 375 = 1.69 gallons, so buy 2 gallons. Always round up to the next whole gallon so you avoid a second batch that may differ slightly in color.',
    },
    {
      type: 'list',
      items: [
        'Ceiling: a 12 × 10 ft ceiling is 120 sq ft. Two coats need 240 ÷ 375 = 0.64 gallons, so 1 gallon covers it with some left for touch-ups.',
        'Trim and baseboards: about 1 quart covers 40 to 50 sq ft of trim with two coats, which is typical for one bedroom.',
        'Doors: one standard door, both faces and frame, takes about 1 quart for two coats.',
        'Primer: on bare drywall, use 300 sq ft per gallon, so a 333 sq ft room needs about 1.1 gallons of primer.',
        'Dark or vivid colors: red, yellow, and deep navy often need a tinted primer plus 3 coats instead of 2.',
      ],
    },
    {
      type: 'callout',
      tone: 'warning',
      title: 'Order all paint from the same batch',
      body: 'Paint is mixed in batches, and slight color differences show between batches on a large wall. Write down the tint code and buy 10% extra so you have touch-up paint from the same batch.',
    },
    {
      type: 'paragraph',
      text: 'Store leftover paint tightly sealed in a cool place away from freezing. Label the lid with the room, color code, and date. Latex paint kept between 50°F and 80°F usually lasts several years; if it smells sour or has lumps that do not stir out, replace it. For touch-ups, test on a small hidden spot first because paint darkens slightly as it cures.',
    },
    { type: 'heading', level: 2, id: 'faq', text: 'Frequently asked questions' },
    {
      type: 'faq',
      items: [
        {
          question: 'How much does a gallon of paint weigh?',
          answer: 'One gallon of standard latex paint weighs between 10.5 and 12 pounds (about 11 lbs on average), while a 5-gallon bucket weighs 52 to 60 pounds.',
        },
        {
          question: 'How many square feet does a 5-gallon bucket of paint cover?',
          answer: 'A 5-gallon pail covers roughly 1,750 to 2,000 square feet with one coat, or 875 to 1,000 square feet with two coats on smooth drywall.',
        },
        {
          question: 'Does primer count as a coat of paint?',
          answer: 'No. Primer seals the surface and blocks stains, but it still needs one or two finish coats on top. Estimate primer separately at about 300 sq ft per gallon on bare drywall.',
        },
        {
          question: 'How much wall area does 2 gallons of paint cover?',
          answer: 'Two gallons cover 700 to 800 sq ft with one coat, or 350 to 400 sq ft with two coats on smooth, previously painted drywall.',
        },
        {
          question: 'Do I need two coats on a ceiling?',
          answer: 'Yes for a uniform finish. A flat ceiling paint is usually applied in one coat over primer and one finish coat, and coverage is similar to walls, about 350 to 400 sq ft per gallon.',
        },
      ],
    },
  ],
};

const exteriorPaintEs: ArticleTranslation = {
  imageAlt: 'Elevación de casa con área de fachada, triángulo de hastial y cálculo de pintura exterior',
  ogImageAlt: 'Elevación de casa con área de fachada, triángulo de hastial y cálculo de pintura exterior',
  title: 'Calculadora de pintura exterior: cuántos galones y cuánto cuesta pintar una casa',
  description:
    'Calcula cuántos galones de pintura necesita el exterior de una casa (12–16 galones para 2000 sq ft a 2 manos), fórmula con hastiales y costo estimado.',
  excerpt:
    'Cómo medir el perímetro exterior, sumar hastiales triangulares, descontar ventanas/puertas y presupuestar el costo profesional o DIY.',
  readingTimeMinutes: 2,
  blocks: [
    { type: 'heading', level: 2, id: 'quick-answer', text: 'Respuesta rápida: cuánta pintura necesita una casa exterior' },
    {
      type: 'paragraph',
      text: 'Para pintar a dos manos el exterior de una casa promedio de 2000 pies cuadrados de planta, necesitarás entre 12 y 16 galones de pintura exterior para el revestimiento, más 2 a 4 galones adicionales para molduras, aleros y puertas.',
    },
    {
      type: 'callout',
      tone: 'note',
      title: 'Referencia rápida por tamaño de vivienda',
      body: 'Casa de 1500 sq ft (1 piso): 9–11 galones · Casa de 2000 sq ft (2 pisos): 12–16 galones · Casa de 2500 sq ft: 16–20 galones (2 manos).',
    },
    { type: 'heading', level: 2, id: 'exterior-paint-formula', text: 'Fórmula de pintura exterior (incluyendo hastiales)' },
    { type: 'formula', expression: 'Área exterior neta = (Perímetro × Alto) + Σ (0,5 × Base × Alto del hastial) − Puertas y ventanas' },
    { type: 'formula', expression: 'Galones = (Área exterior neta × 2 manos) ÷ Rendimiento (250–350 sq ft/gal)' },
    { type: 'heading', level: 2, id: 'gallons-by-home-size', text: 'Tabla de galones por tamaño y tipo de fachada' },
    {
      type: 'table',
      headers: ['Tamaño de casa', 'Área aprox. fachada', 'Fibrocemento / vinilo (2 manos)', 'Estuco / madera rugosa (2 manos)', 'Costo pro estimado'],
      rows: [
        ['1200 sq ft (1 piso)', '1300 sq ft', '8–9 galones', '10–11 galones', '$1800–$3200'],
        ['1500 sq ft (1 piso)', '1600 sq ft', '9–11 galones', '12–14 galones', '$2200–$4200'],
        ['2000 sq ft (2 pisos)', '2200 sq ft', '12–14 galones', '16–18 galones', '$3000–$5800'],
        ['2500 sq ft (2 pisos)', '2700 sq ft', '15–17 galones', '20–22 galones', '$3800–$7200'],
      ],
    },
    {
      type: 'calculator-cta',
      view: 'paint-calculator',
      title: 'Calcula tu fachada con el preajuste Exterior en 3D',
      body: 'Usa el preajuste Exterior (40×30 ft) en la calculadora de pintura para ajustar perímetro, altura y aberturas.',
    },
    { type: 'heading', level: 2, id: 'exterior-painting-cost', text: 'Costo estimado para pintar el exterior de una casa' },
    {
      type: 'paragraph',
      text: 'En EE. UU., contratar pintura exterior profesional cuesta en promedio $1,50 a $4,00 USD por pie cuadrado de superficie de fachada ($3000 a $5800 para una casa típica de 2000 sq ft), mientras que hacerlo tú mismo ronda $600 a $1100 en pintura y suministros.',
    },
    { type: 'heading', level: 2, id: 'prep-primer-surface-checklist', text: 'Preparación, imprimador y lista de superficies antes de pintar afuera' },
    {
      type: 'paragraph',
      text: 'La preparación de la superficie decide cuánto dura la pintura exterior. Lava el revestimiento con hidrolavadora a 1,500 a 2,000 psi y deja secar al menos 24 horas. Raspa la pintura suelta, lija zonas brillantes, sella juntas alrededor de molduras y ventanas y repara madera blanda o podrida antes de pintar. La madera desnuda y las zonas parcheadas necesitan imprimador local; calcula aproximadamente 1 galón por cada 1,500 a 2,000 pies cuadrados de revestimiento desnudo.',
    },
    {
      type: 'list',
      items: [
        'Prueba si hay pintura con plomo antes de raspar si la casa se construyó antes de 1978; usa un contratista certificado en seguridad con plomo cuando exista.',
        'Pinta con superficies secas y temperatura del aire entre 50°F y 90°F durante todo el secado.',
        'Trabaja a la sombra para que la pintura no seque demasiado rápido y deje marcas de traslape.',
        'Cubre ventanas, puertas, luces y plantas, y evita que la pintura entre a canaletas y bajantes.',
        'Aplica una capa final y revisa zonas delgadas antes de la segunda; dos capas delgadas duran más que una gruesa.',
      ],
    },
    {
      type: 'callout',
      tone: 'warning',
      title: 'Pintura con plomo en casas anteriores a 1978',
      body: 'Raspar o lijar pintura con plomo genera polvo peligroso. Haz una prueba primero y contrata a un renovador certificado en seguridad con plomo si hay plomo, sobre todo donde juegan niños.',
    },
    {
      type: 'paragraph',
      text: 'Elige pintura 100% acrílica de látex para madera y vinilo, y recubrimiento acrílico para mampostería o elastomérico para estuco y concreto. Las superficies rugosas bajan el rendimiento a 200–275 pies cuadrados por galón, así que estima por tipo de superficie y no con un solo número para toda la casa. Mantén el mismo lote por color y anota la fórmula para retoques futuros.',
    },
    { type: 'heading', level: 2, id: 'faq', text: 'Preguntas frecuentes' },
    {
      type: 'faq',
      items: [
        {
          question: '¿Cuántos galones se necesitan para pintar una casa de 2000 pies cuadrados?',
          answer: 'Unas 12 a 16 galones para dos manos en las paredes exteriores más 2–4 galones para molduras y puertas.',
        },
        {
          question: '¿Cuánto rinde un galón en estuco o ladrillo exterior?',
          answer: 'En superficies rugosas o porosas como estuco y ladrillo, el rendimiento baja a 200–275 sq ft por galón.',
        },
        {
          question: '¿Cuánto dura la pintura exterior?',
          answer: 'Una pintura 100% acrílica de calidad con buena preparación y dos capas dura de 7 a 10 años, y a veces más en muros protegidos. La mala preparación, la humedad y una sola capa reducen la vida a 3–5 años.',
        },
        {
          question: '¿Cuánta pintura para molduras necesita una casa de 2,000 pies cuadrados?',
          answer: 'Calcula de 2 a 4 galones para fascia, sofito, marcos de ventanas, esquineros y puertas exteriores, según la cantidad de moldura de la casa.',
        },
        {
          question: '¿Conviene aplicar con rociador o con rodillo?',
          answer: 'El rociador es más rápido en superficies planas grandes, pero el rodillo o la brocha meten la pintura en el material y dan mejor adherencia, sobre todo en estuco rugoso, ladrillo y madera. Muchas cuadrillas rocían el cuerpo y repasan con rodillo para cubrir parejo.',
        },
      ],
    },
  ],
};

const exteriorPaintPt: ArticleTranslation = {
  imageAlt: 'Elevação de casa mostrando área de fachada, oitão triangular e cálculo de tinta externa',
  ogImageAlt: 'Elevação de casa mostrando área de fachada, oitão triangular e cálculo de tinta externa',
  title: 'Calculadora de pintura externa: quantos galões e quanto custa pintar uma casa',
  description:
    'Calcule quantos galões de tinta externa uma casa precisa (12–16 galões para 2000 sq ft em 2 demãos), fórmula com oitões e estimativa de custo.',
  excerpt:
    'Como medir perímetro externo, incluir oitões triangulares, abater janelas/portas e comparar orçamento DIY vs. profissional.',
  readingTimeMinutes: 2,
  blocks: [
    { type: 'heading', level: 2, id: 'quick-answer', text: 'Resposta rápida: quanta tinta uma casa precisa por fora' },
    {
      type: 'paragraph',
      text: 'Para pintar em duas demãos a fachada de uma casa média de 2000 sq ft, você precisará de 12 a 16 galões de tinta externa para as paredes, mais 2 a 4 galões para molduras, beirais e portas.',
    },
    {
      type: 'callout',
      tone: 'note',
      title: 'Resumo por porte da casa',
      body: '1500 sq ft (térrea): 9–11 galões · 2000 sq ft (2 pisos): 12–16 galões · 2500 sq ft: 16–20 galões (2 demãos).',
    },
    { type: 'heading', level: 2, id: 'exterior-paint-formula', text: 'Fórmula para pintura externa (incluindo oitões)' },
    { type: 'formula', expression: 'Área externa líquida = (Perímetro × Altura) + Σ (0,5 × Base × Altura do oitão) − Portas e janelas' },
    { type: 'formula', expression: 'Galões = (Área externa líquida × 2 demãos) ÷ Rendimento (250–350 sq ft/gal)' },
    { type: 'heading', level: 2, id: 'gallons-by-home-size', text: 'Tabela de galões por tamanho e revestimento' },
    {
      type: 'table',
      headers: ['Tamanho da casa', 'Área aprox. fachada', 'Fibrocimento / vinil (2 demãos)', 'Estuque / madeira (2 demãos)', 'Custo pro estimado'],
      rows: [
        ['1200 sq ft (1 piso)', '1300 sq ft', '8–9 galões', '10–11 galões', '$1800–$3200'],
        ['1500 sq ft (1 piso)', '1600 sq ft', '9–11 galões', '12–14 galões', '$2200–$4200'],
        ['2000 sq ft (2 pisos)', '2200 sq ft', '12–14 galões', '16–18 galões', '$3000–$5800'],
        ['2500 sq ft (2 pisos)', '2700 sq ft', '15–17 galões', '20–22 galões', '$3800–$7200'],
      ],
    },
    {
      type: 'calculator-cta',
      view: 'paint-calculator',
      title: 'Calcule sua fachada com a predefinição Fachada em 3D',
      body: 'Use a predefinição Fachada (40×30 ft) na calculadora de tinta para ajustar altura, janelas e portas.',
    },
    { type: 'heading', level: 2, id: 'exterior-painting-cost', text: 'Quanto custa pintar o exterior de uma casa' },
    {
      type: 'paragraph',
      text: 'Nos EUA, o serviço profissional externo custa em média US$ 1,50 a US$ 4,00 por sq ft de fachada (US$ 3000 a US$ 5800 em uma casa de 2000 sq ft), enquanto fazer por conta própria fica em US$ 600 a US$ 1100 de material.',
    },
    { type: 'heading', level: 2, id: 'prep-primer-surface-checklist', text: 'Preparo, selador e lista de superfícies antes de pintar externo' },
    {
      type: 'paragraph',
      text: 'O preparo decide quanto tempo a pintura externa dura. Lave o revestimento com lavadora de alta pressão a 1 500–2 000 psi e deixe secar por 24 horas. Raspe a tinta solta, lixe áreas brilhantes, vedação juntas e repare madeira podre antes de pintar. Madeira nua e áreas corrigidas precisam de selador pontual, cerca de 1 galão para cada 1 500 a 2 000 sq ft de revestimento nu.',
    },
    {
      type: 'list',
      items: [
        'Teste chumbo antes de raspar se a casa foi construída antes de 1978; contrate profissional certificado se houver chumbo.',
        'Pinte com superfície seca e temperatura entre 10°C e 32°C durante toda a secagem.',
        'Trabalhe à sombra para evitar marcas de emenda.',
        'Proteja janelas, portas, luminárias e plantas, longe de calhas e condutores.',
        'Aplique uma demão final e verifique falhas antes da segunda; duas demãos finas duram mais que uma grossa.',
      ],
    },
    {
      type: 'callout',
      tone: 'warning',
      title: 'Tinta com chumbo em casas anteriores a 1978',
      body: 'Raspar ou lixar gera poeira perigosa. Faça teste prévio e contrate renovador certificado se houver chumbo, principalmente onde há crianças.',
    },
    {
      type: 'paragraph',
      text: 'Use látex 100% acrílico para madeira e vinil e pintura acrílica para alvenaria ou elastomérica para stucco e concreto. Superfícies rugosas reduzem o rendimento para 200–275 sq ft por galão; estime por tipo de superfície. Mantenha o mesmo lote por cor e anote a fórmula para retoques.',
    },
    { type: 'heading', level: 2, id: 'faq', text: 'Perguntas frequentes' },
    {
      type: 'faq',
      items: [
        {
          question: 'Quantos galões preciso para uma casa de 2000 sq ft?',
          answer: 'Em média 12 a 16 galões para duas demãos nas paredes externas mais 2–4 galões para detalhes e portas.',
        },
        {
          question: 'Qual o rendimento em estuque ou tijolo externo?',
          answer: 'Superfícies porosas consomem mais tinta: cerca de 200 a 275 sq ft por galão.',
        },
        {
          question: 'Quanto dura a pintura externa?',
          answer: 'Tinta 100% acrílica de qualidade com bom preparo e duas demãos dura de 7 a 10 anos, às vezes mais em paredes protegidas. Preparo ruim, umidade e uma única demão reduzem para 3 a 5 anos.',
        },
        {
          question: 'Quanta tinta para molduras em casa de 2 000 sq ft?',
          answer: 'Reserve de 2 a 4 galões para testeiros, beirais, batentes, cantos e portas externas, conforme a quantidade de molduras.',
        },
      ],
    },
  ],
};

const exteriorPaintFr: ArticleTranslation = {
  imageAlt: 'Élévation de maison montrant surface de façade, pignon triangulaire et calcul de peinture extérieure',
  ogImageAlt: 'Élévation de maison montrant surface de façade, pignon triangulaire et calcul de peinture extérieure',
  title: 'Calculateur de peinture extérieure : gallons et coût pour une maison',
  description:
    'Calculez combien de gallons de peinture extérieure prévoir (12–16 gallons pour 2000 pi² en 2 couches), formule avec pignons et coût estimé.',
  excerpt:
    'Mesurer le périmètre extérieur, ajouter les pignons triangulaires, déduire les ouvertures et estimer le budget peinture extérieure.',
  readingTimeMinutes: 2,
  blocks: [
    { type: 'heading', level: 2, id: 'quick-answer', text: 'Réponse rapide : quantité de peinture pour une maison' },
    {
      type: 'paragraph',
      text: 'Pour deux couches sur la façade d’une maison de 2000 pi², prévoyez 12 à 16 gallons de peinture extérieure pour le bardage, plus 2 à 4 gallons pour les boiseries, bandeaux et portes.',
    },
    {
      type: 'callout',
      tone: 'note',
      title: 'Repères selon la taille de la maison',
      body: '1500 pi² (plain-pied) : 9–11 gallons · 2000 pi² (2 étages) : 12–16 gallons · 2500 pi² : 16–20 gallons (2 couches).',
    },
    { type: 'heading', level: 2, id: 'exterior-paint-formula', text: 'Formule de peinture extérieure (pignons inclus)' },
    { type: 'formula', expression: 'Surface extérieure nette = (Périmètre × Hauteur) + Σ (0,5 × Base × Hauteur pignon) − Ouvertures' },
    { type: 'formula', expression: 'Gallons = (Surface nette × 2 couches) ÷ Rendement (250–350 pi²/gal)' },
    { type: 'heading', level: 2, id: 'gallons-by-home-size', text: 'Tableau des gallons selon la surface et le support' },
    {
      type: 'table',
      headers: ['Surface maison', 'Façade env.', 'Fibrociment / vinyle (2 couches)', 'Crépi / bois brut (2 couches)', 'Budget pro estimé'],
      rows: [
        ['1200 pi² (1 niveau)', '1300 pi²', '8–9 gallons', '10–11 gallons', '$1800–$3200'],
        ['1500 pi² (1 niveau)', '1600 pi²', '9–11 gallons', '12–14 gallons', '$2200–$4200'],
        ['2000 pi² (2 niveaux)', '2200 pi²', '12–14 gallons', '16–18 gallons', '$3000–$5800'],
        ['2500 pi² (2 niveaux)', '2700 pi²', '15–17 gallons', '20–22 gallons', '$3800–$7200'],
      ],
    },
    {
      type: 'calculator-cta',
      view: 'paint-calculator',
      title: 'Estimez votre façade avec le préréglage Façade en 3D',
      body: 'Utilisez le préréglage Façade (40×30 pi) dans le calculateur de peinture pour ajuster dimensions et fenêtres.',
    },
    { type: 'heading', level: 2, id: 'exterior-painting-cost', text: 'Coût moyen pour peindre l’extérieur d’une maison' },
    {
      type: 'paragraph',
      text: 'En Amérique du Nord, faire appel à un peintre coûte généralement 1,50 à 4,00 $ US par pi² de façade (3000 à 5800 $ pour 2000 pi²), contre 600 à 1100 $ en fournitures DIY.',
    },
    { type: 'heading', level: 2, id: 'prep-primer-surface-checklist', text: 'Préparation, primaire et liste des surfaces avant peinture extérieure' },
    {
      type: 'paragraph',
      text: 'La préparation décide de la durée de la peinture extérieure. Lavez le bardage au nettoyeur haute pression à 1 500–2 000 psi puis laissez sécher au moins 24 heures. Grattez la peinture cloquée, poncez les zones brillantes, rebouchez les joints et remplacez le bois pourri avant de peindre. Le bois nu et les zones réparées demandent un primaire local, environ 1 gallon pour 1 500 à 2 000 pi² de bardage nu.',
    },
    {
      type: 'list',
      items: [
        'Testez le plomb avant de gratter si la maison date d’avant 1978 ; faites appel à un professionnel certifié si du plomb est présent.',
        'Peignez sur surface sèche avec une température entre 50 °F et 90 °F pendant tout le séchage.',
        'Travaillez à l’ombre pour éviter les raccords visibles.',
        'Masquez fenêtres, portes, luminaires et plantes, loin des gouttières.',
        'Appliquez une couche et vérifiez les manques avant la seconde ; deux couches fines durent plus qu’une épaisse.',
      ],
    },
    {
      type: 'callout',
      tone: 'warning',
      title: 'Peinture au plomb dans les maisons d’avant 1978',
      body: 'Gratter ou poncer une peinture au plomb crée une poussière dangereuse. Testez d’abord et engagez un rénovateur certifié plomb si nécessaire, surtout près des aires de jeux.',
    },
    {
      type: 'paragraph',
      text: 'Choisissez un latex 100 % acrylique pour bois et vinyle, et un revêtement acrylique maçonnerie ou élastomère pour enduit et béton. Les surfaces rugueuses réduisent le rendement à 200–275 pi² par gallon : estimez par type de support. Gardez le même lot par couleur et notez la formule pour les retouches.',
    },
    { type: 'heading', level: 2, id: 'faq', text: 'Foire aux questions' },
    {
      type: 'faq',
      items: [
        {
          question: 'Combien de gallons pour peindre une maison de 2000 pi² ?',
          answer: 'Environ 12 à 16 gallons pour deux couches sur les murs extérieurs, plus 2–4 gallons pour les boiseries.',
        },
        {
          question: 'Quel rendement sur du crépi ou de la brique ?',
          answer: 'Comptez 200 à 275 pi² par gallon sur les surfaces poreuses ou texturées.',
        },
        {
          question: 'Combien de temps dure une peinture extérieure ?',
          answer: 'Une peinture 100 % acrylique de qualité, bien préparée en deux couches, tient 7 à 10 ans, parfois plus sur murs abrités. Une mauvaise préparation, l’humidité ou une seule couche réduisent la durée à 3–5 ans.',
        },
        {
          question: 'Quelle quantité de peinture pour les boiseries d’une maison de 2 000 pi² ?',
          answer: 'Prévoyez 2 à 4 gallons pour rives, corniches, cadres de fenêtres, angles et portes extérieures, selon la quantité de boiseries.',
        },
      ],
    },
  ],
};

const exteriorPaintDe: ArticleTranslation = {
  imageAlt: 'Hausansicht mit Fassadenfläche, Giebeldreieck und Berechnung der Außenfarbe',
  ogImageAlt: 'Hausansicht mit Fassadenfläche, Giebeldreieck und Berechnung der Außenfarbe',
  title: 'Außenfassaden-Farbrechner: Farbmenge & Kosten fürs Hausstreichen',
  description:
    'Berechnen Sie Gallonen Außenfarbe fürs Haus (12–16 Gallonen für 2000 sq ft, 2 Anstriche) inklusive Giebelflächen und Kostenrichtwerten.',
  excerpt:
    'Fassadenumfang richtig messen, Giebeldreiecke einrechnen, Fenster abziehen und Eigenleistung mit Profikosten vergleichen.',
  readingTimeMinutes: 2,
  blocks: [
    { type: 'heading', level: 2, id: 'quick-answer', text: 'Kurzantwort: Wie viel Außenfarbe braucht ein Haus?' },
    {
      type: 'paragraph',
      text: 'Für zwei Anstriche eines durchschnittlichen 2000-sq-ft-Hauses benötigen Sie 12 bis 16 Gallonen Fassadenfarbe sowie weitere 2 bis 4 Gallonen für Gesimse, Blenden und Türen.',
    },
    {
      type: 'callout',
      tone: 'note',
      title: 'Richtwerte nach Hausgröße',
      body: '1500 sq ft (1 Etage): 9–11 Gallonen · 2000 sq ft (2 Etagen): 12–16 Gallonen · 2500 sq ft: 16–20 Gallonen (2 Anstriche).',
    },
    { type: 'heading', level: 2, id: 'exterior-paint-formula', text: 'Formel für Außenfarbe inklusive Giebelflächen' },
    { type: 'formula', expression: 'Netto-Fassade = (Umfang × Wandhöhe) + Σ (0,5 × Giebelbreite × Giebelhöhe) − Öffnungen' },
    { type: 'formula', expression: 'Gallonen = (Netto-Fassade × 2 Anstriche) ÷ Reichweite (250–350 sq ft/gal)' },
    { type: 'heading', level: 2, id: 'gallons-by-home-size', text: 'Farbtabelle nach Hausgröße und Fassadenmaterial' },
    {
      type: 'table',
      headers: ['Hausgröße', 'Fassade ca.', 'Glatt / Faserzement (2×)', 'Rauputz / Holz (2×)', 'Maler-Richtpreis'],
      rows: [
        ['1200 sq ft (1 Etage)', '1300 sq ft', '8–9 Gallonen', '10–11 Gallonen', '$1800–$3200'],
        ['1500 sq ft (1 Etage)', '1600 sq ft', '9–11 Gallonen', '12–14 Gallonen', '$2200–$4200'],
        ['2000 sq ft (2 Etagen)', '2200 sq ft', '12–14 Gallonen', '16–18 Gallonen', '$3000–$5800'],
        ['2500 sq ft (2 Etagen)', '2700 sq ft', '15–17 Gallonen', '20–22 Gallonen', '$3800–$7200'],
      ],
    },
    {
      type: 'calculator-cta',
      view: 'paint-calculator',
      title: 'Fassadenbedarf mit der Vorlage Außenfassade in 3D berechnen',
      body: 'Nutzen Sie die Vorlage Außenfassade (40×30 ft) im Farbrechner, um Höhe und Öffnungen anzupassen.',
    },
    { type: 'heading', level: 2, id: 'exterior-painting-cost', text: 'Was kostet es, ein Haus außen zu streichen?' },
    {
      type: 'paragraph',
      text: 'Ein professioneller Außenanstrich liegt in den USA meist bei 1,50 bis 4,00 US-$ pro Quadratfuß Fassade (3000–5800 $ für 2000 sq ft), während reine Materialkosten in Eigenleistung bei 600–1100 $ liegen.',
    },
    { type: 'heading', level: 2, id: 'prep-primer-surface-checklist', text: 'Vorbereitung, Grundierung und Oberflächen-Checkliste außen' },
    {
      type: 'paragraph',
      text: 'Die Vorbereitung bestimmt, wie lange der Außenanstrich hält. Waschen Sie die Fassade mit dem Hochdruckreiniger bei 1 500–2 000 psi und lassen Sie sie mindestens 24 Stunden trocknen. Lose Farbe abkratzen, glänzende Stellen anschleifen, Fugen abdichten und weiches Holz ersetzen. Nacktes Holz und ausgebesserte Stellen brauchen Punktgrundierung, etwa 1 Gallone je 1 500 bis 2 000 sq ft nackter Fassade.',
    },
    {
      type: 'list',
      items: [
        'Vor 1978 gebaute Häuser vor dem Abkratzen auf Blei testen; bei Blei zertifizierten Sanierer beauftragen.',
        'Bei trockener Oberfläche und 10 bis 32 °C während der gesamten Trocknung streichen.',
        'Im Schatten arbeiten, damit keine Ansatzstellen entstehen.',
        'Fenster, Türen, Leuchten und Pflanzen abdecken, Abstand zu Dachrinnen halten.',
        'Einen Deckanstrich prüfen und dünne Stellen vor dem zweiten ausbessern; zwei dünne Anstriche halten länger als einer.',
      ],
    },
    {
      type: 'callout',
      tone: 'warning',
      title: 'Bleifarbe in Häusern vor 1978',
      body: 'Abkratzen oder Schleifen erzeugt gefährlichen Staub. Zuerst testen und bei Blei einen zertifizierten Sanierer beauftragen, besonders in Spielbereichen.',
    },
    {
      type: 'paragraph',
      text: 'Für Holz und Vinyl 100 % Acryllatex verwenden, für Putz und Beton Acryl-Mauerfarbe oder Elastomerbeschichtung. Raue Flächen senken die Ergiebigkeit auf 200–275 sq ft pro Gallone; nach Untergrundart schätzen. Gleiche Charge pro Farbe beibehalten und Rezeptur für Ausbesserungen notieren.',
    },
    { type: 'heading', level: 2, id: 'faq', text: 'Häufig gestellte Fragen' },
    {
      type: 'faq',
      items: [
        {
          question: 'Wie viel Farbe braucht ein 2000-sq-ft-Haus außen?',
          answer: 'Planen Sie 12 bis 16 Gallonen für zwei Anstriche der Fassade plus 2–4 Gallonen für Zierleisten und Türen ein.',
        },
        {
          question: 'Wie weit reicht eine Gallone auf Rauputz oder Ziegel?',
          answer: 'Auf rauen oder saugfähigen Fassaden sinkt die Reichweite auf etwa 200–275 sq ft pro Gallone.',
        },
        {
          question: 'Wie lange hält Außenfarbe?',
          answer: 'Hochwertige 100-%-Acrylfarbe mit guter Vorbereitung und zwei Anstrichen hält 7 bis 10 Jahre, geschützt länger. Schlechte Vorbereitung, Feuchtigkeit und nur ein Anstrich verkürzen auf 3 bis 5 Jahre.',
        },
        {
          question: 'Wie viel Farbe für Zierleisten bei 2 000 sq ft?',
          answer: '2 bis 4 Gallonen für Ortgang, Untersichten, Fensterrahmen, Eckbretter und Außentüren einplanen, je nach Umfang der Zierleisten.',
        },
      ],
    },
  ],
};

const exteriorPaintArticle: ArticleDefinition = {
  lang: 'en',
  translationGroup: 'exterior-house-paint-calculator',
  slug: 'exterior-house-paint-calculator-guide',
  category: 'paint',
  title: 'Exterior House Paint Calculator Guide: Gallons & Cost',
  description:
    'Calculate how much paint for a house exterior (12–16 gallons for a 2,000 sq ft home, 2 coats), gable triangle math, and exterior painting cost.',
  excerpt:
    'Measure exterior siding perimeter, add triangular gable peaks, deduct doors and windows, and compare DIY vs. pro exterior house painting costs.',
  publishedAt: '2026-12-16',
  readingTimeMinutes: 2,
  image: EXTERIOR_PAINT_HERO_IMAGE,
  ogImage: EXTERIOR_PAINT_HERO_IMAGE,
  featured: false,
  includeFaqSchema: true,
  relatedCalculatorViews: ['paint-calculator'],
  relatedArticleSlugs: ['how-much-does-a-gallon-of-paint-cover', 'how-much-does-it-cost-to-paint-a-room'],
  localized: { es: exteriorPaintEs, pt: exteriorPaintPt, fr: exteriorPaintFr, de: exteriorPaintDe },
  blocks: [
    { type: 'heading', level: 2, id: 'quick-answer', text: 'Quick answer: how much paint for a house exterior' },
    {
      type: 'paragraph',
      text: 'For two full coats on an average 2,000 sq ft two-story home, expect 12 to 16 gallons of exterior body paint for the siding, plus an extra 2 to 4 gallons of accent or trim paint for fascia, soffits, window frames, and exterior doors.',
    },
    {
      type: 'callout',
      tone: 'note',
      title: 'Quick exterior paint guide by home footprint',
      body: '1,500 sq ft (1-story): 9–11 gallons · 2,000 sq ft (2-story): 12–16 gallons · 2,500 sq ft (2-story): 16–20 gallons (for 2 coats).',
    },
    { type: 'heading', level: 2, id: 'exterior-paint-formula', text: 'Exterior paint calculator formula (including gables)' },
    { type: 'formula', expression: 'Net Siding Area = (Perimeter × Wall Height) + Σ (0.5 × Gable Base × Gable Height) − Openings' },
    { type: 'formula', expression: 'Exterior Gallons = (Net Siding Area × 2 Coats) ÷ Coverage Rate (250–350 sq ft/gal)' },
    { type: 'heading', level: 2, id: 'gallons-by-home-size', text: 'Exterior paint gallon & cost chart by home size' },
    {
      type: 'table',
      headers: ['Home floor area', 'Approx. siding area', 'Smooth siding (2 coats)', 'Stucco / rough wood (2 coats)', 'Pro cost estimate'],
      rows: [
        ['1,200 sq ft (1-story)', '1,300 sq ft', '8–9 gallons', '10–11 gallons', '$1,800–$3,200'],
        ['1,500 sq ft (1-story)', '1,600 sq ft', '9–11 gallons', '12–14 gallons', '$2,200–$4,200'],
        ['2,000 sq ft (2-story)', '2,200 sq ft', '12–14 gallons', '16–18 gallons', '$3,000–$5,800'],
        ['2,500 sq ft (2-story)', '2,700 sq ft', '15–17 gallons', '20–22 gallons', '$3,800–$7,200'],
      ],
    },
    {
      type: 'calculator-cta',
      view: 'paint-calculator',
      title: 'Estimate exterior gallons with our Exterior preset in 3D',
      body: 'Select the Exterior (40×30 ft) preset inside our Paint Calculator to adjust height, doors, windows, and cost per gallon.',
    },
    { type: 'heading', level: 2, id: 'exterior-painting-cost', text: 'How to estimate exterior house painting cost' },
    {
      type: 'paragraph',
      text: 'Professional exterior house painting in the US averages $1.50 to $4.00 per square foot of siding area ($3,000 to $5,800 for a typical 2,000 sq ft home), including power washing, scraping, caulking, primer, and two finish coats. DIY homeowners typically spend $600 to $1,100 on high-grade exterior paint and prep supplies.',
    },
    { type: 'heading', level: 2, id: 'prep-primer-surface-checklist', text: 'Prep, primer & surface checklist before exterior painting' },
    {
      type: 'paragraph',
      text: 'Surface preparation decides how long an exterior paint job lasts. Wash the siding with a pressure washer at 1,500 to 2,000 psi, then let it dry for at least 24 hours. Scrape loose paint, sand glossy spots, caulk gaps around trim and windows, and repair any soft or rotten wood before painting. Bare wood and patched areas need a spot primer, which adds roughly 1 gallon for every 1,500 to 2,000 sq ft of bare siding.',
    },
    {
      type: 'list',
      items: [
        'Test for lead paint before scraping if your house was built before 1978; use a lead-safe certified contractor when lead is present.',
        'Paint when surfaces are dry and the air temperature stays between 50°F and 90°F for the full drying time.',
        'Work in shade so wet paint does not dry too fast and leave lap marks.',
        'Mask windows, doors, lights, and plants, and keep paint away from gutters and downspouts.',
        'Apply one finish coat and check for thin spots before the second coat; two thin coats last longer than one thick coat.',
      ],
    },
    {
      type: 'callout',
      tone: 'warning',
      title: 'Lead paint in homes built before 1978',
      body: 'Scraping or sanding lead paint creates dangerous dust. Test painted surfaces first, and hire a lead-safe certified renovator if lead is found, especially where children play.',
    },
    {
      type: 'paragraph',
      text: 'Choose 100% acrylic latex paint for wood and vinyl siding, and an acrylic masonry or elastomeric coating for stucco and concrete. Rough surfaces cut coverage to 200 to 275 sq ft per gallon, so estimate by surface type rather than using one number for the whole house. Keep the same paint batch for each color and write down the formula for future touch-ups.',
    },
    { type: 'heading', level: 2, id: 'faq', text: 'Frequently asked questions' },
    {
      type: 'faq',
      items: [
        {
          question: 'How much paint do I need to paint a 2,000 sq ft house exterior?',
          answer: 'Plan on 12 to 16 gallons for two coats on the main siding, plus 2 to 4 gallons for trim, shutters, fascia, and exterior doors.',
        },
        {
          question: 'How many square feet does exterior paint cover on stucco or brick?',
          answer: 'Porous or heavily textured siding such as stucco, rough cedar, or unpainted brick drops coverage to 200–275 sq ft per gallon.',
        },
        {
          question: 'Should I spray or roll exterior house paint?',
          answer: 'Spraying is faster on large flat siding, but rolling or back-brushing works paint into the surface and gives better adhesion, especially on rough stucco, brick, and wood. Many crews spray the body and back-roll it for even coverage.',
        },
        {
          question: 'How long does exterior paint last?',
          answer: 'A quality 100% acrylic latex paint with proper prep and two coats lasts 7 to 10 years, and sometimes longer on protected walls. Poor prep, moisture, and one-coat applications shorten the life to 3 to 5 years.',
        },
        {
          question: 'How much trim paint does a 2,000 sq ft house need?',
          answer: 'Plan on 2 to 4 gallons for fascia, soffits, window frames, corner boards, and exterior doors, depending on how much trim the house has.',
        },
      ],
    },
  ],
};

const paintCostEs: ArticleTranslation = {
  imageAlt: 'Comparación de costo DIY vs pintor profesional para pintar una habitación',
  ogImageAlt: 'Comparación de costo DIY vs pintor profesional para pintar una habitación',
  title: '¿Cuánto cuesta pintar una habitación? Guía y calculadora de costos',
  description:
    'Pintar un cuarto de 12×12 ft cuesta $100–$200 USD en materiales DIY o $400–$900 con pintor profesional. Tabla de precios por tamaño y consejos.',
  excerpt:
    'Desglose real de costos para pintar habitaciones, techos y molduras: DIY vs profesional, precio por pie cuadrado y ahorro.',
  readingTimeMinutes: 2,
  blocks: [
    { type: 'heading', level: 2, id: 'quick-answer', text: 'Respuesta rápida: costo de pintar una habitación' },
    {
      type: 'paragraph',
      text: 'En Estados Unidos, pintar una habitación estándar de 12 × 12 pies (solo paredes, 2 manos) cuesta entre $100 y $200 USD si lo haces tú mismo, o entre $400 y $900 USD contratando a un pintor profesional.',
    },
    {
      type: 'callout',
      tone: 'note',
      title: 'Costo por pie cuadrado',
      body: 'DIY (pintura + rodillos/cinta): $0,30–$0,60 por sq ft de pared · Profesional (paredes): $2–$4 por sq ft de piso (o $3–$6 incluyendo techo y molduras).',
    },
    { type: 'heading', level: 2, id: 'diy-vs-pro-cost', text: 'Presupuesto DIY vs. pintor profesional' },
    {
      type: 'list',
      items: [
        'Pintura de calidad ($40–$75/galón): 2 galones = $80–$150 USD.',
        'Herramientas DIY (rodillo, charola, brocha, cinta, plástico): $30–$50 USD.',
        'Mano de obra profesional: representa el 70 %–80 % del presupuesto total e incluye resane, lijado y limpieza.',
      ],
    },
    { type: 'heading', level: 2, id: 'cost-by-room-size', text: 'Tabla de costos estimados por tamaño de habitación' },
    {
      type: 'table',
      headers: ['Habitación', 'Área de piso', 'Galones (2 manos)', 'Costo DIY (material)', 'Costo profesional'],
      rows: [
        ['Baño pequeño (8×6 ft)', '48 sq ft', '1–2 galones', '$60–$110', '$250–$500'],
        ['Dormitorio (12×12 ft)', '144 sq ft', '2 galones', '$100–$200', '$400–$900'],
        ['Recámara principal (16×14 ft)', '224 sq ft', '2–3 galones', '$140–$260', '$550–$1200'],
        ['Sala abierta (20×16 ft)', '320 sq ft', '3–4 galones', '$180–$340', '$750–$1600'],
      ],
    },
    {
      type: 'calculator-cta',
      view: 'paint-calculator',
      title: 'Calcula el costo de pintura de tu cuarto en 3D',
      body: 'Activa la estimación de costo en la calculadora para multiplicar galones por el precio de tu pintura.',
    },
    { type: 'heading', level: 2, id: 'factors-and-savings', text: 'Factores que suben el precio y cómo ahorrar' },
    {
      type: 'list',
      items: [
        'Incluir techo, molduras y puertas suele sumar 35 %–50 % al costo del pintor.',
        'Pasar de un color muy oscuro a blanco exige imprimante previo más 2 manos completas.',
        'Comprar cubetas de 5 galones para pintar varias habitaciones ahorra 15 %–25 % por galón.',
      ],
    },
    { type: 'heading', level: 2, id: 'timeline-and-choosing-painter', text: 'Cuánto tarda pintar y cómo elegir pintor' },
    {
      type: 'paragraph',
      text: 'Un dormitorio estándar de 12 × 12 pies toma un día largo o un fin de semana para un pintor DIY cuidadoso: de 2 a 3 horas de preparación, 1 hora de recortes y de 2 a 3 horas por capa con secado entre capas. Un equipo profesional suele terminar un dormitorio en un día y un interior completo en 3 a 5 días, según el número de habitaciones y cuánto trabajo de molduras y techo incluya.',
    },
    {
      type: 'list',
      items: [
        'Pide tres presupuestos escritos que indiquen qué incluyen: preparación y parches, imprimador, número de capas finales, marca de pintura, techo y molduras, y limpieza.',
        'Pregunta si el pintor tiene licencia y seguro, y si el trabajo lo hará su equipo o subcontratistas.',
        'Revisa reseñas locales recientes y pide ver habitaciones similares que haya pintado.',
        'Mantén el anticipo bajo (a menudo 10% a 30% para materiales) y paga el saldo solo después de una revisión final.',
        'Evita pagos grandes en efectivo por adelantado y deja por escrito fecha de inicio, forma de pago y garantía.',
      ],
    },
    {
      type: 'callout',
      tone: 'note',
      title: 'Ahorra sin bajar la calidad',
      body: 'Agenda en temporada baja, combina varias habitaciones del mismo color y encárgate tú de mover muebles y enmascarar. Estos pasos pueden bajar el presupuesto sin reducir capas ni preparación.',
    },
    {
      type: 'paragraph',
      text: 'Si pintas tú mismo, compra pintura y brochas de calidad, porque tu tiempo es la mano de obra y la pintura barata pide más capas. Trabaja una pared a la vez, mantén el borde húmedo y lija ligeramente entre capas en molduras. Para paredes altas, escaleras o techos, compara el costo de rentar equipo adecuado con contratar a un profesional solo para esas zonas.',
    },
    { type: 'heading', level: 2, id: 'faq', text: 'Preguntas frecuentes' },
    {
      type: 'faq',
      items: [
        {
          question: '¿Cuánto cuesta pintar el interior de una casa de 2000 sq ft?',
          answer: 'En EE. UU., pintar todo el interior de una casa de 2000 sq ft con un profesional suele costar entre $3500 y $7500 USD según altura de techos y molduras.',
        },
        {
          question: '¿Cuántos galones necesito para un cuarto de 12×12?',
          answer: 'Un cuarto de 12×12 con techos de 8 ft tiene unos 333 sq ft netos de pared, por lo que requiere 2 galones para dos manos.',
        },
        {
          question: '¿Cuánto cobran los pintores por hora?',
          answer: 'Muchos pintores cotizan por habitación o por pie cuadrado, no por hora. Cuando cobran por hora, la mano de obra en EE. UU. suele ser de $25 a $50 por pintor por hora, según la región y el tipo de trabajo.',
        },
        {
          question: '¿Cuántos galones presupuesto para un interior de 2,000 pies cuadrados?',
          answer: 'Solo paredes y dos capas: calcula de 10 a 15 galones según la altura del techo y cuántos espacios abiertos comparten muros largos. Compra del mismo lote por color.',
        },
        {
          question: '¿Conviene pintar una habitación o toda la casa a la vez?',
          answer: 'Pintar varias habitaciones juntas suele costar menos por habitación, porque el pintor se instala una sola vez y compra pintura en lotes mayores. El precio por habitación puede ser 10% a 20% menor que en un trabajo de una sola habitación.',
        },
        {
          question: '¿Debo vaciar la habitación antes de que lleguen los pintores?',
          answer: 'Sí. Retira objetos pequeños, cuadros y muebles hacia el centro o fuera de la habitación. La mayoría de los equipos cubre pisos y muebles grandes, pero una habitación despejada acelera el trabajo y reduce el riesgo de daños.',
        },
      ],
    },
  ],
};

const paintCostPt: ArticleTranslation = {
  imageAlt: 'Comparativo de orçamento DIY vs pintor profissional para pintar um quarto',
  ogImageAlt: 'Comparativo de orçamento DIY vs pintor profissional para pintar um quarto',
  title: 'Quanto custa pintar um quarto? Guia e calculadora de custos',
  description:
    'Pintar um quarto 12×12 ft custa US$ 100–200 em materiais DIY ou US$ 400–900 com pintor profissional. Tabela por tamanho e dicas de economia.',
  excerpt:
    'Comparação de custos para pintura interna: materiais por conta própria vs mão de obra profissional, preço por sq ft e extras de teto.',
  readingTimeMinutes: 2,
  blocks: [
    { type: 'heading', level: 2, id: 'quick-answer', text: 'Resposta rápida: quanto custa pintar um cômodo' },
    {
      type: 'paragraph',
      text: 'Nos EUA, pintar um quarto padrão de 12 × 12 ft (paredes, 2 demãos) custa de US$ 100 a US$ 200 fazendo por conta própria, ou de US$ 400 a US$ 900 com pintor profissional.',
    },
    {
      type: 'callout',
      tone: 'note',
      title: 'Custo por pé quadrado',
      body: 'DIY (tinta + acessórios): US$ 0,30–0,60 por sq ft de parede · Profissional (paredes): US$ 2–4 por sq ft de piso (ou US$ 3–6 com teto e rodapés).',
    },
    { type: 'heading', level: 2, id: 'diy-vs-pro-cost', text: 'Orçamento DIY vs. pintor profissional' },
    {
      type: 'list',
      items: [
        'Tinta de boa qualidade (US$ 40–75/galão): 2 galões = US$ 80–150.',
        'Materiais de apoio (rolo, bandeja, fita, lona): US$ 30–50.',
        'Mão de obra profissional: representa 70%–80% do valor total e inclui preparo e lixamento.',
      ],
    },
    { type: 'heading', level: 2, id: 'cost-by-room-size', text: 'Tabela de custos por tamanho do ambiente' },
    {
      type: 'table',
      headers: ['Ambiente', 'Área de piso', 'Galões (2 demãos)', 'Custo DIY (material)', 'Custo profissional'],
      rows: [
        ['Banheiro (8×6 ft)', '48 sq ft', '1–2 galões', '$60–$110', '$250–$500'],
        ['Quarto (12×12 ft)', '144 sq ft', '2 galões', '$100–$200', '$400–$900'],
        ['Suíte (16×14 ft)', '224 sq ft', '2–3 galões', '$140–$260', '$550–$1200'],
        ['Sala ampla (20×16 ft)', '320 sq ft', '3–4 galões', '$180–$340', '$750–$1600'],
      ],
    },
    {
      type: 'calculator-cta',
      view: 'paint-calculator',
      title: 'Calcule o custo da tinta do seu quarto em 3D',
      body: 'Ative a estimativa de custo na calculadora para multiplicar o volume de tinta pelo preço por galão.',
    },
    { type: 'heading', level: 2, id: 'factors-and-savings', text: 'O que encarece a pintura e como economizar' },
    {
      type: 'list',
      items: [
        'Pintar teto, portas e rodapés acrescenta de 35% a 50% ao orçamento profissional.',
        'Mudar de cor escura para clara pede 1 demão de selador/primer antes das 2 demãos finais.',
        'Comprar baldes de 5 galões para toda a casa reduz o custo por galão em 15%–25%.',
      ],
    },
    { type: 'heading', level: 2, id: 'timeline-and-choosing-painter', text: 'Quanto tempo leva e como escolher um pintor' },
    {
      type: 'paragraph',
      text: 'Um quarto de 12 × 12 pés leva um dia longo ou um fim de semana para quem pinta com cuidado: 2 a 3 horas de preparo, 1 hora de recortes e 2 a 3 horas por demão. Uma equipe profissional termina um quarto em um dia e o interior completo em 3 a 5 dias, conforme o número de ambientes e o trabalho de teto e molduras.',
    },
    {
      type: 'list',
      items: [
        'Peça três orçamentos escritos informando preparo, massa, selador, número de demãos, marca da tinta, teto, molduras e limpeza.',
        'Confirme licença, seguro e se o serviço será feito pela própria equipe ou por terceiros.',
        'Leia avaliações locais recentes e peça fotos ou visitas a trabalhos semelhantes.',
        'Mantenha o sinal baixo (10% a 30% para materiais) e pague o restante após a vistoria final.',
        'Evite pagamentos altos em dinheiro antecipados e registre por escrito prazo, pagamentos e garantia.',
      ],
    },
    {
      type: 'callout',
      tone: 'note',
      title: 'Economize sem perder qualidade',
      body: 'Pinte na baixa temporada, agrupe vários ambientes na mesma cor e faça você mesmo a remoção de móveis e a fita de proteção. Isso reduz o orçamento sem cortar demãos ou preparo.',
    },
    {
      type: 'paragraph',
      text: 'Se for pintar, compre tinta e pincéis de qualidade: seu tempo é a mão de obra e tinta barata exige mais demãos. Trabalhe um trecho por vez, mantenha o canto molhado e lixe levemente entre demãos nas molduras. Para pé-direito alto, escadas ou tetos, compare alugar equipamento adequado com contratar profissional apenas para essas áreas.',
    },
    { type: 'heading', level: 2, id: 'faq', text: 'Perguntas frequentes' },
    {
      type: 'faq',
      items: [
        {
          question: 'Quanto custa pintar o interior de uma casa de 2000 sq ft?',
          answer: 'Pintar toda a parte interna de uma casa de 2000 sq ft custa em média US$ 3500 a US$ 7500 com mão de obra.',
        },
        {
          question: 'Quantos galões vai em um quarto de 12×12?',
          answer: 'Com paredes de 8 ft, a área líquida fica em torno de 333 sq ft, exigindo 2 galões para duas demãos.',
        },
        {
          question: 'Quanto os pintores cobram por hora?',
          answer: 'Muitos cobram por ambiente ou por área, não por hora. Quando cobram por hora, a mão de obra nos EUA fica em torno de $25 a $50 por pintor/hora, conforme a região e o serviço.',
        },
        {
          question: 'Quantos galões para 2 000 sq ft de interior?',
          answer: 'Só paredes, duas demãos: reserve de 10 a 15 galões, conforme o pé-direito e a quantidade de ambientes integrados. Compre tudo do mesmo lote por cor.',
        },
      ],
    },
  ],
};

const paintCostFr: ArticleTranslation = {
  imageAlt: 'Comparatif coût bricolage DIY vs peintre professionnel pour une pièce',
  ogImageAlt: 'Comparatif coût bricolage DIY vs peintre professionnel pour une pièce',
  title: 'Combien coûte la peinture d’une pièce ? Guide et calculateur de coût',
  description:
    'Peindre une chambre 12×12 pi coûte 100–200 $ en matériel DIY ou 400–900 $ avec un peintre pro. Tableau des prix par pièce et astuces.',
  excerpt:
    'Détail des coûts pour peindre murs, plafonds et boiseries : matériel DIY vs artisan peintre, tarif au pied carré et conseils.',
  readingTimeMinutes: 2,
  blocks: [
    { type: 'heading', level: 2, id: 'quick-answer', text: 'Réponse rapide : coût pour peindre une pièce' },
    {
      type: 'paragraph',
      text: 'En Amérique du Nord, peindre une chambre de 12 × 12 pi (murs seuls, 2 couches) coûte 100 à 200 $ US en matériaux DIY, ou 400 à 900 $ US par un peintre professionnel.',
    },
    {
      type: 'callout',
      tone: 'note',
      title: 'Repère au pied carré',
      body: 'DIY (peinture + matériel) : 0,30–0,60 $ / pi² mural · Pro (murs) : 2–4 $ / pi² au sol (3–6 $ avec plafond et plinthes).',
    },
    { type: 'heading', level: 2, id: 'diy-vs-pro-cost', text: 'Budget DIY vs. peintre professionnel' },
    {
      type: 'list',
      items: [
        'Peinture de qualité (40–75 $/gallon) : 2 gallons = 80–150 $.',
        'Fournitures (rouleaux, bac, ruban, bâche) : 30–50 $.',
        'Main-d’œuvre pro : représente 70 %–80 % du devis et inclut rebouchage et ponçage.',
      ],
    },
    { type: 'heading', level: 2, id: 'cost-by-room-size', text: 'Tableau des coûts selon la taille de la pièce' },
    {
      type: 'table',
      headers: ['Pièce', 'Surface au sol', 'Gallons (2 couches)', 'Coût DIY (matériel)', 'Coût pro'],
      rows: [
        ['Salle d’eau (8×6 pi)', '48 pi²', '1–2 gallons', '$60–$110', '$250–$500'],
        ['Chambre (12×12 pi)', '144 pi²', '2 gallons', '$100–$200', '$400–$900'],
        ['Suite (16×14 pi)', '224 pi²', '2–3 gallons', '$140–$260', '$550–$1200'],
        ['Grand salon (20×16 pi)', '320 pi²', '3–4 gallons', '$180–$340', '$750–$1600'],
      ],
    },
    {
      type: 'calculator-cta',
      view: 'paint-calculator',
      title: 'Estimez le coût de peinture de votre pièce en 3D',
      body: 'Activez l’estimation de coût dans le calculateur pour multiplier les gallons par votre prix unitaire.',
    },
    { type: 'heading', level: 2, id: 'factors-and-savings', text: 'Facteurs de coût et astuces pour économiser' },
    {
      type: 'list',
      items: [
        'Ajouter plafond, portes et plinthes augmente souvent le devis pro de 35 %–50 %.',
        'Recouvrir une teinte foncée par du blanc nécessite un apprêt avant deux couches de finition.',
        'Acheter des seaux de 5 gallons pour plusieurs pièces réduit le prix au gallon de 15 %–25 %.',
      ],
    },
    { type: 'heading', level: 2, id: 'timeline-and-choosing-painter', text: 'Durée des travaux et comment choisir un peintre' },
    {
      type: 'paragraph',
      text: 'Une chambre de 12 × 12 pieds demande une longue journée ou un week-end à un bricoleur soigneux : 2 à 3 heures de préparation, 1 heure de découpes et 2 à 3 heures par couche. Une équipe professionnelle termine une chambre en une journée et l’intérieur complet en 3 à 5 jours, selon le nombre de pièces et l’étendue des plafonds et boiseries.',
    },
    {
      type: 'list',
      items: [
        'Demandez trois devis écrits détaillant préparation et rebouchage, primaire, nombre de couches, marque, plafond, boiseries et nettoyage.',
        'Vérifiez licence, assurance et si l’équipe ou des sous-traitants réalisent les travaux.',
        'Consultez des avis locaux récents et demandez à voir des pièces similaires.',
        'Gardez un acompte limité (souvent 10 à 30 % pour les matériaux) et réglez le solde après réception.',
        'Évitez les gros paiements en espèces à l’avance et faites écrire dates, échéancier et garantie.',
      ],
    },
    {
      type: 'callout',
      tone: 'note',
      title: 'Économiser sans réduire la qualité',
      body: 'Peignez hors saison, regroupez plusieurs pièces dans la même teinte et faites vous-même les déplacements et masquages. Sans réduire le nombre de couches ni la préparation.',
    },
    {
      type: 'paragraph',
      text: 'Si vous peignez vous-même, achetez peinture et pinceaux de qualité : votre temps est la main-d’œuvre et une peinture bon marché exige plus de couches. Travaillez mur par mur, gardez un bord humide et poncez légèrement entre couches sur les boiseries. Pour les murs hauts, cages d’escalier ou plafonds, comparez location de matériel et intervention ponctuelle d’un pro.',
    },
    { type: 'heading', level: 2, id: 'faq', text: 'Foire aux questions' },
    {
      type: 'faq',
      items: [
        {
          question: 'Combien coûte la peinture intérieure d’une maison de 2000 pi² ?',
          answer: 'Un chantier complet de 2000 pi² par un peintre coûte généralement 3500 à 7500 $ US selon les plafonds et boiseries.',
        },
        {
          question: 'Combien de gallons faut-il pour une pièce de 12×12 pi ?',
          answer: 'Avec des murs de 8 pi, il reste environ 333 pi² nets, soit 2 gallons pour deux couches.',
        },
        {
          question: 'Combien facturent les peintres de l’heure ?',
          answer: 'Beaucoup chiffrent à la pièce ou au pied carré. À l’heure, la main-d’œuvre aux États-Unis tourne autour de 25 à 50 $ par peintre et par heure selon la région.',
        },
        {
          question: 'Quelle quantité de peinture pour 2 000 pi² intérieurs ?',
          answer: 'Murs seuls, deux couches : comptez environ 10 à 15 gallons selon la hauteur et le nombre de pièces ouvertes. Achetez le même lot par couleur.',
        },
      ],
    },
  ],
};

const paintCostDe: ArticleTranslation = {
  imageAlt: 'Kostenvergleich Heimwerker vs. Malerbetrieb beim Zimmerstreichen',
  ogImageAlt: 'Kostenvergleich Heimwerker vs. Malerbetrieb beim Zimmerstreichen',
  title: 'Was kostet es, ein Zimmer zu streichen? Kostenübersicht & Rechner',
  description:
    'Ein 12×12-ft-Zimmer kostet 100–200 $ Material in Eigenleistung oder 400–900 $ vom Maler. Preistabelle nach Raumgröße und Spartipps.',
  excerpt:
    'DIY-Budget vs. Malerbetrieb für Wände, Decken und Türen: Kosten pro Quadratfuß, benötigte Gallonen und Spartipps.',
  readingTimeMinutes: 2,
  blocks: [
    { type: 'heading', level: 2, id: 'quick-answer', text: 'Kurzantwort: Kosten fürs Zimmerstreichen' },
    {
      type: 'paragraph',
      text: 'Ein 12 × 12 ft Schlafzimmer (nur Wände, 2 Anstriche) kostet in den USA etwa 100 bis 200 US-$ in Eigenleistung oder 400 bis 900 US-$ durch einen Malerbetrieb.',
    },
    {
      type: 'callout',
      tone: 'note',
      title: 'Kosten pro Quadratfuß',
      body: 'DIY (Farbe + Zubehör): 0,30–0,60 $ pro sq ft Wandfläche · Malerbetrieb (Wände): 2–4 $ pro sq ft Bodenfläche (3–6 $ inkl. Decke & Leisten).',
    },
    { type: 'heading', level: 2, id: 'diy-vs-pro-cost', text: 'Eigenleistung (DIY) vs. Malerbetrieb' },
    {
      type: 'list',
      items: [
        'Qualitätsfarbe (40–75 $/Gallone): 2 Gallonen = 80–150 $.',
        'Werkzeug & Abdeckmaterial (Rollen, Wanne, Klebeband, Folie): 30–50 $.',
        'Arbeitslohn: macht 70 %–80 % eines Angebots aus und enthält Spachteln und Schleifen.',
      ],
    },
    { type: 'heading', level: 2, id: 'cost-by-room-size', text: 'Kostentabelle nach Raumgröße' },
    {
      type: 'table',
      headers: ['Raum', 'Grundfläche', 'Gallonen (2×)', 'DIY-Material', 'Malerbetrieb'],
      rows: [
        ['Gäste-WC (8×6 ft)', '48 sq ft', '1–2 Gallonen', '$60–$110', '$250–$500'],
        ['Schlafzimmer (12×12 ft)', '144 sq ft', '2 Gallonen', '$100–$200', '$400–$900'],
        ['Hauptschlafzimmer (16×14 ft)', '224 sq ft', '2–3 Gallonen', '$140–$260', '$550–$1200'],
        ['Wohnzimmer (20×16 ft)', '320 sq ft', '3–4 Gallonen', '$180–$340', '$750–$1600'],
      ],
    },
    {
      type: 'calculator-cta',
      view: 'paint-calculator',
      title: 'Zimmer-Farbkosten direkt im 3D-Rechner ermitteln',
      body: 'Aktivieren Sie die Kostenschätzung, um Gallonen und Liter mit Ihrem Farbpreis zu multiplizieren.',
    },
    { type: 'heading', level: 2, id: 'factors-and-savings', text: 'Kostentreiber und einfache Spartipps' },
    {
      type: 'list',
      items: [
        'Decken, Türen und Fußleisten erhöhen ein Malerangebot typischerweise um 35 %–50 %.',
        'Beim Überstreichen dunkler Töne spart ein Voranstrich mit Grundierung einen dritten Deckanstrich.',
        '5-Gallonen-Eimer senken den Preis pro Gallone bei mehreren Räumen um 15 %–25 %.',
      ],
    },
    { type: 'heading', level: 2, id: 'timeline-and-choosing-painter', text: 'Dauer und woran man einen guten Maler erkennt' },
    {
      type: 'paragraph',
      text: 'Ein Schlafzimmer von 12 × 12 Fuß kostet einen langen Tag oder ein Wochenende sorgfältiger Eigenarbeit: 2 bis 3 Stunden Vorbereitung, 1 Stunde Kantenziehen und 2 bis 3 Stunden pro Anstrich. Ein Profiteam schafft ein Zimmer meist an einem Tag und eine ganze Wohnung in 3 bis 5 Tagen, je nach Räumen sowie Decken- und Leistenumfang.',
    },
    {
      type: 'list',
      items: [
        'Drei schriftliche Angebote verlangen mit Angabe zu Vorbereitung und Ausbesserung, Grundierung, Anzahl der Deckanstriche, Farbmarke, Decke, Leisten und Reinigung.',
        'Nach Lizenz und Versicherung fragen sowie ob das eigene Team oder Subunternehmer arbeiten.',
        'Aktuelle lokale Bewertungen prüfen und Referenzräume besichtigen.',
        'Anzahlung klein halten (oft 10 bis 30 % für Material) und Rest nach Abnahme zahlen.',
        'Keine großen Barvorauszahlungen leisten; Termin, Zahlungsplan und Gewährleistung schriftlich festhalten.',
      ],
    },
    {
      type: 'callout',
      tone: 'note',
      title: 'Sparen ohne Qualitätsverlust',
      body: 'In der Nebensaison streichen, mehrere Räume in einer Farbe bündeln und Möbelrücken sowie Abkleben selbst erledigen. Das senkt das Angebot, ohne Anstriche oder Vorbereitung zu kürzen.',
    },
    {
      type: 'paragraph',
      text: 'Wer selbst streicht, sollte hochwertige Farbe und Pinsel kaufen: Zeit ist die Arbeitsleistung und billige Farbe braucht mehr Anstriche. Wandweise arbeiten, nasse Kante halten und Leisten zwischen Anstrichen leicht anschleifen. Für hohe Wände, Treppenhäuser oder Decken lohnt ein Vergleich zwischen Gerätemiete und Profi für diese Flächen.',
    },
    { type: 'heading', level: 2, id: 'faq', text: 'Häufig gestellte Fragen' },
    {
      type: 'faq',
      items: [
        {
          question: 'Was kostet es, ein 2000-sq-ft-Haus innen zu streichen?',
          answer: 'Ein kompletter Innenanstrich durch einen Fachbetrieb liegt in den USA meist bei 3500 bis 7500 US-$.',
        },
        {
          question: 'Wie viele Gallonen braucht ein 12×12-Zimmer?',
          answer: 'Bei 8 ft Deckenhöhe bleiben rund 333 sq ft Netto-Wandfläche — dafür reichen 2 Gallonen für zwei Anstriche.',
        },
        {
          question: 'Was kostet ein Maler pro Stunde?',
          answer: 'Viele rechnen pro Raum oder Quadratfuß. Bei Stundenabrechnung liegen die Lohnkosten in den USA meist bei etwa 25 bis 50 $ pro Maler und Stunde, je nach Region.',
        },
        {
          question: 'Wie viel Farbe für 2 000 sq ft Innenfläche?',
          answer: 'Nur Wände, zwei Anstriche: etwa 10 bis 15 Gallonen je nach Deckenhöhe und offenen Räumen. Pro Farbe dieselbe Charge kaufen.',
        },
      ],
    },
  ],
};

const roomPaintCostArticle: ArticleDefinition = {
  lang: 'en',
  translationGroup: 'interior-room-painting-cost',
  slug: 'how-much-does-it-cost-to-paint-a-room',
  category: 'paint',
  title: 'How Much Does It Cost to Paint a Room? (DIY vs. Pro Guide)',
  description:
    'Painting a 12×12 room costs $100–$200 DIY for paint and supplies, or $400–$900 for a pro painter. See cost per sq ft, room-size chart, and savings tips.',
  excerpt:
    'Compare DIY material budgets vs. professional interior painting estimates ($2–$6/sq ft) across bedrooms, bathrooms, living rooms, and full 2,000 sq ft homes.',
  publishedAt: '2026-12-16',
  readingTimeMinutes: 2,
  image: PAINT_COST_HERO_IMAGE,
  ogImage: PAINT_COST_HERO_IMAGE,
  featured: false,
  includeFaqSchema: true,
  relatedCalculatorViews: ['paint-calculator'],
  relatedArticleSlugs: ['how-much-paint-do-i-need-for-a-room', 'how-much-does-a-gallon-of-paint-cover', 'exterior-house-paint-calculator-guide'],
  localized: { es: paintCostEs, pt: paintCostPt, fr: paintCostFr, de: paintCostDe },
  blocks: [
    { type: 'heading', level: 2, id: 'quick-answer', text: 'Quick answer: how much it costs to paint a room' },
    {
      type: 'paragraph',
      text: 'In the US, painting a standard 12 × 12 ft bedroom (walls only, 2 coats) costs $100 to $200 DIY for paint and supplies, or $400 to $900 when hiring a professional interior painter.',
    },
    {
      type: 'callout',
      tone: 'note',
      title: 'Interior painting cost per square foot',
      body: 'DIY materials only: $0.30–$0.60 per wall sq ft · Pro painter (walls): $2–$4 per floor sq ft (or $3–$6 including ceiling, trim, and doors).',
    },
    { type: 'heading', level: 2, id: 'diy-vs-pro-cost', text: 'DIY paint cost vs. professional painting estimate' },
    {
      type: 'list',
      items: [
        'Quality interior paint ($40–$75/gal): 2 gallons for a standard bedroom = $80–$150.',
        'DIY painting supplies (rollers, tray, angled brush, painter’s tape, drop cloth): $30–$50.',
        'Professional labor: accounts for 70%–80% of a pro quote, covering drywall patching, sanding, caulking, cutting-in, and cleanup.',
      ],
    },
    { type: 'heading', level: 2, id: 'cost-by-room-size', text: 'Room painting cost chart by room size' },
    {
      type: 'table',
      headers: ['Room type', 'Floor area', 'Gallons (2 coats)', 'DIY material cost', 'Pro painter cost'],
      rows: [
        ['Half / small bath (8×6 ft)', '48 sq ft', '1–2 gallons', '$60–$110', '$250–$500'],
        ['Standard bedroom (12×12 ft)', '144 sq ft', '2 gallons', '$100–$200', '$400–$900'],
        ['Primary bedroom (16×14 ft)', '224 sq ft', '2–3 gallons', '$140–$260', '$550–$1,200'],
        ['Open living room (20×16 ft)', '320 sq ft', '3–4 gallons', '$180–$340', '$750–$1,600'],
      ],
    },
    {
      type: 'calculator-cta',
      view: 'paint-calculator',
      title: 'Calculate your exact room paint cost in 3D',
      body: 'Enter your room size and enable "Estimate Material Cost" in our Paint Calculator to multiply gallons by your chosen paint price.',
    },
    { type: 'heading', level: 2, id: 'factors-and-savings', text: 'What increases painting cost and how to save' },
    {
      type: 'list',
      items: [
        'Adding ceilings, baseboards, and interior doors typically raises a contractor quote by 35%–50%.',
        'Painting over dark colors or glossy finishes requires a coat of primer before two finish coats.',
        'Buying 5-gallon pails when painting multiple rooms in the same neutral shade saves 15%–25% per gallon.',
      ],
    },
    { type: 'heading', level: 2, id: 'timeline-and-choosing-painter', text: 'How long painting takes and how to choose a painter' },
    {
      type: 'paragraph',
      text: 'A standard 12 × 12 ft bedroom takes one long day or a weekend for a careful DIY painter: about 2 to 3 hours of prep, 1 hour to cut in, and 2 to 3 hours per coat with drying time between. A professional crew usually finishes a single bedroom in one day and a whole interior in 3 to 5 days, depending on how many rooms and how much trim and ceiling work is included.',
    },
    {
      type: 'list',
      items: [
        'Get three written quotes that state what is included: prep and patching, primer, number of finish coats, paint brand, ceiling and trim, and cleanup.',
        'Ask whether the painter is licensed and insured, and whether the crew or subcontractors will do the work.',
        'Check recent local reviews and ask to see similar rooms they have painted.',
        'Keep deposits small (often 10% to 30% for materials) and pay the balance only after a walkthrough.',
        'Avoid large cash payments up front and get the start date, payment schedule, and warranty in writing.',
      ],
    },
    {
      type: 'callout',
      tone: 'note',
      title: 'Save money without cutting quality',
      body: 'Book painting in the slower season, bundle several rooms in the same color, and do your own furniture moving and masking. These steps can lower a quote without reducing coats or prep.',
    },
    {
      type: 'paragraph',
      text: 'If you paint yourself, buy quality paint and brushes, because labor is your time and cheap paint needs extra coats. Work on one wall at a time, keep a wet edge, and sand lightly between coats on trim. For high walls, stairwells, or ceilings, compare the cost of renting proper equipment with hiring a pro for just those areas.',
    },
    { type: 'heading', level: 2, id: 'faq', text: 'Frequently asked questions' },
    {
      type: 'faq',
      items: [
        {
          question: 'How much does it cost to paint the interior of a 2,000 sq ft house?',
          answer: 'Professional whole-home interior painting for a 2,000 sq ft house typically runs $3,500 to $7,500 depending on ceiling height, wall condition, and whether trim and ceilings are included.',
        },
        {
          question: 'How many gallons of paint do I need for a 12×12 room?',
          answer: 'With 8-foot ceilings and standard window/door deductions (about 333 net wall sq ft), a 12×12 room needs 2 gallons for two full coats.',
        },
        {
          question: 'Is it cheaper to paint one room or the whole house at once?',
          answer: 'Painting several rooms together usually costs less per room because the painter sets up once and buys paint in larger batches. Expect whole-house pricing per room to be 10% to 20% lower than a single-room job.',
        },
        {
          question: 'Do I need to empty the room before painters arrive?',
          answer: 'Yes. Clear small items, remove wall art, and move furniture to the center or out of the room. Most crews cover floors and large furniture, but a clear room lets them finish faster and lowers the chance of damage.',
        },
        {
          question: 'How much do painters charge per hour?',
          answer: 'Many painters quote per room or per square foot rather than hourly. When billed hourly, labor in the US commonly runs about $25 to $50 per painter per hour, depending on the region and the type of work.',
        },
        {
          question: 'How many gallons should I budget for a 2,000 sq ft interior?',
          answer: 'For walls only, two coats, plan on about 10 to 15 gallons depending on ceiling height and how many open rooms share long walls. Buy from the same batch for each color.',
        },
      ],
    },
  ],
};

const primerDoorEs: ArticleTranslation = {
  imageAlt: 'Diagrama de cobertura de imprimante y pintura necesaria para puertas y marcos',
  ogImageAlt: 'Diagrama de cobertura de imprimante y pintura necesaria para puertas y marcos',
  title: '¿Cuánto imprimante necesito? Guía para paredes, puertas y molduras',
  description:
    'Un galón de imprimante cubre 200–300 sq ft en tablaroca nueva o 300–400 en paredes pintadas. Además: cuánta pintura lleva una puerta (1 cuarto).',
  excerpt:
    'Rendimiento real del imprimante en tablaroca nueva vs. pared pintada y cuánta pintura comprar para puertas interiores y marcos.',
  readingTimeMinutes: 2,
  blocks: [
    { type: 'heading', level: 2, id: 'primer-coverage-answer', text: 'Respuesta rápida: cuánto imprimante necesitas' },
    {
      type: 'paragraph',
      text: 'El imprimante rinde algo menos que la pintura de acabado en superficies porosas: calcula 200 a 300 sq ft por galón en tablaroca nueva o resanada, y 300 a 400 sq ft por galón sobre paredes ya pintadas (1 a 1,5 galones para una habitación de 12×12 ft).',
    },
    { type: 'heading', level: 2, id: 'primer-by-surface', text: 'Rendimiento del imprimante según el tipo de superficie' },
    {
      type: 'table',
      headers: ['Superficie', 'Rendimiento (1 mano)', 'Cuarto 12×12 (333 sq ft)', 'Notas clave'],
      rows: [
        ['Tablaroca nueva / masilla', '200–300 sq ft/gal', '1,2–1,7 galones', 'Usa imprimante PVA para tablaroca'],
        ['Pared pintada (cambio de color)', '300–400 sq ft/gal', '1 galón', 'Imprimante bloqueador o entintado'],
        ['Madera cruda / manchas', '250–350 sq ft/gal', '1–1,3 galones', 'Imprimante bloqueador de taninos'],
      ],
    },
    { type: 'heading', level: 2, id: 'door-and-trim-paint', text: 'Cuánta pintura se necesita para una puerta' },
    {
      type: 'paragraph',
      text: 'Una puerta estándar de 36 × 80 pulgadas mide 20 pies cuadrados por cara (40 sq ft por ambos lados). A dos manos son 80 sq ft totales: un solo cuarto de galón (quart, 85–100 sq ft) alcanza cómodamente para pintar 1 puerta completa por ambos lados más su marco, y 1 galón rinde para 3 a 4 puertas con sus molduras (unos 300–380 sq ft); para 6 a 8 puertas, compra 2 galones.',
    },
    {
      type: 'calculator-cta',
      view: 'paint-calculator',
      title: 'Calcula el área neta de tu habitación antes de comprar imprimante',
      body: 'Usa 1 mano en la calculadora para estimar el imprimante de paredes.',
    },
    { type: 'heading', level: 2, id: 'when-to-prime', text: 'Cuándo es obligatorio aplicar imprimante' },
    {
      type: 'list',
      items: [
        'Sobre tablaroca nueva o zonas resanadas con pasta (para igualar la absorción).',
        'Al pasar de un color oscuro o intenso a tonos claros o blancos.',
        'Sobre pintura brillante anterior, madera con nudos o manchas de humedad.',
      ],
    },
    { type: 'heading', level: 2, id: 'priming-and-door-workflow', text: 'Flujo de imprimador y puertas, tiempos de secado y consejos' },
    {
      type: 'paragraph',
      text: 'Un buen trabajo de pintura sigue siempre el mismo orden: limpiar la superficie, lijar zonas brillantes, aplicar imprimador, lijar ligeramente el imprimador y aplicar dos capas finales delgadas. El imprimador de látex suele permitir una nueva capa en 1 a 4 horas y la pintura de látex en 2 a 4 horas, pero sigue siempre la etiqueta porque la humedad y la temperatura cambian el secado. Espera 24 horas antes de poner cinta o mover muebles contra la pintura fresca, y evita lavar la superficie durante 7 a 14 días mientras cura por completo.',
    },
    {
      type: 'list',
      items: [
        'Quita manijas, bisagras y herrajes, o cúbrelos con cinta con cuidado, antes de pintar una puerta.',
        'Pinta la puerta en capas delgadas, con la brocha en la dirección de la veta o de los paneles y terminando con trazos suaves.',
        'Sella los bordes superior e inferior de la puerta; esos bordes absorben humedad y se hinchan si quedan desnudos.',
        'Deja secar cada capa antes de la siguiente; pintar demasiado pronto deja vetas y pintura blanda.',
        'Pinta las molduras después de las paredes para cortar líneas limpias y cubrir marcas de rodillo.',
        'Guarda un frasco pequeño etiquetado de cada color para retoques futuros.',
      ],
    },
    {
      type: 'callout',
      tone: 'warning',
      title: 'Látex sobre pintura de aceite brillante vieja',
      body: 'La pintura de látex puede desprenderse de molduras de aceite envejecido. Lija ligeramente, limpia y aplica imprimador de adherencia antes de la capa final; prueba primero en una zona oculta.',
    },
    {
      type: 'paragraph',
      text: 'Cuando pidas imprimador y pintura juntos, usa imprimador pigmentado cercano al color final para tonos medios u oscuros. Cuesta poco más pero puede ahorrar una capa final y ayuda a cubrir de manera uniforme. Para una habitación típica de 12 × 12 pies, compra 1 a 1,5 galones de imprimador y 2 galones de pintura final; para 3 a 4 puertas con moldura, agrega de 1 cuarto a 1 galón de esmalte satinado o semi-brillante.',
    },
    { type: 'heading', level: 2, id: 'faq', text: 'Preguntas frecuentes' },
    {
      type: 'faq',
      items: [
        {
          question: '¿Alcanza 1 cuarto de pintura para pintar una puerta?',
          answer: 'Sí. Un cuarto (32 oz) cubre 85–100 sq ft, suficiente para 2 manos por ambos lados de una puerta estándar (80 sq ft).',
        },
        {
          question: '¿Necesito imprimante si la pintura dice "pintura + primer en uno"?',
          answer: 'En paredes ya pintadas del mismo tono suele bastar, pero en tablaroca nueva, manchas o cambios fuertes de color sigue haciendo falta imprimante dedicado.',
        },
        {
          question: '¿Cuánto tiempo después del imprimador puedo pintar?',
          answer: 'El imprimador base agua suele estar listo para lijar y recibir pintura en 1 a 4 horas. El imprimador base aceite puede necesitar de 4 a 24 horas. Sigue la etiqueta y verifica que la superficie esté seca al tacto y sin zonas frías.',
        },
        {
          question: '¿Cuánta pintura necesitan zócalos y molduras de una habitación?',
          answer: 'Aproximadamente 1 cuarto de galón para un dormitorio estándar con 40 a 50 pies cuadrados de zócalo, marcos de puerta y molduras de ventana a dos capas. Agrega otro cuarto por cada puerta y marco adicional.',
        },
        {
          question: '¿Puedo usar el mismo imprimador en paredes y molduras?',
          answer: 'Sí, si es del mismo tipo. Un imprimador base agua de uso general sirve para tablaroca, madera y molduras ya pintadas. Para manchas, nudos y humo de incendios conviene usar un imprimador bloqueador a base de goma laca o aceite.',
        },
        {
          question: '¿Debo lijar el imprimador antes de pintar?',
          answer: 'Lija ligeramente el imprimador con grano 180 a 220 si se siente áspero o tiene marcas de brocha, y retira el polvo. Una capa lisa da mejor acabado, pero no hace falta lijar si la superficie ya quedó pareja.',
        },
      ],
    },
  ],
};

const primerDoorPt: ArticleTranslation = {
  imageAlt: 'Diagrama de rendimento de selador e tinta necessária para portas e batentes',
  ogImageAlt: 'Diagrama de rendimento de selador e tinta necessária para portas e batentes',
  title: 'Quanto selador/primer preciso? Guia para paredes, portas e guarnições',
  description:
    'Um galão de primer rende 200–300 sq ft em drywall novo ou 300–400 em paredes pintadas. Veja também quanta tinta vai em uma porta (1 quarto).',
  excerpt:
    'Rendimento real de primer por tipo de superfície e quantidade exata de tinta para portas internas e externas.',
  readingTimeMinutes: 2,
  blocks: [
    { type: 'heading', level: 2, id: 'primer-coverage-answer', text: 'Resposta rápida: quanto primer você precisa' },
    {
      type: 'paragraph',
      text: 'Um galão de primer rende cerca de 200 a 300 sq ft em drywall novo ou com massa corrida, e 300 a 400 sq ft em paredes já pintadas (1 a 1,5 galão para um quarto de 12×12 ft).',
    },
    { type: 'heading', level: 2, id: 'primer-by-surface', text: 'Rendimento do primer por tipo de superfície' },
    {
      type: 'table',
      headers: ['Superfície', 'Rendimento (1 demão)', 'Quarto 12×12 (333 sq ft)', 'Observação'],
      rows: [
        ['Drywall novo / massa', '200–300 sq ft/gal', '1,2–1,7 galões', 'Use primer PVA específico'],
        ['Parede pintada (troca de cor)', '300–400 sq ft/gal', '1 galão', 'Primer tingido ajuda na cobertura'],
        ['Madeira crua / manchas', '250–350 sq ft/gal', '1–1,3 galões', 'Primer bloqueador de manchas'],
      ],
    },
    { type: 'heading', level: 2, id: 'door-and-trim-paint', text: 'Quanta tinta precisa para pintar uma porta' },
    {
      type: 'paragraph',
      text: 'Uma porta padrão (36 × 80 pol) tem 20 sq ft por lado (40 sq ft nos dois lados). Em duas demãos são 80 sq ft: 1 quarto de galão (quart, 85–100 sq ft) pinta 1 porta inteira dos dois lados com folga, e 1 galão completo rende para 3 a 4 portas com as molduras (cerca de 300–380 sq ft); para 6 a 8 portas, compre 2 galões.',
    },
    {
      type: 'calculator-cta',
      view: 'paint-calculator',
      title: 'Calcule a área líquida da parede antes de comprar primer',
      body: 'Selecione 1 demão na calculadora para estimar o consumo de selador/primer.',
    },
    { type: 'heading', level: 2, id: 'when-to-prime', text: 'Quando o primer é indispensável' },
    {
      type: 'list',
      items: [
        'Em drywall novo ou reparos com massa corrida para evitar diferenças de brilho.',
        'Ao cobrir cores escuras com tons claros.',
        'Sobre tinta brilhante antiga, madeira com nós ou manchas de água.',
      ],
    },
    { type: 'heading', level: 2, id: 'priming-and-door-workflow', text: 'Fluxo de selador e portas, tempos de secagem e dicas' },
    {
      type: 'paragraph',
      text: 'Um bom trabalho de pintura segue a mesma ordem: limpar, lixar áreas brilhantes, aplicar selador, lixar levemente o selador e aplicar duas demãos finas de tinta. Selador látex costuma aceitar nova demão em 1 a 4 horas e tinta látex em 2 a 4 horas, mas siga sempre o rótulo, pois umidade e temperatura alteram a secagem. Espere 24 horas antes de fita ou encostar móveis e evite lavar a superfície por 7 a 14 dias de cura completa.',
    },
    {
      type: 'list',
      items: [
        'Retire maçanetas, dobradiças e ferragens ou proteja com fita antes de pintar a porta.',
        'Pinte a porta em demãos finas, seguindo o veio da madeira ou os painéis e finalizando com pinceladas leves.',
        'Sele as bordas superior e inferior da porta; elas absorvem umidade e incham se ficarem nuas.',
        'Deixe cada demão secar antes da próxima; repintar cedo causa marcas e tinta mole.',
        'Pinte as molduras depois das paredes para recortar linhas limpas e cobrir marcas de rolo.',
        'Guarde um pote etiquetado de cada cor para retoques.',
      ],
    },
    {
      type: 'callout',
      tone: 'warning',
      title: 'Látex sobre verniz ou óleo brilhante antigo',
      body: 'Látex pode descascar de molduras de óleo envelhecidas. Lixe levemente, limpe e aplique selador de aderência antes da demão final; teste antes em área escondida.',
    },
    {
      type: 'paragraph',
      text: 'Pedindo selador e tinta juntos, use selador pigmentado próximo da cor final para tons médios ou escuros. Custa pouco mais, mas economiza uma demão e ajuda na cobertura uniforme. Para um quarto de 12 × 12 pés, compre 1 a 1,5 galão de selador e 2 galões de tinta; para 3 a 4 portas com batente, acrescente 1 quarto a 1 galão de esmalte acetinado ou semibrilho.',
    },
    { type: 'heading', level: 2, id: 'faq', text: 'Perguntas frequentes' },
    {
      type: 'faq',
      items: [
        {
          question: '1 quarto de tinta dá para pintar uma porta?',
          answer: 'Sim. Um quarto (32 oz) cobre 85–100 sq ft, suficiente para 2 demãos dos dois lados de uma porta padrão (80 sq ft).',
        },
        {
          question: 'Tinta "2 em 1 com primer" dispensa selador?',
          answer: 'Apenas em repintura de cor semelhante; em drywall novo ou troca drástica de cor, o primer separado continua necessário.',
        },
        {
          question: 'Quanto tempo após o selador posso pintar?',
          answer: 'Selador à base de água fica pronto para lixar e receber tinta em 1 a 4 horas. Selador à base de óleo pode exigir 4 a 24 horas. Siga o rótulo e confirme que a superfície está seca ao toque, sem pontos frios.',
        },
        {
          question: 'Quanta tinta para rodapés e molduras de um quarto?',
          answer: 'Cerca de 1 quarto de galão para um dormitório padrão com 40 a 50 sq ft de rodapé, batentes e molduras de janela em duas demãos. Some outro quarto para cada porta e batente adicional.',
        },
      ],
    },
  ],
};

const primerDoorFr: ArticleTranslation = {
  imageAlt: 'Schéma du rendement d’apprêt et de la quantité de peinture pour une porte',
  ogImageAlt: 'Schéma du rendement d’apprêt et de la quantité de peinture pour une porte',
  title: 'Quelle quantité d’apprêt prévoir ? Murs, portes et boiseries',
  description:
    'Un gallon d’apprêt couvre 200–300 pi² sur placo neuf ou 300–400 sur mur peint. Et combien de peinture pour une porte (1 quart).',
  excerpt:
    'Rendement réel d’un apprêt selon le support et quantité exacte de peinture pour peindre 1 ou plusieurs portes.',
  readingTimeMinutes: 2,
  blocks: [
    { type: 'heading', level: 2, id: 'primer-coverage-answer', text: 'Réponse rapide : quantité d’apprêt nécessaire' },
    {
      type: 'paragraph',
      text: 'Un gallon d’apprêt couvre environ 200 à 300 pi² sur placo neuf ou enduit, et 300 à 400 pi² sur mur déjà peint (soit 1 à 1,5 gallon pour une pièce de 12×12 pi).',
    },
    { type: 'heading', level: 2, id: 'primer-by-surface', text: 'Rendement de l’apprêt selon le support' },
    {
      type: 'table',
      headers: ['Support', 'Rendement (1 couche)', 'Pièce 12×12 (333 pi²)', 'Remarque'],
      rows: [
        ['Placo neuf / enduit', '200–300 pi²/gal', '1,2–1,7 gallon', 'Apprêt PVA spécial placo'],
        ['Mur peint (changement teinte)', '300–400 pi²/gal', '1 gallon', 'Apprêt teinté recommandé'],
        ['Bois brut / taches', '250–350 pi²/gal', '1–1,3 gallon', 'Apprêt bloqueur de taches'],
      ],
    },
    { type: 'heading', level: 2, id: 'door-and-trim-paint', text: 'Combien de peinture pour peindre une porte' },
    {
      type: 'paragraph',
      text: 'Une porte standard (36 × 80 po) mesure 20 pi² par face (40 pi² pour les deux faces). Pour deux couches (80 pi²), 1 quart (32 oz, 85–100 pi²) suffit largement pour une porte complète, et 1 gallon couvre 3 à 4 portes avec leurs cadres (environ 300–380 pi²) ; pour 6 à 8 portes, prenez 2 gallons.',
    },
    {
      type: 'calculator-cta',
      view: 'paint-calculator',
      title: 'Calculez votre surface murale nette avant d’acheter l’apprêt',
      body: 'Réglez le calculateur sur 1 couche pour obtenir la quantité d’apprêt.',
    },
    { type: 'heading', level: 2, id: 'when-to-prime', text: 'Quand faut-il absolument appliquer un apprêt ?' },
    {
      type: 'list',
      items: [
        'Sur placo neuf ou reprises d’enduit pour uniformiser l’absorption.',
        'Pour recouvrir une teinte foncée par une couleur claire.',
        'Sur peinture brillante, bois brut ou auréoles d’humidité.',
      ],
    },
    { type: 'heading', level: 2, id: 'priming-and-door-workflow', text: 'Méthode primaire et portes, temps de séchage et conseils' },
    {
      type: 'paragraph',
      text: 'Un bon travail de peinture suit toujours le même ordre : nettoyer, poncer les zones brillantes, appliquer le primaire, poncer légèrement, puis passer deux fines couches de finition. Un primaire acrylique se recouvre en général en 1 à 4 heures et la peinture acrylique en 2 à 4 heures, mais suivez l’étiquette car humidité et température modifient le séchage. Attendez 24 heures avant de masquer ou de recoller des meubles, et évitez de laver la surface pendant 7 à 14 jours de cure complète.',
    },
    {
      type: 'list',
      items: [
        'Retirez poignées, charnières et ferrures ou masquez-les soigneusement avant de peindre une porte.',
        'Peignez la porte en couches fines, dans le sens du veinage ou des panneaux, en terminant par des passes légères.',
        'Scellez les chants haut et bas de la porte : ils absorbent l’humidité et gonflent s’ils restent nus.',
        'Laissez sécher chaque couche avant la suivante ; peindre trop tôt laisse des traces et une peinture molle.',
        'Peignez les boiseries après les murs pour faire des découpes nettes et couvrir les traces de rouleau.',
        'Gardez un petit pot étiqueté de chaque couleur pour les retouches.',
      ],
    },
    {
      type: 'callout',
      tone: 'warning',
      title: 'Acrylique sur vieux vernis gras brillant',
      body: 'La peinture acrylique peut s’écailler sur une boiserie glycéro ancienne. Poncez légèrement, nettoyez et appliquez un primaire d’accrochage avant la finition ; testez d’abord une zone cachée.',
    },
    {
      type: 'paragraph',
      text: 'En commandant primaire et peinture ensemble, prenez un primaire teinté proche de la teinte finale pour les tons moyens ou foncés. Il coûte un peu plus mais peut économiser une couche et uniformiser la couverture. Pour une pièce type de 12 × 12 pieds, achetez 1 à 1,5 gallon de primaire et 2 gallons de peinture ; pour 3 à 4 portes avec boiseries, ajoutez 1 quart à 1 gallon d’émail satiné ou semi-brillant.',
    },
    { type: 'heading', level: 2, id: 'faq', text: 'Foire aux questions' },
    {
      type: 'faq',
      items: [
        {
          question: '1 quart de peinture suffit-il pour une porte ?',
          answer: 'Oui : 1 quart couvre 85–100 pi², ce qui suffit pour 2 couches sur les deux faces d’une porte standard (80 pi²).',
        },
        {
          question: 'Une peinture « 2-en-1 avec apprêt » remplace-t-elle un vrai apprêt ?',
          answer: 'Sur mur déjà peint de couleur proche oui, mais sur placo neuf ou taches tenaces un véritable apprêt reste indispensable.',
        },
        {
          question: 'Combien de temps attendre après le primaire ?',
          answer: 'Un primaire à l’eau se ponce et se recouvre en général en 1 à 4 heures. Un primaire glycéro peut demander 4 à 24 heures. Suivez l’étiquette et vérifiez que la surface est sèche au toucher, sans zones froides.',
        },
        {
          question: 'Quelle quantité de peinture pour plinthes et boiseries d’une pièce ?',
          answer: 'Environ 1 quart pour une chambre standard avec 40 à 50 pi² de plinthes, chambranles et boiseries de fenêtre en deux couches. Ajoutez un quart par porte et cadre supplémentaires.',
        },
      ],
    },
  ],
};

const primerDoorDe: ArticleTranslation = {
  imageAlt: 'Diagramm zur Reichweite von Grundierung und Farbbedarf für Türen und Zargen',
  ogImageAlt: 'Diagramm zur Reichweite von Grundierung und Farbbedarf für Türen und Zargen',
  title: 'Wie viel Grundierung braucht man? Ratgeber für Wände & Türen',
  description:
    'Eine Gallone Grundierung deckt 200–300 sq ft auf neuem Gipskarton oder 300–400 auf Altanstrich. Plus: Farbbedarf für Türen (1 Quart).',
  excerpt:
    'Deckkraft von Tiefengrund/Primer nach Untergrund sowie exakter Farbbedarf für Innentüren, Türzargen und Leisten.',
  readingTimeMinutes: 2,
  blocks: [
    { type: 'heading', level: 2, id: 'primer-coverage-answer', text: 'Kurzantwort: Wie viel Grundierung man braucht' },
    {
      type: 'paragraph',
      text: 'Eine Gallone Grundierung reicht auf rohem Gipskarton oder Spachtelstellen für etwa 200 bis 300 sq ft, auf bereits gestrichenen Wänden für 300 bis 400 sq ft (1 bis 1,5 Gallonen für ein 12×12-ft-Zimmer).',
    },
    { type: 'heading', level: 2, id: 'primer-by-surface', text: 'Reichweite der Grundierung nach Untergrund' },
    {
      type: 'table',
      headers: ['Untergrund', 'Reichweite (1×)', '12×12-Zimmer (333 sq ft)', 'Hinweis'],
      rows: [
        ['Neuer Gipskarton / Spachtel', '200–300 sq ft/gal', '1,2–1,7 Gallonen', 'PVA-Gipskartongrundierung nutzen'],
        ['Altanstrich (Farbwechsel)', '300–400 sq ft/gal', '1 Gallone', 'Abgetönte Grundierung spart Deckanstrich'],
        ['Rohes Holz / Flecken', '250–350 sq ft/gal', '1–1,3 Gallonen', 'Absperrgrund gegen Durchschlagen'],
      ],
    },
    { type: 'heading', level: 2, id: 'door-and-trim-paint', text: 'Wie viel Farbe braucht man für eine Tür?' },
    {
      type: 'paragraph',
      text: 'Eine Standardtür (36 × 80 in) hat 20 sq ft pro Seite (40 sq ft beidseitig). Bei zwei Anstrichen (80 sq ft) reicht 1 Quart (32 oz, 85–100 sq ft) bequem für eine komplette Tür samt Zarge; 1 volle Gallone reicht für 3 bis 4 Türen samt Zargen (rund 300–380 sq ft); für 6 bis 8 Türen nehmen Sie 2 Gallonen.',
    },
    {
      type: 'calculator-cta',
      view: 'paint-calculator',
      title: 'Netto-Wandfläche vor dem Grundieren im 3D-Rechner ermitteln',
      body: 'Stellen Sie 1 Anstrich im Farbrechner ein, um Ihren Grundierungsbedarf genau zu berechnen.',
    },
    { type: 'heading', level: 2, id: 'when-to-prime', text: 'Wann ist eine Grundierung unverzichtbar?' },
    {
      type: 'list',
      items: [
        'Auf neuem Gipskarton oder frisch verspachtelten Flächen für gleichmäßige Saugfähigkeit.',
        'Beim Überstreichen dunkler Wandfarben mit hellen Farbtönen.',
        'Auf glänzenden Lackflächen, rohem Holz oder bei Wasserflecken.',
      ],
    },
    { type: 'heading', level: 2, id: 'priming-and-door-workflow', text: 'Ablauf für Grundierung und Türen, Trockenzeiten und Tipps' },
    {
      type: 'paragraph',
      text: 'Ein sauberer Anstrich folgt immer derselben Reihenfolge: reinigen, glänzende Stellen anschleifen, grundieren, Grundierung leicht anschleifen und zwei dünne Deckanstriche aufbringen. Dispersionsgrundierung kann meist nach 1 bis 4 Stunden überstrichen werden, Dispersionsfarbe nach 2 bis 4 Stunden; richten Sie sich immer nach dem Etikett, da Luftfeuchte und Temperatur die Trocknung verändern. 24 Stunden warten, bevor abgeklebt oder Möbel angelehnt werden, und 7 bis 14 Tage bis zur vollen Härtung nicht waschen.',
    },
    {
      type: 'list',
      items: [
        'Griffe, Bänder und Beschläge vor dem Türenstreichen entfernen oder sorgfältig abkleben.',
        'Türen in dünnen Schichten streichen, in Richtung der Maserung oder Füllungen, mit leichten Schlussstrichen.',
        'Ober- und Unterkante der Tür versiegeln; diese Kanten saugen Feuchtigkeit und quellen ungestrichen auf.',
        'Jede Schicht vor der nächsten trocknen lassen; zu frühes Überstreichen hinterlässt Streifen und weiche Farbe.',
        'Leisten nach den Wänden streichen, damit saubere Kanten entstehen und Rollerspuren verschwinden.',
        'Von jeder Farbe ein kleines beschriftetes Glas für Ausbesserungen behalten.',
      ],
    },
    {
      type: 'callout',
      tone: 'warning',
      title: 'Dispersion auf altem glänzendem Öllack',
      body: 'Dispersionsfarbe kann von gealtertem Öllack abplatzen. Leicht anschleifen, reinigen und Haftgrund vor dem Deckanstrich auftragen; zuerst an verdeckter Stelle testen.',
    },
    {
      type: 'paragraph',
      text: 'Bestellen Sie Grundierung und Farbe zusammen, nehmen Sie für mittlere und dunkle Töne eine getönte Grundierung nahe am Endton. Sie kostet wenig mehr, spart aber oft einen Deckanstrich und hilft beim gleichmäßigen Decken. Für ein typisches Zimmer von 12 × 12 Fuß 1 bis 1,5 Gallonen Grundierung und 2 Gallonen Farbe kaufen; für 3 bis 4 Türen mit Leisten 1 Quart bis 1 Gallone seidenglänzenden Lack ergänzen.',
    },
    { type: 'heading', level: 2, id: 'faq', text: 'Häufig gestellte Fragen' },
    {
      type: 'faq',
      items: [
        {
          question: 'Reicht 1 Quart Farbe für eine Zimmertür?',
          answer: 'Ja. Ein Quart deckt 85–100 sq ft — genug für 2 Anstriche auf beiden Seiten einer Standardtür (80 sq ft).',
        },
        {
          question: 'Reicht „Farbe + Primer in einem“ immer aus?',
          answer: 'Auf unproblematischen Altanstrichen oft ja; bei rohem Gipskarton, Flecken oder starken Farbwechseln braucht man echte Grundierung.',
        },
        {
          question: 'Wie lange nach der Grundierung kann gestrichen werden?',
          answer: 'Wasserbasierte Grundierung ist meist nach 1 bis 4 Stunden schleif- und überstreichbar. Ölbasierte Grundierung braucht 4 bis 24 Stunden. Etikett beachten und prüfen, dass die Oberfläche trocken und nicht kühl ist.',
        },
        {
          question: 'Wie viel Farbe für Sockelleisten und Leisten eines Zimmers?',
          answer: 'Etwa 1 Quart für ein Standardzimmer mit 40 bis 50 sq ft Sockelleisten, Türzargen und Fensterleisten in zwei Anstrichen. Pro weiterer Tür samt Rahmen ein weiteres Quart einplanen.',
        },
      ],
    },
  ],
};

const primerDoorPaintArticle: ArticleDefinition = {
  lang: 'en',
  translationGroup: 'primer-and-door-paint-guide',
  slug: 'how-much-primer-and-door-paint-do-i-need',
  category: 'paint',
  title: 'How Much Primer Do I Need? (+ Paint for Doors & Trim)',
  description:
    'One gallon of primer covers 200–300 sq ft on bare drywall or 300–400 on painted walls. Plus how much paint to paint a door (1 quart for 2 coats).',
  excerpt:
    'Primer coverage rates across bare drywall, patched spots, and dark-to-light repaints—plus exact paint quantities for interior and exterior doors.',
  publishedAt: '2026-12-16',
  readingTimeMinutes: 2,
  image: PRIMER_DOOR_HERO_IMAGE,
  ogImage: PRIMER_DOOR_HERO_IMAGE,
  featured: false,
  includeFaqSchema: true,
  relatedCalculatorViews: ['paint-calculator'],
  relatedArticleSlugs: ['how-much-does-a-gallon-of-paint-cover', 'how-much-paint-do-i-need-for-a-room'],
  localized: { es: primerDoorEs, pt: primerDoorPt, fr: primerDoorFr, de: primerDoorDe },
  blocks: [
    { type: 'heading', level: 2, id: 'primer-coverage-answer', text: 'Quick answer: how much primer you need' },
    {
      type: 'paragraph',
      text: 'Primer covers slightly less square footage than finish paint on porous surfaces: plan on 200 to 300 sq ft per gallon on bare drywall or heavy patching, and 300 to 400 sq ft per gallon over previously painted walls (about 1 to 1.5 gallons for a 12×12 bedroom).',
    },
    { type: 'heading', level: 2, id: 'primer-by-surface', text: 'Primer coverage rates by surface type' },
    {
      type: 'table',
      headers: ['Surface condition', 'Coverage (1 coat)', '12×12 room (333 sq ft)', 'Recommended primer'],
      rows: [
        ['New bare drywall / mud', '200–300 sq ft/gal', '1.2–1.7 gallons', 'PVA drywall primer-sealer'],
        ['Painted wall (color change)', '300–400 sq ft/gal', '1 gallon', 'Tinted bonding / multi-purpose primer'],
        ['Bare wood / stains / smoke', '250–350 sq ft/gal', '1–1.3 gallons', 'Shellac or oil-based stain-blocker'],
      ],
    },
    { type: 'heading', level: 2, id: 'door-and-trim-paint', text: 'How much paint do I need to paint a door?' },
    {
      type: 'paragraph',
      text: 'A standard 36 × 80-inch interior or exterior door has about 20 sq ft per face, or 40 sq ft for both sides. Two coats require 80 sq ft of coverage—meaning a single quart (85–100 sq ft coverage) easily covers one complete door on both sides plus its frame. If you are painting 3 to 4 interior doors plus their trim (about 300–380 sq ft), buy 1 full gallon of satin or semi-gloss enamel; for 6 to 8 doors, buy 2 gallons.',
    },
    {
      type: 'calculator-cta',
      view: 'paint-calculator',
      title: 'Compute your net wall area before ordering primer',
      body: 'Set Coats to 1 inside our 3D Paint Calculator to estimate exact primer gallons after subtracting doors and windows.',
    },
    { type: 'heading', level: 2, id: 'when-to-prime', text: 'When you should never skip primer' },
    {
      type: 'list',
      items: [
        'Over new drywall, skim coats, or joint-compound patches (prevents dull "flashing" spots).',
        'When switching from a deep red, navy, or black wall to white or light neutral shades.',
        'Over glossy oil-based trim, knotty bare wood, water stains, or chalky exterior siding.',
      ],
    },
    { type: 'heading', level: 2, id: 'priming-and-door-workflow', text: 'Primer and door painting workflow, drying times & tips' },
    {
      type: 'paragraph',
      text: 'A good paint job follows the same order every time: clean the surface, sand glossy spots, apply primer, sand the primer lightly, then apply two thin finish coats. Latex primer can usually be recoated in 1 to 4 hours, and latex paint in 2 to 4 hours, but always follow the label because humidity and temperature change drying times. Wait 24 hours before masking or moving furniture against fresh paint, and avoid washing the surface for 7 to 14 days while it fully cures.',
    },
    {
      type: 'list',
      items: [
        'Remove door handles, hinges, and hardware, or tape them carefully, before you start painting a door.',
        'Paint a door in thin coats, brushing in the direction of the grain or panel lines and finishing with light strokes.',
        'Seal the top and bottom edges of the door; these edges absorb moisture and swell if left bare.',
        'Let each coat dry fully before the next; recoating too early causes streaks and soft paint.',
        'Paint trim after the walls so you can cut clean lines and cover any roller marks.',
        'Keep a small labeled jar of each paint color for future touch-ups.',
      ],
    },
    {
      type: 'callout',
      tone: 'warning',
      title: 'Latex over old glossy oil paint',
      body: 'Latex paint may peel from aged oil-based trim. Sand the surface lightly, clean it, and use a bonding primer before the finish coat; test a small hidden area first.',
    },
    {
      type: 'paragraph',
      text: 'When ordering primer and paint together, use a tinted primer close to the finish color for medium or dark shades. Tinted primer costs little more but can save one finish coat and helps color cover evenly. For a typical 12 × 12 room, buy 1 to 1.5 gallons of primer and 2 gallons of finish paint; for 3 to 4 doors with trim, add 1 quart to 1 gallon of satin or semi-gloss enamel.',
    },
    { type: 'heading', level: 2, id: 'faq', text: 'Frequently asked questions' },
    {
      type: 'faq',
      items: [
        {
          question: 'Is 1 quart of paint enough to paint a door?',
          answer: 'Yes. One quart (32 oz) covers 85 to 100 sq ft, which is enough for two full coats on both sides of a standard 36×80-inch door (80 sq ft total).',
        },
        {
          question: 'Do I still need primer if I buy "paint and primer in one"?',
          answer: 'On clean, previously painted walls of a similar shade, paint-and-primer-in-one works well. On bare drywall, bare wood, stains, or drastic dark-to-light color changes, a dedicated primer saves money and coats.',
        },
        {
          question: 'Can I use the same primer on walls and trim?',
          answer: 'Yes, if it is the same type. A general-purpose water-based primer works on drywall, wood, and previously painted trim. Keep stain-blocking shellac or oil primer for stains, knots, and smoke damage instead.',
        },
        {
          question: 'Should I sand primer before painting over it?',
          answer: 'Sand primer lightly with 180 to 220 grit if it feels rough or has brush marks, then wipe away the dust. Smooth primer gives a better finish, but you do not need to sand if the surface is already even.',
        },
        {
          question: 'How long after primer can I paint?',
          answer: 'Water-based primer is usually ready to sand and topcoat in 1 to 4 hours. Oil-based primer can need 4 to 24 hours. Follow the product label and check that the surface is dry to the touch with no cool spots before painting.',
        },
        {
          question: 'How much paint do baseboards and trim in one room need?',
          answer: 'About 1 quart for a standard bedroom of 40 to 50 sq ft of baseboard, door casing, and window trim with two coats. Add another quart for each additional door and frame.',
        },
      ],
    },
  ],
};

export const ARTICLE_REGISTRY: readonly ArticleDefinition[] = Object.freeze([
  concreteVolumeArticle,
  tenByTenSlabArticle,
  paintRoomArticle,
  losa3x3Article,
  firePitBricksArticle,
  yardsConcreteArticle,
  fencePostConcreteArticle,
  concreteMixRatioArticle,
  cmuBlockArticle,
  slabCostArticle,
  sonotubeFootingArticle,
  concreteStepsArticle,
  paintGallonCoverageArticle,
  exteriorPaintArticle,
  roomPaintCostArticle,
  primerDoorPaintArticle,
  concreteBagArticle,
  concreteCostArticle,
  concreteFootingArticle,
  concreteWeightArticle,
]);

/** Base paths of every article, e.g. `/blog/how-to-calculate-...`. */
export const ARTICLE_BASE_PATHS: readonly string[] = Object.freeze(
  ARTICLE_REGISTRY.map((article) => articleBasePath(article.slug)),
);

/** Canonical English base path for an article slug. */
export function articleBasePath(slug: string): string {
  return `/blog/${slug}`;
}

/** True for any `/blog/<segment>` base path (including unknown slugs). */
export function isArticleBasePath(basePath: string): boolean {
  return basePath.startsWith('/blog/');
}

/** Slug portion of an article base path, or `null` when the path is deeper. */
export function articleSlugFromBasePath(basePath: string): string | null {
  if (!isArticleBasePath(basePath)) return null;
  const slug = basePath.slice('/blog/'.length);
  return slug && !slug.includes('/') ? slug : null;
}

export function getArticleBySlug(slug: string): ArticleDefinition | undefined {
  return ARTICLE_REGISTRY.find((article) => article.slug === slug);
}

/** True when `article` is available in `locale`. */
export function hasArticleTranslation(
  article: ArticleDefinition,
  locale: LocaleCode,
): boolean {
  if (article.lang === locale) return true;
  return article.localized?.[locale as ArticleLocale] !== undefined;
}

/**
 * True when `article` is available in every non-English locale, i.e. when
 * its five URLs can form a complete reciprocal hreflang cluster. A partial
 * translation set publishes localized URLs without advertising them, rather
 * than pointing hreflang at an alternation that does not exist.
 */
export function hasFullArticleTranslationSet(article: ArticleDefinition): boolean {
  const allLocales: LocaleCode[] = ['en', ...ARTICLE_LOCALES];
  return allLocales.every((code) => hasArticleTranslation(article, code));
}

/**
 * Resolves the content an article should render in `locale`.
 *
 * English (the default) returns the definition untouched, so callers using
 * the default locale keep identity with the registry entry. A localized
 * locale swaps in the matching `localized` translation — title, description,
 * excerpt, blocks, image alt text and (when the translation pins one) the
 * reading time — while every language-invariant field (slug, category, dates,
 * image assets, related references) is inherited from the English definition.
 *
 * When an article was authored directly in `locale` (e.g. `article.lang === locale`),
 * it is returned directly as its primary copy.
 */
export function resolveArticleForLocale(
  article: ArticleDefinition,
  locale: LocaleCode = DEFAULT_LOCALE,
): ArticleDefinition {
  if (locale === article.lang) return article;

  const translation = article.localized?.[locale as ArticleLocale];
  if (!translation) return article;

  return {
    ...article,
    title: translation.title,
    description: translation.description,
    excerpt: translation.excerpt,
    blocks: translation.blocks,
    readingTimeMinutes: translation.readingTimeMinutes ?? article.readingTimeMinutes,
    image: translation.imageAlt ? { ...article.image, alt: translation.imageAlt } : article.image,
    ogImage: translation.ogImageAlt
      ? { ...article.ogImage, alt: translation.ogImageAlt }
      : article.ogImage,
  };
}

/** Every published article available in `locale` rendered in that language. */
export function getArticles(locale: LocaleCode = DEFAULT_LOCALE): readonly ArticleDefinition[] {
  return ARTICLE_REGISTRY
    .filter((article) => hasArticleTranslation(article, locale))
    .map((article) => resolveArticleForLocale(article, locale));
}

/** The featured article rendered in `locale`, falling back to the first available entry. */
export function getFeaturedArticle(
  locale: LocaleCode = DEFAULT_LOCALE,
): ArticleDefinition | undefined {
  const available = ARTICLE_REGISTRY.filter((article) => hasArticleTranslation(article, locale));
  const featured = available.find((article) => article.featured) ?? available[0];
  return featured ? resolveArticleForLocale(featured, locale) : undefined;
}

/** Articles in `category` available in `locale`; an unknown category lists all available. */
export function getArticlesByCategory(
  category: string | null,
  locale: LocaleCode = DEFAULT_LOCALE,
): ArticleDefinition[] {
  const available = ARTICLE_REGISTRY.filter((article) => hasArticleTranslation(article, locale));
  const matches =
    !category || !isArticleCategory(category)
      ? available
      : available.filter((article) => article.category === category);
  return matches.map((article) => resolveArticleForLocale(article, locale));
}

/** Related articles for `article`, available and rendered in `locale`. */
export function getRelatedArticles(
  article: ArticleDefinition,
  locale: LocaleCode = DEFAULT_LOCALE,
): ArticleDefinition[] {
  const relatedArticles: ArticleDefinition[] = [];
  for (const slug of article.relatedArticleSlugs) {
    const related = getArticleBySlug(slug);
    if (related && hasArticleTranslation(related, locale)) {
      relatedArticles.push(related);
    }
  }
  return relatedArticles.map((related) => resolveArticleForLocale(related, locale));
}

/**
 * Route patterns the router registers for article pages, one per locale:
 * `/blog/:slug`, `/es/blog/:slug`, … English is never prefixed with `/en/`.
 */
export function localizedArticleRoutePatterns(): { path: string; locale: LocaleCode }[] {
  const locales: LocaleCode[] = ['en', ...LOCALIZED_PREFIX_CODES];
  return locales.map((locale) => ({
    path: `${localizePath(locale, '/blog')}/:slug`,
    locale,
  }));
}

/**
 * Localized article URLs for locales where each article actually exists:
 * `/es/blog/<slug>`, `/pt/blog/<slug>`, … Every one of them renders the
 * translated article, self-canonicalizes, advertises the appropriate hreflang
 * cluster and is published in the sitemap.
 */
export function localizedArticleMirrorPaths(): string[] {
  return ARTICLE_REGISTRY.flatMap((article) => {
    const basePath = articleBasePath(article.slug);
    return LOCALIZED_PREFIX_CODES
      .filter((locale) => hasArticleTranslation(article, locale))
      .map((locale) => localizePath(locale, basePath));
  });
}

function isValidIsoDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const time = Date.parse(value);
  return Number.isFinite(time);
}

/** Ordered H2 anchor ids of a block list — the article's section structure. */
function headingIdsOf(blocks: ArticleBlock[]): string[] {
  return blocks
    .filter((block): block is ArticleHeadingBlock => block.type === 'heading' && block.level === 2)
    .map((block) => block.id);
}

function validateBlock(
  article: ArticleDefinition,
  block: ArticleBlock,
  index: number,
  headingIds: Set<string>,
  errors: string[],
  scope = '',
): void {
  const at = `article "${article.slug}"${scope} block #${index + 1} (${block.type})`;

  switch (block.type) {
    case 'heading': {
      if (!block.id) errors.push(`${at}: heading id is empty`);
      if (headingIds.has(block.id)) errors.push(`${at}: duplicate heading id "${block.id}"`);
      headingIds.add(block.id);
      if (!block.text.trim()) errors.push(`${at}: heading text is empty`);
      break;
    }
    case 'paragraph': {
      if (!block.text.trim()) errors.push(`${at}: paragraph text is empty`);
      break;
    }
    case 'list': {
      if (block.items.length === 0) errors.push(`${at}: list has no items`);
      if (block.items.some((item) => !item.trim())) errors.push(`${at}: list item is empty`);
      break;
    }
    case 'formula': {
      if (!block.expression.trim()) errors.push(`${at}: formula expression is empty`);
      break;
    }
    case 'figure': {
      if (!block.src.startsWith('/')) errors.push(`${at}: figure src must be root-relative`);
      if (!block.alt.trim()) errors.push(`${at}: figure alt is empty`);
      if (!block.caption.trim()) errors.push(`${at}: figure caption is empty`);
      if (block.width <= 0 || block.height <= 0) errors.push(`${at}: invalid figure dimensions`);
      break;
    }
    case 'callout': {
      if (!block.title.trim() || !block.body.trim()) errors.push(`${at}: callout is incomplete`);
      break;
    }
    case 'table': {
      if (block.headers.length === 0) errors.push(`${at}: table has no headers`);
      if (block.rows.length === 0) errors.push(`${at}: table has no rows`);
      for (const row of block.rows) {
        if (row.length !== block.headers.length) {
          errors.push(`${at}: table row width ${row.length} !== ${block.headers.length}`);
        }
      }
      break;
    }
    case 'calculator-cta': {
      if (!(VALID_CALCULATOR_VIEWS as readonly string[]).includes(block.view)) {
        errors.push(`${at}: unknown calculator view "${block.view}"`);
      }
      if (!block.title.trim() || !block.body.trim()) errors.push(`${at}: CTA is incomplete`);
      break;
    }
    case 'faq': {
      if (block.items.length === 0) errors.push(`${at}: FAQ has no items`);
      for (const item of block.items) {
        if (!item.question.trim() || !item.answer.trim()) {
          errors.push(`${at}: FAQ item is incomplete`);
        }
      }
      break;
    }
  }
}

/**
 * Pure registry validation: unique ASCII slugs, valid categories, valid
 * dates, resolvable related references, valid calculator views, well formed
 * blocks and a complete, structurally faithful translation set for every
 * non-English locale. Filesystem existence of image assets is checked by the
 * test suite, which owns a Node file system; this function stays browser-safe.
 */
export function collectArticleRegistryErrors(): string[] {
  const errors: string[] = [];
  const slugs = new Set<string>();

  for (const article of ARTICLE_REGISTRY) {
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(article.slug)) {
      errors.push(`slug "${article.slug}" is not a lowercase ASCII slug`);
    }
    if (slugs.has(article.slug)) errors.push(`duplicate slug "${article.slug}"`);
    slugs.add(article.slug);

    if (!isArticleCategory(article.category)) {
      errors.push(`article "${article.slug}" has invalid category "${article.category}"`);
    }
    if (!article.title.trim()) errors.push(`article "${article.slug}" has an empty title`);
    if (!article.description.trim()) errors.push(`article "${article.slug}" has an empty description`);
    if (!article.excerpt.trim()) errors.push(`article "${article.slug}" has an empty excerpt`);
    if (!isValidIsoDate(article.publishedAt)) {
      errors.push(`article "${article.slug}" has an invalid publishedAt "${article.publishedAt}"`);
    }
    if (article.updatedAt !== undefined) {
      if (!isValidIsoDate(article.updatedAt)) {
        errors.push(`article "${article.slug}" has an invalid updatedAt "${article.updatedAt}"`);
      } else if (article.updatedAt < article.publishedAt) {
        errors.push(`article "${article.slug}" updatedAt precedes publishedAt`);
      }
    }
    if (!Number.isInteger(article.readingTimeMinutes) || article.readingTimeMinutes <= 0) {
      errors.push(`article "${article.slug}" has an invalid readingTimeMinutes`);
    }
    if (article.blocks.length === 0) errors.push(`article "${article.slug}" has no blocks`);

    for (const [label, image] of [
      ['image', article.image],
      ['ogImage', article.ogImage],
    ] as const) {
      if (!image.src.startsWith('/')) errors.push(`article "${article.slug}" ${label}.src must be root-relative`);
      if (!image.alt.trim()) errors.push(`article "${article.slug}" ${label}.alt is empty`);
      if (image.width <= 0 || image.height <= 0) {
        errors.push(`article "${article.slug}" ${label} has invalid dimensions`);
      }
    }

    const headingIds = new Set<string>();
    article.blocks.forEach((block, index) =>
      validateBlock(article, block, index, headingIds, errors),
    );

    for (const view of article.relatedCalculatorViews) {
      if (!(VALID_CALCULATOR_VIEWS as readonly string[]).includes(view)) {
        errors.push(`article "${article.slug}" references unknown calculator view "${view}"`);
      }
    }
    for (const slug of article.relatedArticleSlugs) {
      if (slug === article.slug) {
        errors.push(`article "${article.slug}" lists itself as related`);
      } else if (!getArticleBySlug(slug)) {
        errors.push(`article "${article.slug}" references unknown article "${slug}"`);
      }
    }

    const primaryH2Ids = headingIdsOf(article.blocks);

    // For English-authored articles, every non-English locale is mandatory to
    // form a complete reciprocal hreflang cluster. Single-language articles
    // validate translations only when present.
    for (const locale of ARTICLE_LOCALES) {
      const scope = ` [${locale}]`;
      const translation = article.localized?.[locale];

      if (!translation) {
        if (article.lang === 'en') {
          errors.push(`article "${article.slug}"${scope}: missing translation`);
        }
        continue;
      }
      if (!translation.title.trim()) {
        errors.push(`article "${article.slug}"${scope}: has an empty title`);
      }
      if (!translation.description.trim()) {
        errors.push(`article "${article.slug}"${scope}: has an empty description`);
      } else if (translation.description.length > 160) {
        errors.push(`article "${article.slug}"${scope}: description exceeds 160 characters`);
      }
      if (!translation.excerpt.trim()) {
        errors.push(`article "${article.slug}"${scope}: has an empty excerpt`);
      }
      if (translation.blocks.length === 0) {
        errors.push(`article "${article.slug}"${scope}: has no blocks`);
      }
      if (
        translation.readingTimeMinutes !== undefined &&
        (!Number.isInteger(translation.readingTimeMinutes) || translation.readingTimeMinutes <= 0)
      ) {
        errors.push(`article "${article.slug}"${scope}: invalid readingTimeMinutes`);
      }

      const translatedH2Ids = headingIdsOf(translation.blocks);
      if (translatedH2Ids.join(' ') !== primaryH2Ids.join(' ')) {
        errors.push(
          `article "${article.slug}"${scope}: H2 section ids [${translatedH2Ids.join(', ')}] do not match the primary structure [${primaryH2Ids.join(', ')}]`,
        );
      }

      const translatedHeadingIds = new Set<string>();
      translation.blocks.forEach((block, index) =>
        validateBlock(article, block, index, translatedHeadingIds, errors, scope),
      );
    }
  }

  if (ARTICLE_REGISTRY.length > 0 && !ARTICLE_REGISTRY.some((article) => article.featured)) {
    errors.push('no article is marked as featured');
  }

  return errors;
}
