import type { LocaleCode } from './config';

/**
 * English is the source of truth: every key must exist here, so the key
 * union below is inferred from it and other locales stay type-checked.
 *
 * Localized dictionaries may supply any subset of the English keys;
 * anything missing falls back to English automatically (see translate.ts).
 */
export const en = {
  // ── Common ────────────────────────────────────────────────────────────
  'common.language': 'Language',
  'common.changeLanguage': 'Change language',
  'common.home': 'Home',
  'common.calculators': 'Calculators',
  'common.breadcrumb': 'Breadcrumb',
  'common.copyEstimate': 'Copy Estimate',
  'common.shareProject': 'Share Project',
  'common.printSheet': 'Print Sheet',
  'common.relatedCalculators': 'Related Calculators',
  'common.relatedConstructionCalculators': 'Related Construction Calculators',
  'common.returnHome': 'Return Home',
  'common.units': 'Units:',
  'common.copied': 'Takeoff estimate copied to clipboard',
  'common.shared': 'Shareable project URL copied to clipboard',
  'common.copyGenerated': 'Generated at {date} via MixTally Construction Technology',
  'volumeUnit.m3': 'cubic meters',
  'volumeUnit.yd3': 'cubic yards',
  'scene.interactiveModel': 'Interactive 3D Model',
  'scene.resetView': 'Reset View',
  'scene.resetCamera': 'Reset Camera View',
  'scene.orbitHint': 'Orbit: Left Click / Touch Drag',
  'scene.zoomHint': 'Zoom: Scroll / Pinch',

  // ── Header / navigation ──────────────────────────────────────────────
  'nav.overview': 'Overview',
  'nav.calculators': 'Calculators',
  'nav.guides': 'Guides',
  'nav.blog': 'Blog',
  'nav.about': 'About',
  'nav.directoryAllTools': 'Directory (All Tools)',
  'nav.concreteSlab': 'Concrete Slab',
  'nav.brickMortar': 'Brick & Mortar',
  'nav.architecturalPaint': 'Architectural Paint',
  'nav.allCalculatorsDirectory': 'All Calculators Directory',
  'nav.concreteSlabCalculator': 'Concrete Slab Calculator',
  'nav.brickMortarCalculator': 'Brick & Mortar Calculator',
  'nav.paintCalculator': 'Architectural Paint Calculator',
  'nav.fieldGuides': 'Field Guides',
  'nav.aboutMixTally': 'About MixTally',
  'nav.contactSupport': 'Contact Support',
  'nav.constructionDisclaimer': 'Construction Disclaimer',

  'header.homepageLabel': 'MixTally Homepage',
  'header.mainNavigation': 'Main Navigation',
  'header.unitSystemSelector': 'Unit system selector',
  'header.imperial': 'Imperial (ft/in)',
  'header.metric': 'Metric (m/mm)',
  'header.switchToLightMode': 'Switch to light mode',
  'header.switchToDarkMode': 'Switch to dark mode',
  'header.toggleMobileMenu': 'Toggle mobile menu',

  // ── 404 ───────────────────────────────────────────────────────────────
  'notFound.eyebrow': 'Error 404 · Dimension Out of Bounds',
  'notFound.title': 'Requested Specification Not Found',
  'notFound.body':
    'The calculator page or resource you requested does not exist or has been relocated within the project directory.',
  'notFound.returnOverview': 'Return to Overview',
  'notFound.browseDirectory': 'Browse Calculators Directory',

  // ── Error boundary ───────────────────────────────────────────────────
  'error.eyebrow': 'Runtime Exception Caught',
  'error.title': 'Calculation Engine Halted',
  'error.body':
    'An unexpected error occurred during state recalculation or 3D geometry initialization. Your browser has safely caught the exception.',
  'error.retry': 'Retry Calculation',
  'error.returnHome': 'Return Home',

  // ── Technical workflow diagram ───────────────────────────────────────
  'diagram.title': 'Technical Workflow Diagram',
  'diagram.concreteTakeoff': 'Concrete Slab Takeoff',
  'diagram.brickTakeoff': 'Masonry Coursing Takeoff',
  'diagram.paintTakeoff': 'Paint & Coating Takeoff',
  'diagram.dimensions': 'Dimensions',
  'diagram.lwDepth': 'L × W × Depth',
  'diagram.baseVolume': 'Base Volume',
  'diagram.netVolume': 'Net ft³ / m³',
  'diagram.orderTotal': 'Order Total',
  'diagram.orderValue': '+ Waste % → yd³ / Trucks',
  'diagram.netVolumeMetric': 'Net m³',
  'diagram.orderValueMetric': '+ Waste % → m³',
  'diagram.wallArea': 'Wall Area',
  'diagram.wallAreaValue': 'Length × Height',
  'diagram.brickCount': 'Brick Count',
  'diagram.brickCountValue': 'Face Coursing + Waste',
  'diagram.mortarYield': 'Mortar Yield',
  'diagram.mortarYieldValue': 'Bed/Head Joints → Bags',
  'diagram.surfaceArea': 'Surface Area',
  'diagram.surfaceAreaValue': 'Perimeter × Height',
  'diagram.netCoverage': 'Net Coverage',
  'diagram.netCoverageValue': 'Minus Openings',
  'diagram.paintQuantity': 'Paint Quantity',
  'diagram.paintQuantityValue': 'Coats ÷ Spread Rate',

  // ── Footer ───────────────────────────────────────────────────────────
  'footer.tagline':
    'Construction material estimators and interactive 3D spatial calculators. Transparent mathematical breakdowns for field planning and material purchasing.',
  'footer.badge': 'Planning & Purchasing Estimation Platform',
  'footer.headingCalculators': 'Calculators',
  'footer.allCalculators': 'All Calculators',
  'footer.headingResources': 'Resources',
  'footer.headingLegal': 'Legal & Policies',
  'footer.disclaimer': 'Disclaimer',
  'footer.privacyPolicy': 'Privacy Policy',
  'footer.termsOfUse': 'Terms of Use',
  'footer.cookiePolicy': 'Cookie Policy',
  'footer.advertisingDisclosure': 'Advertising Disclosure',
  'footer.noticeLead': 'Construction Planning Notice:',
  'footer.noticeBody':
    'Calculations provided by MixTally are mathematical quantity and material estimates intended for volumetric planning, purchasing projections, and takeoff coordination. They do not constitute licensed structural engineering, load calculations, geotechnical foundation analysis, or certified architectural specifications. Verify field measurements with on-site inspections and consult a licensed civil or structural engineer for safety-critical and load-bearing decisions.',
  'footer.readFullDisclaimer': 'Read Full Disclaimer',
  'footer.copyright': '© {year} MixTally. All rights reserved.',
  'footer.bottomFormula': 'Formula-Based Material Takeoffs',
  'footer.bottomGeometry': 'Client-Side Geometry',
  'footer.bottomTelemetry': 'No Telemetry',

  // ── Cookie consent banner ───────────────────────────────────────────
  'consent.dialogLabel': 'Cookie and Privacy Consent Preferences',
  'consent.title': 'Privacy & Storage Preferences',
  'consent.dismissLabel': 'Dismiss banner with essential cookies only',
  'consent.body':
    'MixTally uses essential local browser storage to retain calculator dimensions, unit toggles (Imperial/Metric), and dark mode. We may also use privacy-focused analytics and advertising partners to maintain our free engineering tools.',
  'consent.essentialTitle': 'Essential Storage',
  'consent.essentialBody': 'Unit preferences, theme, and calculator memory (Always active).',
  'consent.analyticsTitle': 'Anonymous Analytics',
  'consent.analyticsBody': 'Aggregated site usage metrics to improve calculator accuracy.',
  'consent.adsTitle': 'Advertising Personalization',
  'consent.adsBody': 'Permits contextual and personalized partner advertising.',
  'consent.saveChoices': 'Save Choices',
  'consent.privacyPolicy': 'Privacy Policy',
  'consent.cookiePolicy': 'Cookie Policy',
  'consent.preferences': 'Preferences',
  'consent.essentialOnly': 'Essential Only',
  'consent.acceptAll': 'Accept All',

  // ── Home page ────────────────────────────────────────────────────────
  'home.categoriesEyebrow1': 'Architectural Ecosystem',
  'home.categoriesEyebrow2': 'Trade Categories',
  'home.categoriesTitle': 'Tools for the way you build.',
  'home.categoriesBody':
    'Precision calculation workspaces built specifically for structural concrete, masonry coursing, and architectural surface coatings.',
  'home.activeWorkspace': 'Active Workspace',
  'home.concreteBadge': 'Structural Concrete',
  'home.concreteTitle': 'Concrete Slab & Volume',
  'home.concreteBody':
    'Calculate cubic yards, ready-mix truckloads, and 80lb/60lb pre-mix bags with subgrade gravel allowances and expansion joint calculations.',
  'home.openConcrete': 'Open Concrete Workspace',
  'home.masonryBadge': 'Masonry & Walls',
  'home.masonryTitle': 'Brick & Mortar Estimator',
  'home.masonryBody':
    'Compute facing bricks and Type N mortar bag quantities with live running-bond masonry coursing across Modular, Queen, and King sizes.',
  'home.openBrick': 'Open Brick Workspace',
  'home.paintBadge': 'Surfaces & Coatings',
  'home.paintTitle': 'Architectural Paint Estimator',
  'home.paintBody':
    'Calculate required gallons and 5-gal commercial pails with door and window deductions, multi-coat coverage, and a 3D room cutaway.',
  'home.openPaint': 'Open Paint Workspace',
  'home.concreteAlt': 'Crew pouring concrete over a reinforcing steel grid to form a structural slab',
  'home.masonryAlt': 'Red brick masonry wall with running bond coursing and mortar joints',
  'home.paintAlt': 'Freshly painted interior wall beside paint cans and a roller',

  'home.productionEyebrow1': 'Production Suite',
  'home.productionEyebrow2': 'Active Calculators',
  'home.productionTitle': 'Production 3D Construction Calculators',
  'home.productionBody':
    'Interactive 3D spatial models paired with rigorous mathematical formulas and instant copy/print takeoffs.',
  'home.liveWorkspace': 'Live Workspace',
  'home.launchCalculator': 'Launch Calculator',

  'home.workflowEyebrow1': 'Engineering Workflow',
  'home.workflowEyebrow2': 'Transparent Calculation Pipeline',
  'home.workflowTitle': 'See the calculation, not just the number.',
  'home.workflowBody':
    'MixTally connects physical site dimensions directly to parametric 3D geometry and verified mathematical formulas to provide clear planning estimates.',
  'home.step1Label': '01. DIMENSIONS',
  'home.step1Title': 'Field Measurements',
  'home.step1Body':
    'Enter real measurements in Imperial or Metric. Arbitrary decimal values are accepted with instant bounds validation.',
  'home.step2Label': '02. 3D SPATIAL MODEL',
  'home.step2Title': 'Parametric Visualization',
  'home.step2Body':
    'Mesh coordinates dynamically scale along X, Y, and Z axes. Dimension callouts visually verify proportions.',
  'home.step3Label': '03. FORMULA ENGINE',
  'home.step3Title': 'Volume & Waste Math',
  'home.step3Body':
    'Standard geometric equations combined with configurable trade allowances for subgrade dips and cutting waste.',
  'home.step4Label': '04. ORDER TAKEOFF',
  'home.step4Title': 'Purchasing Units',
  'home.step4Body':
    'Volumes translate immediately into real commercial units: ready-mix truckloads, pre-mix bags, or commercial pails.',

  'home.faqEyebrow': 'Field Knowledge Base',
  'home.faqTitle': 'Practical Construction Takeoff Principles',
  'home.faqBody':
    'Frequently asked questions about subgrade deflection, waste factors, mortar allowances, and opening deductions.',
  'home.faq1Question': 'Why must an ordering allowance be added to concrete slabs?',
  'home.faq1Answer':
    'Excavated subgrades are rarely laser-level. Minor dips and depressions of even 1/2 inch across a 20×20 ft patio increase concrete consumption by nearly 0.6 cubic yards. Wooden formwork also flexes slightly outward under wet hydrostatic pressure. Adding 5% to 10% ordering margin prevents cold joints caused by short-pour emergencies.',
  'home.faq2Question': 'How many modular bricks are needed per square foot of wall?',
  'home.faq2Answer':
    'Standard modular facing bricks (7-5/8" × 2-1/4" × 3-5/8") with a standard 3/8" bed and head joint yield an effective coursing face of 8" × 2-2/3". This mathematically equates to approximately 6.75 to 7.0 bricks per square foot of single-wythe wall area.',
  'home.faq3Question': 'When should openings be deducted in paint estimation?',
  'home.faq3Answer':
    'Standard interior passage doors typically measure ~21 sq ft (2.0 m²) and standard residential windows occupy ~15 sq ft (1.4 m²). Deducting major openings prevents substantial paint over-purchasing on multi-room projects.',
  'home.faq4Question': 'How do bag yields compare to delivered ready-mix trucks?',
  'home.faq4Answer':
    'One cubic yard contains 27 cubic feet. A standard 80 lb pre-mix concrete bag yields approximately 0.60 cubic feet, meaning it requires 45 bags of 80 lb concrete (or 60 bags of 60 lb concrete) to make one cubic yard. For pours over 2 cubic yards, delivered ready-mix trucks are typically more economical.',

  // ── Calculators directory ────────────────────────────────────────────
  'directory.eyebrow': 'Production Calculator Directory',
  'directory.title': 'Construction Calculation Workspaces',
  'directory.body':
    'Explore interactive 3D material estimators and planning takeoff tools organized by trade discipline.',
  'directory.allCalculators': 'All Calculators ({count})',
  'directory.searchPlaceholder': 'Search by material or trade...',
  'directory.productionReady': 'Production Ready',
  'directory.launchWorkspace': 'Launch Workspace',

  // ── Categories ───────────────────────────────────────────────────────
  'category.concrete-masonry.label': 'Concrete & Masonry',
  'category.concrete-masonry.description':
    'Poured slabs, structural footings, Sonotube piers, and modular facing brick takeoffs.',
  'category.surfaces-finishes.label': 'Surfaces & Finishes',
  'category.surfaces-finishes.description':
    'Architectural paint coatings, room areas, drywall, tile, and plank flooring estimators.',
  'category.landscaping-aggregates.label': 'Landscaping & Aggregates',
  'category.landscaping-aggregates.description':
    'Compacted gravel subgrades, crushed stone tonnage, mulch, and screened topsoil volumes.',
  'category.cost-estimation.label': 'Cost & Project Estimation',
  'category.cost-estimation.description':
    'Itemized material pricing, supplier quote comparison, and project takeoff budgets.',

  // ── Tool registry card fields (implemented tools) ───────────────────
  'tool.concrete-slab-calculator.name': 'Concrete Slab Calculator',
  'tool.concrete-slab-calculator.shortName': 'Concrete Slab',
  'tool.concrete-slab-calculator.categoryLabel': 'Concrete & Masonry',
  'tool.concrete-slab-calculator.description':
    'Calculate concrete volume, material quantities, and planning allowances with an interactive 3D parametric slab inspector.',
  'tool.concrete-slab-calculator.tagline':
    'Volumetric takeoff with interactive 3D dimensional visualization.',
  'tool.concrete-slab-calculator.imageAlt':
    'Reinforcing steel grid and timber formwork prepared for a concrete slab pour',
  'tool.brick-mortar-calculator.name': 'Brick & Mortar Calculator',
  'tool.brick-mortar-calculator.shortName': 'Brick Masonry',
  'tool.brick-mortar-calculator.categoryLabel': 'Concrete & Masonry',
  'tool.brick-mortar-calculator.description':
    'Calculate modular facing bricks, wall face square footage, bed joint mortar allowances, and Type N mortar bags with dynamic 3D coursing.',
  'tool.brick-mortar-calculator.tagline': 'Parametric 3D masonry coursing and mortar takeoff.',
  'tool.brick-mortar-calculator.imageAlt': 'Close-up of a red brick wall showing mortar joints between units',
  'tool.paint-calculator.name': 'Architectural Paint Calculator',
  'tool.paint-calculator.shortName': 'Paint & Coatings',
  'tool.paint-calculator.categoryLabel': 'Surfaces & Finishes',
  'tool.paint-calculator.description':
    'Calculate paint gallons and commercial 5-gallon pails with door and window deductions, multi-coat coverage, and a 3D cutaway room view.',
  'tool.paint-calculator.tagline':
    'Net wall surface takeoff with architectural opening deductions.',
  'tool.paint-calculator.imageAlt': 'Paint brushes and a roller resting in a paint tray',

  // ── Visualization type labels ───────────────────────────────────────
  'viz.3d-slab': '3d slab',
  'viz.3d-wall': '3d wall',
  'viz.3d-room': '3d room',
  'viz.3d-footing': '3d footing',
  'viz.3d-column': '3d column',
  'viz.none': 'none',

  // ── Hero ─────────────────────────────────────────────────────────────
  'hero.badge': 'Parametric Estimation Engine',
  'hero.titleLine1': 'Construction calculations,',
  'hero.titleAccent': 'made visual.',
  'hero.body':
    'Calculate material quantities, explore dimensions in 3D, and understand the assumptions behind every estimate.',
  'hero.previewTitle': 'Live 3D Slab Preview',
  'hero.previewHint': 'Adjust dimensions',
  'hero.length': 'Length',
  'hero.width': 'Width',
  'hero.thickness': 'Thickness',
  'hero.estimatedTakeoff': 'Estimated Takeoff:',
  'hero.bags': '({count} bags)',
  'hero.exploreCalculators': 'Explore Calculators',
  'hero.browseGuides': 'Browse Guides',
  'hero.viewport': 'Parametric 3D Viewport',
  'hero.meshSync': 'Live Mesh Sync Active',

  // ── Guides page ──────────────────────────────────────────────────────
  'guides.eyebrow': 'Construction Reference & Guides',
  'guides.title': 'Field Guides & Material Takeoff Principles',
  'guides.body':
    'In-depth technical guides explaining volumetric calculation formulas, nominal waste factors, coursing geometry, and commercial ordering practices.',
  'guides.launchCalculator': 'Launch Calculator',
  'guides.concreteBadge': 'Concrete Guide 01',
  'guides.concreteTitle': 'How to Calculate Concrete Slab Volume and Ready-Mix Orders',
  'guides.concreteIntro':
    'Poured concrete is measured and purchased in <strong>cubic yards</strong> (in the US Customary system) or <strong>cubic meters</strong> (in Metric jurisdictions). Because site dimensions are typically recorded as length and width in feet, but slab thickness in inches, proper unit conversion is essential:',
  'guides.concreteSubhead': 'Why Subgrade Deflection Demands an Ordering Allowance',
  'guides.concreteBody':
    'Ground excavation is rarely laser-flat. Subgrades dip, forms bow outwards under the heavy hydrostatic head of wet cement, and pump lines retain residual slurry. Ordering a customary 5% to 10% safety margin prevents cold joints, which occur when fresh concrete cannot be placed before the prior batch begins its initial set.',
  'guides.concreteCaption': 'Prepared subgrade with crushed stone base before slab placement',
  'guides.concreteAlt': 'Two workers in high-visibility vests pointing at building drawings on a table',
  'guides.concreteCaptionAlt': 'Crushed stone subbase spread along a shored foundation trench',
  'guides.masonryBadge': 'Masonry Guide 02',
  'guides.masonryTitle': 'Brick Wall Takeoffs: Coursing Geometry and Mortar Allowances',
  'guides.masonryIntro':
    'Estimating modular facing bricks requires accounting for mortar joint thickness (nominally 3/8 inch or 10 mm). Standard US modular bricks measure 7-5/8" × 2-1/4" × 3-5/8". When bed and head joints are added, the effective nominal footprint becomes 8" × 2-2/3".',
  'guides.masonryBody1':
    'This yields the classic masonry estimation factor of approximately <strong>6.75 to 7.0 modular bricks per square foot</strong> of single-wythe wall surface. Type N masonry cement is customary for exterior veneers due to its balance of flexural bond strength and workability.',
  'guides.masonryAlt': 'Bricks laid in a running bond pattern with visible mortar joints',
  'guides.paintBadge': 'Coatings Guide 03',
  'guides.paintTitle': 'Architectural Paint Spreading Rates and Multi-Coat Takeoffs',
  'guides.paintIntro':
    'Quality architectural interior latex paints typically spread between 350 and 400 square feet per gallon on pre-primed drywall. Deducting window and door openings ensures accurate purchasing:',
  'guides.paintBullet1': 'Standard interior passage doors deduct approximately 21 sq ft (2.0 m²).',
  'guides.paintBullet2': 'Standard residential windows deduct approximately 15 sq ft (1.4 m²).',
  'guides.paintBullet3': 'Unprimed or textured surfaces consume 20% to 30% more paint on the first coat.',
  'guides.paintAlt': 'Painter rolling a coat of blue paint onto an interior wall',
  'guides.concreteExample':
    'Worked example: a 20 × 10 ft patio slab at 4 inches thick. Convert thickness to feet (4 ÷ 12 = 0.333 ft), multiply 20 × 10 × 0.333 = 66.67 ft³, then divide by 27 to get 2.47 cubic yards. Add a 10% allowance for an uneven subgrade and spillage to reach 2.72 cubic yards, then round up and order 2.75 or 3 cubic yards. At 0.60 ft³ per 80 lb bag, 1 cubic yard needs about 45 bags if you mix by hand.',
  'guides.concreteTip':
    'Before the truck arrives, confirm the PSI strength (3,000–3,500 for patios, 4,000 for driveways), the delivery window, and the reach of the chute. Have helpers, a bull float, a straightedge, and curing water ready. Never add water to the truck to stretch the pour; it lowers strength and causes cracking.',
  'guides.masonryExample':
    'Worked example: a 10 × 8 ft single-wythe brick wall. The gross area is 80 sq ft. Subtract a 3 × 4 ft window (12 sq ft) to get 68 sq ft of net brickwork. Multiply by 6.75 to 7.0 modular bricks per sq ft for 459 to 476 bricks, then add 5% for cuts and breakage to order about 480 to 500 bricks. Plan roughly one 70 lb bag of mortar for every 35 bricks and check the bag rate for your mortar type.',
  'guides.masonryTip':
    'Coursing geometry matters more than the brick count alone. Measure the opening, lay a dry course to check the joint width, and keep bed joints a uniform 3/8 inch. Use bricks from one lot so color and size stay consistent. For tall walls, confirm reinforcement and grouting with your local building code before ordering material.',
  'guides.paintExample':
    'Worked example: a 12 × 12 ft bedroom with 8 ft ceilings. The perimeter is 4 × 12 = 48 ft, so the wall area is 48 × 8 = 384 sq ft. Deduct a 21 sq ft door and a 15 sq ft window to get 348 sq ft. Two coats at 375 sq ft per gallon need (348 × 2) ÷ 375 = 1.86 gallons, so buy 2 gallons of finish paint. Add about 1 gallon of primer on bare drywall and a quart of semi-gloss enamel for the door and trim.',
  'guides.paintTip':
    'Buy all paint for one color from the same batch. Paint is mixed in batches, and slight tone differences show on large walls. Keep 10% extra for touch-ups and write the tint code on the lid. For dark or vivid colors, use a tinted primer and expect a third coat.',
  'guides.faqTitle': 'Frequently asked questions about material calculations',
  'guides.faq1Question': 'How many bags of concrete do I need for 1 cubic yard?',
  'guides.faq1Answer':
    'One cubic yard needs 45 bags of 80 lb concrete or 60 bags of 60 lb concrete. Each 80 lb bag yields about 0.60 ft³ and each 60 lb bag about 0.45 ft³.',
  'guides.faq2Question': 'How much concrete do I need for a 10×10 slab?',
  'guides.faq2Answer':
    'A 10×10 ft slab at 4 inches thick needs 1.23 cubic yards before waste, or 1.36 cubic yards with a 10% allowance (about 62 bags of 80 lb concrete). At 6 inches thick it needs 1.85 cubic yards, or 2.04 cubic yards with waste.',
  'guides.faq3Question': 'How many bricks do I need for 100 square feet?',
  'guides.faq3Answer':
    'For a single-wythe wall with 3/8 inch mortar joints, plan 675 to 700 modular bricks per 100 sq ft. Add 5% for cuts and breakage, which brings the order to about 710 to 740 bricks.',
  'guides.faq4Question': 'How many 8×8×16 cinder blocks are in a square foot?',
  'guides.faq4Answer':
    'A standard 8×8×16 CMU block with a 3/8 inch mortar joint covers 128 sq in, so there are 1.125 blocks per square foot. A 100 sq ft wall needs 113 blocks before waste, or about 119 with 5% extra.',
  'guides.faq5Question': 'How much paint do I need for a bedroom?',
  'guides.faq5Answer':
    'A standard 12×12 ft bedroom with 8 ft ceilings has about 330 to 350 sq ft of net wall area after doors and windows. Two coats need about 2 gallons of paint, plus 1 to 1.5 gallons of primer on bare drywall.',
  'guides.faq6Question': 'How much does a quart of paint cover?',
  'guides.faq6Answer':
    'One quart (32 oz) covers about 85 to 100 sq ft in one coat, or 42 to 50 sq ft in two coats on smooth drywall. That is enough for a door and its frame or a small piece of trim.',
  'guides.faq7Question': 'How much does 1 gallon of paint cover?',
  'guides.faq7Answer':
    'One gallon covers about 350 to 400 sq ft in one coat on smooth, previously painted drywall, or 175 to 200 sq ft in two coats. Rough stucco, brick, and unpainted wood drop coverage to 200 to 275 sq ft per gallon.',

  // ── About page ───────────────────────────────────────────────────────
  'about.eyebrow': 'About The Platform',
  'about.title': 'About MixTally',
  'about.body':
    'MixTally is an open construction technology platform providing formula-based material quantity estimation paired with real-time interactive 3D spatial visualization.',
  'about.imageAlt': 'Site worker writing notes on a clipboard over construction drawings',
  'about.problemTitle': 'The Problem We Solve',
  'about.problemBody1':
    'Traditional building material calculators present users with flat numerical web forms. When entering multi-unit dimensions—such as a concrete slab measured in feet for length and width, but inches for thickness—clerical mistakes happen frequently. A misplaced decimal point or confused unit yields an answer off by a factor of 12.',
  'about.problemBody2':
    'In physical construction, ordering mistakes cause immediate project disruptions: under-ordering concrete leads to emergency short-load delivery fees or weak cold joints, while over-ordering results in wasted budget and difficult slurry disposal.',
  'about.why3dTitle': 'Why Interactive 3D Spatial Modeling Matters',
  'about.why3dBody':
    'By coupling numerical input fields directly to a parametric WebGL 3D model, MixTally provides immediate visual feedback. If a user accidentally enters a 4-inch slab as 4.0 feet, the slab physically morphs into a monolithic cube in the viewport, catching the input error before any material orders are placed.',
  'about.methodTitle': 'How Calculations Are Generated',
  'about.method1Label': '1. PURE GEOMETRY',
  'about.method1Title': 'Dimensional Equations',
  'about.method1Body':
    'Standard volumetric mathematics (L × W × H) converted accurately across Imperial (ft³ → yd³) and Metric (m³) systems.',
  'about.method2Label': '2. CLEAR ALLOWANCES',
  'about.method2Title': 'Configurable Waste',
  'about.method2Body':
    'Transparent, user-adjustable percentages account for subgrade settlement, form deflection, masonry cuts, and chute loss.',
  'about.method3Label': '3. REAL PACKAGING',
  'about.method3Title': 'Commercial Takeoffs',
  'about.method3Body':
    'Raw volumes translate into real commercial packaging units: ready-mix drum trucks (~9 yd³), 80 lb / 60 lb bags, pallets, and 5-gallon pails.',
  'about.audienceTitle': 'Who the Platform is Designed For',
  'about.audience1Title': 'General Contractors & Builders',
  'about.audience1Body': 'Rapid material takeoffs, sanity-checking subcontractor bids, and planning delivery logistics.',
  'about.audience2Title': 'Architects & Estimators',
  'about.audience2Body': 'Preliminary volumetric verification, masonry coursing checks, and architectural coating schedules.',
  'about.audience3Title': 'Trade Craftsmen',
  'about.audience3Body': 'Masonry workers, concrete placers, and painters requiring exact unit breakdowns and bag counts.',
  'about.audience4Title': 'Self-Builders & DIYers',
  'about.audience4Body': 'Clear purchasing guidance that avoids repeated hardware store trips and pallet overstock.',
  'about.scopeTitle': 'Platform Scope & Limitations',
  'about.scopeBodyLead':
    'MixTally provides mathematical estimates for budgeting and purchasing. We do not provide licensed structural engineering, load calculations, or stamped permit drawings. Consult a licensed civil engineer or architect for structural safety decisions. Review our full ',
  'about.constructionDisclaimer': 'Construction Disclaimer',

  // ── Contact page ─────────────────────────────────────────────────────
  'contact.eyebrow': 'Technical Support & Inquiries',
  'contact.title': 'Contact MixTally',
  'contact.body':
    'Questions regarding calculator formulas, bug reports, feature requests, or technical partnerships.',
  'contact.directTitle': 'Direct Contact',
  'contact.directBody':
    'We respond to inquiries regarding calculation methodologies, unit rounding, and platform enhancements.',
  'contact.primaryEmail': 'Primary Engineering Email',
  'contact.directNote': 'Direct communication · No third-party ticketing queues',
  'contact.submittedTitle': 'Email Client Launched',
  'contact.submittedBodyLead': 'Your email client was opened addressed to ',
  'contact.submittedBodyTail': '. You can also write to us directly at any time.',
  'contact.sendAnother': 'Send Another Message',
  'contact.formTitle': 'Send a Message',
  'contact.subjectLabel': 'Topic / Subject',
  'contact.subjectPlaceholder': 'e.g. Concrete slab formula inquiry',
  'contact.messageLabel': 'Message Details',
  'contact.messagePlaceholder': 'Describe your question or suggestion...',
  'contact.sendEmail': 'Send via Email',
  'contact.defaultSubject': 'MixTally Inquiry',

  // ── Legal pages ─────────────────────────────────────────────────────
  'privacy.eyebrow': 'Privacy & Data Protection',
  'privacy.title': 'Privacy Policy',
  'privacy.meta': 'Effective Date: September 2026 · Transparent data handling practices',
  'privacy.s1Title': '1. Overview & Commitment',
  'privacy.s1Body':
    'MixTally ("we", "our", or "the Platform") respects your privacy. This Privacy Policy discloses what information is processed when you visit our website, utilize our interactive calculators, or communicate with us.',
  'privacy.s2Title': '2. Information We Process',
  'privacy.processing1Label': 'Calculator Dimensions & Parameters:',
  'privacy.processing1Body':
    'Dimensions entered into calculators (such as slab length, wall height, or coat counts) are executed client-side inside your web browser. We do not transmit or store your job site measurements on remote databases.',
  'privacy.processing2Label': 'Local Storage (Essential):',
  'privacy.processing2Body':
    'We use browser localStorage solely to preserve your interface preferences: selected unit system (Imperial vs. Metric), color theme (Dark vs. Light mode), and cookie consent preferences.',
  'privacy.processing3Label': 'Voluntary Correspondence:',
  'privacy.processing3Body':
    'If you contact us directly via email, we collect your email address and any text provided to respond to your inquiry.',
  'privacy.processing4Label': 'Technical Server Logs:',
  'privacy.processing4Body':
    'Standard web hosting infrastructure automatically logs routine technical telemetry: IP address, browser user-agent, operating system, and HTTP request headers for security defense and denial-of-service prevention.',
  'privacy.s3Title': '3. Advertising & Google AdSense',
  'privacy.ads1':
    'MixTally may partner with third-party advertising vendors, including Google AdSense, to display non-intrusive advertisements that support the hosting of free construction engineering tools.',
  'privacy.ads2':
    "Google and third-party vendors use cookies to serve ads based on prior visits to this website or other sites on the Internet. Google's use of advertising cookies enables it and its partners to serve ads to users based on their visits to websites.",
  'privacy.ads3Lead': "Users may opt out of personalized advertising by visiting Google's ",
  'privacy.ads3Link': 'Ads Settings',
  'privacy.ads3Tail': ' or by utilizing our on-site Consent Preferences banner.',
  'privacy.s4Title': '4. International Data Rights (GDPR & CCPA/CPRA)',
  'privacy.s4Body':
    'Depending on your geographic jurisdiction (such as the European Economic Area, UK, or California), you may have statutory rights regarding your personal information, including the right to request access, rectification, erasure, or restriction of processing. Because MixTally does not maintain user accounts or persistent identifiable profiles, we do not sell or share personal data.',
  'privacy.s5Title': "5. Children's Privacy",
  'privacy.s5Body':
    'Our services are directed to adults, contractors, builders, and engineering students. We do not knowingly collect personal identifiable information from children under the age of 13 (or under 16 where applicable by law).',
  'privacy.s6Title': '6. Contact Information',
  'privacy.contactLead':
    'For privacy inquiries or data rights requests, please contact our privacy compliance team via email at ',
  'privacy.contactTail': '.',

  'terms.eyebrow': 'Terms of Service',
  'terms.title': 'Terms of Use',
  'terms.meta': 'Last revised: September 2026 · Agreement between user and platform',
  'terms.s1Title': '1. Agreement to Terms',
  'terms.s1Body':
    'By accessing or using MixTally, you agree to be bound by these Terms of Use and our Construction Disclaimer. If you disagree with any portion of these terms, your sole remedy is to cease using the platform.',
  'terms.s2Title': '2. No Professional Engineering or Architectural Relationship',
  'terms.s2Body1':
    'The software, interactive calculators, 3D representations, and material estimations provided on MixTally do not create a professional engineer-client or architect-client relationship. MixTally is an informational calculation tool designed for preliminary logistical planning and purchasing estimates.',
  'terms.s2Body2':
    'Users are strictly responsible for having critical construction specifications, load designs, foundation depths, and structural framing evaluated and stamped by a licensed professional engineer (PE) or registered architect in their jurisdiction.',
  'terms.s3Title': '3. Permitted & Acceptable Use',
  'terms.s3Lead':
    'You may use our calculators for personal, commercial, educational, and business estimation tasks. You agree not to:',
  'terms.s3Item1': 'Attempt to reverse-engineer, exploit, or disrupt the underlying web infrastructure.',
  'terms.s3Item2': 'Scrape or bulk-extract proprietary 3D geometry algorithms via automated crawlers.',
  'terms.s3Item3': 'Represent generated visual renderings as licensed permit drawings.',
  'terms.s4Title': '4. Limitation of Liability',
  'terms.s4Body':
    'To the maximum extent permitted by applicable law, MixTally, its creators, and contributors shall not be liable for any direct, indirect, incidental, consequential, special, or exemplary damages—including but not limited to material shortages, overages, contractor delays, demolition costs, structural defects, or lost profits—arising out of or in connection with the use of this website.',
  'terms.s5Title': '5. Governing Law',
  'terms.s5Body':
    'These Terms of Use shall be governed by and construed in accordance with standard commercial laws without regard to conflict of law principles. Any dispute arising under these terms shall be resolved through good-faith negotiation.',
  'terms.s6Title': '6. Contact',
  'terms.contactLead': 'For legal inquiries, contact ',
  'terms.contactTail': '.',

  'disclaimer.eyebrow': 'Construction Engineering & Usage Notice',
  'disclaimer.title': 'Construction Disclaimer & Limitations of Estimates',
  'disclaimer.meta': 'Last revised: September 2026 · Transparent estimation guidelines',
  'disclaimer.noticeTitle': 'General Construction & Planning Estimates Notice',
  'disclaimer.noticeLead':
    'MixTally provides mathematical quantity and material estimates created solely for preliminary planning, purchasing logistics, and budgetary coordination. MixTally does ',
  'disclaimer.noticeStrong': 'not',
  'disclaimer.noticeTail':
    ' provide licensed structural engineering, certified architectural specifications, stamped drawings, geotechnical foundation analysis, or building-code compliance certifications.',
  'disclaimer.s1Title': '1. What MixTally Does Not Provide',
  'disclaimer.card1Title': 'No Structural Engineering Services',
  'disclaimer.card1Body':
    'Calculations do not assess soil bearing capacity, frost line depth, dead/live structural loads, seismic hazard categories, or rebar sizing requirements.',
  'disclaimer.card2Title': 'No Stamped or Permitted Drawings',
  'disclaimer.card2Body':
    'Visual 3D renderings and generated takeoff summaries cannot be submitted to municipal building departments as permit drawings or architectural plans.',
  'disclaimer.card3Title': 'No Geotechnical / Soil Analysis',
  'disclaimer.card3Body':
    'Actual subgrade condition, gravel base compaction, drainage gradient, and sub-base stability vary significantly by geographic location and site topography.',
  'disclaimer.card4Title': 'No Building Code Compliance Guarantee',
  'disclaimer.card4Body':
    'Local jurisdictions adopt varying editions of the International Building Code (IBC), International Residential Code (IRC), or local municipal amendments.',
  'disclaimer.s2Title': '2. Field Conditions & Material Allowances',
  'disclaimer.s2Lead':
    'Real construction environments diverge from idealized mathematical formulas. Factors that introduce material variance include:',
  'disclaimer.var1Label': 'Subgrade Irregularities:',
  'disclaimer.var1Body':
    'Excavations and gravel bases are never perfectly flat; subgrade depressions routinely require 5% to 10% additional concrete.',
  'disclaimer.var2Label': 'Formwork Flex & Deflection:',
  'disclaimer.var2Body':
    'Wet concrete exerts high hydrostatic head pressure on wooden forms, creating bowing that increases volume consumption.',
  'disclaimer.var3Label': 'Manufacturer Packaging Differences:',
  'disclaimer.var3Body':
    'Bag yields (such as 80 lb or 60 lb pre-mix bags) vary by manufacturer blend, aggregate density, and water addition.',
  'disclaimer.var4Label': 'Masonry & Mortar Waste:',
  'disclaimer.var4Body':
    'Bricks chipped during transport, cut pieces at wall corners, and mortar dropped on scaffolding require realistic field margins.',
  'disclaimer.var5Label': 'Substrate Porosity:',
  'disclaimer.var5Body':
    'Unprimed drywall, textured stucco, or porous masonry absorb significantly more paint than smooth sealed surfaces.',
  'disclaimer.s3Title': '3. Verification Responsibility',
  'disclaimer.s3Body':
    'The user assumes full responsibility for independently verifying all measurements on the physical job site prior to placing orders with suppliers or pouring concrete. Always consult a licensed professional engineer (PE), registered architect, or licensed building contractor for safety-critical and load-bearing decisions.',

  'cookiePolicy.eyebrow': 'Storage & Tracking Technologies',
  'cookiePolicy.title': 'Cookie & Local Storage Policy',
  'cookiePolicy.meta': 'Last revised: September 2026 · Technical transparency',
  'cookiePolicy.s1Title': '1. What Are Cookies and Local Storage?',
  'cookiePolicy.s1Body':
    "Cookies and HTML5 local storage are standard web technologies that store small strings of text or configuration values inside your device's browser. They allow web applications to remember your selected preferences across page reloads and browsing sessions.",
  'cookiePolicy.s2Title': '2. How MixTally Uses Local Storage',
  'cookiePolicy.s2LeadA':
    'Unlike heavy multi-tenant platforms, MixTally operates primarily client-side. We utilize browser ',
  'cookiePolicy.s2Code': 'localStorage',
  'cookiePolicy.s2LeadB': ' for the following essential operational purposes:',
  'cookiePolicy.essential': 'ESSENTIAL',
  'cookiePolicy.unitTitle': 'Unit System',
  'cookiePolicy.unitBody': 'Remembers whether you selected Imperial (feet/inches) or Metric (meters/cm).',
  'cookiePolicy.themeTitle': 'Theme Mode',
  'cookiePolicy.themeBody': 'Remembers your Dark or Light UI color theme preference.',
  'cookiePolicy.consentTitle': 'Consent State',
  'cookiePolicy.consentBody': 'Stores your saved privacy choices to prevent repeated banner prompts.',
  'cookiePolicy.s3Title': '3. Third-Party Advertising & Partner Cookies',
  'cookiePolicy.s3Body':
    'When advertisements are delivered via Google AdSense or certified network partners, those third parties may place and read cookies on your browser or use web beacons to collect information as a result of ad serving on the website. These cookies enable relevant advertising and frequency capping.',
  'cookiePolicy.s4Title': '4. Managing Your Preferences',
  'cookiePolicy.s4Body':
    'You can configure or block cookies at any time through your web browser settings. Most browsers allow you to refuse cookies or delete specific cookies. Note that disabling essential storage may cause your unit system or theme choices to reset on every visit.',

  'advertising.eyebrow': 'Transparency & Monetization',
  'advertising.title': 'Advertising Disclosure',
  'advertising.meta': 'Last updated: September 2026 · Transparent funding model',
  'advertising.s1Title': '1. Why We Display Advertisements',
  'advertising.s1Body':
    'MixTally provides professional-grade 3D construction calculators, material takeoffs, and engineering reference tools free of charge to contractors, architects, students, and homebuilders worldwide. To offset ongoing cloud hosting, GPU WebGL rendering bandwidth, and domain infrastructure expenses, MixTally may display advertisements served by third-party advertising partners, such as Google AdSense.',
  'advertising.s2Title': '2. Placement & User Experience Commitment',
  'advertising.s2Lead': 'We strictly enforce the following advertising principles across our platform:',
  'advertising.p1Label': 'Clear Labeling:',
  'advertising.p1Body':
    'All ad placements are explicitly labeled "ADVERTISEMENT" and visually separated from tool inputs and formulas.',
  'advertising.p2Label': 'Zero Deception:',
  'advertising.p2Body':
    'Advertisements never mimic calculator download buttons, calculation triggers, or measurement inputs.',
  'advertising.p3Label': 'No Disruptive Overlays:',
  'advertising.p3Body':
    'We do not deploy intrusive popups, full-screen interstitials, or floating overlays that block 3D viewports.',
  'advertising.p4Label': 'Formula Integrity:',
  'advertising.p4Body':
    'Advertisers have no editorial influence over mathematical equations, nominal ratios, or calculation outputs.',
  'advertising.s3Title': '3. Third-Party Networks & Cookie Controls',
  'advertising.s3Lead':
    "Third-party vendors, including Google, use cookies to serve ads based on a user's prior visits to this website or other sites. You may review your ad personalization preferences or opt out of personalized advertising by visiting Google's official ",
  'advertising.s3Link': 'My Ad Center',
  'advertising.s3Tail': '.',

  // ── Paint calculator ─────────────────────────────────────────────────
  'paint.headerBody':
    'Calculate paint gallons, commercial 5-gallon pails, and coverage requirements with opening deductions and real-time 3D cutaway room visualization.',
  'paint.imperial': 'Imperial (ft / gal)',
  'paint.metric': 'Metric (m / L)',
  'paint.paramsTitle': 'Room Parameters & Openings',
  'paint.presetsLabel': 'Quick Presets:',
  'paint.presetBedroom': "Bedroom (12×12')",
  'paint.presetBedroomMetric': 'Bedroom (3.6×3.6m)',
  'paint.presetLiving': "Living Room (20×14')",
  'paint.presetLivingMetric': 'Living Room (6×4.2m)',
  'paint.presetExterior': "Exterior (40×30')",
  'paint.presetExteriorMetric': 'Exterior (12×9m)',
  'paint.realtimeTakeoff': 'Real-time Takeoff',
  'paint.roomLength': 'Room Length',
  'paint.roomWidth': 'Room Width',
  'paint.ceilingHeight': 'Ceiling Height',
  'paint.doorsLabel': 'Doors (-{deduction})',
  'paint.windowsLabel': 'Windows (-{deduction})',
  'paint.coatsLabel': 'Number of Finish Coats',
  'paint.coatsSummarySingular': 'Coat (Primer/Recolor)',
  'paint.coatsSummaryPlural': 'Coats (Recommended Standard)',
  'paint.coatSingular': 'Coat',
  'paint.coatPlural': 'Coats',
  'paint.costTitle': 'Paint Material Cost Estimate',
  'paint.costActive': 'Active',
  'paint.costAdd': '+ Add Unit Price',
  'paint.priceLabel': 'Paint Price ($ per {unit}):',
  'paint.unitLiter': 'Liter',
  'paint.unitGallon': 'Gallon',
  'paint.pricePlaceholder': 'e.g. 52.00',
  'paint.estimatedCost': 'Estimated Paint Cost:',
  'paint.sceneTitle': 'Live 3D Cutaway Room Inspector',
  'paint.sceneHint': 'Visual Deductions · Orbit 360°',
  'paint.sceneAria': '3D Room Paint Inspector',
  'paint.netAreaLabel': 'Net Area:',
  'paint.deductionsLabel': 'Deductions:',
  'paint.coverageLabel': 'Coverage:',
  'paint.requiredWithCoats': 'Paint Required ({count} Finish {coat})',
  'paint.liters': 'Liters',
  'paint.gallons': 'Gallons',
  'paint.exactLabel': 'Exact:',
  'paint.totalCoatedLabel': 'Total Coated:',
  'paint.packagingStrategy': 'Packaging Strategy',
  'paint.pailsOf5': '{count} × 5-Gal',
  'paint.oneGalCans': '1-Gal Cans',
  'paint.extraCans': '+ {count} × 1-Gal cans',
  'paint.cansTotal': '{count} cans total',
  'paint.preventsOverbuy': 'Prevents over-buying pails',
  'paint.breakdownTitle': 'Transparent Paint & Surface Calculation Breakdown',
  'paint.step1Title': 'Step 1: Gross Wall Perimeter & Area',
  'paint.step1Line1': 'Perimeter = ({a} + {b}) × 2 = {c} {unit}',
  'paint.step1Line2Lead': 'Gross Area = {a} × {b} =',
  'paint.step2Title': 'Step 2: Architectural Deductions',
  'paint.step2Line1': '{doors} Doors ({doorsDeduction}) + {windows} Windows ({windowsDeduction})',
  'paint.step2Line2Lead': 'Net Wall Surface = {a} - {b} =',
  'paint.step3Title': 'Step 3: Coverage & Volume Takeoff',
  'paint.step3Line1': '{area} × {coats} coats ÷ {rate} {unit}',
  'paint.step3Line2Lead': '=',
  'paint.step3Line2Tail': 'total required.',
  'paint.relatedConcreteSub': 'Volumetric 3D slab takeoff',
  'paint.relatedBrickSub': 'Masonry coursing & mortar bags',
  'paint.relatedGuidesTitle': 'Paint Coverage, Cost & Primer Guides',
  'paint.guideCoverageTitle': 'How Much Does a Gallon of Paint Cover? (Can Sizes)',
  'paint.guideExteriorTitle': 'Exterior House Paint Calculator & Cost Guide',
  'paint.guideCostTitle': 'How Much Does It Cost to Paint a Room?',
  'paint.guidePrimerTitle': 'How Much Primer Do I Need? (Doors & Trim)',
  'paint.guideRoomTitle': 'How Much Paint Do I Need for a Room?',
  'paint.copy.header': 'MIXTALLY ARCHITECTURAL PAINT TAKEOFF',
  'paint.copy.separator': '----------------------------------------',
  'paint.copy.room': 'Room Dimensions: {l} {u} L × {w} {u} W × {h} {u} Ceiling H',
  'paint.copy.perimeter': 'Wall Perimeter: {v} {u}',
  'paint.copy.gross': 'Gross Wall Area: {v} {u}',
  'paint.copy.deductions': 'Opening Deductions: -{v} {u} ({d} doors, {w} windows)',
  'paint.copy.net': 'Net Wall Surface: {v} {u}',
  'paint.copy.coated': 'Total Coated Surface ({c} coats): {v} {u}',
  'paint.copy.volume': 'Paint Volume Required: {v} {u}',
  'paint.copy.packaging': 'Packaging Breakdown: {p} × 5-Gal Pails + {e} × 1-Gal Cans',
  'paint.copy.cost': 'Estimated Paint Material Cost: ${cost} (@ ${price}/{unit})',

  // ── Concrete calculator ──────────────────────────────────────────────
  'concrete.eyebrow1': 'Volumetric Material Takeoff',
  'concrete.eyebrow2': '3D Spatial Engine',
  'concrete.headerBody':
    'Compute cubic yards, cubic feet, pre-mix bags, and supplier orders with real-time 3D dimensional verification and transparent mathematical formulas.',
  'concrete.imperial': 'Imperial (ft / in)',
  'concrete.metric': 'Metric (m / cm)',
  'concrete.slabDimensions': 'Slab Dimensions',
  'concrete.unitsImperial': 'US Customary (Feet / Inches)',
  'concrete.unitsMetric': 'Metric (Meters / Centimeters)',
  'concrete.presetsLabel': 'Project Presets:',
  'concrete.customActive': 'Custom Project Active',
  'concrete.presetWalkwayMetric': 'Walkway (4×3m)',
  'concrete.presetWalkwayImperial': "Walkway / Patio (12×10')",
  'concrete.presetStandardMetric': 'Standard (6×3m)',
  'concrete.presetStandardImperial': "Standard Slab (20×10')",
  'concrete.presetGarageMetric': 'Garage (7×6m, 15cm)',
  'concrete.presetGarageImperial': '2-Car Garage (24×20\', 6")',
  'concrete.presetPadMetric': 'Concrete Pad (3×3m)',
  'concrete.presetPadImperial': 'Concrete Pad (10×10\')',
  'concrete.length': 'Length',
  'concrete.lengthSliderAria': 'Slab length slider',
  'concrete.width': 'Width',
  'concrete.widthSliderAria': 'Slab width slider',
  'concrete.thickness': 'Thickness / Depth',
  'concrete.thickHintSidewalk': 'Standard sidewalk / patio',
  'concrete.thickHintDriveway': 'Vehicle driveway / garage floor',
  'concrete.thickHintCommercial': 'Heavy commercial pad',
  'concrete.thicknessSliderAria': 'Slab thickness slider',
  'concrete.wasteLabel': 'Waste / Over-order Allowance',
  'concrete.wasteHint':
    'Additional quantity to account for placement losses, uneven forms and ordering margin.',
  'concrete.wasteSliderAria': 'Waste and over-order percentage slider',
  'concrete.wasteScale0': '0% (Exact CAD)',
  'concrete.wasteScale10': '10% (Trade Standard)',
  'concrete.wasteScale20': '20% (Rough Ground)',
  'concrete.liveSlab': 'Live Parametric 3D Slab',
  'concrete.dimensionsMeta': 'Dimensions: {l}×{w} {unit}, {th} {thickUnit} thick',
  'concrete.regionAria': '3D Parametric Concrete Slab Model',
  'concrete.sceneTitle': '3D Slab Dimension Inspector',
  'concrete.srSummary':
    'Current slab geometry: length {length} {lenUnit}, width {width} {widUnit}, thickness {thickness} {thickUnit}. Total required concrete volume is {volume}.',
  'concrete.unitMeters': 'meters',
  'concrete.unitFeet': 'feet',
  'concrete.unitCentimeters': 'centimeters',
  'concrete.unitInches': 'inches',
  'concrete.rotateHint': 'Left-click / touch to rotate 360° · Scroll / pinch to zoom',
  'concrete.autoUpdate': 'Dimensions update automatically',
  'concrete.resultsTitle': 'Estimated Concrete Required',
  'concrete.resultsSubtitle': 'Rational precision with trade-calibrated over-order margin',
  'concrete.astmLabel': 'ASTM Ready-Mix & Pre-Mix Equivalents',
  'concrete.requiredLabel': 'CONCRETE REQUIRED',
  'concrete.primaryTakeoff': 'Primary Takeoff',
  'concrete.baseVolumeLabel': 'Base volume:',
  'concrete.planningAllowance': 'Planning allowance:',
  'concrete.orderingQuantity': 'Ordering quantity:',
  'concrete.readyMixDeliveries': 'Ready-Mix Deliveries:',
  'concrete.trucks': '~{count} Trucks (~9 yd³ drum)',
  'concrete.baseGeoVolume': 'Base Geometric Volume',
  'concrete.yardsNet': '{v} yd³ net',
  'concrete.baseGeoBody':
    'Theoretical geometric volume from entered dimensions before accounting for planning allowances.',
  'concrete.overOrderAllowance': 'Over-Order Allowance ({pct}%):',
  'concrete.preMixTitle': 'Pre-Mix Dry Bag Alternative',
  'concrete.bags80': 'Bags (80 lb)',
  'concrete.orBags60': 'or {count} Bags (60 lb)',
  'concrete.preMixBody': 'If mixing dry concrete bags on site with a portable drum mixer or wheelbarrow.',
  'concrete.yieldFactors': 'Yield Factors:',
  'concrete.breakdownTitle': 'Transparent Calculation Breakdown',
  'concrete.step1Title': 'Step 1: Convert Thickness',
  'concrete.step1Note':
    'Thickness must be in the same dimensional units as length and width before computing volume.',
  'concrete.step2Title': 'Step 2: Net Base Volume',
  'concrete.step2NoteMetric': 'Net geometric displacement: {v} m³ ({y} yd³).',
  'concrete.step2NoteImperial': '{v} ft³ ÷ 27 = {y} cubic yards net.',
  'concrete.step3Title': 'Step 3: Add Over-Order ({pct}%)',
  'concrete.step3NoteMetric': 'Final volume with safety margin: {v} m³.',
  'concrete.step3NoteImperial': '{v} ft³ ÷ 27 = {y} cubic yards to order.',
  'concrete.fieldNoteLead': 'Practical Field Note:',
  'concrete.fieldNoteBody':
    'Ground subgrades are never laser-flat. Minor depressions, formwork deflection under wet hydrostatic pressure, and residual concrete stuck inside the delivery truck chute routinely consume 5% to 10% more volume than theoretical drawings. Always order with adequate margin.',
  'concrete.costTitle': 'Optional Material Cost Estimate',
  'concrete.costSubtitle': 'Provide your local supplier quote to calculate estimated material costs',
  'concrete.enableCost': 'Enable Cost Calculation',
  'concrete.priceLabel': 'Local Concrete Price ({unit})',
  'concrete.pricePlaceholderMetric': 'e.g. 150.00',
  'concrete.pricePlaceholderImperial': 'e.g. 145.00',
  'concrete.priceHint': 'Contact your local batch plant for current delivered pricing.',
  'concrete.estCostLabel': 'Estimated Concrete Material Cost',
  'concrete.estCostNote':
    'Estimate only. Excludes supplier environmental charges, short-load fees, pumping costs, form lumber, rebar, and finishing labor.',
  'concrete.costDisabledNote':
    "Check the box above to enter your supplier's per-yard (or per-cubic-meter) quote and compute material cost.",
  'concrete.saveExport': 'Save or export this concrete takeoff:',
  'concrete.copy.header': 'MIXTALLY CONCRETE SLAB TAKEOFF',
  'concrete.copy.separator': '----------------------------------------',
  'concrete.copy.dimensions': 'Project Dimensions: {l} {u} × {w} {u} × {th}',
  'concrete.copy.baseVolume': 'Base Volume: {v}',
  'concrete.copy.waste': 'Waste / Over-order Allowance: {pct}% ({v})',
  'concrete.copy.finalQty': 'Final Quantity Required: {v} ({alt})',
  'concrete.copy.bags': 'Bagged Concrete Mix: {b80} × 80 lb bags (or {b60} × 60 lb bags)',
  'concrete.copy.trucks': 'Ready-Mix Truck Deliveries: ~{count} truck loads (~9 yd³ drum capacity)',
  'concrete.copy.cost': 'Estimated Material Cost: ${cost} (@ ${price}/{unit})',
  'concrete.relatedBrickSub': 'Standard modular coursing and Type N mortar takeoffs',
  'concrete.relatedPaintSub': 'Multi-coat wall coverage and commercial packaging',
  'concrete.costGuideTitle': 'Concrete Slab, Pad & Cost Planning',
  'concrete.costGuideBody':
    'Ready-mix concrete is priced per cubic yard (or cubic meter), while smaller concrete pads under 1.5 yd³ are often mixed from 60 lb or 80 lb bags. Enable "Estimate Material Cost" above to multiply your volume—including waste allowance—by your supplier rate.',
  'concrete.relatedGuidesTitle': 'Concrete Guides & Formulas',
  'concrete.guideYardsTitle': 'How to Calculate Yards of Concrete',
  'concrete.guidePostsTitle': 'Concrete Bags for a Fence Post',
  'concrete.guideMixTitle': 'Concrete Mix Ratio Guide (1-2-3 & 1-2-4)',
  'concrete.guide10x10Title': '10×10 Concrete Slab Quantity',
  'concrete.guideCostTitle': 'Concrete Slab & Driveway Cost Guide',
  'concrete.guideSonotubeTitle': 'Sonotube & Footing Concrete Guide',
  'concrete.guideStepsTitle': 'Concrete Steps & Stairs Volume Guide',
  'common.faqTitle': 'Frequently Asked Questions',
  'concrete.faqQ1': 'How many 80 lb bags of concrete equal one cubic yard?',
  'concrete.faqA1':
    'One 80-pound bag yields approximately 0.60 cubic feet. Since one cubic yard contains 27 cubic feet, it mathematically requires approximately 45 bags of 80 lb concrete (or 60 bags of 60 lb concrete) per cubic yard based on this planning assumption.',
  'concrete.faqQ2': 'How thick should a concrete slab be?',
  'concrete.faqA2':
    'Sidewalks, walkways, and patios typically require 4 inches (10 cm). Vehicle driveways, garage slabs, and heavy storage pads require a minimum of 5 to 6 inches (13 to 15 cm) with steel rebar or wire mesh reinforcement.',
  'concrete.faqQ3': 'What does a cubic yard of concrete weigh?',
  'concrete.faqA3':
    'Standard normal-weight concrete weighs approximately 4,050 lbs (about 2 tons or 1,840 kg) per cubic yard when wet.',
  'concrete.faqQ1Metric': 'How many bags of concrete equal one cubic meter?',
  'concrete.faqA1Metric':
    'One 36.3 kg bag yields approximately 0.017 m³, so one cubic meter mathematically requires approximately 59 bags of pre-mix concrete based on this planning assumption. For reference, a 6 m × 3 m slab at 10 cm thick needs 1.8 m³ of concrete base (1.98 m³ with a 10% allowance).',
  'concrete.faqA2Metric':
    'Sidewalks, walkways, and patios typically require 10 cm (4 inches). Vehicle driveways, garage slabs, and heavy storage pads require a minimum of 13 to 15 cm (5 to 6 inches) with steel rebar or wire mesh reinforcement.',
  'concrete.faqQ3Metric': 'What does a cubic meter of concrete weigh?',
  'concrete.faqA3Metric':
    'Standard normal-weight concrete weighs approximately 2,407 kg (about 2.4 metric tons) per cubic meter when wet.',

  // ── Brick calculator ─────────────────────────────────────────────────
  'brick.breadcrumb': 'Brick Calculator',
  'brick.h1': 'Brick Calculator',
  'brick.headerBody':
    'Estimate bricks required, wall area, mortar allowance, and optional brick material cost for single or double wythe walls. Enter metric or imperial dimensions and review an interactive 3D masonry wall visualization before you order materials.',
  'brick.imperial': 'Imperial (ft / in)',
  'brick.metric': 'Metric (m / mm)',
  'brick.wallSpecs': 'Wall Dimensions & Masonry Specs',
  'brick.realtimeTakeoff': 'Real-time Takeoff',
  'brick.standardLabel': 'Brick Standard:',
  'brick.presetModular': 'Modular ({dims})',
  'brick.presetQueen': 'Queen ({dims})',
  'brick.presetKing': 'King ({dims})',
  'brick.presetCmu': 'CMU Block ({dims})',
  'brick.wallLength': 'Wall Length',
  'brick.wallHeight': 'Wall Height',
  'brick.wythesLabel': 'Wall Thickness (Wythes)',
  'brick.singleWythe': 'Single Wythe (1 Leaf)',
  'brick.doubleWythe': 'Double Wythe (2 Leaves)',
  'brick.singleWytheTag': 'Single Wythe',
  'brick.doubleWytheTag': 'Double Wythe',
  'brick.singleWytheMetric': '10 cm nominal facing',
  'brick.singleWytheImperial': '4" nominal facing veneer',
  'brick.doubleWytheMetric': '20 cm structural masonry',
  'brick.doubleWytheImperial': '8" structural cavity/solid',
  'brick.wasteLabel': 'Cutting Waste & Breakage Margin',
  'brick.costTitle': 'Brick Material Cost Estimate',
  'brick.active': 'Active',
  'brick.addUnitPrice': '+ Add Unit Price',
  'brick.priceLabel': 'Brick Unit Price ($ / brick delivered):',
  'brick.pricePlaceholder': 'e.g. 0.85',
  'brick.estTakeoffLabel': 'Estimated Brick Takeoff:',
  'brick.vizTitle': 'Interactive 3D Masonry Wall Visualization',
  'brick.vizMeta': 'Arbitrary Aspect Scale · Orbit 360°',
  'brick.sceneTitle': '3D Masonry Wall Visualization',
  'brick.surfaceLine': 'Surface: {area} {unit} · {wythe}',
  'brick.bedJoints': 'Bed Joints: {joint} standard',
  'brick.totalLabel': 'Total Bricks Required (With Waste)',
  'brick.units': 'modular units',
  'brick.baseLine': 'Base: {count} units',
  'brick.cutsLine': '+{pct}% ({count} cuts)',
  'brick.typeN': 'Type N Mortar',
  'brick.bagsLabel': '80 lb pre-mix bags',
  'brick.dryMix': '~{v} cu ft dry mix',
  'brick.breakdownTitle': 'Transparent Masonry Calculation Breakdown',
  'brick.step1Title': 'Step 1: Wall Face Area',
  'brick.grossSurface': 'gross surface',
  'brick.step2Title': 'Step 2: Effective Brick Area',
  'brick.bricksPerUnit': '{count} bricks per {unit}',
  'brick.step2Note': 'Accounting for {joint} horizontal bed and vertical head joints.',
  'brick.step3Title': 'Step 3: Waste & Mortar Takeoff',
  'brick.bricksWord': 'bricks',
  'brick.typeNBags': 'Type N bags.',
  'brick.relatedConcreteSub': 'Volumetric 3D slab takeoff',
  'brick.relatedPaintSub': 'Room surface coatings & openings',
  'brick.relatedGuidesTitle': 'Masonry & Concrete Block Guides',
  'brick.guideCmuTitle': 'Concrete Block Calculator Guide (8×8×16 CMU)',
  'brick.guideFirePitTitle': 'How Many Bricks to Make a Fire Pit?',
  'brick.copy.header': 'MIXTALLY BRICK & MORTAR TAKEOFF',
  'brick.copy.dimensions': 'Wall Dimensions: {l} {u} L × {h} {u} H',
  'brick.copy.faceArea': 'Wall Face Area: {v} {u} ({wythe})',
  'brick.copy.baseCount': 'Base Brick Count: {count} units',
  'brick.copy.waste': 'Waste Allowance ({pct}%): +{count} units',
  'brick.copy.total': 'Total Bricks Required: {count} units',
  'brick.copy.mortar': 'Type N Mortar (80 lb bags): {bags} bags (~{cuft} cu ft)',
  'brick.copy.cost': 'Estimated Brick Material Cost: ${cost} (@ ${price}/brick)',
  'brick.faqQ1': 'How many bricks do I need for a wall?',
  'brick.faqA1':
    'Enter your wall length and wall height, choose a brick preset (which sets brick size and mortar joint thickness), then pick a wythe count and a waste allowance. The calculator multiplies the wall face area by the effective brick area per unit to produce a base brick quantity, then adds your waste allowance for a planning estimate.',
  'brick.faqQ2': 'How many bricks are needed per square foot?',
  'brick.faqA2':
    'With the default modular brick (7 5/8 in by 2 1/4 in) laid in a 3/8 in mortar joint, the calculator uses approximately 6.86 bricks per square foot of single-wythe wall. In metric units the default is a 194 mm by 57 mm brick with a 10 mm joint.',
  'brick.faqQ3': 'How do I calculate bricks for a wall?',
  'brick.faqA3':
    'Calculate the wall face area, determine the effective brick face area including the mortar joint, divide wall area by effective brick area to get the base brick quantity, multiply by the number of wythes, then add a waste allowance.',
  'brick.faqQ4': 'How much mortar do I need for brickwork?',
  'brick.faqA4':
    'The calculator uses a planning assumption of approximately 130 modular bricks per 80 lb bag of Type N mortar and reports the bag count plus the approximate dry mix volume. Actual mortar requirements vary with brick dimensions, joint thickness, wall construction, workmanship, and product yield.',
  'brick.faqQ2Metric': 'How many bricks are needed per square metre?',
  'brick.faqA2Metric':
    'With the default metric brick (194 mm by 57 mm) laid in a 10 mm mortar joint, the calculator uses approximately 73.16 bricks per square metre of single-wythe wall.',
  'brick.faqA4Metric':
    'The calculator uses a planning assumption of approximately 130 modular bricks per 36.3 kg bag of Type N mortar and reports the bag count plus the approximate dry mix volume in m³. Actual mortar requirements vary with brick dimensions, joint thickness, wall construction, workmanship, and product yield.',
  'brick.faqQ5': 'How much waste should I add when ordering bricks?',
  'brick.faqA5':
    'Waste depends on wall size, bond pattern, cutting, and breakage. The calculator offers 5%, 8%, 10%, and 15% presets so you can pick an allowance that suits your project, and shows the waste bricks it adds to the base quantity.',
  'brick.faqQ6': 'What is the difference between single-wythe and double-wythe walls?',
  'brick.faqA6':
    'A single wythe is one layer (leaf) of brick, while a double wythe is two layers. The calculator multiplies the base brick quantity by the selected wythe count, so a double-wythe wall of the same face area needs roughly twice the bricks.',
  'brick.faqQ7': 'What brick sizes does this calculator support?',
  'brick.faqA7':
    'Three brick presets: Modular, Queen, and King. Each preset loads a matching brick length, brick height, and default mortar joint thickness, and the preset button shows the dimensions it uses. Wall length and wall height are entered directly, in metric or imperial units.',
  'brick.faqQ8': 'Can I calculate bricks using metric dimensions?',
  'brick.faqA8':
    'Yes. Switch the unit control to Metric (m / mm) to enter wall length and height in metres. The brick presets and mortar joint then use millimetre dimensions, such as a 194 mm by 57 mm modular brick with a 10 mm joint, and wall area is reported in square metres.',

  // ── Blog ─────────────────────────────────────────────────────────────
  'blog.eyebrow': 'Construction Calculations',
  'blog.title': 'Construction Blog',
  'blog.intro':
    'Worked calculation guides for contractors and estimators: formulas, unit conversions, unit-system crossover and ordering advice — every example checked against the MixTally calculators.',
  'blog.filterNav': 'Filter articles by category',
  'blog.filterAll': 'All articles',
  'blog.category.concrete': 'Concrete',
  'blog.category.masonry': 'Masonry',
  'blog.category.paint': 'Paint',
  'blog.category.estimation': 'Estimating',
  'blog.emptyTitle': 'No articles in this category yet',
  'blog.emptyBody': 'Pick another category to see the rest of the blog.',
  'blog.readArticle': 'Read article',
  'blog.readingTime': '{minutes} min read',
  'blog.publishedLabel': 'Published',
  'blog.updatedLabel': 'Updated',
  'blog.tocTitle': 'On this page',
  'blog.breadcrumbBlog': 'Blog',
  'blog.relatedArticles': 'Related articles',
  'blog.backToListing': 'All articles',

  // ── Calculator guide blocks ───────────────────────────────────────────
  // Rendered from the calculator workspaces; inline HTML (<strong>) matches
  // the markup the guides page already uses.
  // TODO(needs native review): every key in this block.
  'concrete.guide.title': 'Concrete Slab Calculator Guide',
  'concrete.guide.intro':
    'Whether pouring a residential patio, sidewalk, equipment pad, or detached garage slab, calculating estimated concrete volume is fundamental to avoiding costly cold joints or excess disposal fees. This guide outlines standard geometric formulas, typical trade waste assumptions, and practical batching tips.',
  'concrete.guide.howTitle': 'How to Calculate Concrete for a Slab',
  'concrete.guide.unitsPara':
    'Concrete is measured and sold in <strong>cubic yards</strong> (yd³) in the United States and <strong>cubic meters</strong> (m³) internationally. To calculate the volume required for a rectangular slab:',
  'concrete.guide.step1': '<strong>Measure the Length and Width</strong> in feet (or meters).',
  'concrete.guide.step2': '<strong>Determine the Slab Thickness</strong> in inches (or centimeters).',
  'concrete.guide.step3':
    '<strong>Convert Thickness to Feet</strong> by dividing by 12 (or to meters by dividing by 100).',
  'concrete.guide.step4':
    '<strong>Multiply Length × Width × Thickness</strong> to find the cubic feet (or cubic meters).',
  'concrete.guide.step5': '<strong>Divide Cubic Feet by 27</strong> to convert into cubic yards.',
  'concrete.guide.step6':
    '<strong>Add a Waste Allowance</strong> of 10% to account for subgrade unevenness and form flexure.',
  'concrete.guide.formulaTitle': 'Concrete Volume Formula',
  'concrete.guide.formulaImperialLabel': 'Imperial Formula (Cubic Yards)',
  'concrete.guide.formulaImperial':
    'Volume (yd³) = [ Length (ft) × Width (ft) × (Thickness (in) ÷ 12) ] ÷ 27 × (1 + Waste %)',
  'concrete.guide.formulaMetricLabel': 'Metric Formula (Cubic Meters)',
  'concrete.guide.formulaMetric':
    'Volume (m³) = Length (m) × Width (m) × (Thickness (cm) ÷ 100) × (1 + Waste %)',
  'concrete.guide.exampleTitle': 'Worked Example',
  'concrete.guide.exampleIntro':
    'Suppose you are pouring a backyard patio measuring <strong>20 feet long by 10 feet wide with a standard 4-inch depth</strong>:',
  'concrete.guide.exampleStep1': '1. Convert thickness: 4 in ÷ 12 = 0.333 ft',
  'concrete.guide.exampleStep2': '2. Calculate net cubic feet: 20 ft × 10 ft × 0.333 ft = 66.67 ft³',
  'concrete.guide.exampleStep3': '3. Convert to cubic yards: 66.67 ft³ ÷ 27 = 2.47 yd³ net',
  'concrete.guide.exampleStep4': '4. Add 10% waste: 2.47 yd³ × 1.10 = 2.72 yd³ final order',
  'concrete.guide.exampleNote':
    'For bulk delivery, you would round this order up to 2.75 or 3.0 cubic yards. For bagged concrete, 73.33 ft³ ÷ 0.60 ft³ requires 123 eighty-pound bags.',
  'concrete.guide.exampleIntroMetric':
    'Suppose you are pouring a backyard patio measuring <strong>6 metres long by 3 metres wide with a standard 10 cm depth</strong>:',
  'concrete.guide.exampleStep1Metric': '1. Convert thickness: 10 cm ÷ 100 = 0.1 m',
  'concrete.guide.exampleStep2Metric': '2. Calculate base volume: 6 m × 3 m × 0.1 m = 1.8 m³',
  'concrete.guide.exampleStep3Metric': '3. Add 10% waste: 1.8 m³ × 1.1 = 1.98 m³',
  'concrete.guide.exampleStep4Metric':
    '4. Bagged equivalent: 1.98 m³ ≈ 69.92 ft³ ÷ 0.60 ft³ = 117 eighty-pound bags',
  'concrete.guide.exampleNoteMetric':
    'For bulk delivery the order rounds up to 2.0 m³. For bagged concrete you need 117 eighty-pound bags (≈ 36.3 kg) or 156 sixty-pound bags (≈ 27.2 kg).',
  'concrete.guide.extraTitle': 'How Much Extra Concrete Should I Order?',
  'concrete.guide.extraIntro':
    "Running short of concrete during a pour is a contractor's worst nightmare—it forces an emergency delivery and risks a weak, unsightly \"cold joint\" where new wet concrete cures against already-stiffened concrete. Standard trade guidelines recommend:",
  'concrete.guide.extraLi1': '<strong>Standard Slabs on Flat Ground:</strong> Order <strong>10% extra</strong>.',
  'concrete.guide.extraLi2':
    '<strong>Deep Footings or Irregular Excavations:</strong> Order <strong>12% to 15% extra</strong> due to soil sloughing and trench variations.',
  'concrete.guide.extraLi3': '<strong>Smooth Pre-formed Raised Decks:</strong> Order <strong>5% extra</strong>.',
  'concrete.guide.considerationsTitle': 'Important Considerations',
  'concrete.guide.surchargeTitle': 'Minimum Ready-Mix Surcharges',
  'concrete.guide.surchargeBody':
    'Most ready-mix concrete suppliers require a minimum order (typically 4 to 5 cubic yards). Orders below this threshold incur "short-load" delivery fees.',
  'concrete.guide.subgradeTitle': 'Subgrade Compaction',
  'concrete.guide.subgradeBody':
    'A 4-inch compacted gravel base (crushed stone #57 or road base) prevents subgrade settlement, frost heaving, and uncontrolled slab cracking.',

  'paint.guide.title': 'How to Calculate Paint for Interior Walls and Ceilings',
  'paint.guide.intro':
    'Estimating interior architectural coatings requires determining the net paintable drywall or plaster surface area. One standard U.S. gallon of interior latex or acrylic paint covers approximately 350 to 400 square feet on smooth primed drywall (or 8.5 to 10 square meters per liter). Unprimed fresh drywall, textured ceilings, or stucco absorb more coating, reducing spreading rate to approximately 250 to 300 sq ft/gallon.',
  'paint.guide.whyTwoCoatsTitle': 'Why Two Coats Are Standard Practice',
  'paint.guide.whyTwoCoatsBody':
    'Two coats provide uniform film thickness (mil build), conceal underlying patches or contrasting pigment, and produce true manufacturer sheen (eggshell, satin, semi-gloss). While some commercial paints are advertised as "one-coat coverage," professional painting contractors consistently specify two finish coats over primer for warranty compliance and scrub resistance.',
  'paint.guide.deductionTitle': 'Standard Opening Deduction Allowances',
  'paint.guide.deductionBody':
    'Architectural takeoffs deduct 21 sq ft (2.0 m²) for each standard interior door (3\'-0" × 7\'-0") and 15 sq ft (1.4 m²) for each standard double-hung or casement window (3\'-0" × 5\'-0"). For expansive picture windows or sliding patio doors, measure actual dimensions and deduct manually.',

  'brick.guide.intro':
    'This brick calculator estimates how many bricks you need for a wall from wall length, wall height, brick dimensions, mortar joint thickness, wythe count, and waste allowance. Wall dimensions and allowances are entered directly, while brick dimensions and joint thickness are loaded from the brick preset you choose. From those values it reports wall face area, a mortar allowance for planning, and an optional brick material cost, alongside an interactive 3D masonry wall visualization. Metric and imperial dimensions are supported throughout, and every result updates as you change an input.',
  'brick.guide.howManyTitle': 'How Many Bricks Do I Need for a Wall?',
  'brick.guide.howManyIntro':
    'A brick takeoff for a wall follows the same five steps whether you work them out by hand or use the calculator above:',
  'brick.guide.howManyStep1':
    '<strong class="text-slate-900 dark:text-white font-semibold">Calculate the wall face area</strong> by multiplying wall length by wall height.',
  'brick.guide.howManyStep2':
    '<strong class="text-slate-900 dark:text-white font-semibold">Determine the effective brick face area</strong> by adding mortar joint thickness to the brick length and brick height, then multiplying the two results.',
  'brick.guide.howManyStep3':
    '<strong class="text-slate-900 dark:text-white font-semibold">Divide the wall area by the effective brick face area</strong> to get the base brick quantity.',
  'brick.guide.howManyStep4':
    '<strong class="text-slate-900 dark:text-white font-semibold">Multiply for additional wythes</strong> — a double-wythe wall needs twice the bricks of a single-wythe wall with the same face area.',
  'brick.guide.howManyStep5':
    '<strong class="text-slate-900 dark:text-white font-semibold">Add a waste allowance</strong> for cuts, breakage, and handling to reach the number of bricks to order.',
  'brick.guide.methodologyTitle': 'How to Calculate Bricks for a Wall',
  'brick.guide.methodologyIntro':
    'The formulas below are the same ones this calculator runs. They produce a planning estimate from the dimensions you enter, using the wall face area, effective brick area, base bricks, waste bricks, and total bricks terminology shown in the calculation breakdown.',
  'brick.guide.step1Title': 'Step 1: Calculate Wall Area',
  'brick.guide.step1Formula': 'wall face area = wall length × wall height',
  'brick.guide.step1Example': 'example: 20 ft × 8 ft = 160 sq ft (metric: m × m = m²)',
  'brick.guide.step2Title': 'Step 2: Account for Brick Dimensions and Mortar Joints',
  'brick.guide.step2Formula1': 'effective brick length = brick length + mortar joint thickness',
  'brick.guide.step2Formula2': 'effective brick height = brick height + mortar joint thickness',
  'brick.guide.step2Formula3': 'effective brick area = effective brick length × effective brick height',
  'brick.guide.step2Formula4': 'bricks per unit area = 1 ÷ effective brick area',
  'brick.guide.step2Note':
    'A modular brick (7⅝ in × 2¼ in) laid with a ⅜ in joint covers an effective face of 8 in × 2⅝ in, which is about 6.86 bricks per square foot. In metric units the modular preset (194 mm × 57 mm) with a 10 mm joint covers 204 mm × 67 mm, or roughly 70 bricks per square metre.',
  'brick.guide.step3Title': 'Step 3: Calculate Base Brick Quantity',
  'brick.guide.step3Formula1': 'single-wythe bricks = wall face area × bricks per square foot (rounded)',
  'brick.guide.step3Formula2': 'base bricks = single-wythe bricks × number of wythes',
  'brick.guide.step4Title': 'Step 4: Add Waste Allowance',
  'brick.guide.step4Formula1': 'waste bricks = base bricks × waste percentage, rounded up',
  'brick.guide.step4Formula2': 'total bricks = base bricks + waste bricks',
  'brick.guide.exampleTitle': 'Brick Calculator Worked Example',
  'brick.guide.exampleIntro':
    'Illustrative example only — it shows how one set of inputs flows through the calculation above. Your own result depends on your dimensions, joint thickness, wythe count, and waste allowance, so treat it as a planning estimate rather than a fixed answer for every wall.',
  'brick.guide.exampleInputsLabel': 'Inputs',
  'brick.guide.exampleInputsMeta': 'Imperial · single wythe · 10% waste',
  'brick.guide.exampleInput1': 'Wall length: 20 ft · Wall height: 8 ft',
  'brick.guide.exampleInput2': 'Brick: standard modular · Mortar joint: ⅜ in',
  'brick.guide.exampleArea':
    'Wall area: <span class="text-slate-900 dark:text-white font-bold">20 × 8 = 160 sq ft</span>',
  'brick.guide.exampleFace':
    'Effective brick face: <span class="text-slate-900 dark:text-white font-bold">8 in × 2⅝ in</span>',
  'brick.guide.exampleRate':
    'Bricks per square foot: <span class="text-slate-900 dark:text-white font-bold">approximately 6.86</span>',
  'brick.guide.exampleBase':
    'Base brick quantity: <span class="text-slate-900 dark:text-white font-bold">approximately 1,097 bricks</span>',
  'brick.guide.exampleWaste':
    '10% waste: <span class="text-accent font-bold">approximately 110 bricks</span>',
  'brick.guide.exampleTotal':
    'Total: <span class="text-accent font-bold">approximately 1,207 bricks</span>',
  'brick.guide.exampleMortar':
    'Mortar (planning assumption): <span class="text-slate-900 dark:text-white font-bold">10 × 80 lb Type N bags</span>',
  'brick.guide.exampleNote':
    'Rounding the rate to 6.86 bricks per square foot first gives roughly 1,098 base bricks — a single brick difference from the unrounded rate this calculator uses.',
  'brick.guide.exampleInputsMetaMetric': 'Metric · single wythe · 10% waste',
  'brick.guide.exampleInput1Metric': 'Wall length: 8 m · Wall height: 2.5 m',
  'brick.guide.exampleInput2Metric': 'Brick: standard modular · Mortar joint: 10 mm',
  'brick.guide.exampleAreaMetric':
    'Wall area: <span class="text-slate-900 dark:text-white font-bold">8 × 2.5 = 20 m²</span>',
  'brick.guide.exampleFaceMetric':
    'Effective brick face: <span class="text-slate-900 dark:text-white font-bold">204 mm × 67 mm</span>',
  'brick.guide.exampleRateMetric':
    'Bricks per square metre: <span class="text-slate-900 dark:text-white font-bold">approximately 73.16</span>',
  'brick.guide.exampleBaseMetric':
    'Base brick quantity: <span class="text-slate-900 dark:text-white font-bold">approximately 1,463 bricks</span>',
  'brick.guide.exampleWasteMetric':
    '10% waste: <span class="text-accent font-bold">approximately 147 bricks</span>',
  'brick.guide.exampleTotalMetric':
    'Total: <span class="text-accent font-bold">approximately 1,610 bricks</span>',
  'brick.guide.exampleMortarMetric':
    'Mortar (planning assumption): <span class="text-slate-900 dark:text-white font-bold">13 × 80 lb Type N bags</span>',
  'brick.guide.exampleNoteMetric':
    'Rounding the rate to 73.16 bricks per square metre does not change this result: the unrounded effective area gives the same 1,463 base bricks.',
  'brick.guide.mortarTitle': 'How Much Mortar Do I Need?',
  'brick.guide.mortarIntro':
    'The calculator converts your total brick count into 80 lb bags of pre-mixed Type N mortar using a planning assumption of approximately <strong class="text-slate-900 dark:text-white font-semibold">130 modular bricks per bag</strong>, and shows the approximate dry mix volume alongside the bag count. This is a planning assumption used by this tool, not a universal construction standard.',
  'brick.guide.mortarCaveat':
    'Actual mortar requirements vary with brick dimensions, joint thickness, wall construction, workmanship, and product yield. The mortar quantity displayed here is an estimate for planning purposes, so confirm coverage on the product you intend to buy and keep a margin on hand for site conditions.',
  'brick.guide.wytheTitle': 'Single Wythe vs. Double Wythe',
  'brick.guide.wytheP1':
    'A <strong class="text-slate-900 dark:text-white font-semibold">single wythe</strong> is one layer (also called a leaf or skin) of brick — the thickness of a single course laid face to face. A <strong class="text-slate-900 dark:text-white font-semibold">double wythe</strong> is two layers of brick placed together, so two leaves are built for every square foot of wall face.',
  'brick.guide.wytheP2':
    'The calculator multiplies the base brick quantity by the selected wythe count, so choosing two wythes roughly doubles the bricks and the mortar estimate for the same wall area. Select the option that matches the wall you are planning; the tool reports material quantities only and does not evaluate whether a particular wall is structurally adequate or code-compliant.',
  'brick.guide.sizesTitle': 'Brick Sizes and Mortar Joints',
  'brick.guide.sizesP1':
    'The calculator offers three brick presets — <strong class="text-slate-900 dark:text-white font-semibold">Modular</strong>, <strong class="text-slate-900 dark:text-white font-semibold">Queen</strong>, and <strong class="text-slate-900 dark:text-white font-semibold">King</strong>. Each preset loads a matching brick length and brick height plus a default mortar joint thickness, in metric (mm) or imperial (in) units depending on the unit control, so switching presets changes the effective brick face and the resulting brick count.',
  'brick.guide.sizesP2':
    'Mortar joint thickness is part of the effective brick face, so it directly affects the estimated brick quantity. A thicker joint increases the area each brick covers and lowers the count per unit of wall; a thinner joint does the opposite. The joint thickness in use is shown beneath the 3D wall and in the calculation breakdown, together with the bricks per unit area it produces.',
  'brick.guide.bondTitle': 'Brick Bond Considerations',
  'brick.guide.bondP1':
    'The pattern bricks are laid in is called the bond. Common examples include <strong class="text-slate-900 dark:text-white font-semibold">stretcher bond</strong> (every course runs with stretchers and half-bond offsets), <strong class="text-slate-900 dark:text-white font-semibold">English bond</strong> (alternating courses of stretchers and headers), and <strong class="text-slate-900 dark:text-white font-semibold">Flemish bond</strong> (stretchers and headers alternating within each course).',
  'brick.guide.bondP2':
    'Bond and layout can affect cuts, detailing, and material usage at corners, openings, and coursing changes. This calculator estimates quantity primarily from wall dimensions, brick dimensions, mortar joint thickness, and wythe count, plus the waste allowance you select — it does not model a specific bond pattern, and no bond selector has been added to the tool.',

  // ── Metric-first wording ──────────────────────────────────────────────
  // Selected only when `isMetric && locale !== 'en'`, so English pages keep
  // their existing output byte for byte.
  // TODO(needs native review): every key in this block needs a native speaker.
  'concrete.headerBodyMetric':
    'Compute cubic meters, liters, pre-mix bags, and supplier orders with real-time 3D dimensional verification and transparent mathematical formulas.',
  'concrete.trucksMetric': '~{count} Trucks (~6.9 m³ drum)',
  'concrete.baseNetMetric': '≈ {v} m³ net',
  'concrete.bags80Metric': 'Bags (80 lb ≈ 36.3 kg)',
  'concrete.orBags60Metric': 'or {count} Bags (60 lb ≈ 27.2 kg)',
  'concrete.copy.bagsMetric':
    'Bagged Concrete Mix: {b80} × 80 lb bags (≈ 36.3 kg) or {b60} × 60 lb bags (≈ 27.2 kg)',
  'concrete.copy.trucksMetric':
    'Ready-Mix Truck Deliveries: ~{count} truck loads (~6.9 m³ drum capacity)',
  'concrete.yieldFactorsValue': '80lb = 0.60 ft³ · 60lb = 0.45 ft³',
  'concrete.yieldFactorsValueMetric':
    '80lb ≈ 36.3 kg = 0.017 m³ · 60lb ≈ 27.2 kg = 0.013 m³',
  'paint.headerBodyMetric':
    'Calculate paint in liters, commercial 19-liter pails, and coverage requirements with opening deductions and real-time 3D cutaway room visualization.',
  'paint.pailsOf5Metric': '{count} × 19 L',
  'paint.oneGalCansMetric': 'Paint Cans (3.78 L)',
  'paint.extraCansMetric': '+ {count} L extra',
  'paint.cansTotalMetric': '{count} L total',
  'paint.copy.packagingMetric': 'Packaging Breakdown: {p} × 19 L Pails + {e} L',
  'paint.preventsOverbuyMetric': 'Prevents over-buying paint',
  'brick.bagsLabelMetric': '80 lb pre-mix bags (≈ 36.3 kg)',
  'brick.dryMixMetric': '~{v} m³ dry mix',
  'brick.typeNBagsMetric': '80 lb Type N bags (≈ 36.3 kg).',
  'brick.copy.mortarMetric':
    'Type N Mortar (80 lb bags ≈ 36.3 kg): {bags} bags (~{m3} m³)',
} as const;

export type TranslationKey = keyof typeof en;

/** A locale dictionary may supply any subset of the English keys. */
export type LocaleDictionary = Partial<Record<TranslationKey, string>>;

export const dictionaries: Record<LocaleCode, LocaleDictionary> = {
  en,
  es: {
    'common.language': 'Idioma',
    'common.changeLanguage': 'Cambiar idioma',
    'common.home': 'Inicio',
    'common.calculators': 'Calculadoras',
    'common.breadcrumb': 'Ruta de navegación',
    'common.copyEstimate': 'Copiar cálculo',
    'common.shareProject': 'Compartir proyecto',
    'common.printSheet': 'Imprimir hoja',
    'common.relatedCalculators': 'Calculadoras relacionadas',
    'common.relatedConstructionCalculators': 'Calculadoras de construcción relacionadas',
    'common.returnHome': 'Volver al inicio',
    'common.units': 'Unidades:',
    'common.copied': 'Cálculo copiado al portapapeles',
    'common.shared': 'URL compartible del proyecto copiada al portapapeles',
    'common.copyGenerated': 'Generado el {date} con MixTally Construction Technology',

    'volumeUnit.m3': 'm³',
    'volumeUnit.yd3': 'yd³',
    // TODO(needs native review)
    'scene.interactiveModel': 'Modelo 3D interactivo',
    'scene.resetView': 'Restablecer vista',
    'scene.resetCamera': 'Restablecer vista de cámara',
    'scene.orbitHint': 'Órbita: clic izquierdo / arrastre con el dedo',
    'scene.zoomHint': 'Zoom: desplazar / pellizcar',

    'nav.overview': 'Resumen',
    'nav.calculators': 'Calculadoras',
    'nav.guides': 'Guías',
    'nav.blog': 'Blog',
    'nav.about': 'Acerca de',
    'nav.directoryAllTools': 'Directorio (todas las herramientas)',
    'nav.concreteSlab': 'Losas de concreto',
    'nav.brickMortar': 'Ladrillo y mortero',
    'nav.architecturalPaint': 'Pintura arquitectónica',
    'nav.allCalculatorsDirectory': 'Directorio de todas las calculadoras',
    'nav.concreteSlabCalculator': 'Calculadora de concreto para losa',
    'nav.brickMortarCalculator': 'Calculadora de ladrillo y mortero',
    'nav.paintCalculator': 'Calculadora de pintura por m²',
    'nav.fieldGuides': 'Guías de campo',
    'nav.aboutMixTally': 'Acerca de MixTally',
    'nav.contactSupport': 'Soporte y contacto',
    'nav.constructionDisclaimer': 'Aviso de responsabilidad',

    'header.homepageLabel': 'Página principal de MixTally',
    'header.mainNavigation': 'Navegación principal',
    'header.unitSystemSelector': 'Selector de sistema de unidades',
    'header.imperial': 'Imperial (ft/in)',
    'header.metric': 'Métrico (m/mm)',
    'header.switchToLightMode': 'Cambiar al modo claro',
    'header.switchToDarkMode': 'Cambiar al modo oscuro',
    'header.toggleMobileMenu': 'Abrir o cerrar el menú móvil',

    'notFound.eyebrow': 'Error 404 · Dimensión fuera de los límites',
    'notFound.title': 'Especificación solicitada no encontrada',
    'notFound.body':
      'La página de la calculadora o el recurso solicitado no existe o se ha reubicado dentro del directorio del proyecto.',
    'notFound.returnOverview': 'Volver al resumen',
    'notFound.browseDirectory': 'Explorar el directorio de calculadoras',

    'error.eyebrow': 'Excepción de ejecución capturada',
    'error.title': 'Motor de cálculo detenido',
    'error.body':
      'Se produjo un error inesperado durante el recálculo de estados o la inicialización de la geometría 3D. Su navegador ha capturado la excepción de forma segura.',
    'error.retry': 'Reintentar el cálculo',
    'error.returnHome': 'Volver al inicio',

    'diagram.title': 'Diagrama de flujo técnico',
    'diagram.concreteTakeoff': 'Cálculo de losa de concreto',
    'diagram.brickTakeoff': 'Cálculo de cantería',
    'diagram.paintTakeoff': 'Cálculo de pintura y recubrimiento',
    'diagram.dimensions': 'Dimensiones',
    'diagram.lwDepth': 'L × A × Prof.',
    'diagram.baseVolume': 'Volumen base',
    'diagram.netVolume': 'Neto ft³ / m³',
    'diagram.orderTotal': 'Total del pedido',
    'diagram.orderValue': '+ Merma % → yd³ / Camiones',
    'diagram.netVolumeMetric': 'Neto m³',
    'diagram.orderValueMetric': '+ Merma % → m³',
    'diagram.wallArea': 'Área de pared',
    'diagram.wallAreaValue': 'Largo × Alto',
    'diagram.brickCount': 'Cantidad de ladrillos',
    'diagram.brickCountValue': 'Aparejo frontal + merma',
    'diagram.mortarYield': 'Rendimiento de mortero',
    'diagram.mortarYieldValue': 'Juntas de lecho/cabeza → sacos',
    'diagram.surfaceArea': 'Área de superficie',
    'diagram.surfaceAreaValue': 'Perímetro × Alto',
    'diagram.netCoverage': 'Cobertura neta',
    'diagram.netCoverageValue': 'Menos aberturas',
    'diagram.paintQuantity': 'Cantidad de pintura',
    'diagram.paintQuantityValue': 'Capas ÷ rendimiento',

    'footer.tagline':
      'Estimadores de materiales de construcción y calculadoras espaciales interactivas en 3D. Desgloses matemáticos transparentes para la planificación de obra y la compra de materiales.',
    'footer.badge': 'Plataforma de estimación para planificación y compras',
    'footer.headingCalculators': 'Calculadoras',
    'footer.allCalculators': 'Todas las calculadoras',
    'footer.headingResources': 'Recursos',
    'footer.headingLegal': 'Legal y políticas',
    'footer.disclaimer': 'Aviso de responsabilidad',
    'footer.privacyPolicy': 'Política de privacidad',
    'footer.termsOfUse': 'Términos de uso',
    'footer.cookiePolicy': 'Política de cookies',
    'footer.advertisingDisclosure': 'Divulgación publicitaria',
    'footer.noticeLead': 'Aviso de planificación de obra:',
    'footer.noticeBody':
      'Los cálculos que ofrece MixTally son estimaciones matemáticas de cantidades y materiales destinadas a la planificación volumétrica, la proyección de compras y la coordinación de mediciones. No constituyen ingeniería estructural colegiada, cálculos de cargas, análisis geotécnico de cimentaciones ni especificaciones arquitectónicas certificadas. Verifique las medidas de campo con inspecciones in situ y consulte a un ingeniero civil o estructural colegiado para decisiones críticas de seguridad y elementos resistentes.',
    'footer.readFullDisclaimer': 'Leer el aviso completo',
    'footer.copyright': '© {year} MixTally. Todos los derechos reservados.',
    'footer.bottomFormula': 'Mediciones de materiales basadas en fórmulas',
    'footer.bottomGeometry': 'Geometría procesada en el navegador',
    'footer.bottomTelemetry': 'Sin telemetría',

    'consent.dialogLabel': 'Preferencias de consentimiento de cookies y privacidad',
    'consent.title': 'Preferencias de privacidad y almacenamiento',
    'consent.dismissLabel': 'Cerrar el aviso solo con cookies esenciales',
    'consent.body':
      'MixTally utiliza el almacenamiento local esencial del navegador para conservar las dimensiones de las calculadoras, los interruptores de unidades (Imperial/Métrico) y el modo oscuro. También podemos usar analíticas centradas en la privacidad y socios publicitarios para mantener nuestras herramientas de ingeniería gratuitas.',
    'consent.essentialTitle': 'Almacenamiento esencial',
    'consent.essentialBody':
      'Preferencias de unidades, tema y memoria de las calculadoras (siempre activo).',
    'consent.analyticsTitle': 'Analítica anónima',
    'consent.analyticsBody':
      'Métricas agregadas de uso del sitio para mejorar la precisión de las calculadoras.',
    'consent.adsTitle': 'Personalización de anuncios',
    'consent.adsBody': 'Permite publicidad contextual y personalizada de socios.',
    'consent.saveChoices': 'Guardar preferencias',
    'consent.privacyPolicy': 'Política de privacidad',
    'consent.cookiePolicy': 'Política de cookies',
    'consent.preferences': 'Preferencias',
    'consent.essentialOnly': 'Solo esenciales',
    'consent.acceptAll': 'Aceptar todo',

    'home.categoriesEyebrow1': 'Ecosistema arquitectónico',
    'home.categoriesEyebrow2': 'Categorías de oficio',
    'home.categoriesTitle': 'Herramientas para la forma en que construyes.',
    'home.categoriesBody':
      'Áreas de cálculo de precisión creadas específicamente para concreto estructural, aparejo de cantería y recubrimientos arquitectónicos.',
    'home.activeWorkspace': 'Área activa',
    'home.concreteBadge': 'Concreto estructural',
    'home.concreteTitle': 'Losas y volumen de concreto',
    'home.concreteBody':
      'Calcule yardas cúbicas, cargas de revolvedora y sacos de mezcla prefabricada de 80 lb/60 lb, con margen de base de piedra triturada y cálculo de juntas de dilatación.',
    'home.openConcrete': 'Abrir área de concreto',
    'home.masonryBadge': 'Cantería y muros',
    'home.masonryTitle': 'Estimación de ladrillo y mortero',
    'home.masonryBody':
      'Calcule la cantidad de ladrillos aparentes y de sacos de mortero tipo N con aparejo corrido en vivo en formatos Modular, Queen y King.',
    'home.openBrick': 'Abrir área de ladrillos',
    'home.paintBadge': 'Superficies y recubrimientos',
    'home.paintTitle': 'Estimación de pintura arquitectónica',
    'home.paintBody':
      'Calcule galones y cubetas comerciales de 5 gal con deducción de puertas y ventanas, cobertura multicapa y vista 3D en corte del ambiente.',
    'home.openPaint': 'Abrir área de pintura',
    'home.concreteAlt':
      'Cuadrilla vertiendo concreto sobre una malla de refuerzo para formar una losa estructural',
    'home.masonryAlt': 'Muro de ladrillo rojo en aparejo corrido con juntas de mortero',
    'home.paintAlt': 'Pared interior recién pintada junto a latas de pintura y un rodillo',
    'home.productionEyebrow1': 'Suite de producción',
    'home.productionEyebrow2': 'Calculadoras activas',
    'home.productionTitle': 'Calculadoras de construcción 3D en producción',
    'home.productionBody':
      'Modelos espaciales 3D interactivos combinados con fórmulas matemáticas rigurosas y cálculos listos para copiar o imprimir al instante.',
    'home.liveWorkspace': 'Área en vivo',
    'home.launchCalculator': 'Abrir calculadora',
    'home.workflowEyebrow1': 'Flujo de ingeniería',
    'home.workflowEyebrow2': 'Pipeline de cálculo transparente',
    'home.workflowTitle': 'Mira el cálculo, no solo el número.',
    'home.workflowBody':
      'MixTally conecta las dimensiones físicas de la obra directamente a la geometría paramétrica 3D y a fórmulas matemáticas verificadas para ofrecer estimaciones de planificación claras.',
    'home.step1Label': '01. DIMENSIONES',
    'home.step1Title': 'Mediciones de campo',
    'home.step1Body':
      'Introduzca medidas reales en unidades imperiales o métricas. Se aceptan valores decimales arbitrarios con validación instantánea de límites.',
    'home.step2Label': '02. MODELO ESPACIAL 3D',
    'home.step2Title': 'Visualización paramétrica',
    'home.step2Body':
      'Las coordenadas de la malla se escalan dinámicamente en los ejes X, Y y Z. Las acotaciones verifican visualmente las proporciones.',
    'home.step3Label': '03. MOTOR DE FÓRMULAS',
    'home.step3Title': 'Matemática de volumen y merma',
    'home.step3Body':
      'Ecuaciones geométricas estándar combinadas con márgenes de oficio configurables para desniveles del terreno y merma de corte.',
    'home.step4Label': '04. CÁLCULO DEL PEDIDO',
    'home.step4Title': 'Unidades de compra',
    'home.step4Body':
      'Los volúmenes se traducen de inmediato en unidades comerciales reales: cargas de revolvedora, sacos de mezcla o cubetas comerciales.',
    'home.faqEyebrow': 'Base de conocimiento de campo',
    'home.faqTitle': 'Principios prácticos de cálculo de obra',
    'home.faqBody':
      'Preguntas frecuentes sobre el desnivel del terreno, factores de merma, márgenes de mortero y deducción de aberturas.',
    'home.faq1Question': '¿Por qué hay que añadir un margen de pedido a las losas de concreto?',
    'home.faq1Answer':
      'Los terrenos excavados rara vez quedan perfectamente nivelados. Pequeños desniveles de apenas 1/2 pulgada en un patio de 20×20 ft aumentan el consumo de concreto en casi 0,6 yardas cúbicas. La cimbra de madera también se deforma ligeramente hacia afuera bajo la presión hidrostática del concreto fresco. Añadir un margen de pedido del 5% al 10% evita las uniones en frío provocadas por emergencias de vertido insuficiente.',
    'home.faq2Question': '¿Cuántos ladrillos modulares se necesitan por pie cuadrado de pared?',
    'home.faq2Answer':
      'Los ladrillos aparentes modulares estándar (7-5/8" × 2-1/4" × 3-5/8") con lecho y junta de cabeza estándar de 3/8" producen un aparejo efectivo de 8" × 2-2/3". Esto equivale matemáticamente a aproximadamente 6,75 a 7,0 ladrillos por pie cuadrado de pared de hilada simple.',
    'home.faq3Question': '¿Cuándo se deben deducir las aberturas en la estimación de pintura?',
    'home.faq3Answer':
      'Las puertas interiores estándar suelen medir ~21 ft² (2,0 m²) y las ventanas residenciales estándar ocupan ~15 ft² (1,4 m²). Deducir las aberturas importantes evita compras excesivas de pintura en proyectos de varias habitaciones.',
    'home.faq4Question':
      '¿Cómo se comparan el rendimiento de los sacos con los camiones de concreto premezclado entregados?',
    'home.faq4Answer':
      'Una yarda cúbica contiene 27 pies cúbicos. Un saco estándar de mezcla de concreto de 80 lb rinde aproximadamente 0,60 pies cúbicos, lo que significa que se requieren 45 sacos de concreto de 80 lb (o 60 sacos de 60 lb) para fabricar una yarda cúbica. Para vertidos superiores a 2 yardas cúbicas, los camiones de concreto premezclado entregado suelen ser más económicos.',

    'directory.eyebrow': 'Directorio de calculadoras de producción',
    'directory.title': 'Calculadoras de construcción',
    'directory.body':
      'Explore estimadores interactivos de materiales en 3D y herramientas de cálculo organizadas por disciplina.',
    'directory.allCalculators': 'Todas las calculadoras ({count})',
    'directory.searchPlaceholder': 'Buscar por material u oficio...',
    'directory.productionReady': 'Listo para producción',
    'directory.launchWorkspace': 'Abrir área',

    'category.concrete-masonry.label': 'Concreto y cantería',
    'category.concrete-masonry.description':
      'Losas vertidas, cimentaciones estructurales, pilares Sonotube y cálculo de ladrillo aparente modular.',
    'category.surfaces-finishes.label': 'Superficies y acabados',
    'category.surfaces-finishes.description':
      'Recubrimientos de pintura arquitectónica, áreas de habitación, placas de yeso, azulejos y pisos de tablones.',
    'category.landscaping-aggregates.label': 'Paisajismo y áridos',
    'category.landscaping-aggregates.description':
      'Bases de gravilla compactadas, tonelaje de piedra triturada, mantillo y volúmenes de tierra cribada.',
    'category.cost-estimation.label': 'Costos y estimación de proyectos',
    'category.cost-estimation.description':
      'Precios de materiales desglosados, comparación de cotizaciones de proveedores y presupuestos de cálculo de obra.',

    'tool.concrete-slab-calculator.name': 'Calculadora de losa de concreto',
    'tool.concrete-slab-calculator.shortName': 'Losa de concreto',
    'tool.concrete-slab-calculator.categoryLabel': 'Concreto y cantería',
    'tool.concrete-slab-calculator.description':
      'Calcule el volumen de concreto, las cantidades de material y los márgenes de planificación con un inspector interactivo de losa paramétrica 3D.',
    'tool.concrete-slab-calculator.tagline':
      'Cálculo volumétrico con visualización dimensional 3D interactiva.',
    'tool.concrete-slab-calculator.imageAlt':
      'Malla de acero de refuerzo y cimbra de madera preparadas para el vertido de una losa de concreto',
    'tool.brick-mortar-calculator.name': 'Calculadora de ladrillo y mortero',
    'tool.brick-mortar-calculator.shortName': 'Cantería de ladrillo',
    'tool.brick-mortar-calculator.categoryLabel': 'Concreto y cantería',
    'tool.brick-mortar-calculator.description':
      'Calcule ladrillos aparentes modulares, el área frontal de la pared en pies cuadrados, los márgenes de mortero de lecho y los sacos de mortero tipo N con aparejo 3D dinámico.',
    'tool.brick-mortar-calculator.tagline':
      'Aparejo de cantería paramétrico 3D y cálculo de mortero.',
    'tool.brick-mortar-calculator.imageAlt':
      'Primer plano de un muro de ladrillo rojo con las juntas de mortero entre piezas',
    'tool.paint-calculator.name': 'Calculadora de pintura arquitectónica',
    'tool.paint-calculator.shortName': 'Pintura y recubrimientos',
    'tool.paint-calculator.categoryLabel': 'Superficies y acabados',
    'tool.paint-calculator.description':
      'Calcule galones de pintura y cubetas comerciales de 5 galones con deducción de puertas y ventanas, cobertura multicapa y vista 3D en corte.',
    'tool.paint-calculator.tagline':
      'Cálculo de superficie neta de pared con deducción de aberturas arquitectónicas.',
    'tool.paint-calculator.imageAlt': 'Pinceles y un rodillo apoyados en una bandeja de pintura',

    'viz.3d-slab': 'losa 3d',
    'viz.3d-wall': 'muro 3d',
    'viz.3d-room': 'habitación 3d',
    'viz.3d-footing': 'cimiento 3d',
    'viz.3d-column': 'columna 3d',
    'viz.none': 'ninguna',

    'hero.badge': 'Motor de estimación paramétrica',
    'hero.titleLine1': 'Cálculos de construcción,',
    'hero.titleAccent': 'hechos visibles.',
    'hero.body':
      'Calcule cantidades de materiales, explore las dimensiones en 3D y comprenda los supuestos detrás de cada estimación.',
    'hero.previewTitle': 'Vista previa 3D de losa en vivo',
    'hero.previewHint': 'Ajuste las dimensiones',
    'hero.length': 'Largo',
    'hero.width': 'Ancho',
    'hero.thickness': 'Espesor',
    'hero.estimatedTakeoff': 'Cálculo estimado:',
    'hero.bags': '({count} sacos)',
    'hero.exploreCalculators': 'Explorar calculadoras',
    'hero.browseGuides': 'Ver guías',
    'hero.viewport': 'Visor 3D paramétrico',
    'hero.meshSync': 'Sincronización de malla activa',

    'guides.eyebrow': 'Referencia y guías de construcción',
    'guides.title': 'Guías de campo y principios de cálculo de materiales',
    'guides.body':
      'Guías técnicas detalladas que explican las fórmulas de cálculo volumétrico, los factores de merma nominales, la geometría del aparejo y las prácticas comerciales de pedido.',
    'guides.launchCalculator': 'Abrir calculadora',
    'guides.concreteBadge': 'Guía de concreto 01',
    'guides.concreteTitle':
      'Cómo calcular el volumen de una losa de concreto y los pedidos de concreto premezclado',
    'guides.concreteIntro':
      'El concreto vertido se mide y se compra en <strong>yardas cúbicas</strong> (en el sistema estadounidense) o en <strong>metros cúbicos</strong> (en países de sistema métrico). Como en obra las dimensiones suelen registrarse como largo y ancho en pies, pero el espesor de la losa en pulgadas, la conversión correcta de unidades es esencial:',
    'guides.concreteSubhead': 'Por qué el desnivel del terreno exige un margen de pedido',
    'guides.concreteBody':
      'La excavación del terreno rara vez queda perfectamente plana. El terreno se hunde, las formas se abomban hacia afuera por el gran peso hidrostático del cemento fresco y las tuberías de bombeo retienen lechada residual. Pedir el margen de seguridad habitual del 5% al 10% evita las uniones en frío, que se producen cuando el concreto fresco no puede colocarse antes de que el lote anterior inicie su fraguado inicial.',
    'guides.concreteCaption':
      'Terreno preparado con base de piedra triturada antes del vertido de la losa',
    'guides.concreteAlt':
      'Dos trabajadores con chalecos de alta visibilidad señalando planos de construcción sobre una mesa',
    'guides.concreteCaptionAlt':
      'Base de piedra triturada extendida a lo largo de una zanja de cimentación entibada',
    'guides.masonryBadge': 'Guía de cantería 02',
    'guides.masonryTitle':
      'Cálculos de muro de ladrillo: geometría del aparejo y márgenes de mortero',
    'guides.masonryIntro':
      'Estimar ladrillos aparentes modulares requiere tener en cuenta el espesor de la junta de mortero (nominalmente 3/8 de pulgada o 10 mm). Los ladrillos modulares estándar de EE. UU. miden 7-5/8" × 2-1/4" × 3-5/8". Al añadir las juntas de lecho y de cabeza, la huella nominal efectiva pasa a ser 8" × 2-2/3".',
    'guides.masonryBody1':
      'De aquí sale el clásico factor de estimación de cantería de aproximadamente <strong>6,75 a 7,0 ladrillos modulares por pie cuadrado</strong> de superficie de pared de hilada simple. El cemento albañil tipo N es habitual en revestimientos exteriores por su equilibrio entre resistencia a la flexión y trabajabilidad.',
    'guides.masonryAlt': 'Ladrillos colocados en aparejo corrido con juntas de mortero visibles',
    'guides.paintBadge': 'Guía de recubrimientos 03',
    'guides.paintTitle': 'Rendimientos de pintura arquitectónica y cálculos multicapa',
    'guides.paintIntro':
      'Las pinturas látex interiores de calidad suelen rendir entre 350 y 400 pies cuadrados por galón sobre placas de yeso imprimadas. Deducir las aberturas de ventanas y puertas garantiza una compra precisa:',
    'guides.paintBullet1':
      'Las puertas interiores estándar deducen aproximadamente 21 ft² (2,0 m²).',
    'guides.paintBullet2':
      'Las ventanas residenciales estándar deducen aproximadamente 15 ft² (1,4 m²).',
    'guides.paintBullet3':
      'Las superficies sin imprimar o texturizadas consumen entre un 20% y un 30% más de pintura en la primera capa.',
    'guides.paintAlt':
      'Pintor aplicando con rodillo una capa de pintura azul en una pared interior',
    'guides.concreteExample':
      'Ejemplo resuelto: una losa de patio de 20 × 10 pies y 4 pulgadas de espesor. Convierte el espesor a pies (4 ÷ 12 = 0,333 ft), multiplica 20 × 10 × 0,333 = 66,67 ft³ y divide entre 27 para obtener 2,47 yardas cúbicas. Suma 10% por terreno irregular y desperdicio para llegar a 2,72 yardas cúbicas, redondea y pide 2,75 o 3 yardas cúbicas. A 0,60 ft³ por saco de 80 lb, 1 yarda cúbica necesita unos 45 sacos si mezclas a mano.',
    'guides.concreteTip':
      'Antes de que llegue el camión, confirma la resistencia en PSI (3,000–3,500 para patios, 4,000 para cocheras), el horario de entrega y el alcance del canal. Ten listos ayudantes, fratás alargado, regla y agua para curar. Nunca agregues agua al camión para estirar el colado: baja la resistencia y provoca grietas.',
    'guides.masonryExample':
      'Ejemplo resuelto: un muro de ladrillo de una hoja de 10 × 8 pies. El área bruta es 80 pies cuadrados. Resta una ventana de 3 × 4 pies (12 pies cuadrados) para obtener 68 pies cuadrados netos. Multiplica por 6,75 a 7,0 ladrillos modulares por pie cuadrado para 459 a 476 ladrillos, y suma 5% por cortes y roturas para pedir unos 480 a 500 ladrillos. Calcula cerca de un saco de mortero de 70 lb por cada 35 ladrillos y revisa el rendimiento indicado en el saco.',
    'guides.masonryTip':
      'La geometría del aparejo importa más que solo contar ladrillos. Mide el vano, coloca una hilada seca para revisar el ancho de la junta y mantén las juntas de lecho en 3/8 de pulgada uniforme. Usa ladrillos del mismo lote para conservar color y tamaño. En muros altos, confirma el refuerzo y el relleno con el código local antes de pedir material.',
    'guides.paintExample':
      'Ejemplo resuelto: un dormitorio de 12 × 12 pies con techo de 8 pies. El perímetro es 4 × 12 = 48 pies, así que el área de pared es 48 × 8 = 384 pies cuadrados. Resta una puerta de 21 pies cuadrados y una ventana de 15 para obtener 348 pies cuadrados. Dos capas a 375 pies cuadrados por galón necesitan (348 × 2) ÷ 375 = 1,86 galones, así que compra 2 galones de pintura final. Suma unos 1 galón de imprimador en tablaroca nueva y un cuarto de galón de esmalte semi-brillante para puerta y molduras.',
    'guides.paintTip':
      'Compra toda la pintura de un mismo color del mismo lote. La pintura se mezcla por lotes y las diferencias leves de tono se notan en muros grandes. Guarda 10% extra para retoques y anota el código de tintado en la tapa. Para colores oscuros o vivos, usa imprimador pigmentado y espera una tercera capa.',
    'guides.faqTitle': 'Preguntas frecuentes sobre cálculos de materiales',
    'guides.faq1Question': '¿Cuántos sacos de concreto necesito para 1 yarda cúbica?',
    'guides.faq1Answer':
      'Una yarda cúbica necesita 45 sacos de 80 lb de concreto u 60 sacos de 60 lb. Cada saco de 80 lb rinde unos 0,60 ft³ y cada saco de 60 lb unos 0,45 ft³.',
    'guides.faq2Question': '¿Cuánto concreto necesito para una losa de 10×10 pies?',
    'guides.faq2Answer':
      'Una losa de 10×10 pies a 4 pulgadas necesita 1,23 yardas cúbicas antes de desperdicio, o 1,36 yardas con 10% de margen (unos 62 sacos de 80 lb). A 6 pulgadas necesita 1,85 yardas, o 2,04 yardas con desperdicio.',
    'guides.faq3Question': '¿Cuántos ladrillos necesito para 100 pies cuadrados?',
    'guides.faq3Answer':
      'Para un muro de una hoja con juntas de mortero de 3/8 de pulgada, calcula de 675 a 700 ladrillos modulares por cada 100 pies cuadrados. Suma 5% por cortes y roturas para pedir unos 710 a 740 ladrillos.',
    'guides.faq4Question': '¿Cuántos bloques de 8×8×16 caben en un pie cuadrado?',
    'guides.faq4Answer':
      'Un bloque estándar de 8×8×16 con junta de mortero de 3/8 de pulgada cubre 128 pulgadas cuadradas, así que hay 1,125 bloques por pie cuadrado. Un muro de 100 pies cuadrados necesita 113 bloques antes de desperdicio, o unos 119 con 5% extra.',
    'guides.faq5Question': '¿Cuánta pintura necesito para un dormitorio?',
    'guides.faq5Answer':
      'Un dormitorio estándar de 12×12 pies con techo de 8 pies tiene unos 330 a 350 pies cuadrados netos de pared después de puertas y ventanas. Dos capas necesitan unos 2 galones de pintura, más 1 a 1,5 galones de imprimador en tablaroca nueva.',
    'guides.faq6Question': '¿Cuánto cubre un cuarto de galón de pintura?',
    'guides.faq6Answer':
      'Un cuarto de galón (32 oz) cubre de 85 a 100 pies cuadrados en una capa, o de 42 a 50 pies cuadrados en dos capas sobre superficies lisas. Alcanza para una puerta con su marco o una moldura pequeña.',
    'guides.faq7Question': '¿Cuánto cubre 1 galón de pintura?',
    'guides.faq7Answer':
      'Un galón cubre de 350 a 400 pies cuadrados en una capa sobre tablaroca lisa ya pintada, o de 175 a 200 pies cuadrados en dos capas. El estuco rugoso, el ladrillo y la madera sin pintar bajan el rendimiento a 200–275 pies cuadrados por galón.',

    'about.eyebrow': 'Acerca de la plataforma',
    'about.title': 'Acerca de MixTally',
    'about.body':
      'MixTally es una plataforma abierta de tecnología de la construcción que ofrece estimación de cantidades de materiales basada en fórmulas, combinada con visualización espacial 3D interactiva en tiempo real.',
    'about.imageAlt': 'Trabajador de obra tomando notas en una tabla sobre planos de construcción',
    'about.problemTitle': 'El problema que resolvemos',
    'about.problemBody1':
      'Los calculadores tradicionales de materiales de construcción presentan formularios numéricos planos. Al introducir dimensiones con varias unidades —por ejemplo, una losa de concreto medida en pies para largo y ancho, pero en pulgadas para el espesor— los errores de transcripción son frecuentes. Un punto decimal mal colocado o una unidad confundida producen una respuesta con un error de factor 12.',
    'about.problemBody2':
      'En la construcción física, los errores de pedido provocan interrupciones inmediatas del proyecto: pedir de menos concreto conlleva cargos de entrega fraccionada de emergencia o uniones en frío débiles, mientras que pedir de más resulta en presupuesto desperdiciado y una disposición difícil de la lechada.',
    'about.why3dTitle': 'Por qué importa la modelación espacial 3D interactiva',
    'about.why3dBody':
      'Al acoplar los campos numéricos de entrada directamente a un modelo 3D paramétrico WebGL, MixTally ofrece una respuesta visual inmediata. Si un usuario introduce sin querer una losa de 4 pulgadas como 4,0 pies, la losa se transforma físicamente en un cubo monolítico en el visor, detectando el error de entrada antes de que se realice cualquier pedido de material.',
    'about.methodTitle': 'Cómo se generan los cálculos',
    'about.method1Label': '1. GEOMETRÍA PURA',
    'about.method1Title': 'Ecuaciones dimensionales',
    'about.method1Body':
      'Matemática volumétrica estándar (L × W × H) convertida con precisión entre los sistemas imperial (ft³ → yd³) y métrico (m³).',
    'about.method2Label': '2. MÁRGENES CLAROS',
    'about.method2Title': 'Merma configurable',
    'about.method2Body':
      'Porcentajes transparentes y ajustables por el usuario que tienen en cuenta el asentamiento del terreno, la deformación de la cimbra, los cortes de cantería y las pérdidas en la canaleta.',
    'about.method3Label': '3. EMBALAJE REAL',
    'about.method3Title': 'Cálculos comerciales',
    'about.method3Body':
      'Los volúmenes en bruto se traducen en unidades de embalaje comerciales reales: revolvedoras (~9 yd³), sacos de 80 lb / 60 lb, paletas y cubetas de 5 galones.',
    'about.audienceTitle': 'Para quién está diseñada la plataforma',
    'about.audience1Title': 'Contratistas generales y constructores',
    'about.audience1Body':
      'Cálculos rápidos de materiales, verificación de ofertas de subcontratistas y planificación de la logística de entrega.',
    'about.audience2Title': 'Arquitectos y estimadores',
    'about.audience2Body':
      'Verificación volumétrica preliminar, revisión del aparejo de cantería y programas de recubrimientos arquitectónicos.',
    'about.audience3Title': 'Oficios y artesanos',
    'about.audience3Body':
      'Albañiles, encargados de colocación de concreto y pintores que necesitan desgloses exactos por unidades y conteos de sacos.',
    'about.audience4Title': 'Autoconstructores y aficionados',
    'about.audience4Body':
      'Guía de compra clara que evita viajes repetidos a la ferretería y excesos de material en paletas.',
    'about.scopeTitle': 'Alcance y limitaciones de la plataforma',
    'about.scopeBodyLead':
      'MixTally ofrece estimaciones matemáticas para presupuestación y compra. No prestamos ingeniería estructural colegiada, cálculos de cargas ni planos sellados con permiso. Consulte a un ingeniero civil o arquitecto colegiado para decisiones de seguridad estructural. Revise nuestro ',
    'about.constructionDisclaimer': 'Aviso de responsabilidad de construcción',

    'contact.eyebrow': 'Soporte técnico y consultas',
    'contact.title': 'Contactar a MixTally',
    'contact.body':
      'Consultas sobre fórmulas de las calculadoras, informes de errores, solicitudes de funciones o colaboraciones técnicas.',
    'contact.directTitle': 'Contacto directo',
    'contact.directBody':
      'Respondemos a consultas sobre metodologías de cálculo, redondeo de unidades y mejoras de la plataforma.',
    'contact.primaryEmail': 'Correo principal de ingeniería',
    'contact.directNote': 'Comunicación directa · Sin colas de tickets de terceros',
    'contact.submittedTitle': 'Cliente de correo abierto',
    'contact.submittedBodyLead': 'Se abrió su cliente de correo dirigido a ',
    'contact.submittedBodyTail': '. También puede escribirnos directamente en cualquier momento.',
    'contact.sendAnother': 'Enviar otro mensaje',
    'contact.formTitle': 'Enviar un mensaje',
    'contact.subjectLabel': 'Tema / Asunto',
    'contact.subjectPlaceholder': 'p. ej., consulta sobre la fórmula de losa de concreto',
    'contact.messageLabel': 'Detalles del mensaje',
    'contact.messagePlaceholder': 'Describa su consulta o sugerencia...',
    'contact.sendEmail': 'Enviar por correo',
    'contact.defaultSubject': 'Consulta a MixTally',

    'privacy.eyebrow': 'Privacidad y protección de datos',
    'privacy.title': 'Política de privacidad',
    'privacy.meta': 'Fecha de vigencia: septiembre de 2026 · Prácticas transparentes de tratamiento de datos',
    'privacy.s1Title': '1. Resumen y compromiso',
    'privacy.s1Body':
      'MixTally («nosotros», «nuestro» o «la Plataforma») respeta su privacidad. Esta Política de privacidad describe qué información se procesa cuando visita nuestro sitio web, utiliza nuestras calculadoras interactivas o se comunica con nosotros.',
    'privacy.s2Title': '2. Información que procesamos',
    'privacy.processing1Label': 'Dimensiones y parámetros de las calculadoras:',
    'privacy.processing1Body':
      'Las dimensiones introducidas en las calculadoras (como el largo de la losa, la altura de la pared o el número de capas) se ejecutan en el lado del cliente dentro de su navegador web. No transmitimos ni almacenamos las medidas de su obra en bases de datos remotas.',
    'privacy.processing2Label': 'Almacenamiento local (esencial):',
    'privacy.processing2Body':
      'Utilizamos el almacenamiento local del navegador únicamente para conservar sus preferencias de interfaz: el sistema de unidades seleccionado (imperial vs. métrico), el tema de colores (modo oscuro vs. claro) y sus preferencias de consentimiento de cookies.',
    'privacy.processing3Label': 'Correspondencia voluntaria:',
    'privacy.processing3Body':
      'Si nos contacta directamente por correo electrónico, recopilamos su dirección de correo y cualquier texto proporcionado para responder a su consulta.',
    'privacy.processing4Label': 'Registros técnicos del servidor:',
    'privacy.processing4Body':
      'La infraestructura estándar de alojamiento web registra automáticamente métricas técnicas de rutina: dirección IP, agente de usuario del navegador, sistema operativo y encabezados de solicitud HTTP, para defensa de seguridad y prevención de denegación de servicio.',
    'privacy.s3Title': '3. Publicidad y Google AdSense',
    'privacy.ads1':
      'MixTally puede asociarse con proveedores publicitarios de terceros, incluido Google AdSense, para mostrar anuncios no intrusivos que apoyan el alojamiento de herramientas gratuitas de ingeniería de construcción.',
    'privacy.ads2':
      'Google y los proveedores de terceros utilizan cookies para servir anuncios basados en visitas anteriores a este sitio web u otros sitios en Internet. El uso que hace Google de las cookies publicitarias le permite a él y a sus socios mostrar anuncios a los usuarios según sus visitas a sitios web.',
    'privacy.ads3Lead': 'Los usuarios pueden excluirse de la publicidad personalizada visitando la ',
    'privacy.ads3Link': 'Configuración de anuncios',
    'privacy.ads3Tail': ' de Google o utilizando nuestro banner de Preferencias de consentimiento en el sitio.',
    'privacy.s4Title': '4. Derechos internacionales de los datos (RGPD y CCPA/CPRA)',
    'privacy.s4Body':
      'Según su jurisdicción geográfica (como el Espacio Económico Europeo, el Reino Unido o California), usted puede tener derechos legales sobre su información personal, incluido el derecho a solicitar acceso, rectificación, supresión o limitación del tratamiento. Como MixTally no mantiene cuentas de usuario ni perfiles identificables persistentes, no vendemos ni compartimos datos personales.',
    'privacy.s5Title': '5. Privacidad de los menores',
    'privacy.s5Body':
      'Nuestros servicios están dirigidos a adultos, contratistas, constructores y estudiantes de ingeniería. No recopilamos conscientemente información personal identificable de menores de 13 años (o menores de 16 cuando lo exija la ley).',
    'privacy.s6Title': '6. Información de contacto',
    'privacy.contactLead':
      'Para consultas de privacidad o solicitudes de derechos de datos, contacte a nuestro equipo de cumplimiento de privacidad por correo electrónico en ',
    'privacy.contactTail': '.',

    'terms.eyebrow': 'Términos del servicio',
    'terms.title': 'Términos de uso',
    'terms.meta': 'Última revisión: septiembre de 2026 · Acuerdo entre el usuario y la plataforma',
    'terms.s1Title': '1. Aceptación de los términos',
    'terms.s1Body':
      'Al acceder o utilizar MixTally, usted acepta estar sujeto a estos Términos de uso y a nuestro Aviso de responsabilidad de construcción. Si no está de acuerdo con cualquier parte de estos términos, su único recurso es dejar de utilizar la plataforma.',
    'terms.s2Title': '2. Sin relación profesional de ingeniería o arquitectura',
    'terms.s2Body1':
      'El software, las calculadoras interactivas, las representaciones 3D y las estimaciones de materiales proporcionadas en MixTally no crean una relación profesional cliente-ingeniero o cliente-arquitecto. MixTally es una herramienta de cálculo informativa diseñada para la planificación logística preliminar y las estimaciones de compra.',
    'terms.s2Body2':
      'Los usuarios son estrictamente responsables de que las especificaciones críticas de construcción, los diseños de cargas, las profundidades de fundaciones y el sistema estructural sean evaluados y sellados por un ingeniero profesional licenciado (PE) o un arquitecto registrado en su jurisdicción.',
    'terms.s3Title': '3. Uso permitido y aceptable',
    'terms.s3Lead':
      'Puede utilizar nuestras calculadoras para tareas de estimación personales, comerciales, educativas y empresariales. Usted acepta no:',
    'terms.s3Item1': 'Intentar revertir ingeniería, explotar o interrumpir la infraestructura web subyacente.',
    'terms.s3Item2': 'Rastrear o extraer en masa los algoritmos propietarios de geometría 3D mediante rastreadores automatizados.',
    'terms.s3Item3': 'Representar los renderizados visuales generados como planos de permiso autorizados.',
    'terms.s4Title': '4. Limitación de responsabilidad',
    'terms.s4Body':
      'En la máxima medida permitida por la ley aplicable, MixTally, sus creadores y colaboradores no serán responsables de ningún daño directo, indirecto, incidental, consecuente, especial o exemplar —incluyendo, entre otros, escasez de materiales, sobrantes, retrasos de contratistas, costos de demolición, defectos estructurales o lucro perdido— derivados del uso de este sitio web o relacionados con él.',
    'terms.s5Title': '5. Ley aplicable',
    'terms.s5Body':
      'Estos Términos de uso se regirán e interpretarán de conformidad con las leyes comerciales estándar, sin tener en cuenta los principios de conflicto de leyes. Cualquier disputa derivada de estos términos se resolverá mediante negociación de buena fe.',
    'terms.s6Title': '6. Contacto',
    'terms.contactLead': 'Para consultas legales, contacte a ',
    'terms.contactTail': '.',

    'disclaimer.eyebrow': 'Aviso de ingeniería de construcción y uso',
    'disclaimer.title': 'Aviso de responsabilidad y limitaciones de las estimaciones de construcción',
    'disclaimer.meta': 'Última revisión: septiembre de 2026 · Directrices transparentes de estimación',
    'disclaimer.noticeTitle': 'Aviso de estimaciones generales de construcción y planificación',
    'disclaimer.noticeLead':
      'MixTally proporciona estimaciones matemáticas de cantidades y materiales creadas únicamente para la planificación preliminar, la logística de compras y la coordinación presupuestaria. MixTally ',
    'disclaimer.noticeStrong': 'no',
    'disclaimer.noticeTail':
      ' proporciona servicios licenciados de ingeniería estructural, especificaciones arquitectónicas certificadas, planos sellados, análisis geotécnico de fundaciones ni certificaciones de cumplimiento del código de construcción.',
    'disclaimer.s1Title': '1. Lo que MixTally no ofrece',
    'disclaimer.card1Title': 'Sin servicios de ingeniería estructural',
    'disclaimer.card1Body':
      'Los cálculos no evalúan la capacidad de carga del suelo, la profundidad de la línea de congelación, las cargas estructurales muertas/vivas, las categorías de peligro sísmico ni los requisitos de dimensionamiento del acero de refuerzo.',
    'disclaimer.card2Title': 'Sin planos sellados ni autorizados',
    'disclaimer.card2Body':
      'Los renderizados 3D y los resúmenes de medición generados no pueden presentarse a las autoridades municipales de construcción como planos de permiso o planos arquitectónicos.',
    'disclaimer.card3Title': 'Sin análisis geotécnico ni de suelos',
    'disclaimer.card3Body':
      'Las condiciones reales del subleito, la compactación de la base de grava, la pendiente de drenaje y la estabilidad de la subbase varían significativamente según la ubicación geográfica y la topografía del sitio.',
    'disclaimer.card4Title': 'Sin garantía de cumplimiento del código de construcción',
    'disclaimer.card4Body':
      'Las jurisdicciones locales adoptan ediciones variadas del Código Internacional de Construcción (IBC), del Código Residencial Internacional (IRC) o de enmiendas municipales locales.',
    'disclaimer.s2Title': '2. Condiciones de campo y márgenes de materiales',
    'disclaimer.s2Lead':
      'Los entornos reales de construcción se desvían de las fórmulas matemáticas idealizadas. Los factores que introducen variación en los materiales incluyen:',
    'disclaimer.var1Label': 'Irregularidades del subleito:',
    'disclaimer.var1Body':
      'Las excavaciones y las bases de grava nunca están perfectamente planas; las depresiones del subleito requieren rutinariamente de un 5% a un 10% de concreto adicional.',
    'disclaimer.var2Label': 'Flexión y deflexión del encofrado:',
    'disclaimer.var2Body':
      'El concreto húmedo ejerce una alta presión hidrostática sobre los encofrados de madera, creando abombamientos que aumentan el consumo de volumen.',
    'disclaimer.var3Label': 'Diferencias de embalaje del fabricante:',
    'disclaimer.var3Body':
      'El rendimiento de los sacos (como sacos de mezcla previa de 80 lb o 60 lb) varía según la mezcla del fabricante, la densidad del agregado y el agua añadida.',
    'disclaimer.var4Label': 'Desperdicio de albañilería y mortero:',
    'disclaimer.var4Body':
      'Los ladrillos astillados durante el transporte, las piezas cortadas en las esquinas de los muros y el mortero caído en el andamio requieren márgenes realistas de obra.',
    'disclaimer.var5Label': 'Porosidad del sustrato:',
    'disclaimer.var5Body':
      'El yeso sin imprimar, el estuco texturizado o la albañilería porosa absorben significativamente más pintura que las superficies lisas y selladas.',
    'disclaimer.s3Title': '3. Responsabilidad de verificación',
    'disclaimer.s3Body':
      'El usuario asume toda la responsabilidad de verificar de forma independiente todas las mediciones en la obra física antes de realizar pedidos a los proveedores o vaciar concreto. Consulte siempre a un ingeniero profesional licenciado (PE), un arquitecto registrado o un contratista de construcción licenciado para las decisiones críticas de seguridad y carga.',

    'cookiePolicy.eyebrow': 'Tecnologías de almacenamiento y seguimiento',
    'cookiePolicy.title': 'Política de cookies y almacenamiento local',
    'cookiePolicy.meta': 'Última revisión: septiembre de 2026 · Transparencia técnica',
    'cookiePolicy.s1Title': '1. ¿Qué son las cookies y el almacenamiento local?',
    'cookiePolicy.s1Body':
      'Las cookies y el almacenamiento local de HTML5 son tecnologías web estándar que guardan pequeñas cadenas de texto o valores de configuración en el navegador de su dispositivo. Permiten que las aplicaciones web recuerden sus preferencias seleccionadas entre recargas de página y sesiones de navegación.',
    'cookiePolicy.s2Title': '2. Cómo MixTally utiliza el almacenamiento local',
    'cookiePolicy.s2LeadA':
      'A diferencia de las plataformas multitenant pesadas, MixTally funciona principalmente en el lado del cliente. Utilizamos el ',
    'cookiePolicy.s2Code': 'localStorage',
    'cookiePolicy.s2LeadB': ' del navegador para los siguientes fines operativos esenciales:',
    'cookiePolicy.essential': 'ESENCIAL',
    'cookiePolicy.unitTitle': 'Sistema de unidades',
    'cookiePolicy.unitBody': 'Recuerda si seleccionó imperial (pies/pulgadas) o métrico (metros/cm).',
    'cookiePolicy.themeTitle': 'Tema de la interfaz',
    'cookiePolicy.themeBody': 'Recuerda su preferencia de tema de color de la interfaz (oscuro o claro).',
    'cookiePolicy.consentTitle': 'Estado de consentimiento',
    'cookiePolicy.consentBody': 'Almacena sus preferencias de privacidad para evitar avisos repetidos del banner.',
    'cookiePolicy.s3Title': '3. Cookies de publicidad y socios de terceros',
    'cookiePolicy.s3Body':
      'Cuando los anuncios se entregan a través de Google AdSense o socios de red certificados, esos terceros pueden colocar y leer cookies en su navegador o usar balizas web para recopilar información como resultado de la entrega de anuncios en el sitio web. Estas cookies permiten publicidad relevante y limitar la frecuencia de los anuncios.',
    'cookiePolicy.s4Title': '4. Gestión de sus preferencias',
    'cookiePolicy.s4Body':
      'Puede configurar o bloquear las cookies en cualquier momento a través de la configuración de su navegador web. La mayoría de los navegadores le permiten rechazar cookies o eliminar cookies específicas. Tenga en cuenta que desactivar el almacenamiento esencial puede hacer que su sistema de unidades o sus preferencias de tema se restablezcan en cada visita.',

    'advertising.eyebrow': 'Transparencia y monetización',
    'advertising.title': 'Divulgación publicitaria',
    'advertising.meta': 'Última actualización: septiembre de 2026 · Modelo de financiación transparente',
    'advertising.s1Title': '1. Por qué mostramos anuncios',
    'advertising.s1Body':
      'MixTally ofrece calculadoras de construcción 3D de nivel profesional, mediciones de materiales y herramientas de referencia de ingeniería de forma gratuita a contratistas, arquitectos, estudiantes y constructores de viviendas de todo el mundo. Para compensar los gastos continuos de alojamiento en la nube, el ancho de banda de renderizado WebGL con GPU y la infraestructura de dominio, MixTally puede mostrar anuncios servidos por socios publicitarios de terceros, como Google AdSense.',
    'advertising.s2Title': '2. Ubicación y compromiso con la experiencia de usuario',
    'advertising.s2Lead': 'Aplicamos estrictamente los siguientes principios publicitarios en toda nuestra plataforma:',
    'advertising.p1Label': 'Etiquetado claro:',
    'advertising.p1Body':
      'Todos los espacios publicitarios están etiquetados explícitamente como «ANUNCIO» y separados visualmente de las entradas y fórmulas de las herramientas.',
    'advertising.p2Label': 'Cero engaño:',
    'advertising.p2Body':
      'Los anuncios nunca imitan botones de descarga de calculadoras, activadores de cálculo ni campos de entrada de medidas.',
    'advertising.p3Label': 'Sin superposiciones intrusivas:',
    'advertising.p3Body':
      'No desplegamos ventanas emergentes intrusivas, interstitiales a pantalla completa ni superposiciones flotantes que bloqueen los visores 3D.',
    'advertising.p4Label': 'Integridad de las fórmulas:',
    'advertising.p4Body':
      'Los anunciantes no tienen ninguna influencia editorial sobre las ecuaciones matemáticas, las relaciones nominales ni los resultados de los cálculos.',
    'advertising.s3Title': '3. Redes de terceros y controles de cookies',
    'advertising.s3Lead':
      'Los proveedores de terceros, incluido Google, utilizan cookies para servir anuncios basados en visitas anteriores del usuario a este sitio web u otros sitios. Puede revisar sus preferencias de personalización de anuncios o excluirse de la publicidad personalizada visitando el ',
    'advertising.s3Link': 'Centro de anuncios',
    'advertising.s3Tail': ' oficial de Google.',

    'paint.headerBody':
      'Calcule galones de pintura, cubetas comerciales de 5 galones y requisitos de cobertura con deducción de aberturas y visualización 3D en corte del ambiente en tiempo real.',
    'paint.imperial': 'Imperial (ft / gal)',
    'paint.metric': 'Métrico (m / L)',
    'paint.paramsTitle': 'Parámetros del ambiente y aberturas',
    'paint.presetsLabel': 'Preajustes rápidos:',
    'paint.presetBedroom': 'Dormitorio (12×12 ft)',
    'paint.presetBedroomMetric': 'Dormitorio (3,6×3,6 m)',
    'paint.presetLiving': 'Sala (20×14 ft)',
    'paint.presetLivingMetric': 'Sala (6×4,2 m)',
    'paint.presetExterior': 'Exterior (40×30 ft)',
    'paint.presetExteriorMetric': 'Exterior (12×9 m)',
    'paint.realtimeTakeoff': 'Cálculo en tiempo real',
    'paint.roomLength': 'Largo del ambiente',
    'paint.roomWidth': 'Ancho del ambiente',
    'paint.ceilingHeight': 'Altura del techo',
    'paint.doorsLabel': 'Puertas (-{deduction})',
    'paint.windowsLabel': 'Ventanas (-{deduction})',
    'paint.coatsLabel': 'Número de capas acabadas',
    'paint.coatsSummarySingular': 'Capa (imprimación/retoque)',
    'paint.coatsSummaryPlural': 'Capas (estándar recomendado)',
    'paint.coatSingular': 'Capa',
    'paint.coatPlural': 'Capas',
    'paint.costTitle': 'Estimación de costo de materiales de pintura',
    'paint.costActive': 'Activo',
    'paint.costAdd': '+ Añadir precio unitario',
    'paint.priceLabel': 'Precio de la pintura ($ por {unit}):',
    'paint.unitLiter': 'Litro',
    'paint.unitGallon': 'Galón',
    'paint.pricePlaceholder': 'p. ej. 52,00',
    'paint.estimatedCost': 'Costo estimado de pintura:',
    'paint.sceneTitle': 'Inspector 3D en vivo del ambiente',
    'paint.sceneHint': 'Deducciones visuales · Órbita 360°',
    'paint.sceneAria': 'Inspector 3D de pintura del ambiente',
    'paint.netAreaLabel': 'Área neta:',
    'paint.deductionsLabel': 'Deducciones:',
    'paint.coverageLabel': 'Cobertura:',
    'paint.requiredWithCoats': 'Pintura necesaria ({count} {coat})',
    'paint.liters': 'Litros',
    'paint.gallons': 'Galones',
    'paint.exactLabel': 'Exacto:',
    'paint.totalCoatedLabel': 'Total a pintar:',
    'paint.packagingStrategy': 'Estrategia de embalaje',
    'paint.pailsOf5': '{count} × 5 gal',
    'paint.oneGalCans': 'Latas de 1 gal',
    'paint.extraCans': '+ {count} × latas de 1 gal',
    'paint.cansTotal': '{count} latas en total',
    'paint.preventsOverbuy': 'Evita comprar cubetas de más',
    'paint.breakdownTitle': 'Desglose transparente del cálculo de pintura y superficie',
    'paint.step1Title': 'Paso 1: perímetro y área bruta de la pared',
    'paint.step1Line1': 'Perímetro = ({a} + {b}) × 2 = {c} {unit}',
    'paint.step1Line2Lead': 'Área bruta = {a} × {b} =',
    'paint.step2Title': 'Paso 2: deducciones arquitectónicas',
    'paint.step2Line1':
      'Puertas: {doors} ({doorsDeduction}) + Ventanas: {windows} ({windowsDeduction})',
    'paint.step2Line2Lead': 'Superficie neta de pared = {a} - {b} =',
    'paint.step3Title': 'Paso 3: cobertura y volumen a comprar',
    'paint.step3Line1': '{area} × {coats} capas ÷ {rate} {unit}',
    'paint.step3Line2Lead': '=',
    'paint.step3Line2Tail': 'necesarios en total.',
    'paint.relatedConcreteSub': 'Cálculo volumétrico 3D de losa',
    'paint.relatedBrickSub': 'Aparejo de cantería y sacos de mortero',
    'paint.relatedGuidesTitle': 'Guías de rendimiento, costos e imprimante',
    'paint.guideCoverageTitle': '¿Cuánto rinde un galón de pintura? (Envases)',
    'paint.guideExteriorTitle': 'Calculadora y costo de pintura exterior de casa',
    'paint.guideCostTitle': '¿Cuánto cuesta pintar una habitación?',
    'paint.guidePrimerTitle': '¿Cuánto imprimante necesito? (Puertas y marcos)',
    'paint.guideRoomTitle': '¿Cuánta pintura necesito para una habitación?',
    'paint.copy.header': 'MIXTALLY — CÁLCULO DE PINTURA ARQUITECTÓNICA',
    'paint.copy.room':
      'Dimensiones del ambiente: {l} {u} largo × {w} {u} ancho × {h} {u} alto del techo',
    'paint.copy.perimeter': 'Perímetro de la pared: {v} {u}',
    'paint.copy.gross': 'Área bruta de la pared: {v} {u}',
    'paint.copy.deductions': 'Deducción de aberturas: -{v} {u} (puertas: {d}, ventanas: {w})',
    'paint.copy.net': 'Superficie neta de pared: {v} {u}',
    'paint.copy.coated': 'Superficie total a pintar ({c} capas): {v} {u}',
    'paint.copy.volume': 'Volumen de pintura necesario: {v} {u}',
    'paint.copy.packaging': 'Desglose de embalaje: {p} × cubetas de 5 gal + {e} × latas de 1 gal',
    'paint.copy.cost': 'Costo estimado del material de pintura: ${cost} (@ ${price}/{unit})',

    'concrete.eyebrow1': 'Cálculo volumétrico de materiales',
    'concrete.eyebrow2': 'Motor espacial 3D',
    'concrete.headerBody':
      'Calcule yardas cúbicas, pies cúbicos, sacos de mezcla prefabricada y pedidos a proveedores con verificación dimensional 3D en tiempo real y fórmulas matemáticas transparentes.',
    'concrete.imperial': 'Imperial (ft / in)',
    'concrete.metric': 'Métrico (m / cm)',
    'concrete.slabDimensions': 'Dimensiones de la losa',
    'concrete.unitsImperial': 'Sistema estadounidense (pies / pulgadas)',
    'concrete.unitsMetric': 'Sistema métrico (metros / centímetros)',
    'concrete.presetsLabel': 'Preajustes de proyecto:',
    'concrete.customActive': 'Proyecto personalizado activo',
    // TODO(needs native review): "andén" is regional for sidewalk; using the neutral "acera".
    'concrete.presetWalkwayMetric': 'Acera (4×3 m)',
    'concrete.presetWalkwayImperial': 'Acera / terraza (12×10 ft)',
    'concrete.presetStandardMetric': 'Estándar (6×3 m)',
    'concrete.presetStandardImperial': 'Losa estándar (20×10 ft)',
    'concrete.presetGarageMetric': 'Garaje (7×6 m, 15 cm)',
    'concrete.presetGarageImperial': 'Garaje 2 vehículos (24×20 ft, 6 in)',
    'concrete.presetPadMetric': 'Base / Losa (3×3 m)',
    'concrete.presetPadImperial': 'Base / Losa (10×10 ft)',
    'concrete.length': 'Largo',
    'concrete.lengthSliderAria': 'Control de largo de la losa',
    'concrete.width': 'Ancho',
    'concrete.widthSliderAria': 'Control de ancho de la losa',
    'concrete.thickness': 'Espesor / Profundidad',
    'concrete.thickHintSidewalk': 'Acera / terraza estándar',
    'concrete.thickHintDriveway': 'Entrada de vehículos / piso de garaje',
    // TODO(needs native review): was "Base comercial pesada" — "base" is not a slab.
    'concrete.thickHintCommercial': 'Losa comercial pesada',
    'concrete.thicknessSliderAria': 'Control de espesor de la losa',
    'concrete.wasteLabel': 'Margen de merma / exceso de pedido',
    'concrete.wasteHint':
      'Cantidad adicional para cubrir pérdidas de colocación, formas irregulares y margen de pedido.',
    'concrete.wasteSliderAria': 'Control de porcentaje de merma y exceso de pedido',
    'concrete.wasteScale0': '0% (CAD exacto)',
    'concrete.wasteScale10': '10% (estándar de obra)',
    'concrete.wasteScale20': '20% (terreno irregular)',
    'concrete.liveSlab': 'Losa paramétrica 3D en vivo',
    'concrete.dimensionsMeta': 'Dimensiones: {l}×{w} {unit}, {th} {thickUnit} de espesor',
    'concrete.regionAria': 'Modelo 3D paramétrico de losa de concreto',
    'concrete.sceneTitle': 'Inspector de dimensiones de losa 3D',
    'concrete.srSummary':
      'Geometría actual de la losa: largo {length} {lenUnit}, ancho {width} {widUnit}, espesor {thickness} {thickUnit}. El volumen total de concreto necesario es {volume}.',
    'concrete.unitMeters': 'metros',
    'concrete.unitFeet': 'pies',
    'concrete.unitCentimeters': 'centímetros',
    'concrete.unitInches': 'pulgadas',
    'concrete.rotateHint': 'Clic izquierdo / toque para girar 360° · Rueda o pellizco para ampliar',
    'concrete.autoUpdate': 'Las dimensiones se actualizan automáticamente',
    'concrete.resultsTitle': 'Concreto estimado necesario',
    'concrete.resultsSubtitle':
      'Precisión racional con margen de exceso calibrado según la práctica de obra',
    'concrete.astmLabel': 'Equivalentes de concreto premezclado y mezcla prefabricada (ASTM)',
    'concrete.requiredLabel': 'CONCRETO NECESARIO',
    'concrete.primaryTakeoff': 'Cálculo principal',
    'concrete.baseVolumeLabel': 'Volumen base:',
    'concrete.planningAllowance': 'Margen de planificación:',
    'concrete.orderingQuantity': 'Cantidad a pedir:',
    'concrete.readyMixDeliveries': 'Entregas de concreto premezclado:',
    'concrete.trucks': '~{count} camiones (tambor de ~9 yd³)',
    'concrete.baseGeoVolume': 'Volumen geométrico base',
    'concrete.yardsNet': '{v} yd³ neto',
    'concrete.baseGeoBody':
      'Volumen geométrico teórico obtenido de las dimensiones informadas, antes de las márgenes de planificación.',
    'concrete.overOrderAllowance': 'Margen de exceso de pedido ({pct}%):',
    'concrete.preMixTitle': 'Alternativa: mezcla prefabricada en sacos',
    'concrete.bags80': 'Sacos (80 lb)',
    'concrete.orBags60': 'o {count} sacos (60 lb)',
    'concrete.preMixBody':
      'Para mezclar sacos de concreto a granel en obra con una revolvedora portátil o una carretilla.',
    'concrete.yieldFactors': 'Factores de rendimiento:',
    'concrete.breakdownTitle': 'Desglose transparente del cálculo',
    'concrete.step1Title': 'Paso 1: convertir el espesor',
    'concrete.step1Note':
      'El espesor debe estar en la misma unidad de medida que el largo y el ancho antes de calcular el volumen.',
    'concrete.step2Title': 'Paso 2: volumen base neto',
    'concrete.step2NoteMetric': 'Desplazamiento geométrico neto: {v} m³.',
    'concrete.step2NoteImperial': '{v} ft³ ÷ 27 = {y} yardas cúbicas netas.',
    'concrete.step3Title': 'Paso 3: añadir el exceso ({pct}%)',
    'concrete.step3NoteMetric': 'Volumen final con margen de seguridad: {v} m³.',
    'concrete.step3NoteImperial': '{v} ft³ ÷ 27 = {y} yardas cúbicas a pedir.',
    'concrete.fieldNoteLead': 'Nota práctica de campo:',
    'concrete.fieldNoteBody':
      'Los terrenos nunca quedan perfectamente nivelados. Los pequeños huecos, la deformación de la cimbra bajo la presión hidrostática del concreto fresco y el concreto residual adherido en la canaleta del camión consumen rutinariamente entre un 5% y un 10% más de volumen del que indican los planos teóricos. Pida siempre con un margen adecuado.',
    'concrete.costTitle': 'Estimación opcional de costo de materiales',
    'concrete.costSubtitle':
      'Informe la cotización de su proveedor local para calcular el costo estimado de los materiales',
    'concrete.enableCost': 'Activar cálculo de costo',
    'concrete.priceLabel': 'Precio local del concreto ({unit})',
    'concrete.pricePlaceholderMetric': 'p. ej. 150,00',
    'concrete.pricePlaceholderImperial': 'p. ej. 145,00',
    'concrete.priceHint':
      // TODO(needs native review): source said "hormigonera local" — this means the ready-mix plant, not a mixer.
      'Contacte a su planta de concreto local para el precio actual entregado en obra.',
    'concrete.estCostLabel': 'Costo estimado del material de concreto',
    'concrete.estCostNote':
      'Solo estimación. No incluye cargos ambientales del proveedor, tarifas de entrega fraccionada, costos de bombeo, madera de cimbra, acero de refuerzo ni mano de obra de acabado.',
    'concrete.costDisabledNote':
      'Marque la casilla de arriba para informar la cotización de su proveedor por metro cúbico (o por yarda) y calcular el costo del material.',
    'concrete.saveExport': 'Guarde o exporte este cálculo de concreto:',
    'concrete.copy.header': 'MIXTALLY — CÁLCULO DE LOSA DE CONCRETO',
    'concrete.copy.dimensions': 'Dimensiones del proyecto: {l} {u} × {w} {u} × {th}',
    'concrete.copy.baseVolume': 'Volumen base: {v}',
    'concrete.copy.waste': 'Margen de merma / exceso: {pct}% ({v})',
    'concrete.copy.finalQty': 'Cantidad final necesaria: {v} ({alt})',
    'concrete.copy.bags': 'Concreto prefabricado en sacos: {b80} sacos de 80 lb (o {b60} de 60 lb)',
    'concrete.copy.trucks': 'Entregas de concreto premezclado: ~{count} viajes (tambor de ~9 yd³)',
    'concrete.copy.cost': 'Costo estimado del material: ${cost} (@ ${price}/{unit})',
    'concrete.relatedBrickSub': 'Aparejo modular y cálculo de mortero tipo N',
    'concrete.relatedPaintSub': 'Cobertura de pared multicapa y embalaje comercial',
    'concrete.costGuideTitle': 'Planificación de losa, base y costo de concreto',
    'concrete.costGuideBody':
      'El concreto premezclado se cotiza por metro cúbico o yarda cúbica, mientras que las losas pequeñas menores a 1,1 m³ suelen prepararse con sacos. Activa la estimación de costo arriba para multiplicar el volumen con merma por el precio de tu proveedor.',
    'concrete.relatedGuidesTitle': 'Guías y fórmulas de concreto',
    'concrete.guideYardsTitle': 'Cómo calcular yardas y volumen de concreto',
    'concrete.guidePostsTitle': 'Cuántos sacos de concreto lleva un poste',
    'concrete.guideMixTitle': 'Guía de dosificación de concreto (1-2-3 y 1-2-4)',
    'concrete.guide10x10Title': 'Cuánto concreto lleva una losa de 10×10',
    'concrete.guideCostTitle': 'Guía de costos de losas y cocheras de concreto',
    'concrete.guideSonotubeTitle': 'Guía de concreto para zapatas y Sonotube',
    'concrete.guideStepsTitle': 'Cómo calcular concreto para escaleras y peldaños',

    'common.faqTitle': 'Preguntas frecuentes',

    'concrete.faqQ1': '¿Cuántos sacos de concreto de 80 lb equivalen a una yarda cúbica?',
    'concrete.faqA1':
      'Un saco de 80 libras rinde aproximadamente 0,60 pies cúbicos. Como una yarda cúbica contiene 27 pies cúbicos, matemáticamente se requieren unos 45 sacos de concreto de 80 lb (o 60 sacos de 60 lb) por yarda cúbica, según este supuesto de planificación.',
    'concrete.faqQ2': '¿Qué espesor debe tener una losa de concreto?',
    'concrete.faqA2':
      'Las aceras, pasarelas y terrazas suelen requerir 4 pulgadas (10 cm). Las entradas de vehículos, las losas de garaje y las bases de almacenamiento pesado requieren un mínimo de 5 a 6 pulgadas (13 a 15 cm) con refuerzo de acero o malla electrosoldada.',
    'concrete.faqQ3': '¿Cuánto pesa una yarda cúbica de concreto?',
    'concrete.faqA3':
      'El concreto estándar de peso normal pesa aproximadamente 4.050 libras (unas 2 toneladas o 1.840 kg) por yarda cúbica cuando está húmedo.',
    // TODO(needs native review): metric-native FAQ variants (locale-gated like the guide examples).
    'concrete.faqQ1Metric': '¿Cuántos sacos de concreto equivalen a un metro cúbico?',
    'concrete.faqA1Metric':
      'Un saco de concreto premezclado de 36,3 kg rinde aproximadamente 0,017 m³, por lo que un metro cúbico requiere matemáticamente unos 59 sacos según este supuesto de planificación. Como referencia, una losa de 6 m × 3 m a 10 cm de espesor necesita 1,8 m³ de base de concreto (1,98 m³ con un 10% de margen).',
    'concrete.faqA2Metric':
      'Las aceras, pasarelas y terrazas suelen requerir 10 cm (4 pulgadas). Las entradas de vehículos, las losas de garaje y las bases de almacenamiento pesado requieren un mínimo de 13 a 15 cm (5 a 6 pulgadas) con refuerzo de varillas de acero o malla electrosoldada.',
    'concrete.faqQ3Metric': '¿Cuánto pesa un metro cúbico de concreto?',
    'concrete.faqA3Metric':
      'El concreto estándar de peso normal pesa aproximadamente 2.407 kg (unas 2,4 toneladas) por metro cúbico cuando está húmedo.',

    'brick.breadcrumb': 'Calculadora de ladrillos',
    'brick.h1': 'Calculadora de ladrillos',
    'brick.headerBody':
      'Estime la cantidad de ladrillos, el área de la pared, el margen de mortero y, opcionalmente, el costo del material para paredes de una o dos hiladas. Informe medidas métricas o imperiales y revise una visualización 3D interactiva de la cantería antes de comprar los materiales.',
    'brick.imperial': 'Imperial (ft / in)',
    'brick.metric': 'Métrico (m / mm)',
    'brick.wallSpecs': 'Dimensiones de la pared y especificaciones de cantería',
    'brick.realtimeTakeoff': 'Cálculo en tiempo real',
    'brick.standardLabel': 'Norma del ladrillo:',
    'brick.presetModular': 'Modular ({dims})',
    'brick.presetQueen': 'Queen ({dims})',
    'brick.presetKing': 'King ({dims})',
    'brick.presetCmu': 'Bloque CMU ({dims})',
    'brick.wallLength': 'Largo de la pared',
    'brick.wallHeight': 'Alto de la pared',
    'brick.wythesLabel': 'Espesor de la pared (hiladas)',
    'brick.singleWythe': 'Hilada simple (1 hoja)',
    'brick.doubleWythe': 'Hilada doble (2 hojas)',
    'brick.singleWytheTag': 'Hilada simple',
    'brick.doubleWytheTag': 'Hilada doble',
    'brick.singleWytheMetric': 'revestimiento nominal de 10 cm',
    'brick.singleWytheImperial': 'revestimiento nominal de 4"',
    'brick.doubleWytheMetric': 'cantería estructural de 20 cm',
    'brick.doubleWytheImperial': 'cavidad/sólida estructural de 8"',
    'brick.wasteLabel': 'Margen de merma y roturas por corte',
    'brick.costTitle': 'Estimación de costo del material de cantería',
    'brick.active': 'Activo',
    'brick.addUnitPrice': '+ Informar precio unitario',
    'brick.priceLabel': 'Precio unitario del ladrillo ($ / ladrillo entregue):',
    'brick.pricePlaceholder': 'p. ej. 0,85',
    'brick.estTakeoffLabel': 'Estimación de ladrillos:',
    'brick.vizTitle': 'Visualización 3D interactiva del muro de cantería',
    'brick.vizMeta': 'Escala arbitraria · Órbita 360°',
    'brick.sceneTitle': 'Visualización 3D del muro de cantería',
    'brick.surfaceLine': 'Superficie: {area} {unit} · {wythe}',
    'brick.bedJoints': 'Juntas de lecho: {joint} estándar',
    'brick.totalLabel': 'Total de ladrillos necesarios (con merma)',
    'brick.units': 'unidades modulares',
    'brick.baseLine': 'Base: {count} unidades',
    'brick.cutsLine': '+{pct}% ({count} cortes)',
    'brick.typeN': 'Mortero tipo N',
    'brick.bagsLabel': 'sacos prefabricados de 80 lb',
    'brick.dryMix': '~{v} ft³ de mezcla seca',
    'brick.breakdownTitle': 'Desglose transparente del cálculo de cantería',
    'brick.step1Title': 'Paso 1: área frontal de la pared',
    'brick.grossSurface': 'de superficie bruta',
    'brick.step2Title': 'Paso 2: área efectiva del ladrillo',
    'brick.bricksPerUnit': '{count} ladrillos por {unit}',
    'brick.step2Note': 'Considerando juntas de lecho y de cabeza de {joint}.',
    'brick.step3Title': 'Paso 3: merma y cálculo de mortero',
    'brick.bricksWord': 'ladrillos',
    'brick.typeNBags': 'sacos tipo N.',
    'brick.relatedConcreteSub': 'Cálculo volumétrico 3D de losa',
    'brick.relatedPaintSub': 'Revestimientos de pared y aberturas',
    'brick.relatedGuidesTitle': 'Guías de albañilería y bloques de concreto',
    'brick.guideCmuTitle': 'Guía de calculadora de bloques (CMU 8×8×16)',
    'brick.guideFirePitTitle': '¿Cuántos ladrillos necesito para una fogata?',
    'brick.copy.header': 'MIXTALLY — CÁLCULO DE LADRILLO Y MORTERO',
    'brick.copy.dimensions': 'Dimensiones de la pared: {l} {u} largo × {h} {u} alto',
    'brick.copy.faceArea': 'Área frontal de la pared: {v} {u} ({wythe})',
    'brick.copy.baseCount': 'Cantidad base de ladrillos: {count} unidades',
    'brick.copy.waste': 'Margen de merma ({pct}%): +{count} unidades',
    'brick.copy.total': 'Total de ladrillos necesarios: {count} unidades',
    'brick.copy.mortar': 'Mortero tipo N (sacos de 80 lb): {bags} sacos (~{cuft} ft³)',
    'brick.copy.cost': 'Costo estimado del material de cantería: ${cost} (@ ${price}/ladrillo)',
    'brick.faqQ1': '¿Cuántos ladrillos necesito para una pared?',
    'brick.faqA1':
      'Introduzca el largo y el alto de la pared, elija un preajuste de ladrillo (que define el tamaño del ladrillo y el espesor de la junta de mortero) y luego seleccione el número de hiladas y el margen de merma. La calculadora multiplica el área frontal de la pared por el área efectiva del ladrillo por unidad para obtener la cantidad base y añade el margen de merma para la estimación de planificación.',
    'brick.faqQ2': '¿Cuántos ladrillos se necesitan por pie cuadrado?',
    'brick.faqA2':
      'Con el ladrillo modular estándar (7 5/8 in por 2 1/4 in) colocado en una junta de mortero de 3/8 in, la calculadora usa aproximadamente 6,86 ladrillos por pie cuadrado de pared de hilada simple. En unidades métricas, el valor predeterminado es un ladrillo de 194 mm por 57 mm con una junta de 10 mm.',
    'brick.faqQ3': '¿Cómo calculo los ladrillos de una pared?',
    'brick.faqA3':
      'Calcule el área frontal de la pared, determine el área frontal efectiva del ladrillo incluyendo la junta de mortero, divida el área de la pared por el área efectiva del ladrillo para obtener la cantidad base, multiplique por el número de hiladas y añada un margen de merma.',
    'brick.faqQ4': '¿Cuánto mortero necesito para la cantería?',
    'brick.faqA4':
      'La calculadora usa un supuesto de planificación de aproximadamente 130 ladrillos modulares por saco de 80 lb de mortero tipo N e informa la cantidad de sacos además del volumen aproximado de mezcla seca. La necesidad real de mortero varía según las dimensiones del ladrillo, el espesor de la junta, la construcción de la pared, la mano de obra y el rendimiento del producto.',
    // TODO(needs native review): metric-native brick FAQ (per m² and kg-bag wording).
    'brick.faqQ2Metric': '¿Cuántos ladrillos se necesitan por metro cuadrado?',
    'brick.faqA2Metric':
      'Con el ladrillo métrico por defecto (194 mm × 57 mm) colocado en una junta de mortero de 10 mm, la calculadora usa aproximadamente 73,16 ladrillos por metro cuadrado de pared de hilada simple.',
    'brick.faqA4Metric':
      'La calculadora usa un supuesto de planificación de aproximadamente 130 ladrillos modulares por saco de mortero tipo N de 36,3 kg e informa la cantidad de sacos además del volumen aproximado de mezcla seca en m³. La necesidad real de mortero varía según las dimensiones del ladrillo, el espesor de la junta, la construcción de la pared, la mano de obra y el rendimiento del producto.',
    'brick.faqQ5': '¿Cuánta merma debo añadir al pedir ladrillos?',
    'brick.faqA5':
      'La merma depende del tamaño de la pared, el patrón de aparejo, los cortes y las roturas. La calculadora ofrece preajustes del 5%, 8%, 10% y 15% para que elija el margen que mejor se adapte a su proyecto, y muestra los ladrillos de merma que añade a la cantidad base.',
    'brick.faqQ6': '¿Cuál es la diferencia entre paredes de hilada simple y hilada doble?',
    'brick.faqA6':
      'Una hilada simple es una capa (hoja) de ladrillo, mientras que una hilada doble son dos capas. La calculadora multiplica la cantidad base de ladrillos por el número de hiladas seleccionado, de modo que una pared de hilada doble con la misma área frontal necesita aproximadamente el doble de ladrillos.',
    'brick.faqQ7': '¿Qué tamaños de ladrillo admite esta calculadora?',
    'brick.faqA7':
      'Tres preajustes de ladrillo: Modular, Queen y King. Cada preajuste carga un largo y un alto de ladrillo correspondientes y el espesor predeterminado de la junta de mortero, y el botón muestra las dimensiones que utiliza. El largo y el alto de la pared se introducen directamente, en unidades métricas o imperiales.',
    'brick.faqQ8': '¿Puedo calcular los ladrillos con medidas en el sistema métrico?',
    'brick.faqA8':
      'Sí. Cambie el control de unidades a Métrico (m / mm) para introducir el largo y el alto en metros. Los preajustes de ladrillo y la junta de mortero pasan a usar dimensiones en milímetros, como un ladrillo modular de 194 mm por 57 mm con una junta de 10 mm, y el área de la pared se informa en metros cuadrados.',
    // ── Blog ───────────────────────────────────────────────────────────
    'blog.eyebrow': 'Cálculos de construcción',
    'blog.title': 'Blog de construcción',
    'blog.intro':
      'Guías de cálculo con ejemplos resueltos para contratistas y presupuestadores: fórmulas, conversiones de unidades, cruce entre sistemas de unidades y consejos de pedido — cada ejemplo verificado con las calculadoras de MixTally.',
    'blog.filterNav': 'Filtrar artículos por categoría',
    'blog.filterAll': 'Todos los artículos',
    'blog.category.concrete': 'Concreto',
    'blog.category.masonry': 'Albañilería',
    'blog.category.paint': 'Pintura',
    'blog.category.estimation': 'Presupuestos',
    'blog.emptyTitle': 'Aún no hay artículos en esta categoría',
    'blog.emptyBody': 'Elija otra categoría para ver el resto del blog.',
    'blog.readArticle': 'Leer artículo',
    'blog.readingTime': '{minutes} min de lectura',
    'blog.publishedLabel': 'Publicado',
    'blog.updatedLabel': 'Actualizado',
    'blog.tocTitle': 'En esta página',
    'blog.breadcrumbBlog': 'Blog',
    'blog.relatedArticles': 'Artículos relacionados',
    // ── Guía de la calculadora de losa de concreto ───────────────────────
    // TODO(needs native review): todas las claves de este bloque.
    'concrete.guide.title': 'Guía de la calculadora de losa de concreto',
    'concrete.guide.intro':
      'Ya sea que vaya a vaciar una losa de concreto para patio residencial, banqueta, base de equipo o garaje independiente, calcular el volumen estimado es fundamental para evitar juntas frías y sobrantes de material. Esta guía resume las fórmulas geométricas estándar, los márgenes de desperdicio habituales en obra y consejos prácticos de dosificación.',
    'concrete.guide.howTitle': 'Cómo calcular el concreto para una losa',
    'concrete.guide.unitsPara':
      'El concreto se mide y se vende en <strong>yardas cúbicas</strong> (yd³) en Estados Unidos y en <strong>metros cúbicos</strong> (m³) en el resto del mundo. Para calcular el volumen necesario para una losa rectangular:',
    'concrete.guide.step1': '<strong>Mida el largo y el ancho</strong> en metros (o en pies).',
    'concrete.guide.step2': '<strong>Determine el espesor de la losa</strong> en centímetros (o en pulgadas).',
    'concrete.guide.step3':
      '<strong>Convierta el espesor a metros</strong> dividiendo entre 100 (o a pies dividiendo entre 12).',
    'concrete.guide.step4':
      '<strong>Multiplique largo × ancho × espesor</strong> para obtener los metros cúbicos (o los pies cúbicos).',
    'concrete.guide.step5':
      '<strong>Convierta los metros cúbicos a yardas cúbicas multiplicando por 1,308</strong> (o desde pies cúbicos dividiendo entre 27) solo si necesita el equivalente del sistema estadounidense.',
    'concrete.guide.step6':
      '<strong>Agregue un margen de desperdicio</strong> del 10% para compensar la desigualdad del terreno y la flexión de las cimbras.',
    'concrete.guide.formulaTitle': 'Fórmula del volumen de concreto',
    'concrete.guide.formulaImperialLabel': 'Fórmula imperial (yardas cúbicas)',
    'concrete.guide.formulaImperial':
      'Volumen (yd³) = [ Largo (ft) × Ancho (ft) × (Espesor (in) ÷ 12) ] ÷ 27 × (1 + % de desperdicio)',
    'concrete.guide.formulaMetricLabel': 'Fórmula métrica (metros cúbicos)',
    'concrete.guide.formulaMetric':
      'Volumen (m³) = Largo (m) × Ancho (m) × (Espesor (cm) ÷ 100) × (1 + % de desperdicio)',
    'concrete.guide.exampleTitle': 'Ejemplo resuelto',
    'concrete.guide.exampleIntroMetric':
      'Suponga que va a vaciar un patio de 6 metros de largo por 3 metros de ancho con un espesor estándar de 10 cm:',
    'concrete.guide.exampleStep1Metric': '1. Convertir el espesor: 10 cm ÷ 100 = 0,1 m',
    'concrete.guide.exampleStep2Metric': '2. Calcular el volumen base: 6 m × 3 m × 0,1 m = 1,8 m³',
    'concrete.guide.exampleStep3Metric': '3. Agregar 10% de margen: 1,8 m³ × 1,1 = 1,98 m³',
    'concrete.guide.exampleStep4Metric':
      '4. Equivalente en sacos: 1,98 m³ ≈ 69,92 ft³ ÷ 0,60 ft³ = 117 sacos de 80 lb (≈ 36,3 kg)',
    'concrete.guide.exampleNoteMetric':
      'Para entrega a granel el pedido se redondea a 2,0 m³. Para concreto en sacos hacen falta 117 sacos de 80 lb (≈ 36,3 kg) o 156 sacos de 60 lb (≈ 27,2 kg).',
    'concrete.guide.extraTitle': '¿Cuánto concreto extra debo pedir?',
    'concrete.guide.extraIntro':
      'Quedarse corto de concreto durante un vaciado es la peor pesadilla de un contratista: obliga a una entrega de emergencia y arriesga una "junta fría" débil y poco estética, donde el concreto fresco fragua contra concreto que ya endureció. Las recomendaciones estándar del oficio sugieren:',
    'concrete.guide.extraLi1': '<strong>Losas estándar sobre terreno plano:</strong> pida <strong>10% extra</strong>.',
    'concrete.guide.extraLi2':
      '<strong>Zapatas profundas o excavaciones irregulares:</strong> pida <strong>12% a 15% extra</strong> por el desprendimiento de suelo y las variaciones de la zanja.',
    'concrete.guide.extraLi3':
      '<strong>Terrazas elevadas prefabricadas lisas:</strong> pida <strong>5% extra</strong>.',
    'concrete.guide.considerationsTitle': 'Consideraciones importantes',
    'concrete.guide.surchargeTitle': 'Recargos mínimos por pedido pequeño de concreto usinado',
    'concrete.guide.surchargeBody':
      'La mayoría de los proveedores de concreto usinado exigen un pedido mínimo (normalmente de 4 a 5 yardas cúbicas, es decir, 3 a 4 m³). Los pedidos por debajo de ese umbral pagan cargos de entrega por carga pequeña.',
    'concrete.guide.subgradeTitle': 'Compactación del terreno de asiento',
    'concrete.guide.subgradeBody':
      'Una base de 4 pulgadas (10 cm) de grava compactada (piedra triturada #57 o base de camino) evita el asentamiento del terreno, el levantamiento por heladas y las grietas no controladas de la losa.',

    // ── Guía de la calculadora de pintura ────────────────────────────────
    // TODO(needs native review): todas las claves de este bloque.
    'paint.guide.title': 'Cómo calcular la pintura para muros y techos interiores',
    'paint.guide.intro':
      'Estimar la pintura arquitectónica interior requiere determinar el área neta pintable de yeso o tablaroca. Un galón estadounidense estándar de pintura látex o acrílica interior cubre aproximadamente 32,5 a 37,2 m² (350 a 400 ft²) sobre tablaroca lisa ya imprimada (es decir, unos 8,5 a 10 m² por litro). La tablaroca nueva sin imprimar, los techos texturizados o el estuco absorben más producto y reducen el rendimiento a unos 6 a 7,5 m²/L.',
    'paint.guide.whyTwoCoatsTitle': 'Por qué se aplican dos manos como estándar',
    'paint.guide.whyTwoCoatsBody':
      'Dos manos logran un espesor de película uniforme (espesor en milésimas), ocultan parches o pigmentos contrastes y logran el brillo real del fabricante (huevo, satinado, semibrillo). Aunque algunas pinturas comerciales se anuncian como "cubierta en una sola mano", los contratistas profesionales de pintura especifican consistentemente dos manos acabadas sobre la imprimación, tanto por garantía como por resistencia al lavado.',
    'paint.guide.deductionTitle': 'Deducciones estándar por huecos',
    'paint.guide.deductionBody':
      'Los presupuestos de arquitectura descuentan 2,0 m² (21 ft²) por cada puerta interior estándar (0,91 × 2,13 m) y 1,4 m² (15 ft²) por cada ventana corriente o de guillotina (0,91 × 1,52 m). Para ventanales amplios o puertas corredizas de patio, mida las dimensiones reales y descuente manualmente.',

    // ── Guía de la calculadora de ladrillos ──────────────────────────────
    // TODO(needs native review): todas las claves de este bloque.
    'brick.guide.intro':
      'Esta calculadora de ladrillos estima cuántos ladrillos necesita para un muro a partir del largo y el alto del muro, las dimensiones del ladrillo, el espesor de la junta de mortero, el número de hiladas y el margen de desperdicio. Las dimensiones y los márgenes del muro se ingresan directamente, mientras que las dimensiones del ladrillo y el espesor de la junta se cargan desde el preset elegido. Con esos valores informa el área de cara del muro, un margen de mortero para planeación y, opcionalmente, el costo del material, junto con una visualización 3D interactiva del muro de mampostería. Se admiten dimensiones métricas e imperiales en todo el proceso y cada resultado se actualiza al modificar cualquier entrada.',
    'brick.guide.howManyTitle': '¿Cuántos ladrillos necesito para un muro?',
    'brick.guide.howManyIntro':
      'El desglose de ladrillos de un muro sigue los mismos cinco pasos, ya lo calcule a mano o con la calculadora de arriba:',
    'brick.guide.howManyStep1':
      '<strong class="text-slate-900 dark:text-white font-semibold">Calcule el área de cara del muro</strong> multiplicando el largo por el alto del muro.',
    'brick.guide.howManyStep2':
      '<strong class="text-slate-900 dark:text-white font-semibold">Determine el área efectiva de cara del ladrillo</strong> sumando el espesor de la junta de mortero a la largo y alto del ladrillo y multiplicando ambos resultados.',
    'brick.guide.howManyStep3':
      '<strong class="text-slate-900 dark:text-white font-semibold">Divida el área del muro entre el área efectiva de cara del ladrillo</strong> para obtener la cantidad base de ladrillos.',
    'brick.guide.howManyStep4':
      '<strong class="text-slate-900 dark:text-white font-semibold">Multiplique por las hiladas adicionales</strong> — un muro de doble hilada necesita el doble de ladrillos que uno de hilada simple con la misma área de cara.',
    'brick.guide.howManyStep5':
      '<strong class="text-slate-900 dark:text-white font-semibold">Agregue un margen de desperdicio</strong> por cortes, roturas y manejo para llegar al número de ladrillos a pedir.',
    'brick.guide.methodologyTitle': 'Cómo calcular los ladrillos de un muro',
    'brick.guide.methodologyIntro':
      'Las fórmulas siguientes son las mismas que ejecuta esta calculadora. Producen una estimación de planeación a partir de las dimensiones que ingresa, usando la terminología de área de cara del muro, área efectiva del ladrillo, ladrillos base, ladrillos de desperdicio y ladrillos totales que se muestra en el desglose del cálculo.',
    'brick.guide.step1Title': 'Paso 1: calcular el área del muro',
    'brick.guide.step1Formula': 'área de cara del muro = largo del muro × alto del muro',
    'brick.guide.step1Example': 'ejemplo: 8 m × 2,5 m = 20 m² (imperial: ft × ft = ft²)',
    'brick.guide.step2Title': 'Paso 2: tener en cuenta las dimensiones del ladrillo y las juntas',
    'brick.guide.step2Formula1': 'largo efectivo del ladrillo = largo del ladrillo + espesor de la junta',
    'brick.guide.step2Formula2': 'alto efectivo del ladrillo = alto del ladrillo + espesor de la junta',
    'brick.guide.step2Formula3': 'área efectiva del ladrillo = largo efectivo × alto efectivo',
    'brick.guide.step2Formula4': 'ladrillos por unidad de área = 1 ÷ área efectiva del ladrillo',
    'brick.guide.step2Note':
      'Un ladrillo modular (194 mm × 57 mm) colocado con junta de 10 mm cubre una cara efectiva de 204 mm × 67 mm, es decir, unos 73 ladrillos por m². En el sistema imperial, el preset modular (7⅝ in × 2¼ in) con junta de ⅜ in cubre 8 in × 2⅝ in, unas 6,86 ladrillos por ft².',
    'brick.guide.step3Title': 'Paso 3: calcular la cantidad base de ladrillos',
    'brick.guide.step3Formula1': 'ladrillos de hilada simple = área de cara del muro × ladrillos por m² (redondeado)',
    'brick.guide.step3Formula2': 'ladrillos base = ladrillos de hilada simple × número de hiladas',
    'brick.guide.step4Title': 'Paso 4: agregar el margen de desperdicio',
    'brick.guide.step4Formula1': 'ladrillos de desperdicio = ladrillos base × % de desperdicio, redondeado hacia arriba',
    'brick.guide.step4Formula2': 'ladrillos totales = ladrillos base + ladrillos de desperdicio',
    'brick.guide.exampleTitle': 'Ejemplo resuelto de la calculadora de ladrillos',
    'brick.guide.exampleIntro':
      'Ejemplo ilustrativo únicamente: muestra cómo un conjunto de entradas recorre el cálculo anterior. Su resultado depende de sus dimensiones, el espesor de la junta, el número de hiladas y el margen de desperdicio; trátelo como una estimación de planeación y no como una respuesta fija para todo muro.',
    'brick.guide.exampleInputsLabel': 'Entradas',
    'brick.guide.exampleInputsMetaMetric': 'Métrico · hilada simple · 10% de desperdicio',
    'brick.guide.exampleInput1Metric': 'Largo del muro: 8 m · Alto del muro: 2,5 m',
    'brick.guide.exampleInput2Metric': 'Ladrillo: modular estándar · Junta: 10 mm',
    'brick.guide.exampleAreaMetric':
      'Área del muro: <span class="text-slate-900 dark:text-white font-bold">8 × 2,5 = 20 m²</span>',
    'brick.guide.exampleFaceMetric':
      'Cara efectiva del ladrillo: <span class="text-slate-900 dark:text-white font-bold">204 mm × 67 mm</span>',
    'brick.guide.exampleRateMetric':
      'Ladrillos por m²: <span class="text-slate-900 dark:text-white font-bold">≈ 73,16</span>',
    'brick.guide.exampleBaseMetric':
      'Cantidad base de ladrillos: <span class="text-slate-900 dark:text-white font-bold">≈ 1463 ladrillos</span>',
    'brick.guide.exampleWasteMetric':
      '10% de desperdicio: <span class="text-accent font-bold">≈ 147 ladrillos</span>',
    'brick.guide.exampleTotalMetric':
      'Total: <span class="text-accent font-bold">≈ 1610 ladrillos</span>',
    'brick.guide.exampleMortarMetric':
      'Mortero (supuesto de planeación): <span class="text-slate-900 dark:text-white font-bold">13 sacos Tipo N de 80 lb (≈ 36,3 kg)</span>',
    'brick.guide.exampleNoteMetric':
      'Redondear la tasa a 73,16 ladrillos por m² no cambia este resultado: el área efectiva sin redondear da los mismos 1463 ladrillos base.',
    'brick.guide.mortarTitle': '¿Cuánto mortero necesito?',
    'brick.guide.mortarIntro':
      'La calculadora convierte el total de ladrillos en sacos de 80 lb de mortero Tipo N premezclado usando un supuesto de planeación de aproximadamente <strong class="text-slate-900 dark:text-white font-semibold">130 ladrillos modulares por saco</strong>, y muestra el volumen aproximado de mezcla seca junto al número de sacos. Este es un supuesto de planeación de esta herramienta, no una norma de construcción universal.',
    'brick.guide.mortarCaveat':
      'Los requerimientos reales de mortero varían según las dimensiones del ladrillo, el espesor de la junta, la construcción del muro, la mano de obra y el rendimiento del producto. La cantidad de mortero mostrada aquí es una estimación para planeación: confirme la cobertura del producto que piensa comprar y mantenga un margen por las condiciones de obra.',
    'brick.guide.wytheTitle': 'Hilada simple vs. doble hilada',
    'brick.guide.wytheP1':
      'Una <strong class="text-slate-900 dark:text-white font-semibold">hilada simple</strong> es una sola capa (también llamada hoja o piel) de ladrillo, el espesor de una hilada colocada cara a cara. Una <strong class="text-slate-900 dark:text-white font-semibold">doble hilada</strong> son dos capas de ladrillo colocadas juntas, de modo que se levantan dos hojas por cada m² de cara del muro.',
    'brick.guide.wytheP2':
      'La calculadora multiplica la cantidad base de ladrillos por el número de hiladas elegido, por lo que elegir dos hiladas duplica aproximadamente los ladrillos y la estimación de mortero para la misma área. Seleccione la opción que coincida con el muro que planea; la herramienta solo informa cantidades de material y no evalúa si un muro en particular es estructuralmente suficiente o cumple la norma.',
    'brick.guide.sizesTitle': 'Medidas de ladrillo y juntas de mortero',
    'brick.guide.sizesP1':
      'La calculadora ofrece tres presets de ladrillo — <strong class="text-slate-900 dark:text-white font-semibold">Modular</strong>, <strong class="text-slate-900 dark:text-white font-semibold">Queen</strong> y <strong class="text-slate-900 dark:text-white font-semibold">King</strong>. Cada preset carga un largo y alto de ladrillo coincidentes más un espesor de junta predeterminado, en unidades métricas (mm) o imperiales (in) según el control de unidades, de modo que cambiar de preset modifica la cara efectiva del ladrillo y el conteo resultante.',
    'brick.guide.sizesP2':
      'El espesor de la junta de mortero forma parte de la cara efectiva del ladrillo, por lo que afecta directamente la cantidad estimada. Una junta más gruesa aumenta el área que cubre cada ladrillo y reduce el conteo por unidad de muro; una junta más delgada hace lo contrario. El espesor de junta en uso se muestra debajo del muro 3D y en el desglose del cálculo, junto con los ladrillos por unidad de área que produce.',
    'brick.guide.bondTitle': 'Consideraciones sobre el aparejo del ladrillo',
    'brick.guide.bondP1':
      'El patrón en que se colocan los ladrillos se llama aparejo. Entre los ejemplos comunes están el <strong class="text-slate-900 dark:text-white font-semibold">aparejo a soga</strong> (todas las hiladas van a soga con desplazamientos de media junta), el <strong class="text-slate-900 dark:text-white font-semibold">aparejo inglés</strong> (hiladas alternas a soga y a tizón) y el <strong class="text-slate-900 dark:text-white font-semibold">aparejo flamenco</strong> (sogas y tizones alternando dentro de cada hilada).',
    'brick.guide.bondP2':
      'El aparejo y la distribución pueden afectar los cortes, el detalle y el uso de material en esquinas, huecos y cambios de hilada. Esta calculadora estima la cantidad principalmente a partir de las dimensiones del muro, las dimensiones del ladrillo, el espesor de la junta y el número de hiladas, más el margen de desperdicio elegido; no modela un patrón de aparejo específico y no incluye un selector de aparejo.',

    'blog.backToListing': 'Todos los artículos',

    // ── Redacción métrica (solo con `isMetric && locale !== 'en'`) ────────
    // TODO(needs native review): todas las claves de este bloque.
    'concrete.headerBodyMetric':
      'Calcule metros cúbicos, litros, sacos de mezcla prefabricada y pedidos a proveedores con verificación dimensional 3D en tiempo real y fórmulas matemáticas transparentes.',
    'concrete.trucksMetric': '~{count} camiones (tambor de ~6,9 m³)',
    'concrete.baseNetMetric': '≈ {v} m³ neto',
    'concrete.bags80Metric': 'Sacos (80 lb ≈ 36,3 kg)',
    'concrete.orBags60Metric': 'o {count} sacos (60 lb ≈ 27,2 kg)',
    'concrete.copy.bagsMetric':
      'Concreto prefabricado en sacos: {b80} sacos de 80 lb (≈ 36,3 kg) o {b60} de 60 lb (≈ 27,2 kg)',
    'concrete.copy.trucksMetric': 'Entregas de concreto premezclado: ~{count} viajes (tambor de ~6,9 m³)',
    'concrete.yieldFactorsValue': '80 lb = 0,60 ft³ · 60 lb = 0,45 ft³',
    'concrete.yieldFactorsValueMetric':
      '80 lb ≈ 36,3 kg = 0,017 m³ · 60 lb ≈ 27,2 kg = 0,013 m³',
    'paint.headerBodyMetric':
      'Calcule litros de pintura, cubetas comerciales de 19 litros y requisitos de cobertura con deducción de aberturas y visualización 3D en corte del ambiente en tiempo real.',
    // TODO(needs native review): pack templates now carry a {size} param (es packs: 19 L, 4 L).
    'paint.pailsOf5Metric': '{count} × {size} L',
    'paint.oneGalCansMetric': 'Latas de {size} L',
    'paint.extraCansMetric': '+ {count} L adicionales',
    'paint.cansTotalMetric': '{count} L en total',
    'paint.copy.packagingMetric': 'Desglose de embalaje: {p} + {e} L',
    'paint.preventsOverbuyMetric': 'Evita comprar pintura de más',
    'brick.bagsLabelMetric': 'sacos prefabricados de 80 lb (≈ 36,3 kg)',
    'brick.dryMixMetric': '~{v} m³ de mezcla seca',
    'brick.typeNBagsMetric': 'sacos tipo N de 80 lb (≈ 36,3 kg).',
    'brick.copy.mortarMetric': 'Mortero tipo N (sacos de 80 lb ≈ 36,3 kg): {bags} sacos (~{m3} m³)',
  },
  pt: {
    'common.language': 'Idioma',
    'common.changeLanguage': 'Alterar idioma',
    'common.home': 'Início',
    'common.calculators': 'Calculadoras',
    'common.breadcrumb': 'Navegação estrutural',
    'common.copyEstimate': 'Copiar orçamento',
    'common.shareProject': 'Compartilhar projeto',
    'common.printSheet': 'Imprimir planilha',
    'common.relatedCalculators': 'Calculadoras relacionadas',
    'common.relatedConstructionCalculators': 'Calculadoras de construção relacionadas',
    'common.returnHome': 'Voltar para a página inicial',
    'common.units': 'Unidades:',
    'common.copied': 'Estimativa de medição copiada para a área de transferência',
    'common.shared': 'URL do projeto para compartilhar copiada para a área de transferência',
    'common.copyGenerated': 'Gerado em {date} pela MixTally Construction Technology',
    'volumeUnit.m3': 'm³',
    'volumeUnit.yd3': 'yd³',
    // TODO(needs native review)
    'scene.interactiveModel': 'Modelo 3D interativo',
    'scene.resetView': 'Redefinir visão',
    'scene.resetCamera': 'Redefinir visão da câmera',
    'scene.orbitHint': 'Órbita: clique esquerdo / arrastar com o dedo',
    'scene.zoomHint': 'Zoom: rolar / pinçar',

    'nav.overview': 'Visão geral',
    'nav.calculators': 'Calculadoras',
    'nav.guides': 'Guias',
    'nav.blog': 'Blog',
    'nav.about': 'Sobre',
    'nav.directoryAllTools': 'Diretório (todas as ferramentas)',
    'nav.concreteSlab': 'Laje de concreto',
    'nav.brickMortar': 'Tijolo e argamassa',
    'nav.architecturalPaint': 'Tinta arquitetônica',
    'nav.allCalculatorsDirectory': 'Diretório de todas as calculadoras',
    'nav.concreteSlabCalculator': 'Calculadora de concreto para laje',
    'nav.brickMortarCalculator': 'Calculadora de tijolo e argamassa',
    'nav.paintCalculator': 'Calculadora de tinta por m²',
    'nav.fieldGuides': 'Guias de campo',
    'nav.aboutMixTally': 'Sobre a MixTally',
    'nav.contactSupport': 'Suporte e contato',
    'nav.constructionDisclaimer': 'Aviso de responsabilidade',

    'header.homepageLabel': 'Página inicial da MixTally',
    'header.mainNavigation': 'Navegação principal',
    'header.unitSystemSelector': 'Seletor de sistema de unidades',
    'header.imperial': 'Imperial (ft/in)',
    'header.metric': 'Métrico (m/mm)',
    'header.switchToLightMode': 'Alternar para o modo claro',
    'header.switchToDarkMode': 'Alternar para o modo escuro',
    'header.toggleMobileMenu': 'Abrir ou fechar o menu mobile',

    'notFound.eyebrow': 'Erro 404 · Dimensão fora dos limites',
    'notFound.title': 'Especificação solicitada não encontrada',
    'notFound.body':
      'A página da calculadora ou o recurso solicitado não existe ou foi movido dentro do diretório do projeto.',
    'notFound.returnOverview': 'Voltar para a visão geral',
    'notFound.browseDirectory': 'Explorar o diretório de calculadoras',

    'error.eyebrow': 'Exceção de execução capturada',
    'error.title': 'Motor de cálculo interrompido',
    'error.body':
      'Ocorreu um erro inesperado durante o recálculo de estados ou a inicialização da geometria 3D. Seu navegador capturou a exceção com segurança.',
    'error.retry': 'Tentar o cálculo novamente',
    'error.returnHome': 'Voltar para a página inicial',

    'diagram.title': 'Diagrama de fluxo técnico',
    'diagram.concreteTakeoff': 'Medição de laje de concreto',
    'diagram.brickTakeoff': 'Medição de assentamento em alvenaria',
    'diagram.paintTakeoff': 'Medição de tinta e revestimento',
    'diagram.dimensions': 'Dimensões',
    'diagram.lwDepth': 'C × L × Prof.',
    'diagram.baseVolume': 'Volume base',
    'diagram.netVolume': 'Líq. ft³ / m³',
    'diagram.orderTotal': 'Total do pedido',
    'diagram.orderValue': '+ Desperdício % → yd³ / Caminhões',
    'diagram.netVolumeMetric': 'Líq. m³',
    'diagram.orderValueMetric': '+ Desperdício % → m³',
    'diagram.wallArea': 'Área da parede',
    'diagram.wallAreaValue': 'Comprimento × Altura',
    'diagram.brickCount': 'Quantidade de tijolos',
    'diagram.brickCountValue': 'Alvenaria frontal + desperdício',
    'diagram.mortarYield': 'Rendimento de argamassa',
    'diagram.mortarYieldValue': 'Juntas de leito/cabeça → sacos',
    'diagram.surfaceArea': 'Área de superfície',
    'diagram.surfaceAreaValue': 'Perímetro × Altura',
    'diagram.netCoverage': 'Cobertura líquida',
    'diagram.netCoverageValue': 'Menos aberturas',
    'diagram.paintQuantity': 'Quantidade de tinta',
    'diagram.paintQuantityValue': 'Demãos ÷ rendimento',

    'footer.tagline':
      'Estimadores de materiais de construção e calculadoras espaciais interativas em 3D. Divisões matemáticas transparentes para o planejamento de obra e a compra de materiais.',
    'footer.badge': 'Plataforma de estimativas para planejamento e compras',
    'footer.headingCalculators': 'Calculadoras',
    'footer.allCalculators': 'Todas as calculadoras',
    'footer.headingResources': 'Recursos',
    'footer.headingLegal': 'Legal e políticas',
    'footer.disclaimer': 'Aviso de responsabilidade',
    'footer.privacyPolicy': 'Política de privacidade',
    'footer.termsOfUse': 'Termos de uso',
    'footer.cookiePolicy': 'Política de cookies',
    'footer.advertisingDisclosure': 'Divulgação de publicidade',
    'footer.noticeLead': 'Aviso de planejamento de obra:',
    'footer.noticeBody':
      'Os cálculos fornecidos pela MixTally são estimativas matemáticas de quantidades e materiais, destinadas a planejamento volumétrico, projeções de compra e coordenação de medições. Eles não constituem engenharia estrutural licenciada, cálculos de cargas, análises geotécnicas de fundação nem especificações arquitetônicas certificadas. Confirme as medidas de campo com inspeções no local e consulte um engenheiro civil ou estrutural licenciado para decisões críticas de segurança e elementos portantes.',
    'footer.readFullDisclaimer': 'Ler o aviso completo',
    'footer.copyright': '© {year} MixTally. Todos os direitos reservados.',
    'footer.bottomFormula': 'Medições de materiais baseadas em fórmulas',
    'footer.bottomGeometry': 'Geometria processada no navegador',
    'footer.bottomTelemetry': 'Sem telemetria',

    'consent.dialogLabel': 'Preferências de consentimento de cookies e privacidade',
    'consent.title': 'Preferências de privacidade e armazenamento',
    'consent.dismissLabel': 'Fechar o aviso usando apenas cookies essenciais',
    'consent.body':
      'A MixTally usa o armazenamento local essencial do navegador para manter as dimensões das calculadoras, as unidades (Imperial/Métrico) e o modo escuro. Também podemos usar análises de dados focadas em privacidade e parceiros de publicidade para manter nossas ferramentas de engenharia gratuitas.',
    'consent.essentialTitle': 'Armazenamento essencial',
    'consent.essentialBody': 'Preferências de unidade, tema e memória das calculadoras (sempre ativo).',
    'consent.analyticsTitle': 'Análises anônimas',
    'consent.analyticsBody': 'Métricas agregadas de uso do site para melhorar a precisão das calculadoras.',
    'consent.adsTitle': 'Personalização de anúncios',
    'consent.adsBody': 'Permite publicidade contextual e personalizada de parceiros.',
    'consent.saveChoices': 'Salvar escolhas',
    'consent.privacyPolicy': 'Política de privacidade',
    'consent.cookiePolicy': 'Política de cookies',
    'consent.preferences': 'Preferências',
    'consent.essentialOnly': 'Somente essenciais',
    'consent.acceptAll': 'Aceitar todos',

    'home.categoriesEyebrow1': 'Ecossistema arquitetônico',
    'home.categoriesEyebrow2': 'Categorias de ofício',
    'home.categoriesTitle': 'Ferramentas do jeito que você constrói.',
    'home.categoriesBody':
      'Áreas de cálculo de precisão criadas especificamente para concreto estrutural, assentamento em alvenaria e revestimentos arquitetônicos de superfície.',
    'home.activeWorkspace': 'Área ativa',
    'home.concreteBadge': 'Concreto estrutural',
    'home.concreteTitle': 'Laje e volume de concreto',
    'home.concreteBody':
      'Calcule jardineiras cúbicas, cargas de betoneira e sacos de concreto 80 lb/60 lb, com margem de brita no subleito e cálculo de juntas de dilatação.',
    'home.openConcrete': 'Abrir área de concreto',
    'home.masonryBadge': 'Alvenaria e paredes',
    'home.masonryTitle': 'Estimativa de tijolo e argamassa',
    'home.masonryBody':
      'Calcule a quantidade de tijolos aparentes e de sacos de argamassa Type N com assentamento em espiga ao vivo nos formatos Modular, Queen e King.',
    'home.openBrick': 'Abrir área de tijolos',
    'home.paintBadge': 'Superfícies e revestimentos',
    'home.paintTitle': 'Estimativa de tinta arquitetônica',
    'home.paintBody':
      'Calcule galões e latas comerciais de 5 gal com dedução de portas e janelas, cobertura em várias demãos e corte tridimensional do ambiente.',
    'home.openPaint': 'Abrir área de tinta',
    'home.concreteAlt': 'Equipe despejando concreto sobre uma malha de armadura para formar uma laje estrutural',
    'home.masonryAlt': 'Parede de tijolos vermelhos em espiga com juntas de argamassa',
    'home.paintAlt': 'Parede interna recém-pintada ao lado de latas de tinta e um rolo',

    'home.productionEyebrow1': 'Suíte de produção',
    'home.productionEyebrow2': 'Calculadoras ativas',
    'home.productionTitle': 'Calculadoras de construção 3D em produção',
    'home.productionBody':
      'Modelos espaciais 3D interativos combinados com fórmulas matemáticas rigorosas e medições instantâneas para copiar/imprimir.',
    'home.liveWorkspace': 'Área disponível',
    'home.launchCalculator': 'Abrir calculadora',

    'home.workflowEyebrow1': 'Fluxo de engenharia',
    'home.workflowEyebrow2': 'Pipeline de cálculo transparente',
    'home.workflowTitle': 'Veja o cálculo, não apenas o número.',
    'home.workflowBody':
      'A MixTally conecta as dimensões físicas da obra diretamente à geometria paramétrica 3D e a fórmulas matemáticas verificadas para fornecer estimativas de planejamento claras.',
    'home.step1Label': '01. DIMENSÕES',
    'home.step1Title': 'Medidas de campo',
    'home.step1Body':
      'Informe medidas reais em unidades imperiais ou métricas. Valores decimais arbitrários são aceitos, com validação de limites instantânea.',
    'home.step2Label': '02. MODELO ESPACIAL 3D',
    'home.step2Title': 'Visualização paramétrica',
    'home.step2Body':
      'As coordenadas da malha escalam dinamicamente nos eixos X, Y e Z. As chamadas de dimensão verificam visualmente as proporções.',
    'home.step3Label': '03. MOTOR DE FÓRMULAS',
    'home.step3Title': 'Matemática de volume e desperdício',
    'home.step3Body':
      'Equações geométricas padrão combinadas com margens de ofício configuráveis para desníveis do subleito e perdas de corte.',
    'home.step4Label': '04. MEDIÇÃO DO PEDIDO',
    'home.step4Title': 'Unidades de compra',
    'home.step4Body':
      'Os volumes se traduzem imediatamente em unidades comerciais reais: cargas de betoneira, sacos de concreto pronto ou latas comerciais.',

    'home.faqEyebrow': 'Base de conhecimento de campo',
    'home.faqTitle': 'Princípios práticos de medição de obras',
    'home.faqBody':
      'Perguntas frequentes sobre desníveis do subleito, fatores de desperdício, margens de argamassa e deduções de aberturas.',
    'home.faq1Question': 'Por que é preciso acrescentar uma margem de pedido nas lajes de concreto?',
    'home.faq1Answer':
      'Subleitos escavados raramente ficam perfeitamente nivelados. Pequenos buracos e depressões de até 1/2 polegada num pátio de 20×20 ft aumentam o consumo de concreto em quase 0,6 jardineira cúbica. A fôrma de madeira também cede levemente para fora sob a pressão hidrostática do concreto fresco. Acrescentar de 5% a 10% de margem de pedido evita junta fria causada por emergências de concreto insuficiente.',
    'home.faq2Question': 'Quantos tijolos modulares são necessários por metro quadrado de parede?',
    'home.faq2Answer':
      'Tijolos aparentes modulares padrão (7-5/8" × 2-1/4" × 3-5/8") com junta de leito e cabeça padrão de 3/8" resultam em uma face efetiva de assentamento de 8" × 2-2/3". Matematicamente, isso equivale a aproximadamente 6,75 a 7,0 tijolos por metro quadrado de parede de uma fiada.',
    'home.faq3Question': 'Quando devem ser deduzidas as aberturas na estimativa de tinta?',
    'home.faq3Answer':
      'Portas internas padrão medem tipicamente ~21 sq ft (2,0 m²) e janelas residenciais padrão ocupam ~15 sq ft (1,4 m²). Deduzir as principais aberturas evita compras excessivas de tinta em projetos com vários ambientes.',
    'home.faq4Question': 'Como o rendimento dos sacos se compara às betoneiras entregues?',
    'home.faq4Answer':
      'Uma jardineira cúbica contém 27 pés cúbicos. Um saco padrão de concreto pronto de 80 lb rende aproximadamente 0,60 pé cúbico, ou seja, são necessários 45 sacos de 80 lb (ou 60 sacos de 60 lb) para fazer uma jardineira cúbica. Para concretagens acima de 2 jardineiras cúbicas, as betoneiras entregues costumam sair mais econômicas.',

    'directory.eyebrow': 'Diretório de calculadoras em produção',
    'directory.title': 'Calculadoras de construção',
    'directory.body':
      'Explore estimadores de materiais interativos em 3D e ferramentas de medição para planejamento, organizadas por disciplina de obra.',
    'directory.allCalculators': 'Todas as calculadoras ({count})',
    'directory.searchPlaceholder': 'Buscar por material ou ofício...',
    'directory.productionReady': 'Pronta para produção',
    'directory.launchWorkspace': 'Abrir área de trabalho',

    'category.concrete-masonry.label': 'Concreto e alvenaria',
    'category.concrete-masonry.description':
      'Lajes concretadas, sapatas estruturais, pilares Sonotube e medições de tijolo aparente modular.',
    'category.surfaces-finishes.label': 'Superfícies e acabamentos',
    'category.surfaces-finishes.description':
      'Revestimentos de tinta arquitetônica, áreas de ambientes, gesso, pisos e revestimentos de prancha.',
    'category.landscaping-aggregates.label': 'Paisagismo e agregados',
    'category.landscaping-aggregates.description':
      'Subleitos de brita compactada, toneladas de pedra triturada, cobertura morta e volumes de terra peneirada.',
    'category.cost-estimation.label': 'Custos e estimativas de projeto',
    'category.cost-estimation.description':
      'Preços de materiais itemizados, comparação de orçamentos de fornecedores e budgets de medição de obra.',

    'tool.concrete-slab-calculator.name': 'Calculadora de laje de concreto',
    'tool.concrete-slab-calculator.shortName': 'Laje de concreto',
    'tool.concrete-slab-calculator.categoryLabel': 'Concreto e alvenaria',
    'tool.concrete-slab-calculator.description':
      'Calcule o volume de concreto, as quantidades de materiais e as margens de planejamento com um inspetor de laje paramétrico 3D interativo.',
    'tool.concrete-slab-calculator.tagline':
      'Medição volumétrica com visualização dimensional 3D interativa.',
    'tool.concrete-slab-calculator.imageAlt':
      'Malha de aço de armadura e fôrmas de madeira preparadas para concretagem de laje',
    'tool.brick-mortar-calculator.name': 'Calculadora de tijolo e argamassa',
    'tool.brick-mortar-calculator.shortName': 'Alvenaria de tijolos',
    'tool.brick-mortar-calculator.categoryLabel': 'Concreto e alvenaria',
    'tool.brick-mortar-calculator.description':
      'Calcule tijolos aparentes modulares, a área da parede em pés quadrados, a margem de argamassa de leito e os sacos de argamassa Type N com assentamento 3D dinâmico.',
    'tool.brick-mortar-calculator.tagline': 'Assentamento paramétrico 3D e medição de argamassa.',
    'tool.brick-mortar-calculator.imageAlt': 'Close em parede de tijolos vermelhos mostrando as juntas de argamassa entre as peças',
    'tool.paint-calculator.name': 'Calculadora de tinta arquitetônica',
    'tool.paint-calculator.shortName': 'Tinta e revestimentos',
    'tool.paint-calculator.categoryLabel': 'Superfícies e acabamentos',
    'tool.paint-calculator.description':
      'Calcule galões de tinta e latas comerciais de 5 galões com dedução de portas e janelas, cobertura em várias demãos e visualização 3D em corte do ambiente.',
    'tool.paint-calculator.tagline':
      'Medição da superfície líquida da parede com dedução de aberturas arquitetônicas.',
    'tool.paint-calculator.imageAlt': 'Pincéis e um rolo apoiados numa bandeja de tinta',

    'viz.3d-slab': 'laje 3d',
    'viz.3d-wall': 'parede 3d',
    'viz.3d-room': 'ambiente 3d',
    'viz.3d-footing': 'sapata 3d',
    'viz.3d-column': 'pilar 3d',
    'viz.none': 'sem 3d',

    'hero.badge': 'Motor de estimativa paramétrica',
    'hero.titleLine1': 'Cálculos de construção,',
    'hero.titleAccent': 'de forma visual.',
    'hero.body':
      'Calcule quantidades de materiais, explore as dimensões em 3D e entenda os premissos por trás de cada estimativa.',
    'hero.previewTitle': 'Prévia 3D da laje em tempo real',
    'hero.previewHint': 'Ajuste as dimensões',
    'hero.length': 'Comprimento',
    'hero.width': 'Largura',
    'hero.thickness': 'Espessura',
    'hero.estimatedTakeoff': 'Medição estimada:',
    'hero.bags': '({count} sacos)',
    'hero.exploreCalculators': 'Explorar calculadoras',
    'hero.browseGuides': 'Ver guias',
    'hero.viewport': 'Viewport 3D paramétrico',
    'hero.meshSync': 'Sincronização da malha ativa',

    'guides.eyebrow': 'Referência e guias de construção',
    'guides.title': 'Guias de campo e princípios de medição de materiais',
    'guides.body':
      'Guias técnicos aprofundados que explicam fórmulas de cálculo volumétrico, fatores de desperdício nominais, geometria de assentamento e práticas comerciais de pedido.',
    'guides.launchCalculator': 'Abrir calculadora',
    'guides.concreteBadge': 'Guia de concreto 01',
    'guides.concreteTitle': 'Como calcular o volume da laje de concreto e os pedidos de concreto usinado',
    'guides.concreteIntro':
      'O concreto concretado é medido e comprado em <strong>jardineiras cúbicas</strong> (no sistema de medidas dos EUA) ou em <strong>metros cúbicos</strong> (em países de sistema métrico). Como as dimensões de obra costumam ser anotadas em pés para comprimento e largura, mas em polegadas para a espessura da laje, a conversão correta de unidades é essencial:',
    'guides.concreteSubhead': 'Por que o desnível do subleito exige uma margem de pedido',
    'guides.concreteBody':
      'A escavação do terreno raramente fica perfeitamente plana. O subleito afunda, as fôrmas cedem para fora sob a pressão hidrostática do concreto fresco e as linhas de bomba retêm argamassa residual. Pedir a margem de segurança usual de 5% a 10% evita junta fria, que ocorre quando o concreto novo não pode ser assentado antes do lote anterior começar a travar.',
    'guides.concreteCaption': 'Subleito preparado com base de brita antes da concretagem da laje',
    'guides.concreteAlt': 'Dois trabalhadores com coletes de alta visibilidade apontando para pranchas de construção sobre uma mesa',
    'guides.concreteCaptionAlt': 'Base de brita espalhada ao longo de uma vala de fundação escorada',
    'guides.masonryBadge': 'Guia de alvenaria 02',
    'guides.masonryTitle': 'Medição de paredes de tijolo: geometria de assentamento e margens de argamassa',
    'guides.masonryIntro':
      'Estimar tijolos aparentes modulares exige considerar a espessura da junta de argamassa (nominalmente 3/8 de polegada ou 10 mm). Tijolos modulares padrão dos EUA medem 7-5/8" × 2-1/4" × 3-5/8". Somando as juntas de leito e cabeça, a pegada nominal efetiva passa a ser 8" × 2-2/3".',
    'guides.masonryBody1':
      'Isso resulta no clássico fator de estimativa em alvenaria de aproximadamente <strong>6,75 a 7,0 tijolos modulares por metro quadrado</strong> de superfície de parede de uma fiada. A cimento-alvenaria Type N é o padrão para revestimentos externos, pelo seu equilíbrio entre resistência de aderência à flexão e trabalhabilidade.',
    'guides.masonryAlt': 'Tijolos assentados em espiga com juntas de argamassa visíveis',
    'guides.paintBadge': 'Guia de revestimentos 03',
    'guides.paintTitle': 'Rendimentos de tinta arquitetônica e medições com várias demãos',
    'guides.paintIntro':
      'Tintas látex interiores arquitetônicas de qualidade rendem tipicamente entre 350 e 400 pés quadrados por galão sobre gesso acartonado já preparado. Deduzir as aberturas de janelas e portas garante uma compra precisa:',
    'guides.paintBullet1': 'Portas internas padrão deduzem aproximadamente 21 sq ft (2,0 m²).',
    'guides.paintBullet2': 'Janelas residenciais padrão deduzem aproximadamente 15 sq ft (1,4 m²).',
    'guides.paintBullet3': 'Superfícies sem primer ou texturizadas consomem de 20% a 30% mais tinta na primeira demão.',
    'guides.paintAlt': 'Pintor aplicando uma demão de tinta azul numa parede interna',
    'guides.concreteExample':
      'Exemplo prático: uma laje de pátio de 20 × 10 pés com 4 polegadas de espessura. Converta a espessura para pés (4 ÷ 12 = 0,333 ft), multiplique 20 × 10 × 0,333 = 66,67 ft³ e divida por 27 para obter 2,47 jardas cúbicas. Some 10% para base irregular e perdas e chegue a 2,72 jardas cúbicas; arredonde e peça 2,75 ou 3 jardas cúbicas. A 0,60 ft³ por saco de 80 lb, 1 jarda cúbica precisa de cerca de 45 sacos na mistura manual.',
    'guides.concreteTip':
      'Antes de o caminhão chegar, confirme a resistência em PSI (3 000–3 500 para pátios, 4 000 para garagens), o horário de entrega e o alcance da calha. Tenha ajudantes, desempenadeira, régua e água de cura prontos. Nunca adicione água ao caminhão para esticar a concretagem: reduz a resistência e causa fissuras.',
    'guides.masonryExample':
      'Exemplo prático: uma parede de tijolos de uma folha com 10 × 8 pés. A área bruta é 80 sq ft. Subtraia uma janela de 3 × 4 pés (12 sq ft) e restam 68 sq ft de alvenaria. Multiplique por 6,75 a 7,0 tijolos modulares por sq ft para 459 a 476 tijolos e some 5% para cortes e quebras, pedindo cerca de 480 a 500 tijolos. Considere cerca de um saco de argamassa de 70 lb para cada 35 tijolos e confira o rendimento no saco.',
    'guides.masonryTip':
      'A geometria da amarração importa mais que a contagem de tijolos. Meça o vão, assente uma fiada seca para conferir a junta e mantenha as juntas horizontais uniformes em 3/8 de polegada. Use tijolos do mesmo lote para manter cor e tamanho. Em paredes altas, confirme reforço e grauteamento com o código local antes de comprar material.',
    'guides.paintExample':
      'Exemplo prático: um quarto de 12 × 12 pés com pé-direito de 8 pés. O perímetro é 4 × 12 = 48 pés, então a área de parede é 48 × 8 = 384 sq ft. Subtraia uma porta de 21 sq ft e uma janela de 15 sq ft e restam 348 sq ft. Duas demãos a 375 sq ft por galão pedem (348 × 2) ÷ 375 = 1,86 galão, então compre 2 galões de tinta final. Some cerca de 1 galão de selador em drywall novo e um quarto de galão de esmalte semibrilho para porta e rodapés.',
    'guides.paintTip':
      'Compre toda a tinta de uma cor do mesmo lote. A tinta é misturada em lotes e diferenças leves de tom aparecem em paredes grandes. Guarde 10% a mais para retoques e anote o código de cor na tampa. Para cores escuras ou vivas, use selador pigmentado e conte com uma terceira demão.',
    'guides.faqTitle': 'Perguntas frequentes sobre cálculos de materiais',
    'guides.faq1Question': 'Quantos sacos de concreto preciso para 1 jarda cúbica?',
    'guides.faq1Answer':
      'Uma jarda cúbica precisa de 45 sacos de 80 lb ou 60 sacos de 60 lb. Cada saco de 80 lb rende cerca de 0,60 ft³ e cada saco de 60 lb cerca de 0,45 ft³.',
    'guides.faq2Question': 'Quanto concreto preciso para uma laje de 10×10 pés?',
    'guides.faq2Answer':
      'Uma laje de 10×10 pés com 4 polegadas precisa de 1,23 jarda cúbica antes das perdas, ou 1,36 jarda com 10% de margem (cerca de 62 sacos de 80 lb). Com 6 polegadas, precisa de 1,85 jarda, ou 2,04 jardas com perdas.',
    'guides.faq3Question': 'Quantos tijolos preciso para 100 pés quadrados?',
    'guides.faq3Answer':
      'Para uma parede de uma folha com juntas de argamassa de 3/8 de polegada, considere 675 a 700 tijolos modulares a cada 100 sq ft. Some 5% para cortes e quebras e peça cerca de 710 a 740 tijolos.',
    'guides.faq4Question': 'Quantos blocos 8×8×16 cabem em um pé quadrado?',
    'guides.faq4Answer':
      'Um bloco padrão 8×8×16 com junta de argamassa de 3/8 de polegada cobre 128 polegadas quadradas, ou seja, 1,125 bloco por sq ft. Uma parede de 100 sq ft precisa de 113 blocos antes das perdas, ou cerca de 119 com 5% extra.',
    'guides.faq5Question': 'Quanta tinta preciso para um quarto?',
    'guides.faq5Answer':
      'Um quarto padrão de 12×12 pés com pé-direito de 8 pés tem cerca de 330 a 350 sq ft líquidos de parede após portas e janelas. Duas demãos pedem cerca de 2 galões de tinta, mais 1 a 1,5 galão de selador em drywall novo.',
    'guides.faq6Question': 'Quanto cobre um quarto de galão de tinta?',
    'guides.faq6Answer':
      'Um quarto de galão (32 oz) cobre de 85 a 100 sq ft em uma demão, ou 42 a 50 sq ft em duas demãos em superfície lisa. Dá para uma porta com batente ou uma pequena área de moldura.',
    'guides.faq7Question': 'Quanto cobre 1 galão de tinta?',
    'guides.faq7Answer':
      'Um galão cobre de 350 a 400 sq ft em uma demão em drywall liso já pintado, ou 175 a 200 sq ft em duas demãos. Stucco rugoso, tijolo e madeira não pintada reduzem o rendimento para 200–275 sq ft por galão.',

    'about.eyebrow': 'Sobre a plataforma',
    'about.title': 'Sobre a MixTally',
    'about.body':
      'A MixTally é uma plataforma aberta de tecnologia para construção que oferece estimativa de quantidades de materiais baseada em fórmulas, combinada com visualização espacial 3D interativa em tempo real.',
    'about.imageAlt': 'Trabalhador de obra anotando observações numa prancheta sobre pranchas de construção',
    'about.problemTitle': 'O problema que resolvemos',
    'about.problemBody1':
      'As calculadoras tradicionais de materiais de construção mostram ao usuário formulários numéricos planos. Ao digitar dimensões com unidades mistas — como uma laje de concreto medida em pés para comprimento e largura, mas em polegadas para espessura — erros de digitação acontecem com frequência. Um ponto decimal no lugar errado ou uma unidade trocada gera um resultado errado por um fator de 12.',
    'about.problemBody2':
      'Na construção real, erros de pedido causam disruptões imediatas do projeto: pedir pouco concreto leva a taxas de emergência de entrega fracionada ou juntas frias fracas, enquanto pedir demais resulta em orçamento desperdiçado e descarte difícil de sobras de argamassa.',
    'about.why3dTitle': 'Por que a modelagem espacial 3D interativa importa',
    'about.why3dBody':
      'Ao conectar os campos numéricos diretamente a um modelo 3D paramétrico WebGL, a MixTally oferece retorno visual imediato. Se o usuário digita sem querer uma laje de 4 polegadas como 4,0 pés, a laje se transforma fisicamente num bloco cúbico no viewport, capturando o erro de entrada antes que qualquer pedido de material seja feito.',
    'about.methodTitle': 'Como os cálculos são gerados',
    'about.method1Label': '1. GEOMETRIA PURA',
    'about.method1Title': 'Equações dimensionais',
    'about.method1Body':
      'Matemática volumétrica padrão (L × W × H) convertida com precisão entre os sistemas Imperial (ft³ → yd³) e Métrico (m³).',
    'about.method2Label': '2. MARGENS CLARAS',
    'about.method2Title': 'Desperdício configurável',
    'about.method2Body':
      'Percentuais transparentes e ajustáveis pelo usuário para assentamento do subleito, flexão de fôrmas, cortes de alvenaria e perdas na rampa.',
    'about.method3Label': '3. EMBALAGEM REAL',
    'about.method3Title': 'Medições comerciais',
    'about.method3Body':
      'Volumes brutos se traduzem em unidades comerciais reais: betoneiras (~9 yd³), sacos de 80 lb / 60 lb, paletes e latas de 5 galões.',
    'about.audienceTitle': 'Para quem a plataforma foi criada',
    'about.audience1Title': 'Construtoras gerais e empreiteiros',
    'about.audience1Body': 'Medições rápidas de materiais, conferência de orçamentos de subcontratados e planejamento da logística de entrega.',
    'about.audience2Title': 'Arquitetos e orçamentistas',
    'about.audience2Body': 'Verificação volumétrica preliminar, conferência de assentamento em alvenaria e cronogramas de revestimento arquitetônico.',
    'about.audience3Title': 'Profissionais das ofícios',
    'about.audience3Body': 'Pedreiros, concretadeiros e pintores que precisam de detalhamentos exatos de unidades e contagem de sacos.',
    'about.audience4Title': 'Aut construtores e faz-tudo',
    'about.audience4Body': 'Orientação clara de compra que evita idas repetidas à loja de materiais e excesso de material em paletes.',
    'about.scopeTitle': 'Escopo e limitações da plataforma',
    'about.scopeBodyLead':
      'A MixTally fornece estimativas matemáticas para orçamento e compras. Não fornecemos engenharia estrutural licenciada, cálculos de cargas nem projetos carimbados para registro. Consulte um engenheiro civil ou arquiteto licenciado para decisões de segurança estrutural. Leia nosso ',
    'about.constructionDisclaimer': 'aviso de responsabilidade completo',

    'contact.eyebrow': 'Suporte técnico e contatos',
    'contact.title': 'Fale com a MixTally',
    'contact.body':
      'Perguntas sobre as fórmulas das calculadoras, relatos de erros, pedidos de novos recursos ou parcerias técnicas.',
    'contact.directTitle': 'Contato direto',
    'contact.directBody':
      'Respondemos a solicitações sobre metodologias de cálculo, arredondamento de unidades e melhorias na plataforma.',
    'contact.primaryEmail': 'E-mail principal de engenharia',
    'contact.directNote': 'Comunicação direta · Sem filas de terceiros',
    'contact.submittedTitle': 'Cliente de e-mail aberto',
    'contact.submittedBodyLead': 'Seu cliente de e-mail foi aberto com destinatário ',
    'contact.submittedBodyTail': '. Você também pode nos escrever diretamente a qualquer momento.',
    'contact.sendAnother': 'Enviar outra mensagem',
    'contact.formTitle': 'Enviar uma mensagem',
    'contact.subjectLabel': 'Tema / assunto',
    'contact.subjectPlaceholder': 'ex.: dúvida sobre a fórmula da laje de concreto',
    'contact.messageLabel': 'Detalhes da mensagem',
    'contact.messagePlaceholder': 'Descreva sua dúvida ou sugestão...',
    'contact.sendEmail': 'Enviar por e-mail',
    'contact.defaultSubject': 'Contato via MixTally',

    'privacy.eyebrow': 'Privacidade e proteção de dados',
    'privacy.title': 'Política de privacidade',
    'privacy.meta': 'Data de vigência: setembro de 2026 · Práticas transparentes de tratamento de dados',
    'privacy.s1Title': '1. Visão geral e compromisso',
    'privacy.s1Body':
      'A MixTally ("nós", "nosso" ou "a Plataforma") respeita sua privacidade. Esta Política de Privacidade divulga quais informações são processadas quando você visita nosso site, utiliza nossas calculadoras interativas ou se comunica conosco.',
    'privacy.s2Title': '2. Informações que processamos',
    'privacy.processing1Label': 'Dimensões e parâmetros das calculadoras:',
    'privacy.processing1Body':
      'As dimensões digitadas nas calculadoras (como comprimento da laje, altura da parede ou número de demãos) são executadas no lado do cliente, dentro do seu navegador. Não transmitimos nem armazenamos as medidas do seu canteiro de obras em bancos de dados remotos.',
    'privacy.processing2Label': 'Armazenamento local (essencial):',
    'privacy.processing2Body':
      'Usamos o armazenamento local do navegador exclusivamente para preservar suas preferências de interface: sistema de unidades selecionado (imperial vs. métrico), tema de cores (modo escuro vs. claro) e preferências de consentimento de cookies.',
    'privacy.processing3Label': 'Correspondência voluntária:',
    'privacy.processing3Body':
      'Se você entrar em contato diretamente por e-mail, coletamos seu endereço de e-mail e qualquer texto fornecido para responder à sua solicitação.',
    'privacy.processing4Label': 'Registros técnicos do servidor:',
    'privacy.processing4Body':
      'A infraestrutura padrão de hospedagem registra automaticamente métricas técnicas de rotina: endereço IP, agente de usuário do navegador, sistema operacional e cabeçalhos de requisição HTTP, para defesa de segurança e prevenção de negação de serviço.',
    'privacy.s3Title': '3. Publicidade e Google AdSense',
    'privacy.ads1':
      'A MixTally pode firmar parcerias com fornecedores de publicidade de terceiros, incluindo o Google AdSense, para exibir anúncios não intrusivos que apoiam a hospedagem de ferramentas gratuitas de engenharia de construção.',
    'privacy.ads2':
      'O Google e fornecedores de terceiros usam cookies para exibir anúncios com base em visitas anteriores a este site ou a outros sites na Internet. O uso que o Google faz de cookies publicitárias permite que ele e seus parceiros exibam anúncios aos usuários com base nas visitas deles a sites.',
    'privacy.ads3Lead': 'Os usuários podem sair da publicidade personalizada visitando as ',
    'privacy.ads3Link': 'Configurações de anúncios',
    'privacy.ads3Tail': ' do Google ou usando o nosso banner de Preferências de consentimento no site.',
    'privacy.s4Title': '4. Direitos internacionais de dados (LGPD e CCPA/CPRA)',
    'privacy.s4Body':
      'Dependendo da sua jurisdição geográfica (como o Espaço Econômico Europeu, o Reino Unido ou a Califórnia), você pode ter direitos legais sobre suas informações pessoais, incluindo o direito de solicitar acesso, retificação, exclusão ou restrição do tratamento. Como a MixTally não mantém contas de usuário nem perfis identificáveis persistentes, não vendemos nem compartilhamos dados pessoais.',
    'privacy.s5Title': '5. Privacidade de crianças',
    'privacy.s5Body':
      'Nossos serviços são direcionados a adultos, construtores, empreiteiros e estudantes de engenharia. Não coletamos, conscientemente, informações pessoais identificáveis de crianças menores de 13 anos (ou menores de 16 anos quando aplicável por lei).',
    'privacy.s6Title': '6. Informações de contato',
    'privacy.contactLead':
      'Para solicitações de privacidade ou de exercício de direitos de dados, fale com a nossa equipe de conformidade de privacidade por e-mail em ',
    'privacy.contactTail': '.',

    'terms.eyebrow': 'Termos do serviço',
    'terms.title': 'Termos de uso',
    'terms.meta': 'Última revisão: setembro de 2026 · Acordo entre o usuário e a plataforma',
    'terms.s1Title': '1. Aceitação dos termos',
    'terms.s1Body':
      'Ao acessar ou usar a MixTally, você concorda em ficar sujeito a estes Termos de uso e ao nosso Aviso de responsabilidade de construção. Se você discordar de qualquer parte destes termos, seu único recurso é deixar de usar a plataforma.',
    'terms.s2Title': '2. Ausência de relação profissional de engenharia ou arquitetura',
    'terms.s2Body1':
      'O software, as calculadoras interativas, as representações 3D e as estimativas de materiais fornecidas pela MixTally não criam uma relação profissional cliente-engenheiro ou cliente-arquiteto. A MixTally é uma ferramenta de cálculo informativa projetada para planejamento logístico preliminar e estimativas de compra.',
    'terms.s2Body2':
      'Os usuários são estritamente responsáveis por fazer com que especificações críticas de construção, projetos de cargas, profundidades de fundação e a estrutura sejam avaliados e carimbados por um engenheiro profissional licenciado (PE) ou arquiteto registrado em sua jurisdição.',
    'terms.s3Title': '3. Uso permitido e aceitável',
    'terms.s3Lead':
      'Você pode usar nossas calculadoras para tarefas de estimativa pessoais, comerciais, educacionais e empresariais. Você concorda em não:',
    'terms.s3Item1': 'Tentar fazer engenharia reversa, explorar ou interromper a infraestrutura web subjacente.',
    'terms.s3Item2': 'Fazer raspagem ou extração em massa dos algoritmos proprietários de geometria 3D por meio de rastreadores automatizados.',
    'terms.s3Item3': 'Representar renderizações visuais geradas como desenhos de licença autorizados.',
    'terms.s4Title': '4. Limitação de responsabilidade',
    'terms.s4Body':
      'Na máxima medida permitida pela lei aplicável, a MixTally, seus criadores e colaboradores não serão responsáveis por quaisquer danos diretos, indiretos, incidentais, consequenciais, especiais ou exemplares — incluindo, mas não se limitando a, escassez de materiais, excessos, atrasos de empreiteiros, custos de demolição, defeitos estruturais ou lucros perdidos — decorrentes do uso deste site ou com ele relacionados.',
    'terms.s5Title': '5. Lei aplicável',
    'terms.s5Body':
      'Estes Termos de uso serão regidos e interpretados de acordo com as leis comerciais padrão, sem consideração aos princípios de conflito de leis. Qualquer disputa decorrente destes termos será resolvida por meio de negociação de boa fé.',
    'terms.s6Title': '6. Contato',
    'terms.contactLead': 'Para consultas jurídicas, entre em contato com ',
    'terms.contactTail': '.',

    'disclaimer.eyebrow': 'Aviso de engenharia de construção e de uso',
    'disclaimer.title': 'Aviso de responsabilidade e limitações das estimativas de construção',
    'disclaimer.meta': 'Última revisão: setembro de 2026 · Diretrizes transparentes de estimativa',
    'disclaimer.noticeTitle': 'Aviso de estimativas gerais de construção e planejamento',
    'disclaimer.noticeLead':
      'A MixTally fornece estimativas matemáticas de quantidades e materiais criadas exclusivamente para planejamento preliminar, logística de compras e coordenação orçamentária. A MixTally ',
    'disclaimer.noticeStrong': 'não',
    'disclaimer.noticeTail':
      ' fornece serviços licenciados de engenharia estrutural, especificações arquitetônicas certificadas, desenhos carimbados, análises geotécnicas de fundação nem certificações de conformidade com códigos de construção.',
    'disclaimer.s1Title': '1. O que a MixTally não oferece',
    'disclaimer.card1Title': 'Sem serviços de engenharia estrutural',
    'disclaimer.card1Body':
      'Os cálculos não avaliam capacidade de carga do solo, profundidade da linha de gelo, cargas estruturais permanentes/variáveis, categorias de perigo sísmico nem requisitos de dimensionamento de armadura.',
    'disclaimer.card2Title': 'Sem desenhos carimbados ou autorizados',
    'disclaimer.card2Body':
      'Renderizações 3D visuais e resumos de medição gerados não podem ser entregues aos departamentos municipais de construção como desenhos de licença ou plantas arquitetônicas.',
    'disclaimer.card3Title': 'Sem análise geotécnica / de solos',
    'disclaimer.card3Body':
      'A condição real do subleito, a compactação da base de brita, o gradiente de drenagem e a estabilidade da subbase variam significativamente conforme a localização geográfica e a topografia do terreno.',
    'disclaimer.card4Title': 'Sem garantia de conformidade com o código de construção',
    'disclaimer.card4Body':
      'As jurisdições locais adotam edições variadas do International Building Code (IBC), do International Residential Code (IRC) ou de emendas municipais locais.',
    'disclaimer.s2Title': '2. Condições de campo e margens de materiais',
    'disclaimer.s2Lead':
      'Ambientes reais de construção divergem das fórmulas matemáticas idealizadas. Os fatores que introduzem variação de materiais incluem:',
    'disclaimer.var1Label': 'Irregularidades do subleito:',
    'disclaimer.var1Body':
      'Escavações e bases de brita nunca ficam perfeitamente planas; depressões do subleito rotineiramente exigem de 5% a 10% de concreto adicional.',
    'disclaimer.var2Label': 'Flexão e deflexão de fôrmas:',
    'disclaimer.var2Body':
      'O concreto úmido exerce alta pressão hidrostática sobre as fôrmas de madeira, criando empenamento que aumenta o consumo de volume.',
    'disclaimer.var3Label': 'Diferenças de embalagem do fabricante:',
    'disclaimer.var3Body':
      'O rendimento das sacos (como sacos de pré-mistura de 80 lb ou 60 lb) varia conforme a mistura do fabricante, a densidade do agregado e a água adicionada.',
    'disclaimer.var4Label': 'Perdas de alvenaria e argamassa:',
    'disclaimer.var4Body':
      'Tijolos lascados durante o transporte, peças cortadas nas quinas das paredes e argamassa caída no andaime exigem margens realistas de campo.',
    'disclaimer.var5Label': 'Porosidade do substrato:',
    'disclaimer.var5Body':
      'Gesso sem primer, reboco texturizado ou alvenaria porosa absorvem significativamente mais tinta do que superfícies lisas e seladas.',
    'disclaimer.s3Title': '3. Responsabilidade de verificação',
    'disclaimer.s3Body':
      'O usuário assume toda a responsabilidade por verificar independentemente todas as medidas no canteiro de obras antes de fazer pedidos aos fornecedores ou despejar concreto. Consulte sempre um engenheiro profissional licenciado (PE), um arquiteto registrado ou um construtor licenciado para decisões críticas de segurança e de carga.',

    'cookiePolicy.eyebrow': 'Tecnologias de armazenamento e rastreamento',
    'cookiePolicy.title': 'Política de cookies e armazenamento local',
    'cookiePolicy.meta': 'Última revisão: setembro de 2026 · Transparência técnica',
    'cookiePolicy.s1Title': '1. O que são cookies e armazenamento local?',
    'cookiePolicy.s1Body':
      'Cookies e o armazenamento local do HTML5 são tecnologias web padrão que guardam pequenas cadeias de texto ou valores de configuração no navegador do seu dispositivo. Eles permitem que aplicativos web lembrem suas preferências selecionadas entre recarregamentos de página e sesses de navegação.',
    'cookiePolicy.s2Title': '2. Como a MixTally usa o armazenamento local',
    'cookiePolicy.s2LeadA':
      'Diferentemente de plataformas multi-tenant pesadas, a MixTally opera principalmente no lado do cliente. Usamos o ',
    'cookiePolicy.s2Code': 'localStorage',
    'cookiePolicy.s2LeadB': ' do navegador para os seguintes fins operacionais essenciais:',
    'cookiePolicy.essential': 'ESSENCIAL',
    'cookiePolicy.unitTitle': 'Sistema de unidades',
    'cookiePolicy.unitBody': 'Lembra se você selecionou imperial (pés/polegadas) ou métrico (metros/cm).',
    'cookiePolicy.themeTitle': 'Tema da interface',
    'cookiePolicy.themeBody': 'Lembra sua preferência de tema de cores da interface (escuro ou claro).',
    'cookiePolicy.consentTitle': 'Estado de consentimento',
    'cookiePolicy.consentBody': 'Armazena suas escolhas de privacidade salvas para evitar avisos repetidos do banner.',
    'cookiePolicy.s3Title': '3. Cookies de publicidade de terceiros e parceiros',
    'cookiePolicy.s3Body':
      'Quando anúncios são entregues pelo Google AdSense ou por parceiros de rede certificados, esses terceiros podem inserir e ler cookies no seu navegador ou usar web beacons para coletar informações como resultado da veiculação de anúncios no site. Esses cookies possibilitam publicidade relevante e limite de frequência.',
    'cookiePolicy.s4Title': '4. Gerenciamento das suas preferências',
    'cookiePolicy.s4Body':
      'Você pode configurar ou bloquear cookies a qualquer momento pelas configurações do seu navegador. A maioria dos navegadores permite recusar cookies ou excluir cookies específicos. Observe que desativar o armazenamento essencial pode fazer seu sistema de unidades ou suas escolhas de tema serem redefinidos a cada visita.',

    'advertising.eyebrow': 'Transparência e monetização',
    'advertising.title': 'Divulgação de publicidade',
    'advertising.meta': 'Última atualização: setembro de 2026 · Modelo de financiamento transparente',
    'advertising.s1Title': '1. Por que exibimos anúncios',
    'advertising.s1Body':
      'A MixTally oferece gratuitamente calculadoras de construção 3D de nível profissional, medições de materiais e ferramentas de referência de engenharia para contratantes, arquitetos, estudantes e construtores de casas em todo o mundo. Para compensar despesas contínuas de hospedagem em nuvem, largura de banda de renderização WebGL por GPU e infraestrutura de domínio, a MixTally pode exibir anúncios veiculados por parceiros publicitários de terceiros, como o Google AdSense.',
    'advertising.s2Title': '2. Posicionamento e compromisso com a experiência do usuário',
    'advertising.s2Lead': 'Aplicamos rigorosamente os seguintes princípios publicitários em toda a nossa plataforma:',
    'advertising.p1Label': 'Identificação clara:',
    'advertising.p1Body':
      'Todos os espaços publicitários são rotulados explicitamente como "ANÚNCIO" e visualmente separados das entradas e fórmulas das ferramentas.',
    'advertising.p2Label': 'Zero engano:',
    'advertising.p2Body':
      'Anúncios nunca imitam botões de download de calculadoras, gatilhos de cálculo nem campos de entrada de medidas.',
    'advertising.p3Label': 'Sem sobreposições intrusivas:',
    'advertising.p3Body':
      'Não implantamos pop-ups intrusivos, intersticiais de tela cheia nem sobreposições flotantes que bloqueiem visualizações 3D.',
    'advertising.p4Label': 'Integridade das fórmulas:',
    'advertising.p4Body':
      'Anunciantes não têm nenhuma influência editorial sobre equações matemáticas, razões nominais nem resultados de cálculos.',
    'advertising.s3Title': '3. Redes de terceiros e controles de cookies',
    'advertising.s3Lead':
      'Fornecedores terceiros, incluindo o Google, usam cookies para veicular anúncios com base em visitas anteriores do usuário a este site ou a outros sites. Você pode revisar suas preferências de personalização de anúncios ou sair da publicidade personalizada visitando o ',
    'advertising.s3Link': 'Meu Central de Anúncios',
    'advertising.s3Tail': ' oficial do Google.',

    'paint.headerBody':
      'Calcule galões de tinta, latas comerciais de 5 galões e a cobertura necessária, com dedução de aberturas e visualização 3D em corte do ambiente em tempo real.',
    'paint.imperial': 'Imperial (ft / gal)',
    'paint.metric': 'Métrico (m / L)',
    'paint.paramsTitle': 'Parâmetros do ambiente e aberturas',
    'paint.presetsLabel': 'Predefinições rápidas:',
    'paint.presetBedroom': 'Quarto (12×12 ft)',
    'paint.presetBedroomMetric': 'Quarto (3,6×3,6 m)',
    'paint.presetLiving': 'Sala (20×14 ft)',
    'paint.presetLivingMetric': 'Sala (6×4,2 m)',
    'paint.presetExterior': 'Fachada (40×30 ft)',
    'paint.presetExteriorMetric': 'Fachada (12×9 m)',
    'paint.realtimeTakeoff': 'Medição em tempo real',
    'paint.roomLength': 'Comprimento do ambiente',
    'paint.roomWidth': 'Largura do ambiente',
    'paint.ceilingHeight': 'Altura do teto',
    'paint.doorsLabel': 'Portas (-{deduction})',
    'paint.windowsLabel': 'Janelas (-{deduction})',
    'paint.coatsLabel': 'Número de demãos finais',
    'paint.coatsSummarySingular': 'demão (primer/retoque)',
    'paint.coatsSummaryPlural': 'demãos (padrão recomendado)',
    'paint.coatSingular': 'demão',
    'paint.coatPlural': 'demãos',
    'paint.costTitle': 'Estimativa de custo do material de tinta',
    'paint.costActive': 'Ativo',
    'paint.costAdd': '+ Adicionar preço unitário',
    'paint.priceLabel': 'Preço da tinta ($ por {unit}):',
    'paint.unitLiter': 'litro',
    'paint.unitGallon': 'galão',
    'paint.pricePlaceholder': 'ex.: 52,00',
    'paint.estimatedCost': 'Custo estimado da tinta:',
    'paint.sceneTitle': 'Inspetor 3D do ambiente em corte',
    'paint.sceneHint': 'Deduções visuais · Órbita 360°',
    'paint.sceneAria': 'Inspetor 3D de tinta do ambiente',
    'paint.netAreaLabel': 'Área líquida:',
    'paint.deductionsLabel': 'Deduções:',
    'paint.coverageLabel': 'Cobertura:',
    'paint.requiredWithCoats': 'Tinta necessária ({count} {coat})',
    'paint.liters': 'Litros',
    'paint.gallons': 'Galões',
    'paint.exactLabel': 'Exato:',
    'paint.totalCoatedLabel': 'Total a pintar:',
    'paint.packagingStrategy': 'Estratégia de embalagem',
    'paint.pailsOf5': '{count} × 5-Gal',
    'paint.oneGalCans': 'Latas 1-Gal',
    'paint.extraCans': '+ {count} × latas de 1-Gal',
    'paint.cansTotal': '{count} latas no total',
    'paint.preventsOverbuy': 'Evita comprar latas a mais',
    'paint.breakdownTitle': 'Detalhamento transparente do cálculo de tinta e superfície',
    'paint.step1Title': 'Etapa 1: perímetro e área brutos da parede',
    'paint.step1Line1': 'Perímetro = ({a} + {b}) × 2 = {c} {unit}',
    'paint.step1Line2Lead': 'Área bruta = {a} × {b} =',
    'paint.step2Title': 'Etapa 2: deduções arquitetônicas',
    'paint.step2Line1': 'Portas: {doors} ({doorsDeduction}) + Janelas: {windows} ({windowsDeduction})',
    'paint.step2Line2Lead': 'Superfície líquida da parede = {a} - {b} =',
    'paint.step3Title': 'Etapa 3: cobertura e volume a comprar',
    'paint.step3Line1': '{area} × {coats} demãos ÷ {rate} {unit}',
    'paint.step3Line2Lead': '=',
    'paint.step3Line2Tail': 'necessários no total.',
    'paint.relatedConcreteSub': 'Medição volumétrica 3D da laje',
    'paint.relatedBrickSub': 'Assentamento em alvenaria e sacos de argamassa',
    'paint.relatedGuidesTitle': 'Guias de rendimento, custos e selador',
    'paint.guideCoverageTitle': 'Quanto rende um galão de tinta? (Embalagens)',
    'paint.guideExteriorTitle': 'Calculadora e custo de tinta externa',
    'paint.guideCostTitle': 'Quanto custa pintar um quarto?',
    'paint.guidePrimerTitle': 'Quanto selador/primer preciso? (Portas)',
    'paint.guideRoomTitle': 'Quanta tinta preciso para um quarto?',
    // TODO(needs native review)
    'paint.copy.header': 'MIXTALLY — MEDIÇÃO DE TINTA ARQUITETÔNICA',
    'paint.copy.separator': '----------------------------------------',
    'paint.copy.room': 'Dimensões do ambiente: {l} {u} comp. × {w} {u} larg. × {h} {u} alt. do teto',
    'paint.copy.perimeter': 'Perímetro da parede: {v} {u}',
    'paint.copy.gross': 'Área bruta da parede: {v} {u}',
    'paint.copy.deductions': 'Deduções de aberturas: -{v} {u} (portas: {d}, janelas: {w})',
    'paint.copy.net': 'Superfície líquida da parede: {v} {u}',
    'paint.copy.coated': 'Superfície total a pintar ({c} demãos): {v} {u}',
    'paint.copy.volume': 'Volume de tinta necessário: {v} {u}',
    'paint.copy.packaging': 'Distribuição em embalagens: {p} × latas de 5-Gal + {e} × latas de 1-Gal',
    'paint.copy.cost': 'Custo estimado do material de tinta: ${cost} (@ ${price}/{unit})',

    // ── Concrete calculator ──────────────────────────────────────────────
    'concrete.eyebrow1': 'Medição volumétrica de materiais',
    'concrete.eyebrow2': 'Motor espacial 3D',
    'concrete.headerBody':
      'Calcule metros cúbicos, pés cúbicos, sacos de pré-mistura e pedidos ao fornecedor com verificação dimensional 3D em tempo real e fórmulas matemáticas transparentes.',
    'concrete.imperial': 'Imperial (pés / pol)',
    'concrete.metric': 'Métrico (m / cm)',
    'concrete.slabDimensions': 'Dimensões da laje',
    'concrete.unitsImperial': 'Sistema imperial (Pés / Polegadas)',
    'concrete.unitsMetric': 'Sistema métrico (Metros / Centímetros)',
    'concrete.presetsLabel': 'Predefinições de projeto:',
    'concrete.customActive': 'Projeto personalizado ativo',
    'concrete.presetWalkwayMetric': 'Calçada (4×3 m)',
    'concrete.presetWalkwayImperial': 'Calçada / terraço (12×10 ft)',
    'concrete.presetStandardMetric': 'Padrão (6×3 m)',
    'concrete.presetStandardImperial': 'Laje padrão (20×10 ft)',
    'concrete.presetGarageMetric': 'Garagem (7×6 m, 15 cm)',
    'concrete.presetGarageImperial': 'Garagem 2 vagas (24×20 ft, 6 pol)',
    'concrete.presetPadMetric': 'Base / Laje (3×3 m)',
    'concrete.presetPadImperial': 'Base / Laje (10×10 ft)',
    'concrete.length': 'Comprimento',
    'concrete.lengthSliderAria': 'Controle de comprimento da laje',
    'concrete.width': 'Largura',
    'concrete.widthSliderAria': 'Controle de largura da laje',
    'concrete.thickness': 'Espessura / Profundidade',
    'concrete.thickHintSidewalk': 'Calçada / terraço padrão',
    'concrete.thickHintDriveway': 'Veicular / piso de garagem',
    'concrete.thickHintCommercial': 'Base comercial pesada',
    'concrete.thicknessSliderAria': 'Controle de espessura da laje',
    'concrete.wasteLabel': 'Margem de desperdício / excesso de pedido',
    'concrete.wasteHint':
      'Quantidade adicional para cobrir perdas de assentamento, formas irregulares e margem de pedido.',
    'concrete.wasteSliderAria': 'Controle de percentual de desperdício e excesso',
    'concrete.wasteScale0': '0% (CAD exato)',
    'concrete.wasteScale10': '10% (padrão de obra)',
    'concrete.wasteScale20': '20% (terreno irregular)',
    'concrete.liveSlab': 'Laje paramétrica 3D ao vivo',
    'concrete.dimensionsMeta': 'Dimensões: {l}×{w} {unit}, {th} {thickUnit} de espessura',
    'concrete.regionAria': 'Modelo 3D paramétrico de laje de concreto',
    'concrete.sceneTitle': 'Inspetor de dimensões da laje 3D',
    'concrete.srSummary':
      'Geometria atual da laje: comprimento {length} {lenUnit}, largura {width} {widUnit}, espessura {thickness} {thickUnit}. O volume total de concreto necessário é {volume}.',
    'concrete.unitMeters': 'metros',
    'concrete.unitFeet': 'pés',
    'concrete.unitCentimeters': 'centímetros',
    'concrete.unitInches': 'polegadas',
    'concrete.rotateHint':
      'Clique com o botão esquerdo / toque para girar 360° · Role / belisque para ampliar',
    'concrete.autoUpdate': 'As dimensões se atualizam automaticamente',
    'concrete.resultsTitle': 'Concreto estimado necessário',
    'concrete.resultsSubtitle':
      'Precisão racional com margem de excesso calibrada pela prática de obra',
    'concrete.astmLabel': 'Equivalentes em concreto pronto e pré-mistura (ASTM)',
    'concrete.requiredLabel': 'CONCRETO NECESSÁRIO',
    'concrete.primaryTakeoff': 'Medição principal',
    'concrete.baseVolumeLabel': 'Volume base:',
    'concrete.planningAllowance': 'Margem de planejamento:',
    'concrete.orderingQuantity': 'Quantidade a pedir:',
    'concrete.readyMixDeliveries': 'Entregas de concreto pronto:',
    'concrete.trucks': '~{count} caminhões (tambor de ~9 yd³)',
    'concrete.baseGeoVolume': 'Volume geométrico base',
    'concrete.yardsNet': '{v} yd³ líq.',
    'concrete.baseGeoBody':
      'Volume geométrico teórico obtido a partir das dimensões informadas, antes das margens de planejamento.',
    'concrete.overOrderAllowance': 'Margem de excesso de pedido ({pct}%):',
    'concrete.preMixTitle': 'Alternativa: pré-mistura a seco em sacos',
    'concrete.bags80': 'Sacos (80 lb)',
    'concrete.orBags60': 'ou {count} sacos (60 lb)',
    'concrete.preMixBody':
      'Para misturar sacos de concreto a seco no local com betoneira portátil ou carrinho de mão.',
    'concrete.yieldFactors': 'Fatores de rendimento:',
    'concrete.breakdownTitle': 'Detalhamento transparente do cálculo',
    'concrete.step1Title': 'Etapa 1: converter a espessura',
    'concrete.step1Note':
      'A espessura deve estar na mesma unidade de medida do comprimento e da largura antes de calcular o volume.',
    'concrete.step2Title': 'Etapa 2: volume base líquido',
    'concrete.step2NoteMetric': 'Deslocamento geométrico líquido: {v} m³.',
    'concrete.step2NoteImperial': '{v} ft³ ÷ 27 = {y} jardas cúbicas líquidas.',
    'concrete.step3Title': 'Etapa 3: acrescentar o excesso ({pct}%)',
    'concrete.step3NoteMetric': 'Volume final com margem de segurança: {v} m³.',
    'concrete.step3NoteImperial': '{v} ft³ ÷ 27 = {y} jardas cúbicas a pedir.',
    'concrete.fieldNoteLead': 'Observação prática de campo:',
    'concrete.fieldNoteBody':
      'Terrenos de fundo nunca são perfeitamente planos. Pequenos rebaixamentos, deflectação das formas sob a pressão hidrostática do concreto fresco e concreto residual preso na calha do caminhão betoneira consomem rotineiramente de 5% a 10% a mais de volume do que os desenhos teóricos indicam. Sempre faça o pedido com margem adequada.',
    'concrete.costTitle': 'Estimativa opcional de custo de materiais',
    'concrete.costSubtitle':
      'Informe o orçamento do fornecedor local para calcular o custo estimado dos materiais',
    'concrete.enableCost': 'Ativar cálculo de custo',
    'concrete.priceLabel': 'Preço local do concreto ({unit})',
    'concrete.pricePlaceholderMetric': 'ex.: 150,00',
    'concrete.pricePlaceholderImperial': 'ex.: 145,00',
    'concrete.priceHint':
      'Entre em contato com a betoneira da sua região para o preço atual entregue no local.',
    'concrete.estCostLabel': 'Custo estimado do concreto',
    'concrete.estCostNote':
      'Apenas estimativa. Não inclui taxas ambientais do fornecedor, taxas de carga fracionada, custos de bombeamento, madeira de forma, aço de armadura e mão de obra de acabamento.',
    'concrete.costDisabledNote':
      'Marque a caixa acima para informar o orçamento do fornecedor por metro cúbico (ou por jarda) e calcular o custo do material.',
    'concrete.saveExport': 'Salve ou exporte esta medição de concreto:',
    'concrete.copy.header': 'MIXTALLY — MEDIÇÃO DE LAJE DE CONCRETO',
    'concrete.copy.separator': '----------------------------------------',
    'concrete.copy.dimensions': 'Dimensões do projeto: {l} {u} × {w} {u} × {th}',
    'concrete.copy.baseVolume': 'Volume base: {v}',
    'concrete.copy.waste': 'Margem de desperdício / excesso: {pct}% ({v})',
    'concrete.copy.finalQty': 'Quantidade final necessária: {v} ({alt})',
    'concrete.copy.bags': 'Concreto pré-misturado em sacos: {b80} sacos de 80 lb (ou {b60} de 60 lb)',
    'concrete.copy.trucks': 'Entregas de concreto pronto: ~{count} viagens (tambor de ~9 yd³)',
    'concrete.copy.cost': 'Custo estimado do material: ${cost} (@ ${price}/{unit})',
    'concrete.relatedBrickSub': 'Assentamento modular e medição de argamassa tipo N',
    'concrete.relatedPaintSub': 'Cobertura de parede com múltiplas demãos e embalagem comercial',
    'concrete.costGuideTitle': 'Planejamento de laje, base e custo de concreto',
    'concrete.costGuideBody':
      'O concreto usinado é cotado por metro cúbico, enquanto bases pequenas abaixo de 1,1 m³ costumam usar sacos prontos. Ative a estimativa de custo acima para multiplicar o volume com perda pelo preço do seu fornecedor.',
    'concrete.relatedGuidesTitle': 'Guias e fórmulas de concreto',
    'concrete.guideYardsTitle': 'Como calcular volume e jardas de concreto',
    'concrete.guidePostsTitle': 'Quantos sacos de concreto para um mourão',
    'concrete.guideMixTitle': 'Guia de traço de concreto (1-2-3 e 1-2-4)',
    'concrete.guide10x10Title': 'Quanto concreto vai em uma laje 10×10',
    'concrete.guideCostTitle': 'Guia de custos de lajes e entradas de concreto',
    'concrete.guideSonotubeTitle': 'Guia de concreto para sapatas e tubos',
    'concrete.guideStepsTitle': 'Como calcular concreto para escadas e degraus',
    'common.faqTitle': 'Perguntas frequentes',
    'concrete.faqQ1': 'Quantos sacos de concreto de 80 lb equivalem a uma jarda cúbica?',
    'concrete.faqA1':
      'Um saco de 80 libras rende aproximadamente 0,60 pés cúbicos. Como uma jarda cúbica contém 27 pés cúbicos, matematicamente são necessários aproximadamente 45 sacos de concreto de 80 lb (ou 60 sacos de 60 lb) por jarda cúbica, com base nesse pressuposto de planejamento.',
    'concrete.faqQ2': 'Qual deve ser a espessura de uma laje de concreto?',
    'concrete.faqA2':
      'Calçadas, passagens e terraços normalmente exigem 4 polegadas (10 cm). Estacionamentos, lajes de garagem e bases de armazenagem pesada exigem no mínimo 5 a 6 polegadas (13 a 15 cm) com armadura de aço ou tela soldada.',
    'concrete.faqQ3': 'Quanto pesa uma jarda cúbica de concreto?',
    'concrete.faqA3':
      'O concreto comum de peso normal pesa aproximadamente 4.050 libras (cerca de 2 toneladas ou 1.840 kg) por jarda cúbica quando úmido.',
    // TODO(needs native review): metric-native FAQ variants (locale-gated like the guide examples).
    'concrete.faqQ1Metric': 'Quantos sacos de concreto equivalem a um metro cúbico?',
    'concrete.faqA1Metric':
      'Um saco de concreto pré-misturado de 36,3 kg rende aproximadamente 0,017 m³, de modo que um metro cúbico exige matematicamente cerca de 59 sacos, com base nesse pressuposto de planejamento. Como referência, uma laje de 6 m × 3 m com 10 cm de espessura precisa de 1,8 m³ de base de concreto (1,98 m³ com 10% de margem).',
    'concrete.faqA2Metric':
      'Calçadas, passagens e terraços normalmente exigem 10 cm (4 polegadas). Estacionamentos, lajes de garagem e bases de armazenagem pesada exigem no mínimo 13 a 15 cm (5 a 6 polegadas) com armadura de aço ou tela soldada.',
    'concrete.faqQ3Metric': 'Quanto pesa um metro cúbico de concreto?',
    'concrete.faqA3Metric':
      'O concreto comum de peso normal pesa aproximadamente 2.407 kg (cerca de 2,4 toneladas) por metro cúbico quando úmido.',

    // ── Brick calculator ─────────────────────────────────────────────────
    'brick.breadcrumb': 'Calculadora de tijolo',
    'brick.h1': 'Calculadora de tijolos',
    'brick.headerBody':
      'Estime a quantidade de tijolos, a área da parede, a margem de argamassa e, opcionalmente, o custo do material para paredes de uma ou duas fiadas. Informe medidas métricas ou imperiais e confira uma visualização 3D interativa da alvenaria antes de comprar os materiais.',
    'brick.imperial': 'Imperial (pés / pol)',
    'brick.metric': 'Métrico (m / mm)',
    'brick.wallSpecs': 'Dimensões da parede e especificações da alvenaria',
    'brick.realtimeTakeoff': 'Medição em tempo real',
    'brick.standardLabel': 'Norma do tijolo:',
    'brick.presetModular': 'Modular ({dims})',
    'brick.presetQueen': 'Rainha ({dims})',
    'brick.presetKing': 'Rei ({dims})',
    'brick.presetCmu': 'Bloco CMU ({dims})',
    'brick.wallLength': 'Comprimento da parede',
    'brick.wallHeight': 'Altura da parede',
    'brick.wythesLabel': 'Espessura da parede (fiadas)',
    'brick.singleWythe': 'Fiada simples (1 folha)',
    'brick.doubleWythe': 'Fiada dupla (2 folhas)',
    'brick.singleWytheTag': 'Fiada simples',
    'brick.doubleWytheTag': 'Fiada dupla',
    'brick.singleWytheMetric': 'reboco nominal de 10 cm',
    'brick.singleWytheImperial': 'revestimento nominal de 4"',
    'brick.doubleWytheMetric': 'alvenaria estrutural de 20 cm',
    'brick.doubleWytheImperial': 'cavidade/sólida estrutural de 8"',
    'brick.wasteLabel': 'Margem de corte e quebra',
    'brick.costTitle': 'Estimativa de custo do material de alvenaria',
    'brick.active': 'Ativo',
    'brick.addUnitPrice': '+ Informar preço unitário',
    'brick.priceLabel': 'Preço unitário do tijolo ($ / tijolo entregue):',
    'brick.pricePlaceholder': 'ex.: 0,85',
    'brick.estTakeoffLabel': 'Estimativa de medição em tijolos:',
    'brick.vizTitle': 'Visualização 3D interativa da parede de alvenaria',
    'brick.vizMeta': 'Escala arbitrária · Órbita 360°',
    'brick.sceneTitle': 'Visualização 3D da parede de alvenaria',
    'brick.surfaceLine': 'Superfície: {area} {unit} · {wythe}',
    'brick.bedJoints': 'Juntas horizontais: {joint} padrão',
    'brick.totalLabel': 'Total de tijolos necessários (com desperdício)',
    'brick.units': 'unidades modulares',
    'brick.baseLine': 'Base: {count} unidades',
    'brick.cutsLine': '+{pct}% ({count} cortes)',
    'brick.typeN': 'Argamassa tipo N',
    'brick.bagsLabel': 'sacos pré-misturados de 80 lb',
    'brick.dryMix': '~{v} ft³ de mistura seca',
    'brick.breakdownTitle': 'Detalhamento transparente do cálculo de alvenaria',
    'brick.step1Title': 'Etapa 1: área da face da parede',
    'brick.grossSurface': 'de superfície bruta',
    'brick.step2Title': 'Etapa 2: área efetiva do tijolo',
    'brick.bricksPerUnit': '{count} tijolos por {unit}',
    'brick.step2Note':
      'Considerando junta horizontal de {joint} e juntas verticais de cabeça.',
    'brick.step3Title': 'Etapa 3: desperdício e medição de argamassa',
    'brick.bricksWord': 'tijolos',
    'brick.typeNBags': 'sacos de argamassa tipo N.',
    'brick.relatedConcreteSub': 'Medição volumétrica 3D da laje',
    'brick.relatedPaintSub': 'Revestimento de paredes e aberturas',
    'brick.relatedGuidesTitle': 'Guias de alvenaria e blocos de concreto',
    'brick.guideCmuTitle': 'Guia de calculadora de blocos (CMU 8×8×16)',
    'brick.guideFirePitTitle': 'Quantos tijolos preciso para uma fogueira?',
    'brick.copy.header': 'MIXTALLY — MEDIÇÃO DE TIJOLOS E ARGAMASSA',
    'brick.copy.dimensions': 'Dimensões da parede: {l} {u} comp. × {h} {u} alt.',
    'brick.copy.faceArea': 'Área da face da parede: {v} {u} ({wythe})',
    'brick.copy.baseCount': 'Quantidade base de tijolos: {count} unidades',
    'brick.copy.waste': 'Margem de desperdício ({pct}%): +{count} unidades',
    'brick.copy.total': 'Total de tijolos necessários: {count} unidades',
    'brick.copy.mortar': 'Argamassa tipo N (sacos de 80 lb): {bags} sacos (~{cuft} ft³)',
    'brick.copy.cost': 'Custo estimado do material de alvenaria: ${cost} (@ ${price}/tijolo)',
    'brick.faqQ1': 'Quantos tijolos preciso para uma parede?',
    'brick.faqA1':
      'Informe o comprimento e a altura da parede, escolha um predefinição de tijolo (que define o tamanho do tijolo e a espessura da junta de argamassa) e depois selecione o número de fiadas e a margem de desperdício. A calculadora multiplica a área da face da parede pela área efetiva do tijolo por unidade para obter a quantidade base e acrescenta a margem de desperdício para a estimativa de planejamento.',
    'brick.faqQ2': 'Quantos tijolos são necessários por metro quadrado?',
    'brick.faqA2':
      'Com o tijolo modular padrão (7 5/8 in por 2 1/4 in) assentado em junta de argamassa de 3/8 in, a calculadora usa aproximadamente 6,86 tijolos por pé quadrado de parede de fiada simples. No sistema métrico, o padrão é um tijolo de 194 mm por 57 mm com junta de 10 mm.',
    'brick.faqQ3': 'Como calculo os tijolos de uma parede?',
    'brick.faqA3':
      'Calcule a área da face da parede, determine a área efetiva da face do tijolo incluindo a junta de argamassa, divida a área da parede pela área efetiva do tijolo para obter a quantidade base, multiplique pelo número de fiadas e acrescente a margem de desperdício.',
    'brick.faqQ4': 'Quanta argamassa preciso para a alvenaria?',
    'brick.faqA4':
      'A calculadora usa um pressuposto de planejamento de aproximadamente 130 tijolos modulares por saco de 80 lb de argamassa tipo N e informa a quantidade de sacos além do volume aproximado de mistura seca. A necessidade real de argamassa varia conforme as dimensões do tijolo, a espessura da junta, a construção da parede, a execução e o rendimento do produto.',
    // TODO(needs native review): metric-native brick FAQ (per m² and kg-bag wording).
    'brick.faqQ2Metric': 'Quantos tijolos são necessários por metro quadrado?',
    'brick.faqA2Metric':
      'Com o tijolo métrico padrão (194 mm × 57 mm) assentado em junta de argamassa de 10 mm, a calculadora usa aproximadamente 73,16 tijolos por metro quadrado de parede de fiada simples.',
    'brick.faqA4Metric':
      'A calculadora usa um pressuposto de planejamento de aproximadamente 130 tijolos modulares por saco de argamassa tipo N de 36,3 kg e informa a quantidade de sacos além do volume aproximado de mistura seca em m³. A necessidade real de argamassa varia conforme as dimensões do tijolo, a espessura da junta, a construção da parede, a execução e o rendimento do produto.',
    'brick.faqQ5': 'Quanto desperdício devo acrescentar ao pedir tijolos?',
    'brick.faqA5':
      'O desperdício depende do tamanho da parede, do arranjo das fiadas, dos cortes e das quebras. A calculadora oferece predefinições de 5%, 8%, 10% e 15% para você escolher a margem que melhor se adapta ao projeto, e mostra os tijolos de desperdício somados à quantidade base.',
    'brick.faqQ6': 'Qual é a diferença entre paredes de fiada simples e fiada dupla?',
    'brick.faqA6':
      'Uma fiada simples é uma camada (folha) de tijolo, enquanto a fiada dupla são duas camadas. A calculadora multiplica a quantidade base de tijolos pelo número de fiadas selecionado, de modo que uma parede de fiada dupla com a mesma área de face precisa de aproximadamente o dobro de tijolos.',
    'brick.faqQ7': 'Quais tamanhos de tijolo esta calculadora suporta?',
    'brick.faqA7':
      'Três predefinições de tijolo: Modular, Rainha e Rei. Cada predefinição carrega um comprimento e uma altura de tijolo correspondentes e a espessura padrão da junta de argamassa, e o botão mostra as dimensões utilizadas. Comprimento e altura da parede são informados diretamente, em unidades métricas ou imperiais.',
    'brick.faqQ8': 'Posso calcular os tijolos usando medidas no sistema métrico?',
    'brick.faqA8':
      'Sim. Alterne o controle de unidades para Métrico (m / mm) para informar comprimento e altura em metros. As predefinições de tijolo e a junta de argamassa passam a usar dimensões em milímetros, como um tijolo modular de 194 mm por 57 mm com junta de 10 mm, e a área da parede é informada em metros quadrados.',
    // ── Blog ───────────────────────────────────────────────────────────
    'blog.eyebrow': 'Cálculos de construção',
    'blog.title': 'Blog de construção',
    'blog.intro':
      'Guias de cálculo com exemplos resolvidos para contratantes e orçamentistas: fórmulas, conversões de unidades, compatibilização entre sistemas e orientações de pedido — cada exemplo conferido com as calculadoras do MixTally.',
    'blog.filterNav': 'Filtrar artigos por categoria',
    'blog.filterAll': 'Todos os artigos',
    'blog.category.concrete': 'Concreto',
    'blog.category.masonry': 'Alvenaria',
    'blog.category.paint': 'Tinta',
    'blog.category.estimation': 'Orçamento',
    'blog.emptyTitle': 'Ainda não há artigos nesta categoria',
    'blog.emptyBody': 'Escolha outra categoria para ver o restante do blog.',
    'blog.readArticle': 'Ler artigo',
    'blog.readingTime': '{minutes} min de leitura',
    'blog.publishedLabel': 'Publicado',
    'blog.updatedLabel': 'Atualizado',
    'blog.tocTitle': 'Nesta página',
    'blog.breadcrumbBlog': 'Blog',
    'blog.relatedArticles': 'Artigos relacionados',
    // ── Guia da calculadora de laje de concreto ──────────────────────────
    // TODO(needs native review): todas as chaves deste bloco.
    'concrete.guide.title': 'Guia da calculadora de laje de concreto',
    'concrete.guide.intro':
      'Seja para uma laje de pátio residencial, calçada, base de equipamento ou garagem isolada, calcular o volume estimado de concreto é fundamental para evitar juntas frias e desperdício de material. Este guia resume as fórmulas geométricas padrão, as margens habituais de perda na obra e dicas práticas de dosagem.',
    'concrete.guide.howTitle': 'Como calcular o concreto de uma laje',
    'concrete.guide.unitsPara':
      'O concreto é medido e vendido em unidades americanas (<strong>yd³</strong>) ou em <strong>metros cúbicos</strong> (<strong>m³</strong>) na maioria dos países. Para calcular o volume necessário para uma laje retangular:',
    'concrete.guide.step1': '<strong>Meça o comprimento e a largura</strong> em metros (ou em pés).',
    'concrete.guide.step2': '<strong>Determine a espessura da laje</strong> em centímetros (ou em polegadas).',
    'concrete.guide.step3':
      '<strong>Converte a espessura para metros</strong> dividindo por 100 (ou para pés dividindo por 12).',
    'concrete.guide.step4':
      '<strong>Multiplique comprimento × largura × espessura</strong> para obter os metros cúbicos (ou os pés cúbicos).',
    'concrete.guide.step5':
      '<strong>Converta os metros cúbicos para jardas cúbicas multiplicando por 1,308</strong> (ou a partir de pés cúbicos dividindo por 27) apenas se precisar do equivalente em yd³ do sistema americano.',
    'concrete.guide.step6':
      '<strong>Acrescente uma margem de perda</strong> de 10% para compensar o desnível do terreno e a flexão das fôrmas.',
    'concrete.guide.formulaTitle': 'Fórmula do volume de concreto',
    'concrete.guide.formulaImperialLabel': 'Fórmula imperial (yd³)',
    'concrete.guide.formulaImperial':
      'Volume (yd³) = [ Comprimento (ft) × Largura (ft) × (Espessura (in) ÷ 12) ] ÷ 27 × (1 + % de perda)',
    'concrete.guide.formulaMetricLabel': 'Fórmula métrica (metros cúbicos)',
    'concrete.guide.formulaMetric':
      'Volume (m³) = Comprimento (m) × Largura (m) × (Espessura (cm) ÷ 100) × (1 + % de perda)',
    'concrete.guide.exampleTitle': 'Exemplo resolvido',
    'concrete.guide.exampleIntroMetric':
      'Suponha que você esteja concretando um pátio de 6 metros de comprimento por 3 metros de largura, com espessura padrão de 10 cm:',
    'concrete.guide.exampleStep1Metric': '1. Converter a espessura: 10 cm ÷ 100 = 0,1 m',
    'concrete.guide.exampleStep2Metric': '2. Calcular o volume base: 6 m × 3 m × 0,1 m = 1,8 m³',
    'concrete.guide.exampleStep3Metric': '3. Acrescentar 10% de perda: 1,8 m³ × 1,1 = 1,98 m³',
    'concrete.guide.exampleStep4Metric':
      '4. Equivalente em sacos: 1,98 m³ ≈ 69,92 ft³ ÷ 0,60 ft³ = 117 sacos de 80 lb (≈ 36,3 kg)',
    'concrete.guide.exampleNoteMetric':
      'Para entrega a granel o pedido é arredondado para 2,0 m³. Para concreto em sacos são necessários 117 sacos de 80 lb (≈ 36,3 kg) ou 156 sacos de 60 lb (≈ 27,2 kg).',
    'concrete.guide.extraTitle': 'Quanto concreto a mais devo pedir?',
    'concrete.guide.extraIntro':
      'Ficar sem concreto durante a concretagem é a pior pesadilla de um empreiteiro: obriga a um fornecimento de emergência e arrisca uma "junta fria" fraca e aparente, onde o concreto fresco cura contra concreto que já endureceu. As orientações padrão do setor recomendam:',
    'concrete.guide.extraLi1': '<strong>Lajes padrão sobre terreno plano:</strong> peça <strong>10% a mais</strong>.',
    'concrete.guide.extraLi2':
      '<strong>Bancadas fundas ou escavações irregulares:</strong> peça <strong>12% a 15% a mais</strong> pelo desabamento do solo e pelas variações da vala.',
    'concrete.guide.extraLi3':
      '<strong>Deck elevado pré-moldado liso:</strong> peça <strong>5% a mais</strong>.',
    'concrete.guide.considerationsTitle': 'Considerações importantes',
    'concrete.guide.surchargeTitle': 'Taxas mínimas de concreto usinado',
    'concrete.guide.surchargeBody':
      'A maioria dos fornecedores de concreto usinado exige um pedido mínimo (normalmente de 4 a 5 yd³, ou seja, 3 a 4 m³). Pedidos abaixo desse limite pagam taxas de entrega de carga pequena.',
    'concrete.guide.subgradeTitle': 'Compactação do subsolo',
    'concrete.guide.subgradeBody':
      'Uma base de 4 polegadas (10 cm) de brita compactada (pedra britada nº 57 ou base de estrada) evita o assentamento do subsolo, o levantamento por gelo e as fissuras não controladas da laje.',

    // ── Guia da calculadora de tinta ─────────────────────────────────────
    // TODO(needs native review): todas as chaves deste bloco.
    'paint.guide.title': 'Como calcular a tinta para paredes e tetos internos',
    'paint.guide.intro':
      'Estimar a tinta de acabamento interna exige determinar a área pintável líquida de gesso ou drywall. Um galão americano padrão de tinta acrílica ou látex interna cobre aproximadamente 32,5 a 37,2 m² (350 a 400 ft²) sobre drywall liso já aplicado com primer (ou seja, cerca de 8,5 a 10 m² por litro). Drywall novo sem primer, tetos texturizados ou estuque absorvem mais tinta, reduzindo o rendimento para cerca de 6 a 7,5 m²/L.',
    'paint.guide.whyTwoCoatsTitle': 'Por que duas demãos são o padrão',
    'paint.guide.whyTwoCoatsBody':
      'Duas demãos garantem espessura uniforme de película, ocultam remendos ou cores contrastantes e produzem o brilho real do fabricante (fosco acetinado, acetinado, semibrilho). Embora algumas tintas comerciais sejam anunciadas como "cobertura em uma demão", pintores profissionais especificam consistentemente duas demãos de acabamento sobre o primer, tanto para garantia quanto para resistência à lavagem.',
    'paint.guide.deductionTitle': 'Abatimentos padrão por vãos',
    'paint.guide.deductionBody':
      'Orçamentos de arquitetura abatem 2,0 m² (21 ft²) para cada porta interna padrão (0,91 × 2,13 m) e 1,4 m² (15 ft²) para cada janela padrão ou de batente (0,91 × 1,52 m). Para janelas panorâmicas amplas ou portas de correr de sacada, meça as dimensões reais e abata manualmente.',

    // ── Guia da calculadora de tijolos ───────────────────────────────────
    // TODO(needs native review): todas as chaves deste bloco.
    'brick.guide.intro':
      'Esta calculadora de tijolos estima quantos tijolos você precisa para uma parede a partir do comprimento e da altura da parede, das dimensões do tijolo, da espessura da junta de argamassa, do número de fiadas e da margem de perda. As dimensões e margens da parede são inseridas diretamente, enquanto as dimensões do tijolo e a espessura da junta são carregadas a partir do preset escolhido. Com esses valores, ela informa a área de face da parede, uma margem de argamassa para planejamento e, opcionalmente, o custo do material, além de uma visualização 3D interativa da parede de alvenaria. Dimensões métricas e imperiais são suportadas em todo o processo e cada resultado é atualizado a cada alteração de entrada.',
    'brick.guide.howManyTitle': 'Quantos tijolos eu preciso para uma parede?',
    'brick.guide.howManyIntro':
      'O orçamento de tijolos de uma parede segue os mesmos cinco passos, seja feito à mão ou com a calculadora acima:',
    'brick.guide.howManyStep1':
      '<strong class="text-slate-900 dark:text-white font-semibold">Calcule a área de face da parede</strong> multiplicando o comprimento pela altura da parede.',
    'brick.guide.howManyStep2':
      '<strong class="text-slate-900 dark:text-white font-semibold">Determine a área de face efetiva do tijolo</strong> somando a espessura da junta de argamassa ao comprimento e à altura do tijolo e multiplicando os dois resultados.',
    'brick.guide.howManyStep3':
      '<strong class="text-slate-900 dark:text-white font-semibold">Divida a área da parede pela área de face efetiva do tijolo</strong> para obter a quantidade base de tijolos.',
    'brick.guide.howManyStep4':
      '<strong class="text-slate-900 dark:text-white font-semibold">Multiplique pelas fiadas adicionais</strong> — uma parede de fiada dupla precisa do dobro de tijolos de uma parede de fiada simples com a mesma área de face.',
    'brick.guide.howManyStep5':
      '<strong class="text-slate-900 dark:text-white font-semibold">Acrescente uma margem de perda</strong> para cortes, quebras e manuseio até chegar ao número de tijolos a pedir.',
    'brick.guide.methodologyTitle': 'Como calcular os tijolos de uma parede',
    'brick.guide.methodologyIntro':
      'As fórmulas abaixo são as mesmas que esta calculadora executa. Elas produzem uma estimativa de planejamento a partir das dimensões inseridas, usando a terminologia de área de face da parede, área efetiva do tijolo, tijolos base, tijolos de perda e tijolos totais mostrada no detalhamento do cálculo.',
    'brick.guide.step1Title': 'Passo 1: calcular a área da parede',
    'brick.guide.step1Formula': 'área de face da parede = comprimento da parede × altura da parede',
    'brick.guide.step1Example': 'exemplo: 8 m × 2,5 m = 20 m² (imperial: ft × ft = ft²)',
    'brick.guide.step2Title': 'Passo 2: considerar as dimensões do tijolo e as juntas de argamassa',
    'brick.guide.step2Formula1': 'comprimento efetivo do tijolo = comprimento do tijolo + espessura da junta',
    'brick.guide.step2Formula2': 'altura efetiva do tijolo = altura do tijolo + espessura da junta',
    'brick.guide.step2Formula3': 'área efetiva do tijolo = comprimento efetivo × altura efetiva',
    'brick.guide.step2Formula4': 'tijolos por unidade de área = 1 ÷ área efetiva do tijolo',
    'brick.guide.step2Note':
      'Um tijolo modular (194 mm × 57 mm) assentado com junta de 10 mm cobre uma face efetiva de 204 mm × 67 mm, ou cerca de 73 tijolos por m². No sistema imperial, o preset modular (7⅝ in × 2¼ in) com junta de ⅜ in cobre 8 in × 2⅝ in, cerca de 6,86 tijolos por ft².',
    'brick.guide.step3Title': 'Passo 3: calcular a quantidade base de tijolos',
    'brick.guide.step3Formula1': 'tijolos de fiada simples = área de face da parede × tijolos por m² (arredondado)',
    'brick.guide.step3Formula2': 'tijolos base = tijolos de fiada simples × número de fiadas',
    'brick.guide.step4Title': 'Passo 4: acrescentar a margem de perda',
    'brick.guide.step4Formula1': 'tijolos de perda = tijolos base × percentual de perda, arredondado para cima',
    'brick.guide.step4Formula2': 'tijolos totais = tijolos base + tijolos de perda',
    'brick.guide.exampleTitle': 'Exemplo resolvido da calculadora de tijolos',
    'brick.guide.exampleIntro':
      'Exemplo ilustrativo apenas — mostra como um conjunto de entradas percorre o cálculo acima. Seu resultado depende das suas dimensões, da espessura da junta, do número de fiadas e da margem de perda; trate-o como uma estimativa de planejamento e não como uma resposta fixa para toda parede.',
    'brick.guide.exampleInputsLabel': 'Entradas',
    'brick.guide.exampleInputsMetaMetric': 'Métrico · fiada simples · 10% de perda',
    'brick.guide.exampleInput1Metric': 'Comprimento da parede: 8 m · Altura da parede: 2,5 m',
    'brick.guide.exampleInput2Metric': 'Tijolo: modular padrão · Junta: 10 mm',
    'brick.guide.exampleAreaMetric':
      'Área da parede: <span class="text-slate-900 dark:text-white font-bold">8 × 2,5 = 20 m²</span>',
    'brick.guide.exampleFaceMetric':
      'Face efetiva do tijolo: <span class="text-slate-900 dark:text-white font-bold">204 mm × 67 mm</span>',
    'brick.guide.exampleRateMetric':
      'Tijolos por m²: <span class="text-slate-900 dark:text-white font-bold">≈ 73,16</span>',
    'brick.guide.exampleBaseMetric':
      'Quantidade base de tijolos: <span class="text-slate-900 dark:text-white font-bold">≈ 1.463 tijolos</span>',
    'brick.guide.exampleWasteMetric':
      '10% de perda: <span class="text-accent font-bold">≈ 147 tijolos</span>',
    'brick.guide.exampleTotalMetric':
      'Total: <span class="text-accent font-bold">≈ 1.610 tijolos</span>',
    'brick.guide.exampleMortarMetric':
      'Argamassa (premissa de planejamento): <span class="text-slate-900 dark:text-white font-bold">13 sacos de 80 lb Tipo N (≈ 36,3 kg)</span>',
    'brick.guide.exampleNoteMetric':
      'Arredondar a taxa para 73,16 tijolos por m² não muda este resultado: a área efetiva sem arredondar dá os mesmos 1.463 tijolos base.',
    'brick.guide.mortarTitle': 'Quanta argamassa eu preciso?',
    'brick.guide.mortarIntro':
      'A calculadora converte o total de tijolos em sacos de 80 lb de argamassa Tipo N pré-misturada usando uma premissa de planejamento de aproximadamente <strong class="text-slate-900 dark:text-white font-semibold">130 tijolos modulares por saco</strong> e mostra o volume aproximado de mistura seca ao lado da contagem de sacos. Esta é uma premissa de planejamento usada por esta ferramenta, não um padrão universal de construção.',
    'brick.guide.mortarCaveat':
      'Os requisitos reais de argamassa variam com as dimensões do tijolo, a espessura da junta, a construção da parede, o serviço e o rendimento do produto. A quantidade de argamassa exibida aqui é uma estimativa para planejamento; confirme a cobertura do produto que pretende comprar e mantenha uma margem para as condições de obra.',
    'brick.guide.wytheTitle': 'Fiada simples vs. fiada dupla',
    'brick.guide.wytheP1':
      'Uma <strong class="text-slate-900 dark:text-white font-semibold">fiada simples</strong> é uma única camada (também chamada de folha ou pele) de tijolo — a espessura de uma fiada assentada face a face. Uma <strong class="text-slate-900 dark:text-white font-semibold">fiada dupla</strong> são duas camadas de tijolo assentadas juntas, de modo que duas folhas são levantadas para cada m² de face da parede.',
    'brick.guide.wytheP2':
      'A calculadora multiplica a quantidade base de tijolos pelo número de fiadas selecionado, então escolher duas fiadas duplica aproximadamente os tijolos e a estimativa de argamassa para a mesma área. Selecione a opção que corresponde à parede que está planejando; a ferramenta informa apenas quantidades de materiais e não avalia se uma parede específica é estruturalmente adequada ou conforme a norma.',
    'brick.guide.sizesTitle': 'Medidas de tijolo e juntas de argamassa',
    'brick.guide.sizesP1':
      'A calculadora oferece três presets de tijolo — <strong class="text-slate-900 dark:text-white font-semibold">Modular</strong>, <strong class="text-slate-900 dark:text-white font-semibold">Queen</strong> e <strong class="text-slate-900 dark:text-white font-semibold">King</strong>. Cada preset carrega um comprimento e uma altura de tijolo correspondentes mais uma espessura padrão de junta, em unidades métricas (mm) ou imperiais (in) conforme o controle de unidades, de modo que trocar de preset altera a face efetiva do tijolo e a contagem resultante.',
    'brick.guide.sizesP2':
      'A espessura da junta de argamassa faz parte da face efetiva do tijolo e afeta diretamente a quantidade estimada. Uma junta mais espessa aumenta a área coberta por cada tijolo e reduz a contagem por unidade de parede; uma junta mais fina faz o contrário. A espessura de junta em uso é mostrada abaixo da parede 3D e no detalhamento do cálculo, junto com os tijolos por unidade de área que produz.',
    'brick.guide.bondTitle': 'Considerações sobre o aparato do tijolo',
    'brick.guide.bondP1':
      'O padrão em que os tijolos são assentados chama-se aparato. Exemplos comuns incluem o <strong class="text-slate-900 dark:text-white font-semibold">aparato a junta corrida</strong> (toda fiada vai com juntas corridas e deslocamentos de meia junta), o <strong class="text-slate-900 dark:text-white font-semibold">aparato inglês</strong> (fiadas alternadas de juntas corridas e cabeças) e o <strong class="text-slate-900 dark:text-white font-semibold">aparato flamengo</strong> (juntas corridas e cabeças alternando dentro de cada fiada).',
    'brick.guide.bondP2':
      'O aparato e o layout podem afetar cortes, detalhamento e uso de material em cantos, vãos e mudanças de fiada. Esta calculadora estima a quantidade principalmente a partir das dimensões da parede, das dimensões do tijolo, da espessura da junta e do número de fiadas, mais a margem de perda selecionada — ela não modela um padrão de aparato específico e nenhum seletor de aparato foi adicionado à ferramenta.',

    'blog.backToListing': 'Todos os artigos',

    // ── Redação métrica (somente com `isMetric && locale !== 'en'`) ───────
    // TODO(needs native review): todas as chaves deste bloco.
    'concrete.headerBodyMetric':
      'Calcule metros cúbicos, litros, sacos de pré-mistura e pedidos ao fornecedor com verificação dimensional 3D em tempo real e fórmulas matemáticas transparentes.',
    'concrete.trucksMetric': '~{count} caminhões (tambor de ~6,9 m³)',
    'concrete.baseNetMetric': '≈ {v} m³ líq.',
    'concrete.bags80Metric': 'Sacos (80 lb ≈ 36,3 kg)',
    'concrete.orBags60Metric': 'ou {count} sacos (60 lb ≈ 27,2 kg)',
    'concrete.copy.bagsMetric':
      'Concreto pré-misturado em sacos: {b80} sacos de 80 lb (≈ 36,3 kg) ou {b60} de 60 lb (≈ 27,2 kg)',
    'concrete.copy.trucksMetric': 'Entregas de concreto pronto: ~{count} viagens (tambor de ~6,9 m³)',
    'concrete.yieldFactorsValue': '80 lb = 0,60 ft³ · 60 lb = 0,45 ft³',
    'concrete.yieldFactorsValueMetric':
      '80 lb ≈ 36,3 kg = 0,017 m³ · 60 lb ≈ 27,2 kg = 0,013 m³',
    // TODO(needs native review): intro now matches pt's largest pack (18 L, was 19 L).
    'paint.headerBodyMetric':
      'Calcule litros de tinta, latas comerciais de 18 litros e a cobertura necessária, com dedução de aberturas e visualização 3D em corte do ambiente em tempo real.',
    // TODO(needs native review): pack templates now carry a {size} param (pt packs: 18 L, 3.6 L).
    'paint.pailsOf5Metric': '{count} × {size} L',
    'paint.oneGalCansMetric': 'Latas de {size} L',
    'paint.extraCansMetric': '+ {count} L adicionais',
    'paint.cansTotalMetric': '{count} L no total',
    'paint.copy.packagingMetric': 'Distribuição em embalagens: {p} + {e} L',
    'paint.preventsOverbuyMetric': 'Evita comprar tinta a mais',
    'brick.bagsLabelMetric': 'sacos pré-misturados de 80 lb (≈ 36,3 kg)',
    'brick.dryMixMetric': '~{v} m³ de mistura seca',
    'brick.typeNBagsMetric': 'sacos de argamassa tipo N de 80 lb (≈ 36,3 kg).',
    'brick.copy.mortarMetric': 'Argamassa tipo N (sacos de 80 lb ≈ 36,3 kg): {bags} sacos (~{m3} m³)',
  },
  fr: {
    'common.language': 'Langue',
    'common.changeLanguage': 'Changer de langue',
    'common.home': 'Accueil',
    'common.calculators': 'Calculateurs',
    'common.breadcrumb': 'Fil d’Ariane',
    'common.copyEstimate': 'Copier le devis',
    'common.shareProject': 'Partager le projet',
    'common.printSheet': 'Imprimer la fiche',
    'common.relatedCalculators': 'Calculateurs associés',
    'common.relatedConstructionCalculators': 'Calculateurs de construction associés',
    'common.returnHome': 'Retour à l’accueil',
    'common.units': 'Unités :',
    'common.copied': 'Estimation copiée dans le presse-papiers',
    'common.shared': 'URL du projet copiée dans le presse-papiers',
    'common.copyGenerated': 'Généré le {date} via MixTally Construction Technology',

    'volumeUnit.m3': 'm³',
    'volumeUnit.yd3': 'yd³',
    // TODO(needs native review)
    'scene.interactiveModel': 'Modèle 3D interactif',
    'scene.resetView': 'Réinitialiser la vue',
    'scene.resetCamera': 'Réinitialiser la caméra',
    'scene.orbitHint': 'Orbite : clic gauche / glisser le doigt',
    'scene.zoomHint': 'Zoom : défilement / pincement',

    'nav.overview': 'Vue d’ensemble',
    'nav.calculators': 'Calculateurs',
    'nav.guides': 'Guides',
    'nav.blog': 'Blog',
    'nav.about': 'À propos',
    'nav.directoryAllTools': 'Répertoire (tous les outils)',
    'nav.concreteSlab': 'Dalle en béton',
    'nav.brickMortar': 'Briques et mortier',
    'nav.architecturalPaint': 'Peinture architecturale',
    'nav.allCalculatorsDirectory': 'Répertoire de tous les calculateurs',
    'nav.concreteSlabCalculator': 'Calcul dalle béton',
    'nav.brickMortarCalculator': 'Calcul briques et mortier',
    'nav.paintCalculator': 'Calcul de peinture par m²',
    'nav.fieldGuides': 'Guides de terrain',
    'nav.aboutMixTally': 'À propos de MixTally',
    'nav.contactSupport': 'Contacter l’assistance',
    'nav.constructionDisclaimer': 'Avertissement construction',

    'header.homepageLabel': 'Page d’accueil MixTally',
    'header.mainNavigation': 'Navigation principale',
    'header.unitSystemSelector': 'Sélecteur de système d’unités',
    'header.imperial': 'Impérial (ft/in)',
    'header.metric': 'Métrique (m/mm)',
    'header.switchToLightMode': 'Passer en mode clair',
    'header.switchToDarkMode': 'Passer en mode sombre',
    'header.toggleMobileMenu': 'Ouvrir ou fermer le menu mobile',

    'notFound.eyebrow': 'Erreur 404 · Dimensions hors limites',
    'notFound.title': 'Spécification demandée introuvable',
    'notFound.body':
      'La page de calculateur ou la ressource demandée n’existe pas ou a été déplacée dans l’annuaire du projet.',
    'notFound.returnOverview': 'Retour à la vue d’ensemble',
    'notFound.browseDirectory': 'Parcourir l’annuaire des calculateurs',

    'error.eyebrow': 'Exception d’exécution interceptée',
    'error.title': 'Moteur de calcul arrêté',
    'error.body':
      'Une erreur inattendue s’est produite lors du recalcul de l’état ou de l’initialisation de la géométrie 3D. Votre navigateur a intercepté l’exception en toute sécurité.',
    'error.retry': 'Relancer le calcul',
    'error.returnHome': 'Retour à l’accueil',

    'diagram.title': 'Diagramme technique du flux de travail',
    'diagram.concreteTakeoff': 'Métré de dalle en béton',
    'diagram.brickTakeoff': 'Métré d’appareillage de maçonnerie',
    'diagram.paintTakeoff': 'Métré peinture et revêtement',
    'diagram.dimensions': 'Dimensions',
    'diagram.lwDepth': 'L × l × profondeur',
    'diagram.baseVolume': 'Volume de base',
    'diagram.netVolume': 'Volume net ft³ / m³',
    'diagram.orderTotal': 'Total à commander',
    'diagram.orderValue': '+ rebut % → yd³ / camions',
    'diagram.netVolumeMetric': 'Volume net m³',
    'diagram.orderValueMetric': '+ rebut % → m³',
    'diagram.wallArea': 'Surface du mur',
    'diagram.wallAreaValue': 'Longueur × hauteur',
    'diagram.brickCount': 'Nombre de briques',
    'diagram.brickCountValue': 'Appareillage en face + rebut',
    'diagram.mortarYield': 'Rendement du mortier',
    'diagram.mortarYieldValue': 'Joints de lit/tête → sacs',
    'diagram.surfaceArea': 'Surface totale',
    'diagram.surfaceAreaValue': 'Périmètre × hauteur',
    'diagram.netCoverage': 'Couverture nette',
    'diagram.netCoverageValue': 'Moins les ouvertures',
    'diagram.paintQuantity': 'Quantité de peinture',
    'diagram.paintQuantityValue': 'Couches ÷ rendement',

    'footer.tagline':
      'Estimateurs de matériaux de construction et calculateurs spatiaux 3D interactifs. Décompositions mathématiques transparentes pour la planification de chantier et les achats de matériaux.',
    'footer.badge': 'Plateforme d’estimation pour la planification et les achats',
    'footer.headingCalculators': 'Calculateurs',
    'footer.allCalculators': 'Tous les calculateurs',
    'footer.headingResources': 'Ressources',
    'footer.headingLegal': 'Mentions légales et politiques',
    'footer.disclaimer': 'Avertissement',
    'footer.privacyPolicy': 'Politique de confidentialité',
    'footer.termsOfUse': 'Conditions d’utilisation',
    'footer.cookiePolicy': 'Politique en matière de cookies',
    'footer.advertisingDisclosure': 'Divulgation publicitaire',
    'footer.noticeLead': 'Avis de planification de construction :',
    'footer.noticeBody':
      'Les calculs fournis par MixTally sont des estimations mathématiques de quantités et de matériaux destinées à la planification volumétrique, aux projections d’achat et à la coordination des métrés. Ils ne constituent ni une ingénierie structurelle agréée, ni des calculs de charges, ni une analyse géotechnique de fondation, ni des spécifications architecturales certifiées. Vérifiez les mesures de terrain par des relevés sur site et consultez un ingénieur civil ou structurel agréé pour toute décision critique liée à la sécurité et aux charges.',
    'footer.readFullDisclaimer': 'Lire l’avertissement complet',
    'footer.copyright': '© {year} MixTally. Tous droits réservés.',
    'footer.bottomFormula': 'Métrés de matériaux fondés sur des formules',
    'footer.bottomGeometry': 'Géométrie côté client',
    'footer.bottomTelemetry': 'Aucune télémétrie',

    'consent.dialogLabel': 'Préférences de consentement aux cookies et à la confidentialité',
    'consent.title': 'Préférences de confidentialité et de stockage',
    'consent.dismissLabel': 'Fermer la bannière avec les cookies essentiels uniquement',
    'consent.body':
      'MixTally utilise le stockage local essentiel du navigateur pour conserver les dimensions des calculateurs, les bascules d’unités (impérial/métrique) et le mode sombre. Nous pouvons également utiliser des mesures d’audience axées sur la confidentialité et des partenaires publicitaires pour maintenir nos outils d’ingénierie gratuits.',
    'consent.essentialTitle': 'Stockage essentiel',
    'consent.essentialBody':
      'Préférences d’unités, thème et mémoire des calculateurs (toujours actif).',
    'consent.analyticsTitle': 'Statistiques anonymes',
    'consent.analyticsBody':
      'Métriques d’utilisation agrégées du site pour améliorer la précision des calculateurs.',
    'consent.adsTitle': 'Personnalisation publicitaire',
    'consent.adsBody': 'Autorise la publicité contextuelle et personnalisée de nos partenaires.',
    'consent.saveChoices': 'Enregistrer les choix',
    'consent.privacyPolicy': 'Politique de confidentialité',
    'consent.cookiePolicy': 'Politique en matière de cookies',
    'consent.preferences': 'Préférences',
    'consent.essentialOnly': 'Essentiels uniquement',
    'consent.acceptAll': 'Tout accepter',

    'home.categoriesEyebrow1': 'Écosystème architectural',
    'home.categoriesEyebrow2': 'Métiers',
    'home.categoriesTitle': 'Des outils adaptés à votre façon de construire.',
    'home.categoriesBody':
      'Espaces de calcul de précision conçus spécifiquement pour le béton structurel, l’appareillage de maçonnerie et les revêtements de surface architecturaux.',
    'home.activeWorkspace': 'Espace de travail actif',
    'home.concreteBadge': 'Béton structurel',
    'home.concreteTitle': 'Dalle et volume de béton',
    'home.concreteBody':
      'Calculez les yards cubes, les camions de béton prêt à l’emploi et les sacs de prémélange 80/60 lb avec métrés de grave de fond de fouille et calculs des joints de dilatation.',
    'home.openConcrete': 'Ouvrir l’espace béton',
    'home.masonryBadge': 'Maçonnerie et murs',
    'home.masonryTitle': 'Estimateur briques et mortier',
    'home.masonryBody':
      'Calculez les briques de parement et les sacs de mortier de type N avec appareillage de maçonnerie en joints croisés en direct, du format Modular au Queen et au King.',
    'home.openBrick': 'Ouvrir l’espace briques',
    'home.paintBadge': 'Surfaces et revêtements',
    'home.paintTitle': 'Estimateur de peinture architecturale',
    'home.paintBody':
      'Calculez les gallons requis et les seaux commerciaux de 5 gal avec déduction des portes et fenêtres, couverture multicouche et coupe 3D d’une pièce.',
    'home.openPaint': 'Ouvrir l’espace peinture',
    'home.concreteAlt':
      'Ouvriers coulant du béton sur une grille de ferraillage pour former une dalle structurelle',
    'home.masonryAlt': 'Mur de briques rouges en joints croisés avec joints de mortier',
    'home.paintAlt': 'Mur intérieur fraîchement peint à côté de pots de peinture et d’un rouleau',
    'home.productionEyebrow1': 'Suite de production',
    'home.productionEyebrow2': 'Calculateurs actifs',
    'home.productionTitle': 'Calculateurs de construction 3D de production',
    'home.productionBody':
      'Modèles spatiaux 3D interactifs associés à des formules mathématiques rigoureuses et à des métrés copiables ou imprimables instantanés.',
    'home.liveWorkspace': 'Espace de travail en direct',
    'home.launchCalculator': 'Lancer le calculateur',
    'home.workflowEyebrow1': 'Flux d’ingénierie',
    'home.workflowEyebrow2': 'Chaîne de calcul transparente',
    'home.workflowTitle': 'Voyez le calcul, pas seulement le chiffre.',
    'home.workflowBody':
      'MixTally relie les dimensions physiques du chantier directement à une géométrie 3D paramétrique et à des formules mathématiques vérifiées pour fournir des estimations de planification claires.',
    'home.step1Label': '01. DIMENSIONS',
    'home.step1Title': 'Mesures de terrain',
    'home.step1Body':
      'Saisissez de vraies mesures en impérial ou en métrique. Les valeurs décimales libres sont acceptées avec validation des limites instantanée.',
    'home.step2Label': '02. MODÈLE SPATIAL 3D',
    'home.step2Title': 'Visualisation paramétrique',
    'home.step2Body':
      'Les coordonnées du maillage s’adaptent dynamiquement le long des axes X, Y et Z. Les cotes visuelles vérifient les proportions.',
    'home.step3Label': '03. MOTEUR DE FORMULES',
    'home.step3Title': 'Mathématiques du volume et du rebut',
    'home.step3Body':
      'Équations géométriques standard combinées à des tolérances de métier configurables pour les creux de fond de fouille et les pertes de coupe.',
    'home.step4Label': '04. MÉTRÉ DE COMMANDE',
    'home.step4Title': 'Unités d’achat',
    'home.step4Body':
      'Les volumes se transforment immédiatement en unités commerciales réelles : camions de béton prêt à l’emploi, sacs de prémélange ou seaux commerciaux.',
    'home.faqEyebrow': 'Base de connaissances de terrain',
    'home.faqTitle': 'Principes pratiques de métré de construction',
    'home.faqBody':
      'Questions fréquentes sur le tassement du fond de fouille, les facteurs de rebut, les tolérances de mortier et les déductions d’ouvertures.',
    'home.faq1Question': 'Pourquoi ajouter une marge de commande pour les dalles en béton ?',
    'home.faq1Answer':
      'Les fonds de fouille excavés sont rarement parfaitement de niveau. De légers creux de 1/2 pouce sur une terrasse de 20×20 ft augmentent la consommation de béton de près de 0,6 yard cube. Le coffrage en bois fléchit aussi légèrement vers l’extérieur sous la pression hydrostatique du béton frais. Une marge de commande de 5 % à 10 % évite les joints de reprise causés par des coulées d’urgence incomplètes.',
    'home.faq2Question': 'Combien de briques modulaires faut-il par pied carré de mur ?',
    'home.faq2Answer':
      'Les briques de parement modulaires standard (7-5/8" × 2-1/4" × 3-5/8") avec un joint de lit et de tête standard de 3/8" donnent une face d’appareillage effective de 8" × 2-2/3". Cela équivaut mathématiquement à environ 6,75 à 7,0 briques par pied carré de mur à une seule feuille.',
    'home.faq3Question': 'Quand faut-il déduire les ouvertures lors d’un métré de peinture ?',
    'home.faq3Answer':
      'Les portes intérieures standard mesurent généralement ~21 pi² (2,0 m²) et les fenêtres résidentielles standard occupent ~15 pi² (1,4 m²). Déduire les principales ouvertures évite un surachat important de peinture sur les projets multi-pièces.',
    'home.faq4Question': 'Comment comparer le rendement des sacs aux camions de béton livrés ?',
    'home.faq4Answer':
      'Un yard cube contient 27 pieds cubes. Un sac standard de prémélange de 80 lb rend environ 0,60 pied cube, soit environ 45 sacs de béton de 80 lb (ou 60 sacs de 60 lb) pour former un yard cube. Pour les coulées de plus de 2 yards cubes, les camions de béton prêt à l’emploi livrés sont généralement plus économiques.',

    'directory.eyebrow': 'Annuaire des calculateurs de production',
    'directory.title': 'Calculatrices de construction',
    'directory.body':
      'Explorez les estimateurs de matériaux 3D interactifs et les outils de métré de planification, organisés par métier.',
    'directory.allCalculators': 'Tous les calculateurs ({count})',
    'directory.searchPlaceholder': 'Rechercher par matériau ou par métier...',
    'directory.productionReady': 'Prêt pour la production',
    'directory.launchWorkspace': 'Lancer l’espace de travail',

    'category.concrete-masonry.label': 'Béton et maçonnerie',
    'category.concrete-masonry.description':
      'Dalles coulées, semelles structurelles, pieux Sonotube et métrés de briques de parement modulaires.',
    'category.surfaces-finishes.label': 'Surfaces et finitions',
    'category.surfaces-finishes.description':
      'Revêtements de peinture architecturale, surfaces de pièces, plaque de plâtre, carrelage et revêtements en planches.',
    'category.landscaping-aggregates.label': 'Aménagement et granulats',
    'category.landscaping-aggregates.description':
      'Fondations de grave compactée, tonnage de pierre concassée, paillis et volumes de terre végétale tamisée.',
    'category.cost-estimation.label': 'Coûts et estimation de projet',
    'category.cost-estimation.description':
      'Tarification détaillée des matériaux, comparaison des devis de fournisseurs et budgets de métré de projet.',

    'tool.concrete-slab-calculator.name': 'Calculateur de dalle en béton',
    'tool.concrete-slab-calculator.shortName': 'Dalle en béton',
    'tool.concrete-slab-calculator.categoryLabel': 'Béton et maçonnerie',
    'tool.concrete-slab-calculator.description':
      'Calculez le volume de béton, les quantités de matériaux et les tolérances de planification avec un inspecteur de dalle paramétrique 3D interactif.',
    'tool.concrete-slab-calculator.tagline':
      'Métré volumétrique avec visualisation 3D interactive des dimensions.',
    'tool.concrete-slab-calculator.imageAlt':
      'Grille de ferraillage et coffrage en bois préparés pour une coulée de dalle en béton',
    'tool.brick-mortar-calculator.name': 'Calculateur briques et mortier',
    'tool.brick-mortar-calculator.shortName': 'Maçonnerie de briques',
    'tool.brick-mortar-calculator.categoryLabel': 'Béton et maçonnerie',
    'tool.brick-mortar-calculator.description':
      'Calculez les briques de parement modulaires, la surface des murs en pieds carrés, les tolérances de mortier des joints de lit et les sacs de mortier de type N avec un appareillage 3D dynamique.',
    'tool.brick-mortar-calculator.tagline':
      'Appareillage de maçonnerie 3D paramétrique et métré de mortier.',
    'tool.brick-mortar-calculator.imageAlt':
      'Gros plan sur un mur de briques rouges montrant les joints de mortier entre les unités',
    'tool.paint-calculator.name': 'Calculateur de peinture architecturale',
    'tool.paint-calculator.shortName': 'Peinture et revêtements',
    'tool.paint-calculator.categoryLabel': 'Surfaces et finitions',
    'tool.paint-calculator.description':
      'Calculez les gallons de peinture et les seaux commerciaux de 5 gallons avec déduction des portes et fenêtres, couverture multicouche et vue 3D en coupe d’une pièce.',
    'tool.paint-calculator.tagline':
      'Métré net des surfaces murales avec déduction des ouvertures architecturales.',
    'tool.paint-calculator.imageAlt': 'Pinceaux et un rouleau reposant dans un bac de peinture',

    'viz.3d-slab': 'dalle 3d',
    'viz.3d-wall': 'mur 3d',
    'viz.3d-room': 'pièce 3d',
    'viz.3d-footing': 'semelle 3d',
    'viz.3d-column': 'poteau 3d',
    'viz.none': 'aucun',

    'hero.badge': 'Moteur d’estimation paramétrique',
    'hero.titleLine1': 'Les calculs de construction,',
    'hero.titleAccent': 'rendus visuels.',
    'hero.body':
      'Calculez les quantités de matériaux, explorez les dimensions en 3D et comprenez les hypothèses derrière chaque estimation.',
    'hero.previewTitle': 'Aperçu 3D de dalle en direct',
    'hero.previewHint': 'Ajustez les dimensions',
    'hero.length': 'Longueur',
    'hero.width': 'Largeur',
    'hero.thickness': 'Épaisseur',
    'hero.estimatedTakeoff': 'Métré estimé :',
    'hero.bags': '({count} sacs)',
    'hero.exploreCalculators': 'Explorer les calculateurs',
    'hero.browseGuides': 'Parcourir les guides',
    'hero.viewport': 'Visualiseur 3D paramétrique',
    'hero.meshSync': 'Synchronisation du maillage en direct active',

    'guides.eyebrow': 'Références et guides de construction',
    'guides.title': 'Guides de terrain et principes de métré des matériaux',
    'guides.body':
      'Guides techniques détaillés expliquant les formules de calcul volumétrique, les facteurs de rebut nominaux, la géométrie d’appareillage et les pratiques d’achat commerciales.',
    'guides.launchCalculator': 'Lancer le calculateur',
    'guides.concreteBadge': 'Guide béton 01',
    'guides.concreteTitle':
      'Comment calculer le volume d’une dalle en béton et les commandes de béton prêt à l’emploi',
    'guides.concreteIntro':
      'Le béton coulé se mesure et s’achète en <strong>yards cubes</strong> (système impérial américain) ou en <strong>mètres cubes</strong> (systèmes métriques). Les dimensions du chantier étant généralement relevées en longueur et largeur en pieds, mais l’épaisseur de la dalle en pouces, la conversion des unités est essentielle :',
    'guides.concreteSubhead':
      'Pourquoi le tassement du fond de fouille impose une marge de commande',
    'guides.concreteBody':
      'L’excavation des sols est rarement de niveau laser. Le fond de fouille s’affaisse, les coffrages bombent vers l’extérieur sous la forte pression hydrostatique du ciment frais, et les tuyaux de pompage conservent un résidu de coulis. Une marge de sécurité habituelle de 5 % à 10 % évite les joints de reprise, qui surviennent lorsque le béton frais ne peut être mis en place avant la prise du lot précédent.',
    'guides.concreteCaption':
      'Fond de fouille préparé avec une base de pierre concassée avant la coulée de la dalle',
    'guides.concreteAlt':
      'Deux travailleurs en gilets haute visibilité montrant des plans de construction sur une table',
    'guides.concreteCaptionAlt':
      'Sous-base de pierre concassée répartie le long d’une tranchée de fondation étayée',
    'guides.masonryBadge': 'Guide maçonnerie 02',
    'guides.masonryTitle':
      'Métrés de murs en briques : géométrie d’appareillage et tolérances de mortier',
    'guides.masonryIntro':
      'Estimer les briques de parement modulaires demande de tenir compte de l’épaisseur du joint de mortier (nominalement 3/8 pouce ou 10 mm). Les briques modulaires standard américaines mesurent 7-5/8" × 2-1/4" × 3-5/8". Avec les joints de lit et de tête, l’empreinte nominale effective devient 8" × 2-2/3".',
    'guides.masonryBody1':
      'On obtient ainsi le facteur classique de métré de maçonnerie d’environ <strong>6,75 à 7,0 briques modulaires par pied carré</strong> de surface de mur à une seule feuille. Le ciment de maçonnerie de type N est habituel pour les parements extérieurs grâce à son équilibre entre résistance d’adhérence en flexion et maniabilité.',
    'guides.masonryAlt': 'Briques posées en joints croisés avec des joints de mortier visibles',
    'guides.paintBadge': 'Guide revêtements 03',
    'guides.paintTitle': 'Rendements de peinture architecturale et métrés multicouche',
    'guides.paintIntro':
      'Les peintures intérieures latex de qualité s’étalent généralement entre 350 et 400 pieds carrés par gallon sur une plaque de plâtre pré-primée. Déduire les ouvertures de fenêtres et de portes garantit des achats précis :',
    'guides.paintBullet1': 'Les portes intérieures standard déduisent environ 21 pi² (2,0 m²).',
    'guides.paintBullet2':
      'Les fenêtres résidentielles standard déduisent environ 15 pi² (1,4 m²).',
    'guides.paintBullet3':
      'Les surfaces non primées ou texturées consomment 20 % à 30 % de peinture en plus sur la première couche.',
    'guides.paintAlt':
      'Un peintre appliquant une couche de peinture bleue sur un mur intérieur avec un rouleau',
    'guides.concreteExample':
      'Exemple chiffré : une dalle de terrasse de 20 × 10 pieds sur 4 pouces. Convertissez l’épaisseur en pieds (4 ÷ 12 = 0,333 pi), multipliez 20 × 10 × 0,333 = 66,67 pi³, puis divisez par 27 pour obtenir 2,47 verges cubes. Ajoutez 10 % pour un sol irrégulier et les pertes afin d’atteindre 2,72 verges cubes, puis arrondissez et commandez 2,75 ou 3 verges cubes. À 0,60 pi³ par sac de 80 lb, 1 verge cube demande environ 45 sacs en gâchage manuel.',
    'guides.concreteTip':
      'Avant l’arrivée du camion, confirmez la résistance en PSI (3 000–3 500 pour une terrasse, 4 000 pour une allée carrossable), l’horaire de livraison et la portée de la goulotte. Préparez aide, règle, taloche et eau de cure. N’ajoutez jamais d’eau au camion pour allonger le coulage : cela réduit la résistance et provoque des fissures.',
    'guides.masonryExample':
      'Exemple chiffré : un mur en briques d’une épaisseur de 10 × 8 pieds. La surface brute est de 80 pi². Retirez une fenêtre de 3 × 4 pieds (12 pi²) pour obtenir 68 pi² de maçonnerie nette. Multipliez par 6,75 à 7,0 briques modulaires par pi² pour 459 à 476 briques, puis ajoutez 5 % pour coupes et casse afin de commander environ 480 à 500 briques. Comptez environ un sac de mortier de 70 lb pour 35 briques et vérifiez le rendement indiqué sur le sac.',
    'guides.masonryTip':
      'La géométrie de l’appareillage compte plus que le nombre de briques. Mesurez l’ouverture, posez un rang à sec pour vérifier la largeur des joints et gardez des joints horizontaux réguliers de 3/8 de pouce. Utilisez des briques d’un même lot pour garder teinte et dimensions. Pour les murs hauts, vérifiez armatures et remplissage selon le code local avant de commander.',
    'guides.paintExample':
      'Exemple chiffré : une chambre de 12 × 12 pieds avec 8 pieds de hauteur. Le périmètre est 4 × 12 = 48 pieds, donc la surface murale est 48 × 8 = 384 pi². Retirez une porte de 21 pi² et une fenêtre de 15 pi² pour obtenir 348 pi². Deux couches à 375 pi² par gallon demandent (348 × 2) ÷ 375 = 1,86 gallon : achetez 2 gallons de peinture de finition. Ajoutez environ 1 gallon de primaire sur plâtre neuf et un quart de gallon d’émail semi-brillant pour la porte et les boiseries.',
    'guides.paintTip':
      'Achetez toute la peinture d’une même couleur dans le même lot. La peinture est préparée par lots et de légères différences de teinte se voient sur les grands murs. Gardez 10 % en plus pour les retouches et notez le code teinte sur le couvercle. Pour les teintes foncées ou vives, utilisez un primaire teinté et prévoyez une troisième couche.',
    'guides.faqTitle': 'Questions fréquentes sur les calculs de matériaux',
    'guides.faq1Question': 'Combien de sacs de béton pour 1 verge cube ?',
    'guides.faq1Answer':
      'Une verge cube demande 45 sacs de 80 lb ou 60 sacs de 60 lb. Un sac de 80 lb donne environ 0,60 pi³ et un sac de 60 lb environ 0,45 pi³.',
    'guides.faq2Question': 'Combien de béton pour une dalle de 10 × 10 pieds ?',
    'guides.faq2Answer':
      'Une dalle de 10 × 10 pieds sur 4 pouces demande 1,23 verge cube avant pertes, ou 1,36 verge avec 10 % de marge (environ 62 sacs de 80 lb). Sur 6 pouces, elle demande 1,85 verge, ou 2,04 verges avec pertes.',
    'guides.faq3Question': 'Combien de briques pour 100 pieds carrés ?',
    'guides.faq3Answer':
      'Pour un mur d’une épaisseur avec des joints de mortier de 3/8 de pouce, comptez 675 à 700 briques modulaires par 100 pi². Ajoutez 5 % pour coupes et casse : commandez environ 710 à 740 briques.',
    'guides.faq4Question': 'Combien de blocs 8×8×16 par pied carré ?',
    'guides.faq4Answer':
      'Un bloc standard 8×8×16 avec joint de mortier de 3/8 de pouce couvre 128 pouces carrés, soit 1,125 bloc par pi². Un mur de 100 pi² demande 113 blocs avant pertes, ou environ 119 avec 5 % en plus.',
    'guides.faq5Question': 'Quelle quantité de peinture pour une chambre ?',
    'guides.faq5Answer':
      'Une chambre standard de 12 × 12 pieds avec 8 pieds de hauteur offre environ 330 à 350 pi² nets de murs après portes et fenêtres. Deux couches demandent environ 2 gallons de peinture, plus 1 à 1,5 gallon de primaire sur plâtre neuf.',
    'guides.faq6Question': 'Quelle surface couvre un quart de gallon de peinture ?',
    'guides.faq6Answer':
      'Un quart de gallon (32 oz) couvre environ 85 à 100 pi² en une couche, ou 42 à 50 pi² en deux couches sur support lisse. Cela suffit pour une porte avec son cadre ou une petite moulure.',
    'guides.faq7Question': 'Quelle surface couvre 1 gallon de peinture ?',
    'guides.faq7Answer':
      'Un gallon couvre environ 350 à 400 pi² en une couche sur plâtre lisse déjà peint, ou 175 à 200 pi² en deux couches. Enduit rugueux, brique et bois brut réduisent le rendement à 200–275 pi² par gallon.',

    'about.eyebrow': 'À propos de la plateforme',
    'about.title': 'À propos de MixTally',
    'about.body':
      'MixTally est une plateforme ouverte de technologies de construction qui fournit une estimation des quantités de matériaux fondée sur des formules, associée à une visualisation spatiale 3D interactive en temps réel.',
    'about.imageAlt':
      'Un agent de chantier prend des notes sur une planchette au-dessus de plans de construction',
    'about.problemTitle': 'Le problème que nous résolvons',
    'about.problemBody1':
      'Les calculateurs traditionnels de matériaux de construction présentent des formulaires numériques plats. Lors de la saisie d’unités multiples — par exemple une dalle en béton mesurée en pieds pour la longueur et la largeur, mais en pouces pour l’épaisseur — les erreurs de saisie sont fréquentes. Une virgule mal placée ou une unité confuse produit un résultat faux d’un facteur 12.',
    'about.problemBody2':
      'Dans la construction physique, les erreurs de commande entraînent des perturbations immédiates du projet : une sous-commande de béton provoque des frais d’urgence de livraison de petite quantité ou des joints de reprise faibles, tandis qu’une surcommande gaspille du budget et complique l’élimination du coulis.',
    'about.why3dTitle': 'Pourquoi la modélisation spatiale 3D interactive compte',
    'about.why3dBody':
      'En reliant directement les champs de saisie numériques à un modèle 3D WebGL paramétrique, MixTally fournit un retour visuel immédiat. Si un utilisateur entre par erreur une dalle de 4 pouces comme 4,0 pieds, la dalle se transforme physiquement en un cube monolithique dans le visualiseur, détectant l’erreur de saisie avant toute commande de matériaux.',
    'about.methodTitle': 'Comment les calculs sont générés',
    'about.method1Label': '1. GÉOMÉTRIE PURE',
    'about.method1Title': 'Équations dimensionnelles',
    'about.method1Body':
      'Mathématiques volumétriques standard (L × W × H) converties avec précision entre les systèmes impérial (ft³ → yd³) et métrique (m³).',
    'about.method2Label': '2. TOLÉRANCES CLAIRES',
    'about.method2Title': 'Rebuts configurables',
    'about.method2Body':
      'Des pourcentages transparents, ajustables par l’utilisateur, tiennent compte du tassement du fond de fouille, du fléchissement des coffrages, des coupes de maçonnerie et des pertes à la goulotte.',
    'about.method3Label': '3. EMBALLAGE RÉEL',
    'about.method3Title': 'Métrés commerciaux',
    'about.method3Body':
      'Les volumes bruts se traduisent en unités d’emballage commerciales réelles : camions à tambour de béton prêt à l’emploi (~9 yd³), sacs de 80 lb / 60 lb, palettes et seaux de 5 gallons.',
    'about.audienceTitle': 'À qui s’adresse la plateforme',
    'about.audience1Title': 'Entreprises générales et constructeurs',
    'about.audience1Body':
      'Métrés rapides de matériaux, vérification des offres de sous-traitants et planification de la logistique de livraison.',
    'about.audience2Title': 'Architectes et estimateurs',
    'about.audience2Body':
      'Vérification volumétrique préliminaire, contrôles d’appareillage de maçonnerie et plannings de revêtements architecturaux.',
    'about.audience3Title': 'Artisans du bâtiment',
    'about.audience3Body':
      'Maçons, professionnels du coulage du béton et peintres ayant besoin de décompositions d’unités exactes et de comptages de sacs.',
    'about.audience4Title': 'Auto-constructeurs et bricoleurs',
    'about.audience4Body':
      'Des conseils d’achat clairs qui évitent les allers-retours répétés en quincaillerie et le surstockage de palettes.',
    'about.scopeTitle': 'Périmètre et limites de la plateforme',
    'about.scopeBodyLead':
      'MixTally fournit des estimations mathématiques pour le budget et les achats. Nous ne fournissons ni ingénierie structurelle agréée, ni calculs de charges, ni plans de permis signés. Consultez un ingénieur civil ou un architecte agréé pour les décisions de sécurité structurelle. Consultez notre ',
    'about.constructionDisclaimer': 'Avertissement construction',

    'contact.eyebrow': 'Assistance technique et demandes',
    'contact.title': 'Contacter MixTally',
    'contact.body':
      'Questions sur les formules des calculateurs, rapports d’anomalies, demandes de fonctionnalités ou partenariats techniques.',
    'contact.directTitle': 'Contact direct',
    'contact.directBody':
      'Nous répondons aux demandes concernant les méthodes de calcul, l’arrondi des unités et les améliorations de la plateforme.',
    'contact.primaryEmail': 'E-mail principal de l’ingénierie',
    'contact.directNote': 'Communication directe · Pas de files de tickets tierces',
    'contact.submittedTitle': 'Client de messagerie lancé',
    'contact.submittedBodyLead': 'Votre client de messagerie s’est ouvert à l’adresse ',
    'contact.submittedBodyTail': '. Vous pouvez aussi nous écrire directement à tout moment.',
    'contact.sendAnother': 'Envoyer un autre message',
    'contact.formTitle': 'Envoyer un message',
    'contact.subjectLabel': 'Sujet / Objet',
    'contact.subjectPlaceholder': 'ex. Demande relative à la formule de dalle en béton',
    'contact.messageLabel': 'Détails du message',
    'contact.messagePlaceholder': 'Décrivez votre question ou votre suggestion...',
    'contact.sendEmail': 'Envoyer par e-mail',
    'contact.defaultSubject': 'Demande MixTally',

    'privacy.eyebrow': 'Confidentialité et protection des données',
    'privacy.title': 'Politique de confidentialité',
    'privacy.meta': 'Date d’entrée en vigueur : septembre 2026 · Pratiques transparentes de traitement des données',
    'privacy.s1Title': '1. Présentation et engagement',
    'privacy.s1Body':
      'MixTally (« nous », « notre » ou « la Plateforme ») respecte votre vie privée. Cette politique de confidentialité précise quelles informations sont traitées lorsque vous visitez notre site, utilisez nos calculateurs interactifs ou communiquez avec nous.',
    'privacy.s2Title': '2. Informations que nous traitons',
    'privacy.processing1Label': 'Dimensions et paramètres des calculateurs :',
    'privacy.processing1Body':
      'Les dimensions saisies dans les calculateurs (comme la longueur de dalle, la hauteur de mur ou le nombre de couches) s’exécutent côté client, dans votre navigateur. Nous ne transmettons ni ne stockons les mesures de votre chantier dans des bases de données distantes.',
    'privacy.processing2Label': 'Stockage local (essentiel) :',
    'privacy.processing2Body':
      'Nous utilisons le stockage local du navigateur uniquement pour conserver vos préférences d’interface : système d’unités sélectionné (impérial vs. métrique), thème de couleurs (mode sombre vs. clair) et préférences de consentement aux cookies.',
    'privacy.processing3Label': 'Correspondance volontaire :',
    'privacy.processing3Body':
      'Si vous nous contactez directement par e-mail, nous collectons votre adresse e-mail et tout texte fourni afin de répondre à votre demande.',
    'privacy.processing4Label': 'Journaux techniques du serveur :',
    'privacy.processing4Body':
      'L’infrastructure d’hébergement web standard enregistre automatiquement des métriques techniques courantes : adresse IP, agent utilisateur du navigateur, système d’exploitation et en-têtes de requête HTTP, pour la défense sécuritaire et la prévention des dénis de service.',
    'privacy.s3Title': '3. Publicité et Google AdSense',
    'privacy.ads1':
      'MixTally peut s’associer à des fournisseurs publicitaires tiers, notamment Google AdSense, pour afficher des annonces non intrusives qui soutiennent l’hébergement des outils d’ingénierie de construction gratuits.',
    'privacy.ads2':
      'Google et des fournisseurs tiers utilisent des cookies pour diffuser des annonces en fonction de visites antérieures sur ce site ou d’autres sites Internet. L’usage que fait Google des cookies publicitaires lui permet, ainsi qu’à ses partenaires, d’afficher des annonces aux utilisateurs en fonction de leurs visites de sites web.',
    'privacy.ads3Lead': 'Vous pouvez vous désabonner de la publicité personnalisée en visitant les ',
    'privacy.ads3Link': 'Paramètres des annonces',
    'privacy.ads3Tail': ' de Google ou en utilisant notre bannière Préférences de consentement sur le site.',
    'privacy.s4Title': '4. Droits internationaux des données (RGPD et CCPA/CPRA)',
    'privacy.s4Body':
      'Selon votre juridiction géographique (telle que l’Espace économique européen, le Royaume-Uni ou la Californie), vous pouvez disposer de droits légaux concernant vos informations personnelles, notamment le droit de demander l’accès, la rectification, l’effacement ou la limitation du traitement. MixTally ne créant ni comptes d’utilisateurs ni profils identifiables persistants, nous ne vendons ni ne partageons de données personnelles.',
    'privacy.s5Title': '5. Confidentialité des enfants',
    'privacy.s5Body':
      'Nos services s’adressent aux adultes, entrepreneurs, constructeurs et étudiants en ingénierie. Nous ne collectons pas sciemment d’informations personnelles identifiables auprès d’enfants de moins de 13 ans (ou de moins de 16 ans lorsque la loi l’exige).',
    'privacy.s6Title': '6. Coordonnées',
    'privacy.contactLead':
      'Pour toute demande relative à la confidentialité ou à l’exercice de vos droits, contactez notre équipe de conformité par e-mail à ',
    'privacy.contactTail': '.',

    'terms.eyebrow': 'Conditions de service',
    'terms.title': 'Conditions d’utilisation',
    'terms.meta': 'Dernière révision : septembre 2026 · Accord entre l’utilisateur et la plateforme',
    'terms.s1Title': '1. Acceptation des conditions',
    'terms.s1Body':
      'En accédant à MixTally ou en l’utilisant, vous acceptez d’être lié par ces conditions d’utilisation et par notre avertissement de construction. Si vous n’êtes pas d’accord avec une partie quelconque de ces conditions, votre seul recours est de cesser d’utiliser la plateforme.',
    'terms.s2Title': '2. Absence de relation professionnelle d’ingénierie ou d’architecture',
    'terms.s2Body1':
      'Le logiciel, les calculateurs interactifs, les représentations 3D et les estimations de matériaux fournis par MixTally ne créent aucune relation professionnelle client-ingénieur ou client-architecte. MixTally est un outil de calcul informatif conçu pour la planification logistique préliminaire et les estimations d’achat.',
    'terms.s2Body2':
      'Les utilisateurs sont strictement responsables du fait de faire évaluer et estampiller les spécifications de construction critiques, les calculs de charges, les profondeurs de fondations et la structure porteuse par un ingénieur professionnel agréé (PE) ou un architecte inscrit dans leur juridiction.',
    'terms.s3Title': '3. Utilisation autorisée et acceptable',
    'terms.s3Lead':
      'Vous pouvez utiliser nos calculateurs pour des tâches d’estimation personnelles, commerciales, éducatives et professionnelles. Vous vous engagez à ne pas :',
    'terms.s3Item1': 'Tenter de désassembler, d’exploiter ou de perturber l’infrastructure web sous-jacente.',
    'terms.s3Item2': 'Extraire par scraping ou en masse les algorithmes propriétaires de géométrie 3D au moyen de robots d’indexation automatisés.',
    'terms.s3Item3': 'Présenter les rendus visuels générés comme des plans de permis agréés.',
    'terms.s4Title': '4. Limitation de responsabilité',
    'terms.s4Body':
      'Dans la plus grande mesure permise par la loi applicable, MixTally, ses créateurs et contributeurs ne sauraient être tenus responsables de tout dommage direct, indirect, accessoire, consécutif, spécial ou exemplaire — y compris, sans s’y limiter, pénuries de matériaux, surplus, retards de entrepreneurs, coûts de démolition, défauts structurels ou perte de profits — découlant de l’utilisation de ce site ou s’y rattachant.',
    'terms.s5Title': '5. Droit applicable',
    'terms.s5Body':
      'Ces conditions d’utilisation sont régies et interprétées conformément aux lois commerciales standard, sans égard aux principes de conflit de lois. Tout litige né de ces conditions sera résolu par négociation de bonne foi.',
    'terms.s6Title': '6. Contact',
    'terms.contactLead': 'Pour toute demande juridique, contactez ',
    'terms.contactTail': '.',

    'disclaimer.eyebrow': 'Avis d’ingénierie de construction et d’utilisation',
    'disclaimer.title': 'Avertissement de construction et limites des estimations',
    'disclaimer.meta': 'Dernière révision : septembre 2026 · Lignes directrices transparentes d’estimation',
    'disclaimer.noticeTitle': 'Avis sur les estimations générales de construction et de planification',
    'disclaimer.noticeLead':
      'MixTally fournit des estimations mathématiques de quantités et de matériaux créées uniquement pour la planification préliminaire, la logistique d’achat et la coordination budgétaire. MixTally ',
    'disclaimer.noticeStrong': 'ne fournit pas',
    'disclaimer.noticeTail':
      ' d’ingénierie structurelle agréée, de spécifications architecturales certifiées, de plans estampillés, d’analyse géotechnique de fondation ni de certifications de conformité au code du bâtiment.',
    'disclaimer.s1Title': '1. Ce que MixTally ne fournit pas',
    'disclaimer.card1Title': 'Aucun service d’ingénierie structurelle',
    'disclaimer.card1Body':
      'Les calculs n’évaluent ni la portance du sol, ni la profondeur du gel, ni les charges structurales permanentes/variables, ni les catégories de risque sismique, ni les exigences de dimensionnement des armatures.',
    'disclaimer.card2Title': 'Aucun plan estampillé ou agréé',
    'disclaimer.card2Body':
      'Les rendus 3D visuels et les relevés générés ne peuvent être soumis aux services municipaux du bâtiment comme plans de permis ou plans d’architecture.',
    'disclaimer.card3Title': 'Aucune analyse géotechnique / des sols',
    'disclaimer.card3Body':
      'L’état réel du sous-sol, le compactage de la base de gravillon, le gradient de drainage et la stabilité de la sous-couche varient considérablement selon la localisation géographique et la topographie du site.',
    'disclaimer.card4Title': 'Aucune garantie de conformité au code du bâtiment',
    'disclaimer.card4Body':
      'Les juridictions locales adoptent des éditions variées de l’International Building Code (IBC), de l’International Residential Code (IRC) ou d’amendements municipaux locaux.',
    'disclaimer.s2Title': '2. Conditions de chantier et marges de matériaux',
    'disclaimer.s2Lead':
      'Les environnements de construction réels s’écartent des formules mathématiques idéalisées. Les facteurs qui introduisent des variations de matériaux incluent :',
    'disclaimer.var1Label': 'Irregularités du sous-sol :',
    'disclaimer.var1Body':
      'Les excavations et les bases de gravillon ne sont jamais parfaitement planes ; les creux du sous-sol exigent couramment de 5 % à 10 % de béton supplémentaire.',
    'disclaimer.var2Label': 'Flexion et flèche des coffrages :',
    'disclaimer.var2Body':
      'Le béton humide exerce une forte pression hydrostatique sur les coffrages en bois, créant un bombe qui augmente la consommation de volume.',
    'disclaimer.var3Label': 'Différences d’emballage des fabricants :',
    'disclaimer.var3Body':
      'Le rendement des sacs (comme les sacs de prémélange de 80 lb ou 60 lb) varie selon le mélange du fabricant, la densité des granulats et l’eau ajoutée.',
    'disclaimer.var4Label': 'Pertes de maçonnerie et de mortier :',
    'disclaimer.var4Body':
      'Les briques éclatées pendant le transport, les pièces coupées aux angles des murs et le mortier tombé sur l’échafaudage nécessitent des marges de chantier réalistes.',
    'disclaimer.var5Label': 'Porosité du support :',
    'disclaimer.var5Body':
      'Le plâtre non apprêté, le stuc texturé ou la maçonnerie poreuse absorbent nettement plus de peinture que les surfaces lisses et scellées.',
    'disclaimer.s3Title': '3. Responsabilité de vérification',
    'disclaimer.s3Body':
      'L’utilisateur assume l’entière responsabilité de vérifier indépendamment toutes les mesures sur le chantier physique avant de passer commande auprès des fournisseurs ou de couler le béton. Consultez toujours un ingénieur professionnel agréé (PE), un architecte inscrit ou un constructeur agréé pour les décisions critiques liées à la sécurité et aux charges.',

    'cookiePolicy.eyebrow': 'Technologies de stockage et de suivi',
    'cookiePolicy.title': 'Politique en matière de cookies et de stockage local',
    'cookiePolicy.meta': 'Dernière révision : septembre 2026 · Transparence technique',
    'cookiePolicy.s1Title': '1. Que sont les cookies et le stockage local ?',
    'cookiePolicy.s1Body':
      'Les cookies et le stockage local HTML5 sont des technologies web standard qui stockent de petites chaînes de texte ou des valeurs de configuration dans le navigateur de votre appareil. Ils permettent aux applications web de mémoriser vos préférences sélectionnées entre les rechargements de pages et les sessions de navigation.',
    'cookiePolicy.s2Title': '2. Comment MixTally utilise le stockage local',
    'cookiePolicy.s2LeadA':
      'Contrairement aux lourdes plateformes multi-tenants, MixTally fonctionne principalement côté client. Nous utilisons le stockage local du navigateur ',
    'cookiePolicy.s2Code': 'localStorage',
    'cookiePolicy.s2LeadB': ' aux fins opérationnelles essentielles suivantes :',
    'cookiePolicy.essential': 'ESSENTIEL',
    'cookiePolicy.unitTitle': 'Système d’unités',
    'cookiePolicy.unitBody': 'Mémorise si vous avez choisi l’impérial (pieds/pouces) ou le métrique (mètres/cm).',
    'cookiePolicy.themeTitle': 'Thème de l’interface',
    'cookiePolicy.themeBody': 'Mémorise votre préférence de thème de couleurs (sombre ou clair).',
    'cookiePolicy.consentTitle': 'État du consentement',
    'cookiePolicy.consentBody': 'Enregistre vos choix de confidentialité pour éviter les rappels répétés de la bannière.',
    'cookiePolicy.s3Title': '3. Cookies de publicité et de partenaires tiers',
    'cookiePolicy.s3Body':
      'Lorsque des annonces sont diffusées via Google AdSense ou des partenaires réseau certifiés, ces tiers peuvent déposer et lire des cookies dans votre navigateur ou utiliser des web beacons pour collecter des informations résultant de la diffusion d’annonces sur le site. Ces cookies permettent une publicité pertinente et la limitation de la fréquence.',
    'cookiePolicy.s4Title': '4. Gestion de vos préférences',
    'cookiePolicy.s4Body':
      'Vous pouvez configurer ou bloquer les cookies à tout moment via les paramètres de votre navigateur. La plupart des navigateurs vous permettent de refuser les cookies ou de supprimer des cookies spécifiques. Notez que la désactivation du stockage essentiel peut entraîner la réinitialisation de votre système d’unités ou de vos choix de thème à chaque visite.',

    'advertising.eyebrow': 'Transparence et monétisation',
    'advertising.title': 'Divulgation publicitaire',
    'advertising.meta': 'Dernière mise à jour : septembre 2026 · Modèle de financement transparent',
    'advertising.s1Title': '1. Pourquoi nous affichons des annonces',
    'advertising.s1Body':
      'MixTally fournit gratuitement des calculateurs de construction 3D de qualité professionnelle, des métrés de matériaux et des outils de référence d’ingénierie aux entrepreneurs, architectes, étudiants et constructeurs du monde entier. Pour couvrir les dépenses continues d’hébergement cloud, de bande passante de rendu WebGL sur GPU et d’infrastructure de domaine, MixTally peut afficher des annonces diffusées par des partenaires publicitaires tiers, tels que Google AdSense.',
    'advertising.s2Title': '2. Placement et engagement en matière d’expérience utilisateur',
    'advertising.s2Lead': 'Nous appliquons strictement les principes publicitaires suivants sur toute notre plateforme :',
    'advertising.p1Label': 'Étiquetage clair :',
    'advertising.p1Body':
      'Tous les emplacements publicitaires sont explicitement étiquetés « PUBLICITÉ » et visuellement séparés des entrées et formules des outils.',
    'advertising.p2Label': 'Zéro tromperie :',
    'advertising.p2Body':
      'Les annonces n’imitent jamais les boutons de téléchargement des calculateurs, les déclencheurs de calcul ni les champs de saisie des mesures.',
    'advertising.p3Label': 'Aucune superposition intrusive :',
    'advertising.p3Body':
      'Nous ne déployons pas de pop-ups intrusifs, d’interstitiels plein écran ni de superpositions flottantes bloquant les visualisations 3D.',
    'advertising.p4Label': 'Intégrité des formules :',
    'advertising.p4Body':
      'Les annonceurs n’ont aucune influence éditoriale sur les équations mathématiques, les ratios nominaux ou les résultats de calcul.',
    'advertising.s3Title': '3. Réseaux tiers et paramètres des cookies',
    'advertising.s3Lead':
      'Des fournisseurs tiers, y compris Google, utilisent des cookies pour diffuser des annonces en fonction des visites antérieures de l’utilisateur sur ce site ou d’autres sites. Vous pouvez examiner vos préférences de personnalisation des annonces ou vous désabonner de la publicité personnalisée en visitant le ',
    'advertising.s3Link': 'Centre d’annonces',
    'advertising.s3Tail': ' officiel de Google.',

    'paint.headerBody':
      'Calculez les gallons de peinture, les seaux commerciaux de 5 gallons et les besoins de couverture avec déduction des ouvertures et visualisation 3D en coupe de la pièce en temps réel.',
    'paint.imperial': 'Impérial (ft / gal)',
    'paint.metric': 'Métrique (m / L)',
    'paint.paramsTitle': 'Paramètres de la pièce et ouvertures',
    'paint.presetsLabel': 'Préréglages rapides :',
    'paint.presetBedroom': "Chambre (12×12')",
    'paint.presetBedroomMetric': 'Chambre (3,6×3,6 m)',
    'paint.presetLiving': "Salon (20×14')",
    'paint.presetLivingMetric': 'Salon (6×4,2 m)',
    'paint.presetExterior': "Façade (40×30')",
    'paint.presetExteriorMetric': 'Façade (12×9 m)',
    'paint.realtimeTakeoff': 'Métré en temps réel',
    'paint.roomLength': 'Longueur de la pièce',
    'paint.roomWidth': 'Largeur de la pièce',
    'paint.ceilingHeight': 'Hauteur sous plafond',
    'paint.doorsLabel': 'Portes (-{deduction})',
    'paint.windowsLabel': 'Fenêtres (-{deduction})',
    'paint.coatsLabel': 'Nombre de couches finies',
    'paint.coatsSummarySingular': 'Couche (impression/reprise)',
    'paint.coatsSummaryPlural': 'Couches (standard recommandé)',
    'paint.coatSingular': 'Couche',
    'paint.coatPlural': 'Couches',
    'paint.costTitle': 'Estimation du coût des matériaux de peinture',
    'paint.costActive': 'Actif',
    'paint.costAdd': '+ Ajouter un prix unitaire',
    'paint.priceLabel': 'Prix de la peinture ($ par {unit}) :',
    'paint.unitLiter': 'Litre',
    'paint.unitGallon': 'Gallon',
    'paint.pricePlaceholder': 'ex. 52,00',
    'paint.estimatedCost': 'Coût estimé de la peinture :',
    'paint.sceneTitle': 'Inspecteur 3D en direct de la pièce en coupe',
    'paint.sceneHint': 'Déductions visuelles · Orbite 360°',
    'paint.sceneAria': 'Inspecteur 3D de peinture de la pièce',
    'paint.netAreaLabel': 'Surface nette :',
    'paint.deductionsLabel': 'Déductions :',
    'paint.coverageLabel': 'Couverture :',
    'paint.requiredWithCoats': 'Peinture requise ({count} {coat})',
    'paint.liters': 'Litres',
    'paint.gallons': 'Gallons',
    'paint.exactLabel': 'Exact :',
    'paint.totalCoatedLabel': 'Total à peindre :',
    'paint.packagingStrategy': 'Stratégie d’emballage',
    'paint.pailsOf5': '{count} × 5 gal',
    'paint.oneGalCans': 'Bidons de 1 gal',
    'paint.extraCans': '+ {count} × bidons de 1 gal',
    'paint.cansTotal': '{count} bidons au total',
    'paint.preventsOverbuy': 'Évite de trop acheter de seaux',
    'paint.breakdownTitle': 'Décomposition transparente du calcul de peinture et de surface',
    'paint.step1Title': 'Étape 1 : périmètre et surface brute du mur',
    'paint.step1Line1': 'Périmètre = ({a} + {b}) × 2 = {c} {unit}',
    'paint.step1Line2Lead': 'Surface brute = {a} × {b} =',
    'paint.step2Title': 'Étape 2 : déductions architecturales',
    'paint.step2Line1':
      'Portes : {doors} ({doorsDeduction}) + Fenêtres : {windows} ({windowsDeduction})',
    'paint.step2Line2Lead': 'Surface nette du mur = {a} - {b} =',
    'paint.step3Title': 'Étape 3 : couverture et volume à acheter',
    'paint.step3Line1': '{area} × {coats} couches ÷ {rate} {unit}',
    'paint.step3Line2Lead': '=',
    'paint.step3Line2Tail': 'requis au total.',
    'paint.relatedConcreteSub': 'Métré volumétrique 3D de dalle',
    'paint.relatedBrickSub': 'Appareillage de maçonnerie et sacs de mortier',
    'paint.relatedGuidesTitle': 'Guides de rendement, coûts et apprêt',
    'paint.guideCoverageTitle': 'Surface couverte par un gallon de peinture (Formats)',
    'paint.guideExteriorTitle': 'Calculateur et coût de peinture extérieure',
    'paint.guideCostTitle': 'Combien coûte la peinture d’une pièce ?',
    'paint.guidePrimerTitle': 'Quelle quantité d’apprêt prévoir ? (Portes)',
    'paint.guideRoomTitle': 'Combien de peinture pour une pièce ?',
    'paint.copy.header': 'MIXTALLY — MÉTRÉ DE PEINTURE ARCHITECTURALE',
    'paint.copy.room':
      'Dimensions de la pièce : {l} {u} de long × {w} {u} de large × {h} {u} de hauteur de plafond',
    'paint.copy.perimeter': 'Périmètre du mur : {v} {u}',
    'paint.copy.gross': 'Surface brute du mur : {v} {u}',
    'paint.copy.deductions': 'Déduction des ouvertures : -{v} {u} (portes : {d}, fenêtres : {w})',
    'paint.copy.net': 'Surface nette du mur : {v} {u}',
    'paint.copy.coated': 'Surface totale à peindre ({c} couches) : {v} {u}',
    'paint.copy.volume': 'Volume de peinture requis : {v} {u}',
    'paint.copy.packaging':
      'Répartition de l’emballage : {p} × seaux de 5 gal + {e} × bidons de 1 gal',
    'paint.copy.cost': 'Coût estimé du matériel de peinture : ${cost} (@ ${price}/{unit})',

    'concrete.eyebrow1': 'Métré volumétrique des matériaux',
    'concrete.eyebrow2': 'Moteur spatial 3D',
    'concrete.headerBody':
      'Calculez les yards cubes, les pieds cubes, les sacs de prémélange et les commandes fournisseur avec vérification dimensionnelle 3D en temps réel et formules mathématiques transparentes.',
    'concrete.imperial': 'Impérial (ft / in)',
    'concrete.metric': 'Métrique (m / cm)',
    'concrete.slabDimensions': 'Dimensions de la dalle',
    'concrete.unitsImperial': 'Système américain (pieds / pouces)',
    'concrete.unitsMetric': 'Système métrique (mètres / centimètres)',
    'concrete.presetsLabel': 'Préréglages de projet :',
    'concrete.customActive': 'Projet personnalisé actif',
    'concrete.presetWalkwayMetric': 'Allée (4×3 m)',
    'concrete.presetWalkwayImperial': 'Allée / terrasse (12×10\')',
    'concrete.presetStandardMetric': 'Standard (6×3 m)',
    'concrete.presetStandardImperial': 'Dalle standard (20×10\')',
    'concrete.presetGarageMetric': 'Garage (7×6 m, 15 cm)',
    'concrete.presetGarageImperial': 'Garage 2 véhicules (24×20\', 6")',
    'concrete.presetPadMetric': 'Dalle / Socle (3×3 m)',
    'concrete.presetPadImperial': 'Dalle / Socle (10×10\')',
    'concrete.length': 'Longueur',
    'concrete.lengthSliderAria': 'Curseur de longueur de dalle',
    'concrete.width': 'Largeur',
    'concrete.widthSliderAria': 'Curseur de largeur de dalle',
    'concrete.thickness': 'Épaisseur / Profondeur',
    'concrete.thickHintSidewalk': 'Allée / terrasse standard',
    'concrete.thickHintDriveway': 'Accès véhicules / sol de garage',
    'concrete.thickHintCommercial': 'Semelle commerciale lourde',
    'concrete.thicknessSliderAria': 'Curseur d’épaisseur de dalle',
    'concrete.wasteLabel': 'Marge de rebut / de surcommande',
    'concrete.wasteHint':
      'Quantité supplémentaire pour couvrir les pertes de mise en œuvre, les coffrages irréguliers et la marge de commande.',
    'concrete.wasteSliderAria': 'Curseur du pourcentage de rebut et de surcommande',
    'concrete.wasteScale0': '0% (CAD exact)',
    'concrete.wasteScale10': '10% (standard de chantier)',
    'concrete.wasteScale20': '20% (terrain irrégulier)',
    'concrete.liveSlab': 'Dalle paramétrique 3D en direct',
    'concrete.dimensionsMeta': 'Dimensions : {l}×{w} {unit}, épaisseur {th} {thickUnit}',
    'concrete.regionAria': 'Modèle 3D paramétrique de dalle en béton',
    'concrete.sceneTitle': 'Inspecteur de dimensions de dalle 3D',
    'concrete.srSummary':
      'Géométrie actuelle de la dalle : longueur {length} {lenUnit}, largeur {width} {widUnit}, épaisseur {thickness} {thickUnit}. Le volume total de béton requis est de {volume}.',
    'concrete.unitMeters': 'mètres',
    'concrete.unitFeet': 'pieds',
    'concrete.unitCentimeters': 'centimètres',
    'concrete.unitInches': 'pouces',
    'concrete.rotateHint':
      'Clic gauche / toucher pour pivoter à 360° · Molette ou pincement pour zoomer',
    'concrete.autoUpdate': 'Les dimensions se mettent à jour automatiquement',
    'concrete.resultsTitle': 'Béton estimé requis',
    'concrete.resultsSubtitle':
      'Précision rationnelle avec marge de surcommande calibrée par la pratique de chantier',
    'concrete.astmLabel': 'Équivalents béton prêt à l’emploi et prémélange (ASTM)',
    'concrete.requiredLabel': 'BÉTON REQUIS',
    'concrete.primaryTakeoff': 'Métré principal',
    'concrete.baseVolumeLabel': 'Volume de base :',
    'concrete.planningAllowance': 'Marge de planification :',
    'concrete.orderingQuantity': 'Quantité à commander :',
    'concrete.readyMixDeliveries': 'Livraisons de béton prêt à l’emploi :',
    'concrete.trucks': '~{count} camions (tambour de ~9 yd³)',
    'concrete.baseGeoVolume': 'Volume géométrique de base',
    'concrete.yardsNet': '{v} yd³ net',
    'concrete.baseGeoBody':
      'Volume géométrique théorique issu des dimensions saisies, avant marge de planification.',
    'concrete.overOrderAllowance': 'Marge de surcommande ({pct}%) :',
    'concrete.preMixTitle': 'Alternative : prémélange en sacs',
    'concrete.bags80': 'Sacs (80 lb)',
    'concrete.orBags60': 'ou {count} sacs (60 lb)',
    'concrete.preMixBody':
      'Si vous mélangez des sacs de béton secs sur chantier avec un malaxeur à tambour portable ou une brouette.',
    'concrete.yieldFactors': 'Facteurs de rendement :',
    'concrete.breakdownTitle': 'Décomposition transparente du calcul',
    'concrete.step1Title': 'Étape 1 : convertir l’épaisseur',
    'concrete.step1Note':
      'L’épaisseur doit être exprimée dans les mêmes unités que la longueur et la largeur avant de calculer le volume.',
    'concrete.step2Title': 'Étape 2 : volume net de base',
    'concrete.step2NoteMetric': 'Déplacement géométrique net : {v} m³.',
    'concrete.step2NoteImperial': '{v} ft³ ÷ 27 = {y} yards cubes nets.',
    'concrete.step3Title': 'Étape 3 : ajouter la surcommande ({pct}%)',
    'concrete.step3NoteMetric': 'Volume final avec marge de sécurité : {v} m³.',
    'concrete.step3NoteImperial': '{v} ft³ ÷ 27 = {y} yards cubes à commander.',
    'concrete.fieldNoteLead': 'Note pratique de chantier :',
    'concrete.fieldNoteBody':
      'Les fonds de fouille ne sont jamais parfaitement plans. Les creux mineurs, le fléchissement des coffrages sous la pression hydrostatique du béton frais et le béton résiduel coincé dans la goulotte du camion consomment couramment 5 % à 10 % de volume de plus que les plans théoriques. Commandez toujours avec une marge adéquate.',
    'concrete.costTitle': 'Estimation facultative du coût des matériaux',
    'concrete.costSubtitle':
      'Indiquez le devis de votre fournisseur local pour calculer le coût estimé des matériaux',
    'concrete.enableCost': 'Activer le calcul du coût',
    'concrete.priceLabel': 'Prix local du béton ({unit})',
    'concrete.pricePlaceholderMetric': 'ex. 150,00',
    'concrete.pricePlaceholderImperial': 'ex. 145,00',
    'concrete.priceHint':
      'Contactez votre centrale à béton locale pour les prix de livraison actuels.',
    'concrete.estCostLabel': 'Coût estimé du matériau béton',
    'concrete.estCostNote':
      'Estimation uniquement. Exclut les frais environnementaux du fournisseur, les frais de petite livraison, les coûts de pompage, le bois de coffrage, les aciers d’armature et la main-d’œuvre de finition.',
    'concrete.costDisabledNote':
      'Cochez la case ci-dessus pour indiquer le devis de votre fournisseur par mètre cube (ou par yard) et calculer le coût du matériau.',
    'concrete.saveExport': 'Enregistrez ou exportez ce métré de béton :',
    'concrete.copy.header': 'MIXTALLY — MÉTRÉ DE DALLE EN BÉTON',
    'concrete.copy.dimensions': 'Dimensions du projet : {l} {u} × {w} {u} × {th}',
    'concrete.copy.baseVolume': 'Volume de base : {v}',
    'concrete.copy.waste': 'Marge de rebut / surcommande : {pct}% ({v})',
    'concrete.copy.finalQty': 'Quantité finale requise : {v} ({alt})',
    'concrete.copy.bags': 'Béton en sacs : {b80} sacs de 80 lb (ou {b60} de 60 lb)',
    'concrete.copy.trucks':
      'Livraisons de béton prêt à l’emploi : ~{count} camions (tambour de ~9 yd³)',
    'concrete.copy.cost': 'Coût estimé du matériau : ${cost} (@ ${price}/{unit})',
    'concrete.relatedBrickSub': 'Appareillage modulaire standard et métrés de mortier de type N',
    'concrete.relatedPaintSub': 'Couverture murale multicouche et emballage commercial',
    'concrete.costGuideTitle': 'Planification de dalle, socle et coût du béton',
    'concrete.costGuideBody':
      'Le béton prêt à l’emploi est facturé au mètre cube, tandis que les petits socles de moins de 1,1 m³ se coulent souvent en sacs. Activez l’estimation du coût ci-dessus pour multiplier votre volume avec perte par le tarif fournisseur.',
    'concrete.relatedGuidesTitle': 'Guides et formules béton',
    'concrete.guideYardsTitle': 'Comment calculer le volume et les verges de béton',
    'concrete.guidePostsTitle': 'Combien de sacs de béton pour un poteau',
    'concrete.guideMixTitle': 'Guide de dosage du béton (1-2-3 et 1-2-4)',
    'concrete.guide10x10Title': 'Quantité de béton pour une dalle 10×10',
    'concrete.guideCostTitle': 'Guide des coûts de dalles et allées en béton',
    'concrete.guideSonotubeTitle': 'Guide béton pour semelles et tubes Sonotube',
    'concrete.guideStepsTitle': 'Comment calculer le béton pour un escalier',

    'common.faqTitle': 'Questions fréquentes',

    'concrete.faqQ1': 'Combien de sacs de béton de 80 lb équivalent à un yard cube ?',
    'concrete.faqA1':
      'Un sac de 80 livres rend environ 0,60 pied cube. Comme un yard cube contient 27 pieds cubes, il faut mathématiquement environ 45 sacs de béton de 80 lb (ou 60 sacs de 60 lb) par yard cube selon cette hypothèse de planification.',
    'concrete.faqQ2': 'Quelle épaisseur doit avoir une dalle en béton ?',
    'concrete.faqA2':
      'Les allées, promenades et terrasses exigent généralement 4 pouces (10 cm). Les accès de véhicules, les dalles de garage et les semelles de stockage lourd nécessitent un minimum de 5 à 6 pouces (13 à 15 cm) avec armature en barres d’acier ou treillis soudé.',
    'concrete.faqQ3': 'Quel est le poids d’un yard cube de béton ?',
    'concrete.faqA3':
      'Le béton standard de poids normal pèse environ 4 050 livres (environ 2 tonnes ou 1 840 kg) par yard cube lorsqu’il est humide.',
    // TODO(needs native review): metric-native FAQ variants (locale-gated like the guide examples).
    'concrete.faqQ1Metric': 'Combien de sacs de béton équivalent à un mètre cube ?',
    'concrete.faqA1Metric':
      'Un sac de béton prémélangé de 36,3 kg produit environ 0,017 m³ ; un mètre cube demande donc mathématiquement environ 59 sacs selon cette hypothèse de planification. À titre de référence, une dalle de 6 m × 3 m épaisse de 10 cm nécessite 1,8 m³ de béton de base (1,98 m³ avec une marge de 10 %).',
    'concrete.faqA2Metric':
      'Les allées, promenades et terrasses exigent généralement 10 cm (4 pouces). Les accès de véhicules, les dalles de garage et les semelles de stockage lourd nécessitent un minimum de 13 à 15 cm (5 à 6 pouces) avec armature en barres d’acier ou treillis soudé.',
    'concrete.faqQ3Metric': 'Quel est le poids d’un mètre cube de béton ?',
    'concrete.faqA3Metric':
      'Le béton standard de poids normal pèse environ 2 407 kg (environ 2,4 tonnes métriques) par mètre cube lorsqu’il est humide.',

    'brick.breadcrumb': 'Calculateur de briques',
    'brick.h1': 'Calcul de briques et mortier',
    'brick.headerBody':
      'Estimez les briques requises, la surface du mur, la tolérance de mortier et, le cas échéant, le coût du matériau pour des murs à une ou deux feuilles. Saisissez des dimensions métriques ou impériales et examinez une visualisation interactive 3D du mur de maçonnerie avant de commander les matériaux.',
    'brick.imperial': 'Impérial (ft / in)',
    'brick.metric': 'Métrique (m / mm)',
    'brick.wallSpecs': 'Dimensions du mur et spécifications de maçonnerie',
    'brick.realtimeTakeoff': 'Métré en temps réel',
    'brick.standardLabel': 'Format de brique :',
    'brick.presetModular': 'Modular ({dims})',
    'brick.presetQueen': 'Queen ({dims})',
    'brick.presetKing': 'King ({dims})',
    'brick.presetCmu': 'Parpaing CMU ({dims})',
    'brick.wallLength': 'Longueur du mur',
    'brick.wallHeight': 'Hauteur du mur',
    'brick.wythesLabel': 'Épaisseur du mur (feuilles)',
    'brick.singleWythe': 'Feuille simple (1 feuille)',
    'brick.doubleWythe': 'Feuille double (2 feuilles)',
    'brick.singleWytheTag': 'Feuille simple',
    'brick.doubleWytheTag': 'Feuille double',
    'brick.singleWytheMetric': 'parement nominal de 10 cm',
    'brick.singleWytheImperial': 'parement nominal de 4"',
    'brick.doubleWytheMetric': 'maçonnerie structurelle de 20 cm',
    'brick.doubleWytheImperial': 'cavité/solide structurel de 8"',
    'brick.wasteLabel': 'Marge de rebut de coupe et de casse',
    'brick.costTitle': 'Estimation du coût du matériau de maçonnerie',
    'brick.active': 'Actif',
    'brick.addUnitPrice': '+ Ajouter un prix unitaire',
    'brick.priceLabel': 'Prix unitaire de la brique ($ / brique livrée) :',
    'brick.pricePlaceholder': 'ex. 0,85',
    'brick.estTakeoffLabel': 'Métré estimé de briques :',
    'brick.vizTitle': 'Visualisation 3D interactive du mur de maçonnerie',
    'brick.vizMeta': 'Échelle d’aspect libre · Orbite 360°',
    'brick.sceneTitle': 'Visualisation 3D du mur de maçonnerie',
    'brick.surfaceLine': 'Surface : {area} {unit} · {wythe}',
    'brick.bedJoints': 'Joints de lit : {joint} standard',
    'brick.totalLabel': 'Total de briques requises (avec rebut)',
    'brick.units': 'unités modulaires',
    'brick.baseLine': 'Base : {count} unités',
    'brick.cutsLine': '+{pct}% ({count} coupes)',
    'brick.typeN': 'Mortier de type N',
    'brick.bagsLabel': 'sacs de prémélange de 80 lb',
    'brick.dryMix': '~{v} pi³ de mélange sec',
    'brick.breakdownTitle': 'Décomposition transparente du calcul de maçonnerie',
    'brick.step1Title': 'Étape 1 : surface de la face du mur',
    'brick.grossSurface': 'surface brute',
    'brick.step2Title': 'Étape 2 : surface effective de la brique',
    'brick.bricksPerUnit': '{count} briques par {unit}',
    'brick.step2Note': 'En tenant compte des joints de lit et de tête de {joint}.',
    'brick.step3Title': 'Étape 3 : rebut et métré de mortier',
    'brick.bricksWord': 'briques',
    'brick.typeNBags': 'sacs de type N.',
    'brick.relatedConcreteSub': 'Métré volumétrique 3D de dalle',
    'brick.relatedPaintSub': 'Revêtements de surface et ouvertures',
    'brick.relatedGuidesTitle': 'Guides de maçonnerie et blocs de béton',
    'brick.guideCmuTitle': 'Guide calculateur de blocs béton (CMU 8×8×16)',
    'brick.guideFirePitTitle': 'Combien de briques pour un foyer extérieur ?',
    'brick.copy.header': 'MIXTALLY — MÉTRÉ BRIQUES & MORTIER',
    'brick.copy.dimensions': 'Dimensions du mur : {l} {u} de long × {h} {u} de haut',
    'brick.copy.faceArea': 'Surface de la face du mur : {v} {u} ({wythe})',
    'brick.copy.baseCount': 'Nombre de base de briques : {count} unités',
    'brick.copy.waste': 'Marge de rebut ({pct}%) : +{count} unités',
    'brick.copy.total': 'Total de briques requises : {count} unités',
    'brick.copy.mortar': 'Mortier de type N (sacs de 80 lb) : {bags} sacs (~{cuft} pi³)',
    'brick.copy.cost': 'Coût estimé du matériau de maçonnerie : ${cost} (@ ${price}/brique)',
    'brick.faqQ1': 'Combien de briques me faut-il pour un mur ?',
    'brick.faqA1':
      'Saisissez la longueur et la hauteur du mur, choisissez un préréglage de brique (qui fixe le format de la brique et l’épaisseur du joint de mortier), puis sélectionnez le nombre de feuilles et la marge de rebut. Le calculateur multiplie la surface de la face du mur par la surface effective de la brique par unité pour obtenir la quantité de base, puis ajoute votre marge de rebut pour l’estimation de planification.',
    'brick.faqQ2': 'Combien de briques faut-il par pied carré ?',
    'brick.faqA2':
      'Avec la brique modulaire par défaut (7 5/8 in sur 2 1/4 in) posée dans un joint de mortier de 3/8 in, le calculateur utilise environ 6,86 briques par pied carré de mur à une seule feuille. En unités métriques, la valeur par défaut est une brique de 194 mm sur 57 mm avec un joint de 10 mm.',
    'brick.faqQ3': 'Comment calculer les briques d’un mur ?',
    'brick.faqA3':
      'Calculez la surface de la face du mur, déterminez la surface effective de la brique incluant le joint de mortier, divisez la surface du mur par la surface effective de la brique pour obtenir la quantité de base, multipliez par le nombre de feuilles, puis ajoutez une marge de rebut.',
    'brick.faqQ4': 'Combien de mortier faut-il pour un travail de maçonnerie ?',
    'brick.faqA4':
      'Le calculateur utilise une hypothèse de planification d’environ 130 briques modulaires par sac de 80 lb de mortier de type N et indique le nombre de sacs ainsi que le volume approximatif de mélange sec. Le besoin réel en mortier varie selon les dimensions de la brique, l’épaisseur du joint, la construction du mur, la main-d’œuvre et le rendement du produit.',
    // TODO(needs native review): metric-native brick FAQ (per m² and kg-bag wording).
    'brick.faqQ2Metric': 'Combien de briques faut-il par mètre carré ?',
    'brick.faqA2Metric':
      'Avec la brique métrique par défaut (194 mm sur 57 mm) posée dans un joint de mortier de 10 mm, le calculateur utilise environ 73,16 briques par mètre carré de mur à une seule feuille.',
    'brick.faqA4Metric':
      'Le calculateur utilise une hypothèse de planification d’environ 130 briques modulaires par sac de mortier de type N de 36,3 kg et indique le nombre de sacs ainsi que le volume approximatif de mélange sec en m³. Le besoin réel en mortier varie selon les dimensions de la brique, l’épaisseur du joint, la construction du mur, la main-d’œuvre et le rendement du produit.',
    'brick.faqQ5': 'Combien de rebut dois-je ajouter lors de la commande de briques ?',
    'brick.faqA5':
      'Le rebut dépend de la taille du mur, du motif d’appareillage, des coupes et des casses. Le calculateur propose des préréglages de 5 %, 8 %, 10 % et 15 % afin de choisir une marge adaptée à votre projet, et affiche les briques de rebut ajoutées à la quantité de base.',
    'brick.faqQ6': 'Quelle est la différence entre les murs à feuille simple et à feuille double ?',
    'brick.faqA6':
      'Une feuille simple est une couche de brique, tandis qu’une feuille double en compte deux. Le calculateur multiplie la quantité de base de briques par le nombre de feuilles sélectionné : un mur à feuille double de même surface de face nécessite donc environ le double de briques.',
    'brick.faqQ7': 'Quels formats de brique ce calculateur prend-il en charge ?',
    'brick.faqA7':
      'Trois préréglages de brique : Modular, Queen et King. Chaque préréglage charge une longueur, une hauteur et une épaisseur de joint de mortier par défaut correspondantes, et le bouton du préréglage affiche les dimensions utilisées. La longueur et la hauteur du mur se saisissent directement, en unités métriques ou impériales.',
    'brick.faqQ8': 'Puis-je calculer les briques avec des dimensions métriques ?',
    'brick.faqA8':
      'Oui. Passez le sélecteur d’unités en Métrique (m / mm) pour saisir la longueur et la hauteur du mur en mètres. Les préréglages de brique et le joint de mortier utilisent alors des dimensions en millimètres, comme une brique modulaire de 194 mm sur 57 mm avec un joint de 10 mm, et la surface du mur est exprimée en mètres carrés.',
    // ── Blog ───────────────────────────────────────────────────────────
    'blog.eyebrow': 'Calculs de construction',
    'blog.title': 'Blog de construction',
    'blog.intro':
      'Guides de calcul résolus pour les entreprises et les deviseurs : formules, conversions d’unités, passage d’un système d’unités à l’autre et conseils de commande — chaque exemple vérifié avec les calculateurs MixTally.',
    'blog.filterNav': 'Filtrer les articles par catégorie',
    'blog.filterAll': 'Tous les articles',
    'blog.category.concrete': 'Béton',
    'blog.category.masonry': 'Maçonnerie',
    'blog.category.paint': 'Peinture',
    'blog.category.estimation': 'Devis',
    'blog.emptyTitle': 'Aucun article dans cette catégorie pour le moment',
    'blog.emptyBody': 'Choisissez une autre catégorie pour voir le reste du blog.',
    'blog.readArticle': 'Lire l’article',
    'blog.readingTime': '{minutes} min de lecture',
    'blog.publishedLabel': 'Publié',
    'blog.updatedLabel': 'Mis à jour',
    'blog.tocTitle': 'Sur cette page',
    'blog.breadcrumbBlog': 'Blog',
    'blog.relatedArticles': 'Articles associés',
    'blog.backToListing': 'Tous les articles',

    // ── Guide de la calculateur de dalle béton ───────────────────────────
    // TODO(needs native review) : toutes les clés de ce bloc.
    'concrete.guide.title': 'Guide de la calculateur de dalle béton',
    'concrete.guide.intro':
      'Que vous couliez une dalle de terrasse résidentielle, un trottoir, une semelle d’équipement ou une dalle de garage indépendant, estimer le volume de béton requis est essentiel pour éviter les joints de reprise et les déchets de géologie. Ce guide résume les formules géométriques standard, les marges de déchets courantes en chantier et des conseils pratiques de gâchage.',
    'concrete.guide.howTitle': 'Comment calculer le béton d’une dalle',
    'concrete.guide.unitsPara':
      'Le béton se mesure et se vend en unités américaines (<strong>yd³</strong>) ou en <strong>mètres cubes</strong> (<strong>m³</strong>) dans la plupart des pays. Pour calculer le volume requis pour une dalle rectangulaire :',
    'concrete.guide.step1': '<strong>Mesurez la longueur et la largeur</strong> en mètres (ou en pieds).',
    'concrete.guide.step2': '<strong>Déterminez l’épaisseur de la dalle</strong> en centimètres (ou en pouces).',
    'concrete.guide.step3':
      '<strong>Convertissez l’épaisseur en mètres</strong> en divisant par 100 (ou en pieds en divisant par 12).',
    'concrete.guide.step4':
      '<strong>Multipliez longueur × largeur × épaisseur</strong> pour obtenir les mètres cubes (ou les pieds cubes).',
    'concrete.guide.step5':
      '<strong>Convertissez les mètres cubes en yards cubes en multipliant par 1,308</strong> (ou à partir des pieds cubes en divisant par 27) uniquement si vous avez besoin de l’équivalent en yd³ du système américain.',
    'concrete.guide.step6':
      '<strong>Ajoutez une marge de déchets</strong> de 10 % pour compenser le tassement du terrain et le fléchissement des banches.',
    'concrete.guide.formulaTitle': 'Formule du volume de béton',
    'concrete.guide.formulaImperialLabel': 'Formule impériale (yd³)',
    'concrete.guide.formulaImperial':
      'Volume (yd³) = [ Longueur (ft) × Largeur (ft) × (Épaisseur (in) ÷ 12) ] ÷ 27 × (1 + % de déchets)',
    'concrete.guide.formulaMetricLabel': 'Formule métrique (mètres cubes)',
    'concrete.guide.formulaMetric':
      'Volume (m³) = Longueur (m) × Largeur (m) × (Épaisseur (cm) ÷ 100) × (1 + % de déchets)',
    'concrete.guide.exampleTitle': 'Exemple détaillé',
    'concrete.guide.exampleIntroMetric':
      'Imaginons une dalle de terrasse de 6 m de long sur 3 m de large, avec une épaisseur standard de 10 cm :',
    'concrete.guide.exampleStep1Metric': '1. Convertir l’épaisseur : 10 cm ÷ 100 = 0,1 m',
    'concrete.guide.exampleStep2Metric': '2. Calculer le volume de base : 6 m × 3 m × 0,1 m = 1,8 m³',
    'concrete.guide.exampleStep3Metric': '3. Ajouter 10 % de déchets : 1,8 m³ × 1,1 = 1,98 m³',
    'concrete.guide.exampleStep4Metric':
      '4. Équivalent en sacs : 1,98 m³ ≈ 69,92 ft³ ÷ 0,60 ft³ = 117 sacs de 80 lb (≈ 36,3 kg)',
    'concrete.guide.exampleNoteMetric':
      'Pour une livraison en vrac, la commande se arrondit à 2,0 m³. Pour le béton en sacs, il faut 117 sacs de 80 lb (≈ 36,3 kg) ou 156 sacs de 60 lb (≈ 27,2 kg).',
    'concrete.guide.extraTitle': 'Combien de béton commander en plus ?',
    'concrete.guide.extraIntro':
      'Rester en béton pendant une coulée est le cauchemar du maçon : cela oblige à une livraison d’urgence et risque un joint de reprise fragile et visible, où le béton frais durcit contre un béton déjà pris. Les recommandations du métier conseillent :',
    'concrete.guide.extraLi1': '<strong>Dalles standard sur terrain plat :</strong> commandez <strong>10 % en plus</strong>.',
    'concrete.guide.extraLi2':
      '<strong>Fondations profondes ou fouilles irrégulières :</strong> commandez <strong>12 à 15 % en plus</strong> à cause du glissement du sol et des variations de la tranchée.',
    'concrete.guide.extraLi3':
      '<strong>Platelage préfabriqué lisse surélevé :</strong> commandez <strong>5 % en plus</strong>.',
    'concrete.guide.considerationsTitle': 'Points de vigilance importants',
    'concrete.guide.surchargeTitle': 'Suppléments de livraison pour petites charges',
    'concrete.guide.surchargeBody':
      'La plupart des fournisseurs de béton prêt à l’emploi exigent une commande minimale (généralement 4 à 5 yd³, soit environ 3 à 4 m³). En dessous de ce seuil, des frais de « petite charge » s’appliquent.',
    'concrete.guide.subgradeTitle': 'Compactage de la forme de fondation',
    'concrete.guide.subgradeBody':
      'Une semelle de gravier compactée de 4 pouces (10 cm) (pierre concassée n° 57 ou matériau de route) évite le tassement de la forme, le gel et les fissures incontrôlées de la dalle.',

    // ── Guide de la calculateur de peinture ──────────────────────────────
    // TODO(needs native review) : toutes les clés de ce bloc.
    'paint.guide.title': 'Comment calculer la peinture pour murs et plafonds intérieurs',
    'paint.guide.intro':
      'Estimer la peinture de finition intérieure revient à déterminer la surface nette peignable du plâtre ou du BA13. Un gallon américain standard de peinture acrylique ou latex intérieure couvre environ 32,5 à 37,2 m² (350 à 400 ft²) sur un BA13 lisse déjà apprêté, soit environ 8,5 à 10 m² par litre. Le BA13 neuf non apprêté, les plafonds texturés ou l’enduit absorbent davantage de produit et réduisent le rendement à environ 6 à 7,5 m²/L.',
    'paint.guide.whyTwoCoatsTitle': 'Pourquoi deux couches sont la norme',
    'paint.guide.whyTwoCoatsBody':
      'Deux couches assurent une épaisseur de film uniforme, masquent les raccords ou les pigments contrastés et restituent le fini réel du fabricant (œuf, satiné, semi-brillant). Bien que certaines peintures commerciales soient annoncées comme « couche unique », les peintres professionnels spécifient systématiquement deux couches de finition sur l’apprêt, pour la garantie comme pour la résistance au lavage.',
    'paint.guide.deductionTitle': 'Déductions standard des ouvertures',
    'paint.guide.deductionBody':
      'Les métrés d’architecture déduisent 2,0 m² (21 ft²) pour chaque porte intérieure standard (0,91 × 2,13 m) et 1,4 m² (15 ft²) pour chaque fenêtre standard à guillotine ou à vantaux (0,91 × 1,52 m). Pour les baies vitrées panoramiques ou les portes coulissantes de terrasse, mesurez les dimensions réelles et déduisez manuellement.',

    // ── Guide de la calculateur de briques ───────────────────────────────
    // TODO(needs native review) : toutes les clés de ce bloc.
    'brick.guide.intro':
      'Cette calculatrice de briques estime le nombre de briques nécessaires pour un mur à partir de la longueur et de la hauteur du mur, des dimensions de la brique, de l’épaisseur du joint de mortier, du nombre d’assises et de la marge de déchets. Les dimensions et marges du mur saisies directement, tandis que les dimensions de la brique et l’épaisseur du joint proviennent du préréglage choisi. À partir de ces valeurs, elle indique la surface de parement du mur, une marge de mortier pour la planification et, le cas échéant, le coût du matériau, ainsi qu’une visualisation 3D interactive du mur de maçonnerie. Les dimensions métriques et impériales sont prises en charge et chaque résultat se met à jour dès qu’une saisie change.',
    'brick.guide.howManyTitle': 'Combien de briques faut-il pour un mur ?',
    'brick.guide.howManyIntro':
      'Le métré de briques d’un mur suit les mêmes cinq étapes, que vous les calculiez à la main ou avec la calculatrice ci-dessus :',
    'brick.guide.howManyStep1':
      '<strong class="text-slate-900 dark:text-white font-semibold">Calculez la surface de parement du mur</strong> en multipliant la longueur par la hauteur du mur.',
    'brick.guide.howManyStep2':
      '<strong class="text-slate-900 dark:text-white font-semibold">Déterminez la surface de parement effective de la brique</strong> en ajoutant l’épaisseur du joint de mortier à la longueur et à la hauteur de la brique, puis en multipliant les deux résultats.',
    'brick.guide.howManyStep3':
      '<strong class="text-slate-900 dark:text-white font-semibold">Divisez la surface du mur par la surface de parement effective de la brique</strong> pour obtenir la quantité de briques de base.',
    'brick.guide.howManyStep4':
      '<strong class="text-slate-900 dark:text-white font-semibold">Multipliez pour les assises supplémentaires</strong> — un mur en assise double nécessite deux fois plus de briques qu’un mur en assise simple de même surface de parement.',
    'brick.guide.howManyStep5':
      '<strong class="text-slate-900 dark:text-white font-semibold">Ajoutez une marge de déchets</strong> pour les coupes, les cassures et la manutention afin d’obtenir le nombre de briques à commander.',
    'brick.guide.methodologyTitle': 'Comment calculer les briques d’un mur',
    'brick.guide.methodologyIntro':
      'Les formules ci-dessous sont celles que cette calculatrice utilise. Elles produisent une estimation de planification à partir des dimensions saisies, avec la terminologie de surface de parement, de surface effective de la brique, briques de base, briques de déchets et briques totales présentée dans le détail du calcul.',
    'brick.guide.step1Title': 'Étape 1 : calculer la surface du mur',
    'brick.guide.step1Formula': 'surface de parement = longueur du mur × hauteur du mur',
    'brick.guide.step1Example': 'exemple : 8 m × 2,5 m = 20 m² (impérial : ft × ft = ft²)',
    'brick.guide.step2Title': 'Étape 2 : tenir compte des dimensions de la brique et des joints',
    'brick.guide.step2Formula1': 'longueur effective de la brique = longueur de la brique + épaisseur du joint',
    'brick.guide.step2Formula2': 'hauteur effective de la brique = hauteur de la brique + épaisseur du joint',
    'brick.guide.step2Formula3': 'surface effective de la brique = longueur effective × hauteur effective',
    'brick.guide.step2Formula4': 'briques par unité de surface = 1 ÷ surface effective de la brique',
    'brick.guide.step2Note':
      'Une brique modulaire (194 mm × 57 mm) posée avec un joint de 10 mm couvre une face effective de 204 mm × 67 mm, soit environ 73 briques par m². En unités impériales, le préréglage modulaire (7⅝ in × 2¼ in) avec un joint de ⅜ in couvre 8 in × 2⅝ in, soit environ 6,86 briques par ft².',
    'brick.guide.step3Title': 'Étape 3 : calculer la quantité de briques de base',
    'brick.guide.step3Formula1': 'briques en assise simple = surface de parement × briques par m² (arrondi)',
    'brick.guide.step3Formula2': 'briques de base = briques en assise simple × nombre d’assises',
    'brick.guide.step4Title': 'Étape 4 : ajouter la marge de déchets',
    'brick.guide.step4Formula1': 'briques de déchets = briques de base × pourcentage de déchets, arrondi au supérieur',
    'brick.guide.step4Formula2': 'briques totales = briques de base + briques de déchets',
    'brick.guide.exampleTitle': 'Exemple détaillé de la calculateur de briques',
    'brick.guide.exampleIntro':
      'Exemple illustratif uniquement : il montre comment un jeu d’entrées traverse le calcul ci-dessus. Votre propre résultat dépend de vos dimensions, de l’épaisseur du joint, du nombre d’assises et de la marge de déchets : considérez-le comme une estimation de planification et non comme une réponse fixe pour tous les murs.',
    'brick.guide.exampleInputsLabel': 'Saisies',
    'brick.guide.exampleInputsMetaMetric': 'Métrique · assise simple · 10 % de déchets',
    'brick.guide.exampleInput1Metric': 'Longueur du mur : 8 m · Hauteur du mur : 2,5 m',
    'brick.guide.exampleInput2Metric': 'Brique : modulaire standard · Joint : 10 mm',
    'brick.guide.exampleAreaMetric':
      'Surface du mur : <span class="text-slate-900 dark:text-white font-bold">8 × 2,5 = 20 m²</span>',
    'brick.guide.exampleFaceMetric':
      'Face effective de la brique : <span class="text-slate-900 dark:text-white font-bold">204 mm × 67 mm</span>',
    'brick.guide.exampleRateMetric':
      'Briques par m² : <span class="text-slate-900 dark:text-white font-bold">≈ 73,16</span>',
    'brick.guide.exampleBaseMetric':
      'Quantité de briques de base : <span class="text-slate-900 dark:text-white font-bold">≈ 1 463 briques</span>',
    'brick.guide.exampleWasteMetric':
      '10 % de déchets : <span class="text-accent font-bold">≈ 147 briques</span>',
    'brick.guide.exampleTotalMetric':
      'Total : <span class="text-accent font-bold">≈ 1 610 briques</span>',
    'brick.guide.exampleMortarMetric':
      'Mortier (hypothèse de planification) : <span class="text-slate-900 dark:text-white font-bold">13 sacs de 80 lb type N (≈ 36,3 kg)</span>',
    'brick.guide.exampleNoteMetric':
      'Arrondir le taux à 73,16 briques par m² ne change pas ce résultat : la surface effective non arrondie donne les mêmes 1 463 briques de base.',
    'brick.guide.mortarTitle': 'Combien de mortier faut-il ?',
    'brick.guide.mortarIntro':
      'La calculatrice convertit votre total de briques en sacs de 80 lb de mortier type N pré-mélangé selon une hypothèse de planification d’environ <strong class="text-slate-900 dark:text-white font-semibold">130 briques modulaires par sac</strong>, et affiche le volume approximatif de mortier sec à côté du nombre de sacs. Il s’agit d’une hypothèse de planification utilisée par cet outil, et non d’un standard de construction universel.',
    'brick.guide.mortarCaveat':
      'Les besoins réels en mortier varient avec les dimensions des briques, l’épaisseur du joint, la construction du mur, la main-d’œuvre et le rendement du produit. La quantité de mortier affichée ici est une estimation à des fins de planification : confirmez la couverture du produit que vous comptez acheter et gardez une marge pour les conditions de chantier.',
    'brick.guide.wytheTitle': 'Assise simple vs. assise double',
    'brick.guide.wytheP1':
      'Une <strong class="text-slate-900 dark:text-white font-semibold">assise simple</strong> est une seule couche (appelée aussi feuille ou peau) de briques — l’épaisseur d’une assise posée face à face. Une <strong class="text-slate-900 dark:text-white font-semibold">assise double</strong> est deux couches de briques posées ensemble, soit deux feuilles pour chaque m² de parement.',
    'brick.guide.wytheP2':
      'La calculatrice multiplie la quantité de briques de base par le nombre d’assises choisi : sélectionner deux assises double sensiblement le nombre de briques et l’estimation de mortier pour la même surface. Choisissez l’option correspondant au mur que vous planifiez ; l’outil ne renseigne que les quantités de matériaux et n’évalue pas si un mur particulier est structurellement conforme.',
    'brick.guide.sizesTitle': 'Formats de briques et joints de mortier',
    'brick.guide.sizesP1':
      'La calculatrice propose trois préréglages de briques — <strong class="text-slate-900 dark:text-white font-semibold">Modular</strong>, <strong class="text-slate-900 dark:text-white font-semibold">Queen</strong> et <strong class="text-slate-900 dark:text-white font-semibold">King</strong>. Chaque préréglage charge une longueur et une hauteur de brique assorties plus une épaisseur de joint par défaut, en unités métriques (mm) ou impériales (in) selon le contrôle d’unités ; changer de préréglage modifie la face effective et le nombre de briques résultant.',
    'brick.guide.sizesP2':
      'L’épaisseur du joint de mortier fait partie de la face effective de la brique et influe donc directement sur la quantité estimée. Un joint plus épais augmente la surface couverte par chaque brique et baisse le nombre par unité de mur ; un joint plus mince fait l’inverse. L’épaisseur de joint utilisée est affichée sous le mur 3D et dans le détail du calcul, avec le nombre de briques par unité de surface qu’elle produit.',
    'brick.guide.bondTitle': 'Points de vigilance sur l’appareillage',
    'brick.guide.bondP1':
      'Le motif dans lequel les briques sont posées s’appelle l’appareillage. Les exemples courants incluent l’<strong class="text-slate-900 dark:text-white font-semibold">appareillage à joints vifs</strong> (chaque assise en parement avec décalage de demi-joint), l’<strong class="text-slate-900 dark:text-white font-semibold">appareillage anglais</strong> (assises alternées de parement et de bout) et l’<strong class="text-slate-900 dark:text-white font-semibold">appareillage flamand</strong> (parement et bout alternant dans chaque assise).',
    'brick.guide.bondP2':
      'L’appareillage et le tracé peuvent influencer les coupes, les détails et la consommation de matériau aux angles, aux ouvertures et aux changements d’assise. Cette calculatrice estime la quantité principalement à partir des dimensions du mur, des dimensions des briques, de l’épaisseur du joint et du nombre d’assises, plus la marge de déchets choisie — elle ne modélise aucun motif d’appareillage particulier et aucun sélecteur d’appareillage n’a été ajouté à l’outil.',

    // ── Formulation métrique (uniquement avec `isMetric && locale !== 'en'`)
    // TODO(needs native review) : toutes les clés de ce bloc.
    'concrete.headerBodyMetric':
      'Calculez les mètres cubes, les litres, les sacs de prémélange et les commandes fournisseur avec vérification dimensionnelle 3D en temps réel et formules mathématiques transparentes.',
    'concrete.trucksMetric': '~{count} camions (tambour de ~6,9 m³)',
    'concrete.baseNetMetric': '≈ {v} m³ net',
    'concrete.bags80Metric': 'Sacs (80 lb ≈ 36,3 kg)',
    'concrete.orBags60Metric': 'ou {count} sacs (60 lb ≈ 27,2 kg)',
    'concrete.copy.bagsMetric':
      'Béton en sacs : {b80} sacs de 80 lb (≈ 36,3 kg) ou {b60} de 60 lb (≈ 27,2 kg)',
    'concrete.copy.trucksMetric':
      'Livraisons de béton prêt à l’emploi : ~{count} tournées (tambour ~6,9 m³)',
    'concrete.yieldFactorsValue': '80 lb = 0,60 ft³ · 60 lb = 0,45 ft³',
    'concrete.yieldFactorsValueMetric':
      '80 lb ≈ 36,3 kg = 0,017 m³ · 60 lb ≈ 27,2 kg = 0,013 m³',
    // TODO(needs native review): intro now matches fr's largest pack (10 L, was 19 L).
    'paint.headerBodyMetric':
      'Calculez les litres de peinture, les seaux de 10 litres et les besoins de couverture avec déduction des ouvertures et visualisation 3D en coupe de la pièce en temps réel.',
    // TODO(needs native review): pack templates now carry a {size} param (fr packs: 10 L, 2.5 L).
    'paint.pailsOf5Metric': '{count} × {size} L',
    'paint.oneGalCansMetric': 'Pots de {size} L',
    'paint.extraCansMetric': '+ {count} L supplémentaires',
    'paint.cansTotalMetric': '{count} L au total',
    'paint.copy.packagingMetric': 'Répartition des emballages : {p} + {e} L',
    'paint.preventsOverbuyMetric': 'Évite d’acheter trop de peinture',
    'brick.bagsLabelMetric': 'sacs de prémélange de 80 lb (≈ 36,3 kg)',
    'brick.dryMixMetric': '~{v} m³ de mélange sec',
    'brick.typeNBagsMetric': 'sacs de mortier de type N de 80 lb (≈ 36,3 kg).',
    'brick.copy.mortarMetric': 'Mortier de type N (sacs de 80 lb ≈ 36,3 kg) : {bags} sacs (~{m3} m³)',
  },
  de: {
    'common.language': 'Sprache',
    'common.changeLanguage': 'Sprache ändern',
    'common.home': 'Startseite',
    'common.calculators': 'Rechner',
    'common.breadcrumb': 'Brotkrumenpfad',
    'common.copyEstimate': 'Kalkulation kopieren',
    'common.shareProject': 'Projekt teilen',
    'common.printSheet': 'Blatt drucken',
    'common.relatedCalculators': 'Verwandte Rechner',
    'common.relatedConstructionCalculators': 'Verwandte Baurechner',
    'common.returnHome': 'Zurück zur Startseite',
    'common.units': 'Einheiten:',
    'common.copied': 'Kalkulation in die Zwischenablage kopiert',
    'common.shared': 'Freigegebene Projekt-URL in die Zwischenablage kopiert',
    'common.copyGenerated': 'Erstellt am {date} mit MixTally Construction Technology',

    'volumeUnit.m3': 'm³',
    'volumeUnit.yd3': 'yd³',
    // TODO(needs native review)
    'scene.interactiveModel': 'Interaktives 3D-Modell',
    'scene.resetView': 'Ansicht zurücksetzen',
    'scene.resetCamera': 'Kamera zurücksetzen',
    'scene.orbitHint': 'Umlauf: Linksklick / Ziehen mit dem Finger',
    'scene.zoomHint': 'Zoom: Scrollen / Pinchen',

    'nav.overview': 'Übersicht',
    'nav.calculators': 'Rechner',
    'nav.guides': 'Leitfäden',
    'nav.blog': 'Blog',
    'nav.about': 'Über uns',
    'nav.directoryAllTools': 'Verzeichnis (alle Werkzeuge)',
    'nav.concreteSlab': 'Betonplatte',
    'nav.brickMortar': 'Ziegel & Mörtel',
    'nav.architecturalPaint': 'Architekturfarbe',
    'nav.allCalculatorsDirectory': 'Verzeichnis aller Rechner',
    'nav.concreteSlabCalculator': 'Betonbedarf berechnen: Betonplatte',
    'nav.brickMortarCalculator': 'Ziegelrechner',
    'nav.paintCalculator': 'Farbrechner pro m²',
    'nav.fieldGuides': 'Praxis-Leitfäden',
    'nav.aboutMixTally': 'Über MixTally',
    'nav.contactSupport': 'Support kontaktieren',
    'nav.constructionDisclaimer': 'Bau-Haftungsausschluss',

    'header.homepageLabel': 'MixTally-Startseite',
    'header.mainNavigation': 'Hauptnavigation',
    'header.unitSystemSelector': 'Auswahl des Einheitensystems',
    'header.imperial': 'Imperial (ft/in)',
    'header.metric': 'Metrisch (m/mm)',
    'header.switchToLightMode': 'Zum hellen Modus wechseln',
    'header.switchToDarkMode': 'Zum dunklen Modus wechseln',
    'header.toggleMobileMenu': 'Mobiles Menü umschalten',

    'notFound.eyebrow': 'Fehler 404 · Abmessung außerhalb der Grenzen',
    'notFound.title': 'Angeforderte Spezifikation nicht gefunden',
    'notFound.body':
      'Die angeforderte Rechnerseite oder Ressource existiert nicht oder wurde im Projektverzeichnis verschoben.',
    'notFound.returnOverview': 'Zurück zur Übersicht',
    'notFound.browseDirectory': 'Rechner-Verzeichnis durchsuchen',

    'error.eyebrow': 'Laufzeitexception abgefangen',
    'error.title': 'Rechen-Engine angehalten',
    'error.body':
      'Bei der Neuberechnung des Zustands oder der Initialisierung der 3D-Geometrie ist ein unerwarteter Fehler aufgetreten. Ihr Browser hat die Exception sicher abgefangen.',
    'error.retry': 'Berechnung wiederholen',
    'error.returnHome': 'Zurück zur Startseite',

    'diagram.title': 'Technisches Arbeitsablauf-Diagramm',
    'diagram.concreteTakeoff': 'Betonplatten-Mengenermittlung',
    'diagram.brickTakeoff': 'Mauerwerks-Verband-Ermittlung',
    'diagram.paintTakeoff': 'Farb- & Beschichtungs-Ermittlung',
    'diagram.dimensions': 'Abmessungen',
    'diagram.lwDepth': 'L × B × Tiefe',
    'diagram.baseVolume': 'Basisvolumen',
    'diagram.netVolume': 'Netto ft³ / m³',
    'diagram.orderTotal': 'Bestellmenge gesamt',
    'diagram.orderValue': '+ Ausschuss % → yd³ / LKWs',
    'diagram.netVolumeMetric': 'Netto m³',
    'diagram.orderValueMetric': '+ Ausschuss % → m³',
    'diagram.wallArea': 'Wandfläche',
    'diagram.wallAreaValue': 'Länge × Höhe',
    'diagram.brickCount': 'Ziegelanzahl',
    'diagram.brickCountValue': 'Verbandsfläche + Ausschuss',
    'diagram.mortarYield': 'Mörtelausbeute',
    'diagram.mortarYieldValue': 'Lager-/Kopffuge → Säcke',
    'diagram.surfaceArea': 'Oberfläche',
    'diagram.surfaceAreaValue': 'Umfang × Höhe',
    'diagram.netCoverage': 'Nettodeckung',
    'diagram.netCoverageValue': 'Abzüglich Öffnungen',
    'diagram.paintQuantity': 'Farbmenge',
    'diagram.paintQuantityValue': 'Anstriche ÷ Deckungsgrad',

    'footer.tagline':
      'Baustoff-Kalkulatoren und interaktive 3D-Raumrechner. Transparente mathematische Aufschlüsselungen für die Bauplanung und den Materialeinkauf.',
    'footer.badge': 'Planungs- und Einkaufskalkulationsplattform',
    'footer.headingCalculators': 'Rechner',
    'footer.allCalculators': 'Alle Rechner',
    'footer.headingResources': 'Ressourcen',
    'footer.headingLegal': 'Rechtliches & Richtlinien',
    'footer.disclaimer': 'Haftungsausschluss',
    'footer.privacyPolicy': 'Datenschutzerklärung',
    'footer.termsOfUse': 'Nutzungsbedingungen',
    'footer.cookiePolicy': 'Cookie-Richtlinie',
    'footer.advertisingDisclosure': 'Werbeoffenlegung',
    'footer.noticeLead': 'Hinweis zur Bauplanung:',
    'footer.noticeBody':
      'Die von MixTally bereitgestellten Berechnungen sind mathematische Mengen- und Materialschätzungen für die Volumenplanung, Einkaufsprojektionen und die Koordination der Mengenermittlung. Sie ersetzen weder eine zugelassene Tragwerksplanung, Lastberechnungen, geotechnische Fundamentanalysen noch zertifizierte Architekturvorgaben. Überprüfen Sie Feldmessungen durch Begehungen vor Ort und konsultieren Sie einen zugelassenen Bau- oder Tragwerksingenieur für sicherheits- und lastkritische Entscheidungen.',
    'footer.readFullDisclaimer': 'Vollständigen Haftungsausschluss lesen',
    'footer.copyright': '© {year} MixTally. Alle Rechte vorbehalten.',
    'footer.bottomFormula': 'Formelbasierte Materialmengenermittlung',
    'footer.bottomGeometry': 'Geometrie auf dem Endgerät',
    'footer.bottomTelemetry': 'Keine Telemetrie',

    'consent.dialogLabel': 'Cookie- und Datenschutz-Einwilligungseinstellungen',
    'consent.title': 'Datenschutz- und Speichereinstellungen',
    'consent.dismissLabel': 'Banner nur mit essenziellen Cookies schließen',
    'consent.body':
      'MixTally verwendet essenziellen lokalen Browserspeicher, um Rechnerabmessungen, Einheitenumstellungen (Imperial/Metrisch) und den dunklen Modus zu behalten. Zudem setzen wir datenschutzfreundliche Analyse- und Werbepartner ein, um unsere kostenlosen Engineering-Werkzeuge bereitzustellen.',
    'consent.essentialTitle': 'Essenzieller Speicher',
    'consent.essentialBody': 'Einheitenpräferenzen, Design und Rechner-Speicher (immer aktiv).',
    'consent.analyticsTitle': 'Anonyme Statistiken',
    'consent.analyticsBody':
      'Aggregierte Nutzungskennzahlen zur Verbesserung der Rechnergenauigkeit.',
    'consent.adsTitle': 'Werbepersonalisierung',
    'consent.adsBody': 'Ermöglicht kontextbezogene und personalisierte Partnerwerbung.',
    'consent.saveChoices': 'Auswahl speichern',
    'consent.privacyPolicy': 'Datenschutzerklärung',
    'consent.cookiePolicy': 'Cookie-Richtlinie',
    'consent.preferences': 'Einstellungen',
    'consent.essentialOnly': 'Nur Essenzielles',
    'consent.acceptAll': 'Alle akzeptieren',

    'home.categoriesEyebrow1': 'Architektur-Ökosystem',
    'home.categoriesEyebrow2': 'Gewerkekategorien',
    'home.categoriesTitle': 'Werkzeuge für Ihre Bauweise.',
    'home.categoriesBody':
      'Präzise Arbeitsbereiche, entwickelt speziell für Stahlbeton, Mauerwerksverband und architekturbezogene Oberflächenbeschichtungen.',
    'home.activeWorkspace': 'Aktiver Arbeitsbereich',
    'home.concreteBadge': 'Stahlbeton',
    'home.concreteTitle': 'Betonplatte & Volumen',
    'home.concreteBody':
      'Berechnen Sie Kubikyards, Mischer-LKWs und 80-lb-/60-lb-Trockenmischung samt Kieszuschlägen für den Untergrund und Dehnfugenberechnungen.',
    'home.openConcrete': 'Beton-Arbeitsbereich öffnen',
    'home.masonryBadge': 'Mauerwerk & Wände',
    'home.masonryTitle': 'Ziegel- & Mörtelschätzer',
    'home.masonryBody':
      'Berechnen Sie Backsteine und Mörtel-Typ-N-Säcke mit dynamischem Verband in Läuferbindung über die Formate Modular, Queen und King.',
    'home.openBrick': 'Ziegel-Arbeitsbereich öffnen',
    'home.paintBadge': 'Oberflächen & Beschichtungen',
    'home.paintTitle': 'Architekturfarb-Schätzer',
    'home.paintBody':
      'Berechnen Sie benötigte Gallonen und 5-Gal-Eimer mit Tür- und Fensterabzügen, Mehrschichtdeckung und einem 3D-Raumschnitt.',
    'home.openPaint': 'Farb-Arbeitsbereich öffnen',
    'home.concreteAlt':
      'Arbeiter gießen Beton über ein Bewehrungsgitter zur Herstellung einer Tragwerksplatte',
    'home.masonryAlt': 'Roter Backsteinmauerwerk in Läuferbindung mit Mörtelfugen',
    'home.paintAlt': 'Frisch gestrichene Innenwand neben Farbdosen und einer Walze',
    'home.productionEyebrow1': 'Produktions-Suite',
    'home.productionEyebrow2': 'Aktive Rechner',
    'home.productionTitle': 'Produktive 3D-Baurechner',
    'home.productionBody':
      'Interaktive 3D-Raummodelle mit rigorosen mathematischen Formeln und sofort kopier- beziehungsweise druckbaren Mengenermittlungen.',
    'home.liveWorkspace': 'Live-Arbeitsbereich',
    'home.launchCalculator': 'Rechner starten',
    'home.workflowEyebrow1': 'Engineering-Workflow',
    'home.workflowEyebrow2': 'Transparente Berechnungskette',
    'home.workflowTitle': 'Sehen Sie die Berechnung, nicht nur die Zahl.',
    'home.workflowBody':
      'MixTally verknüpft physische Baustellenmaße direkt mit parametrischer 3D-Geometrie und verifizierten mathematischen Formeln für klare Planungsschätzungen.',
    'home.step1Label': '01. ABMESSUNGEN',
    'home.step1Title': 'Feldmaße',
    'home.step1Body':
      'Geben Sie echte Maße in Imperial oder Metrisch ein. Freie Dezimalwerte werden mit sofortiger Grenzprüfung akzeptiert.',
    'home.step2Label': '02. 3D-RAUMMODELL',
    'home.step2Title': 'Parametrische Visualisierung',
    'home.step2Body':
      'Mesh-Koordinaten skalieren dynamisch entlang der X-, Y- und Z-Achse. Bemaßungen verifizieren die Proportionen visuell.',
    'home.step3Label': '03. FORMEL-ENGINE',
    'home.step3Title': 'Volumen- & Ausschuss-Mathematik',
    'home.step3Body':
      'Standard geometrische Gleichungen kombiniert mit konfigurierbaren Zuschlägen für Untergrundsenkungen und Zuschnittausschuss.',
    'home.step4Label': '04. BESTELL-ERMITTLLUNG',
    'home.step4Title': 'Beschaffungseinheiten',
    'home.step4Body':
      'Volumen werden sofort in echte Handelseinheiten übersetzt: Mischer-LKWs, Trockenmisch-Säcke oder 5-Gal-Eimer.',
    'home.faqEyebrow': 'Praxiswissen-Datenbank',
    'home.faqTitle': 'Prinzipien der praktischen Baustoffkalkulation',
    'home.faqBody':
      'Häufige Fragen zu Untergrundsenkungen, Ausschussfaktoren, Mörtelzulagen und Öffnungsabzügen.',
    'home.faq1Question': 'Warum muss bei Betonplatten eine Bestellzulage hinzugefügt werden?',
    'home.faq1Answer':
      'Ausgegrabene Fundamente sind selten laserplan. Kleine Senken von nur 1/2 Zoll auf einer 20×20-ft-Terrasse erhöhen den Betonverbrauch um fast 0,6 Kubikyards. Auch die Holzschalung weicht unter dem hydrostatischen Druck des frischen Betons leicht nach außen aus. Eine Bestellmarge von 5 % bis 10 % verhindert Kaltfugen, die entstehen, wenn frischer Beton nicht vor dem Abbinden der vorherigen Charge eingebracht werden kann.',
    'home.faq2Question': 'Wie viele Modulsteine braucht man pro Quadratfuß Wand?',
    'home.faq2Answer':
      'Standardmodulsteine (7-5/8" × 2-1/4" × 3-5/8") mit einer standardmäßigen Lager- und Kopffuge von 3/8" ergeben eine effektive Verbandsfläche von 8" × 2-2/3". Mathematisch entspricht das etwa 6,75 bis 7,0 Steinen pro Quadratfuß einreihiger Wandfläche.',
    'home.faq3Question': 'Wann sollten Öffnungen bei der Farbkalkulation abgezogen werden?',
    'home.faq3Answer':
      'Standard-Innentüren messen typischerweise ~21 qft (2,0 m²) und Standard-Fenster belegen ~15 qft (1,4 m²). Der Abzug großer Öffnungen verhindert erhebliche Farbüberkäufe bei Mehrraum-Projekten.',
    'home.faq4Question': 'Wie vergleichen sich Sackausbeuten mit gelieferten Mischer-LKWs?',
    'home.faq4Answer':
      'Ein Kubikyard enthält 27 Kubikfuß. Ein standardmäßiger 80-lb-Trockenmischungssack liefert etwa 0,60 Kubikfuß, sodass mathematisch 45 Säcke à 80 lb (oder 60 Säcke à 60 lb) für einen Kubikyard erforderlich sind. Bei Güssen über 2 Kubikyards sind gelieferte Mischer-LKW in der Regel wirtschaftlicher.',

    'directory.eyebrow': 'Verzeichnis der Produktionsrechner',
    'directory.title': 'Bau-Rechner',
    'directory.body':
      'Entdecken Sie interaktive 3D-Materialschätzer und Planungswerkzeuge zur Mengenermittlung, nach Gewerk geordnet.',
    'directory.allCalculators': 'Alle Rechner ({count})',
    'directory.searchPlaceholder': 'Nach Material oder Gewerk suchen...',
    'directory.productionReady': 'Produktionsreif',
    'directory.launchWorkspace': 'Arbeitsbereich starten',

    'category.concrete-masonry.label': 'Beton & Mauerwerk',
    'category.concrete-masonry.description':
      'Gussplatten, Tragfundamente, Sonotube-Pfeiler und Mengenermittlung für Modulsteine.',
    'category.surfaces-finishes.label': 'Oberflächen & Finish',
    'category.surfaces-finishes.description':
      'Architekturfarben, Raumflächen, Trockenbau, Fliesen und Dielenböden.',
    'category.landscaping-aggregates.label': 'Gartenbau & Zuschlagstoffe',
    'category.landscaping-aggregates.description':
      'Verdichtete Kies-Fundamente, Schotter-Tonnage, Mulch und gesiebte Oberbodenvolumen.',
    'category.cost-estimation.label': 'Kosten- & Projektschätzung',
    'category.cost-estimation.description':
      'Detaillierte Materialpreise, Vergleich von Lieferantenangeboten und Budgets für die Mengenermittlung.',

    'tool.concrete-slab-calculator.name': 'Betonplatten-Rechner',
    'tool.concrete-slab-calculator.shortName': 'Betonplatte',
    'tool.concrete-slab-calculator.categoryLabel': 'Beton & Mauerwerk',
    'tool.concrete-slab-calculator.description':
      'Berechnen Sie Betonvolumen, Materialmengen und Planungszulagen mit einem interaktiven 3D-Parametrik-Platteninspektor.',
    'tool.concrete-slab-calculator.tagline':
      'Volumetrische Mengenermittlung mit interaktiver 3D-Bemaßungsvisualisierung.',
    'tool.concrete-slab-calculator.imageAlt':
      'Bewehrungsgitter und Holzschalung, vorbereitet für einen Betonplattenguss',
    'tool.brick-mortar-calculator.name': 'Ziegel- & Mörtel-Rechner',
    'tool.brick-mortar-calculator.shortName': 'Ziegelmauerwerk',
    'tool.brick-mortar-calculator.categoryLabel': 'Beton & Mauerwerk',
    'tool.brick-mortar-calculator.description':
      'Berechnen Sie Modulsteine, Wandflächen in Quadratfuß, Mörtelzulagen der Lagerfuge und Mörtel-Typ-N-Säcke mit dynamischem 3D-Verband.',
    'tool.brick-mortar-calculator.tagline':
      'Parametrischer 3D-Mauerwerksverband und Mörtelermittlung.',
    'tool.brick-mortar-calculator.imageAlt':
      'Nahaufnahme einer roten Backsteinwand mit Mörtelfugen zwischen den Steinen',
    'tool.paint-calculator.name': 'Rechner für Architekturfarbe',
    'tool.paint-calculator.shortName': 'Farbe & Beschichtungen',
    'tool.paint-calculator.categoryLabel': 'Oberflächen & Finish',
    'tool.paint-calculator.description':
      'Berechnen Sie Farbgallonen und kommerzielle 5-Gal-Eimer mit Tür- und Fensterabzügen, Mehrschichtdeckung und einer 3D-Raumschnittansicht.',
    'tool.paint-calculator.tagline':
      'Nettowandflächen-Ermittlung mit Abzug architektonischer Öffnungen.',
    'tool.paint-calculator.imageAlt': 'Pinsel und eine Walze in einer Farbwanne',

    'viz.3d-slab': '3d platte',
    'viz.3d-wall': '3d wand',
    'viz.3d-room': '3d raum',
    'viz.3d-footing': '3d fundament',
    'viz.3d-column': '3d stütze',
    'viz.none': 'keine',

    'hero.badge': 'Parametrische Schätz-Engine',
    'hero.titleLine1': 'Bauberechnungen,',
    'hero.titleAccent': 'sichtbar gemacht.',
    'hero.body':
      'Berechnen Sie Materialmengen, erkunden Sie Abmessungen in 3D und verstehen Sie die Annahmen hinter jeder Schätzung.',
    'hero.previewTitle': 'Live-3D-Deckenvorschau',
    'hero.previewHint': 'Abmessungen anpassen',
    'hero.length': 'Länge',
    'hero.width': 'Breite',
    'hero.thickness': 'Dicke',
    'hero.estimatedTakeoff': 'Geschätzte Mengenermittlung:',
    'hero.bags': '({count} Säcke)',
    'hero.exploreCalculators': 'Rechner entdecken',
    'hero.browseGuides': 'Leitfäden durchsuchen',
    'hero.viewport': 'Parametrischer 3D-View',
    'hero.meshSync': 'Live-Mesh-Sync aktiv',

    'guides.eyebrow': 'Baureferenz & Leitfäden',
    'guides.title': 'Praxis-Leitfäden und Prinzipien der Materialmengenermittlung',
    'guides.body':
      'Ausführliche technische Leitfäden zu volumetrischen Berechnungsformeln, nominalen Ausschussfaktoren, Verbandsgeometrie und handelsüblichen Bestellpraktiken.',
    'guides.launchCalculator': 'Rechner starten',
    'guides.concreteBadge': 'Beton-Leitfaden 01',
    'guides.concreteTitle':
      'So berechnen Sie das Volumen einer Betonplatte und Mischer-Bestellungen',
    'guides.concreteIntro':
      'Gussbeton wird in <strong>Kubikyards</strong> (US-amerikanisches Maßsystem) oder <strong>Kubikmetern</strong> (metrischen Systemen) gemessen und gekauft. Da Maße auf der Baustelle üblicherweise als Länge und Breite in Fuß, aber die Plattendicke in Zoll erfasst werden, ist die korrekte Einheitenumrechnung unverzichtbar:',
    'guides.concreteSubhead': 'Warum Untergrundsenkungen eine Bestellzulage erfordern',
    'guides.concreteBody':
      'Der Erdboden ist selten laserflächig. Fundamente senken sich, Schalungen weichen unter dem hohen hydrostatischen Druck des frischen Zements nach außen aus, und Pumpleitungen behalten Restschlamm. Eine übliche Sicherheitsmarge von 5 % bis 10 % verhindert Kaltfugen — sie entstehen, wenn frischer Beton nicht vor dem Abbinden der vorherigen Charge eingebracht werden kann.',
    'guides.concreteCaption': 'Vorbereiteter Untergrund mit Schotterunterbau vor dem Plattenguss',
    'guides.concreteAlt': 'Zwei Arbeiter in Warnwesten zeigen auf Baupläne auf einem Tisch',
    'guides.concreteCaptionAlt': 'Schotterunterbau in einem abgestützten Fundamentgraben',
    'guides.masonryBadge': 'Mauerwerk-Leitfaden 02',
    'guides.masonryTitle': 'Ziegelwand-Ermittlung: Verbandsgeometrie und Mörtelzulagen',
    'guides.masonryIntro':
      'Die Schätzung von Modulsteinen erfordert die Berücksichtigung der Mörtelfugendicke (nominell 3/8 Zoll beziehungsweise 10 mm). Standard-US-Modulsteine messen 7-5/8" × 2-1/4" × 3-5/8". Mit Lager- und Kopffuge wird der effektive Nennfußabdruck zu 8" × 2-2/3".',
    'guides.masonryBody1':
      'Das ergibt den klassischen Mauerwerksfaktor von etwa <strong>6,75 bis 7,0 Modulsteinen pro Quadratfuß</strong> einreihiger Wandfläche. Zementmörtel Typ N ist bei Außenverblendschalen üblich, da er eine gute Balance aus Biegeverbundfestigkeit und Verarbeitbarkeit bietet.',
    'guides.masonryAlt': 'Steine in Läuferbindung mit sichtbaren Mörtelfugen',
    'guides.paintBadge': 'Beschichtungs-Leitfaden 03',
    'guides.paintTitle': 'Deckungsgrade von Architekturfarbe und Mehrschichtermittlung',
    'guides.paintIntro':
      'Hochwertige latexbasierte Innenfarben decken üblicherweise 350 bis 400 Quadratfuß pro Gallone auf vorgrundiertem Trockenbau. Der Abzug von Fenster- und Tüöffnungen sorgt für einen präzisen Einkauf:',
    'guides.paintBullet1': 'Standard-Innentüren werden mit etwa 21 qft (2,0 m²) abgezogen.',
    'guides.paintBullet2': 'Standard-Wohnungsfenster werden mit etwa 15 qft (1,4 m²) abgezogen.',
    'guides.paintBullet3':
      'Ungedierte oder strukturierte Oberflächen verbrauchen beim ersten Anstrich 20 % bis 30 % mehr Farbe.',
    'guides.paintAlt': 'Ein Maler rollt einen blauen Anstrich auf eine Innenwand',
    'guides.concreteExample':
      'Rechenbeispiel: eine Terrassenplatte von 20 × 10 Fuß in 4 Zoll Dicke. Rechnen Sie die Dicke in Fuß um (4 ÷ 12 = 0,333 ft), multiplizieren Sie 20 × 10 × 0,333 = 66,67 ft³ und teilen Sie durch 27: 2,47 Kubikyard. Addieren Sie 10 % für unebenen Untergrund und Verluste, um auf 2,72 Kubikyard zu kommen, runden Sie auf und bestellen Sie 2,75 oder 3 Kubikyard. Bei 0,60 ft³ je 80-lb-Sack braucht 1 Kubikyard in Handmischung etwa 45 Säcke.',
    'guides.concreteTip':
      'Vor Ankunft des Mischers Festigkeit in PSI (3 000–3 500 für Terrassen, 4 000 für Einfahrten), Lieferfenster und Rutschenreichweite bestätigen. Helfer, Abziehbohle, Glättkelle und Wasser zum Nachbehandeln bereitstellen. Nie Wasser in den Mischer geben, um die Menge zu strecken: Das senkt die Festigkeit und führt zu Rissen.',
    'guides.masonryExample':
      'Rechenbeispiel: eine einschalige Ziegelwand von 10 × 8 Fuß. Die Bruttofläche beträgt 80 sq ft. Ziehen Sie ein Fenster von 3 × 4 Fuß (12 sq ft) ab: 68 sq ft netto. Mal 6,75 bis 7,0 Modulziegel pro sq ft ergibt 459 bis 476 Ziegel; 5 % für Schnitte und Bruch ergeben etwa 480 bis 500 Ziegel. Rechnen Sie mit rund einem 70-lb-Sack Mörtel je 35 Ziegel und prüfen Sie die Angabe auf dem Sack.',
    'guides.masonryTip':
      'Die Verbandsgeometrie zählt mehr als die reine Ziegelzahl. Öffnung messen, eine trockene Reihe zur Kontrolle der Fugenbreite legen und Lagerfugen gleichmäßig 3/8 Zoll halten. Ziegel aus einer Charge verwenden, damit Farbe und Maß stimmen. Bei hohen Wänden Bewehrung und Verguss nach lokalem Code prüfen, bevor Material bestellt wird.',
    'guides.paintExample':
      'Rechenbeispiel: ein Schlafzimmer von 12 × 12 Fuß mit 8 Fuß Deckenhöhe. Umfang = 4 × 12 = 48 Fuß, Wandfläche = 48 × 8 = 384 sq ft. Tür mit 21 sq ft und Fenster mit 15 sq ft abziehen: 348 sq ft. Zwei Anstriche bei 375 sq ft je Gallone brauchen (348 × 2) ÷ 375 = 1,86 Gallonen, also 2 Gallonen Deckfarbe kaufen. Dazu etwa 1 Gallone Grundierung auf Gipskarton und 1 Quart seidenglänzenden Lack für Tür und Leisten.',
    'guides.paintTip':
      'Alle Farben einer Farbe aus derselben Charge kaufen. Farbe wird in Chargen gemischt, leichte Tonunterschiede zeigen sich auf großen Wänden. 10 % Reserve für Ausbesserungen behalten und den Mischcode auf den Deckel schreiben. Bei dunklen oder kräftigen Farben getönte Grundierung verwenden und einen dritten Anstrich einplanen.',
    'guides.faqTitle': 'Häufige Fragen zu Materialberechnungen',
    'guides.faq1Question': 'Wie viele Säcke Beton braucht 1 Kubikyard?',
    'guides.faq1Answer':
      'Ein Kubikyard braucht 45 Säcke à 80 lb oder 60 Säcke à 60 lb. Ein 80-lb-Sack ergibt etwa 0,60 ft³ und ein 60-lb-Sack etwa 0,45 ft³.',
    'guides.faq2Question': 'Wie viel Beton braucht eine Platte von 10 × 10 Fuß?',
    'guides.faq2Answer':
      'Eine Platte von 10 × 10 Fuß in 4 Zoll Dicke braucht 1,23 Kubikyard ohne Reserve oder 1,36 Kubikyard mit 10 % Reserve (etwa 62 Säcke à 80 lb). In 6 Zoll Dicke sind es 1,85 Kubikyard oder 2,04 Kubikyard mit Reserve.',
    'guides.faq3Question': 'Wie viele Ziegel brauche ich für 100 Quadratfuß?',
    'guides.faq3Answer':
      'Für eine einschalige Wand mit 3/8-Zoll-Mörtelfugen rechnen Sie mit 675 bis 700 Modulziegeln je 100 sq ft. 5 % für Schnitte und Bruch ergeben eine Bestellung von etwa 710 bis 740 Ziegeln.',
    'guides.faq4Question': 'Wie viele 8×8×16-Blöcke pro Quadratfuß?',
    'guides.faq4Answer':
      'Ein Standardblock 8×8×16 mit 3/8-Zoll-Mörtelfuge bedeckt 128 Quadratzoll, also 1,125 Blöcke pro sq ft. Eine Wand von 100 sq ft braucht 113 Blöcke ohne Reserve oder rund 119 mit 5 % Reserve.',
    'guides.faq5Question': 'Wie viel Farbe braucht ein Schlafzimmer?',
    'guides.faq5Answer':
      'Ein Standardzimmer von 12 × 12 Fuß mit 8 Fuß Deckenhöhe hat nach Türen und Fenstern etwa 330 bis 350 sq ft nette Wandfläche. Zwei Anstriche brauchen etwa 2 Gallonen Farbe plus 1 bis 1,5 Gallonen Grundierung auf neuem Gipskarton.',
    'guides.faq6Question': 'Wie viel Fläche deckt 1 Quart Farbe?',
    'guides.faq6Answer':
      'Ein Quart (32 oz) deckt etwa 85 bis 100 sq ft in einem Anstrich oder 42 bis 50 sq ft in zwei Anstrichen auf glattem Untergrund. Das reicht für eine Tür mit Rahmen oder eine kleine Leistenfläche.',
    'guides.faq7Question': 'Wie viel Fläche deckt 1 Gallone Farbe?',
    'guides.faq7Answer':
      'Eine Gallone deckt etwa 350 bis 400 sq ft in einem Anstrich auf glattem, bereits gestrichenem Gipskarton oder 175 bis 200 sq ft in zwei Anstrichen. Rauer Putz, Ziegel und unbehandeltes Holz senken die Ergiebigkeit auf 200–275 sq ft pro Gallone.',

    'about.eyebrow': 'Über die Plattform',
    'about.title': 'Über MixTally',
    'about.body':
      'MixTally ist eine offene Bautechnologie-Plattform, die formelbasierte Materialmengenschätzung mit interaktiver 3D-Raumvisualisierung in Echtzeit verbindet.',
    'about.imageAlt': 'Baustellenarbeiter notiert auf einem Klemmbrett über Bauplänen',
    'about.problemTitle': 'Das Problem, das wir lösen',
    'about.problemBody1':
      'Traditionelle Baustoffrechner bieten flache numerische Webformulare. Bei der Eingabe mehrerer Einheiten — etwa eine Betonplatte, deren Länge und Breite in Fuß, aber deren Dicke in Zoll gemessen wird — passieren Fehler häufig. Ein falsch gesetztes Dezimalzeichen oder eine verwechselte Einheit liefert ein um den Faktor 12 falsches Ergebnis.',
    'about.problemBody2':
      'Im realen Bau führen Bestellfehler zu unmittelbaren Projektstörungen: Unterbestellungen von Beton führen zu Notliefergebühren oder schwachen Kaltfugen, Überbestellungen zu verschwendetem Budget und der schwierigen Entsorgung von Betonrückständen.',
    'about.why3dTitle': 'Warum interaktive 3D-Raummodellierung wichtig ist',
    'about.why3dBody':
      'Durch die direkte Kopplung der numerischen Eingabefelder an ein parametrisches WebGL-3D-Modell liefert MixTally sofortiges visuelles Feedback. Gibt ein Benutzer eine 4-Zoll-Platte versehentlich als 4,0 Fuß ein, verwandelt sich die Platte physisch in einen monolithischen Würfel im Viewport — der Eingabefehler wird erkannt, bevor Material bestellt wird.',
    'about.methodTitle': 'Wie Berechnungen erzeugt werden',
    'about.method1Label': '1. REINE GEOMETRIE',
    'about.method1Title': 'Dimensionsgleichungen',
    'about.method1Body':
      'Standard volumetrische Mathematik (L × W × H), genau umgerechnet zwischen Imperial (ft³ → yd³) und Metrisch (m³).',
    'about.method2Label': '2. KLARE ZULAGEN',
    'about.method2Title': 'Konfigurierbarer Ausschuss',
    'about.method2Body':
      'Transparente, vom Nutzer anpassbare Prozente berücksichtigen Untergrundsenkungen, Schalungsverformung, Mauerwerkszuschnitte und Rinnenverluste.',
    'about.method3Label': '3. ECHTE VERPACKUNG',
    'about.method3Title': 'Handelsübliche Mengenermittlung',
    'about.method3Body':
      'Rohvolumen werden in echte Handelsverpackungen übersetzt: Mischer-LKWs (~9 yd³), Säcke zu 80 lb / 60 lb, Paletten und 5-Gal-Eimer.',
    'about.audienceTitle': 'Für wen die Plattform gedacht ist',
    'about.audience1Title': 'Generalunternehmer & Bauherren',
    'about.audience1Body':
      'Schnelle Materialmengenermittlung, Prüfung von Subunternehmerangeboten und Planung der Lieferlogistik.',
    'about.audience2Title': 'Architekten & Kalkulatoren',
    'about.audience2Body':
      'Vorläufige volumetrische Prüfung, Kontrolle des Mauerwerksverbands und architekturbezogene Beschichtungspläne.',
    'about.audience3Title': 'Handwerksberufe',
    'about.audience3Body':
      'Maurer, Betonformer und Maler, die exakte Einheitenaufteilungen und Sackzahlen benötigen.',
    'about.audience4Title': 'Selbstbauer & Heimwerker',
    'about.audience4Body':
      'Klare Einkaufsleitlinien, die wiederholte Baumarktfahrten und Überbestände auf Paletten vermeiden.',
    'about.scopeTitle': 'Plattformumfang & Einschränkungen',
    'about.scopeBodyLead':
      'MixTally liefert mathematische Schätzungen für Budgetierung und Einkauf. Wir stellen weder eine zugelassene Tragwerksplanung, Lastberechnungen noch gestempelte Genehmigungspläne bereit. Konsultieren Sie einen zugelassenen Bauingenieur oder Architekten für Entscheidungen zur strukturellen Sicherheit. Lesen Sie unseren vollständigen ',
    'about.constructionDisclaimer': 'Bau-Haftungsausschluss',

    'contact.eyebrow': 'Technischer Support & Anfragen',
    'contact.title': 'MixTally kontaktieren',
    'contact.body':
      'Fragen zu Rechnerformeln, Fehlerberichte, Funktionswünsche oder technische Partnerschaften.',
    'contact.directTitle': 'Direkter Kontakt',
    'contact.directBody':
      'Wir beantworten Anfragen zu Berechnungsmethoden, Einheitenrundung und Plattformentwicklungen.',
    'contact.primaryEmail': 'Primäre Engineering-E-Mail',
    'contact.directNote': 'Direkte Kommunikation · Keine Systeme Dritter für Ticketverwaltung',
    'contact.submittedTitle': 'E-Mail-Programm gestartet',
    'contact.submittedBodyLead': 'Ihr E-Mail-Programm wurde geöffnet, adressiert an ',
    'contact.submittedBodyTail': '. Sie können uns jederzeit auch direkt schreiben.',
    'contact.sendAnother': 'Weitere Nachricht senden',
    'contact.formTitle': 'Nachricht senden',
    'contact.subjectLabel': 'Thema / Betreff',
    'contact.subjectPlaceholder': 'z. B. Anfrage zur Betonplatten-Formel',
    'contact.messageLabel': 'Nachrichtendetails',
    'contact.messagePlaceholder': 'Beschreiben Sie Ihre Frage oder Ihren Vorschlag...',
    'contact.sendEmail': 'Per E-Mail senden',
    'contact.defaultSubject': 'MixTally-Anfrage',

    'privacy.eyebrow': 'Datenschutz & Datensicherheit',
    'privacy.title': 'Datenschutzerklärung',
    'privacy.meta': 'Gültig ab: September 2026 · Transparente Datenverarbeitungsgrundsätze',
    'privacy.s1Title': '1. Überblick & Verpflichtung',
    'privacy.s1Body':
      'MixTally („wir“, „uns“ oder die „Plattform“) respektiert Ihre Privatsphäre. Diese Datenschutzerklärung legt dar, welche Informationen verarbeitet werden, wenn Sie unsere Website besuchen, unsere interaktiven Rechner nutzen oder mit uns kommunizieren.',
    'privacy.s2Title': '2. Informationen, die wir verarbeiten',
    'privacy.processing1Label': 'Abmessungen & Parameter der Rechner:',
    'privacy.processing1Body':
      'Die in Rechner eingegebenen Abmessungen (z. B. Plattenlänge, Wandhöhe oder Anzahl der Farbaufträge) werden clientseitig in Ihrem Webbrowser ausgeführt. Wir übermitteln oder speichern Ihre Baustellenmaße nicht in externen Datenbanken.',
    'privacy.processing2Label': 'Lokaler Speicher (essenziell):',
    'privacy.processing2Body':
      'Wir verwenden den lokalen Browserspeicher ausschließlich, um Ihre Oberflächen-Einstellungen zu bewahren: gewähltes Einheitensystem (Imperial vs. Metrisch), Farbschema (Dunkel- vs. Hellmodus) und Cookie-Einwilligungspräferenzen.',
    'privacy.processing3Label': 'Freiwillige Korrespondenz:',
    'privacy.processing3Body':
      'Wenn Sie uns direkt per E-Mail kontaktieren, erheben wir Ihre E-Mail-Adresse und den bereitgestellten Text, um auf Ihre Anfrage zu antworten.',
    'privacy.processing4Label': 'Technische Serverprotokolle:',
    'privacy.processing4Body':
      'Die Standard-Webhosting-Infrastruktur protokolliert automatisch routinemäßige technische Telemetriedaten: IP-Adresse, Browser-Agent, Betriebssystem und HTTP-Request-Header – zur Sicherheitsverteidigung und Abwehr von Denial-of-Service-Angriffen.',
    'privacy.s3Title': '3. Werbung & Google AdSense',
    'privacy.ads1':
      'MixTally kann Partnerschaften mit Werbeanbietern Dritter eingehen, darunter Google AdSense, um nicht aufdringliche Anzeigen zu schalten, die das Hosting kostenfreier Bauingenieur-Werkzeuge unterstützen.',
    'privacy.ads2':
      'Google und Drittanbieter verwenden Cookies, um Anzeigen auf Basis früherer Besuche dieser Website oder anderer Websites im Internet auszuspielen. Die Nutzung von Werbe-Cookies durch Google ermöglicht es Google und seinen Partnern, Nutzern auf Basis ihrer Website-Besuche Anzeigen anzuzeigen.',
    'privacy.ads3Lead': 'Sie können personalisierte Werbung abbestellen, indem Sie die ',
    'privacy.ads3Link': 'Anzeigeneinstellungen',
    'privacy.ads3Tail':
      ' von Google besuchen oder unser Banner „Einwilligungspräferenzen“ auf der Website nutzen.',
    'privacy.s4Title': '4. Internationale Datenschutzrechte (DSGVO & CCPA/CPRA)',
    'privacy.s4Body':
      'Je nach geografischem Rechtsgebiet (wie dem Europäischen Wirtschaftsraum, dem Vereinigten Königreich oder Kalifornien) stehen Ihnen gesetzliche Rechte bezüglich Ihrer personenbezogenen Daten zu, darunter das Recht auf Auskunft, Berichtigung, Löschung oder Einschränkung der Verarbeitung. Da MixTally keine Nutzerkonten und keine dauerhaft identifizierbaren Profile führt, verkaufen oder geben wir keine personenbezogenen Daten weiter.',
    'privacy.s5Title': '5. Datenschutz von Kindern',
    'privacy.s5Body':
      'Unsere Dienste richten sich an Erwachsene, Auftragnehmer, Bauherren und Ingenieurstudierende. Wir erfassen wissentlich keine personenbezogenen Daten von Kindern unter 13 Jahren (oder unter 16 Jahren, soweit es das Gesetz vorsieht).',
    'privacy.s6Title': '6. Kontaktinformationen',
    'privacy.contactLead':
      'Für Datenschutzanfragen oder Anfragen bezüglich Ihrer Datenrechte kontaktieren Sie unser Datenschutz-Compliance-Team per E-Mail unter ',
    'privacy.contactTail': '.',

    'terms.eyebrow': 'Servicebedingungen',
    'terms.title': 'Nutzungsbedingungen',
    'terms.meta': 'Zuletzt überarbeitet: September 2026 · Vereinbarung zwischen Nutzer und Plattform',
    'terms.s1Title': '1. Zustimmung zu den Bedingungen',
    'terms.s1Body':
      'Wenn Sie auf MixTally zugreifen oder es nutzen, erklären Sie sich mit diesen Nutzungsbedingungen und unserem Bau-Haftungsausschluss gebunden. Wenn Sie mit einem Teil dieser Bedingungen nicht einverstanden sind, ist Ihr einziger Rechtsweg, die Nutzung der Plattform einzustellen.',
    'terms.s2Title': '2. Kein professionelles Ingenieur- oder Architektenverhältnis',
    'terms.s2Body1':
      'Die auf MixTally bereitgestellte Software, interaktiven Rechner, 3D-Darstellungen und Materialschätzungen begründen kein professionelles Verhältnis zwischen Auftragnehmer und Ingenieur oder Architekt. MixTally ist ein informatives Rechenwerkzeug für die vorläufige logistische Planung und Kaufschätzungen.',
    'terms.s2Body2':
      'Nutzer sind streng verantwortlich dafür, kritische Bau-Spezifikationen, Lastpläne, Fundamenttiefen und die Tragstruktur von einem lizenzierten Berufsbauingenieur (PE) oder einem in ihrem Rechtsgebiet registrierten Architekten bewerten und abzeichnen zu lassen.',
    'terms.s3Title': '3. Zulässige & akzeptable Nutzung',
    'terms.s3Lead':
      'Sie dürfen unsere Rechner für persönliche, kommerzielle, bildungstechnische und geschäftliche Schätzungsaufgaben nutzen. Sie stimmen zu, dass Sie nicht:',
    'terms.s3Item1': 'Versuchen, die zugrunde liegende Web-Infrastruktur zu reverse-engineeren, auszunutzen oder zu stören.',
    'terms.s3Item2': 'Proprietäre 3D-Geometriealgorithmen über automatisierte Crawler scrapen oder in Massen extrahieren.',
    'terms.s3Item3': 'Generierte visuelle Renderings als genehmigte Planunterlagen darstellen.',
    'terms.s4Title': '4. Haftungsbeschränkung',
    'terms.s4Body':
      'Im nach geltendem Recht größtmöglichen Umfang haften MixTally, seine Ersteller und Mitwirkenden nicht für unmittelbare, mittelbare, beiläufige, Folge-, Sonderschäden oder exemplarische Schäden – einschließlich, aber nicht beschränkt auf Materialengpässe, Überschüsse, Verzögerungen von Auftragnehmern, Abbruchkosten, Baumängel oder entgangenen Gewinnen – die aus der Nutzung dieser Website entstehen oder mit ihr in Zusammenhang stehen.',
    'terms.s5Title': '5. Anwendbares Recht',
    'terms.s5Body':
      'Diese Nutzungsbedingungen unterliegen dem geltenden Handelsrecht und werden nach diesem ausgelegt, unbeschadet von Kollisionsnormen. Streitigkeiten aus diesen Bedingungen werden durch Verhandlungen in gutem Glauben beigelegt.',
    'terms.s6Title': '6. Kontakt',
    'terms.contactLead': 'Bei rechtlichen Anfragen kontaktieren Sie ',
    'terms.contactTail': '.',

    'disclaimer.eyebrow': 'Hinweis zu Bauingenieurwesen & Nutzung',
    'disclaimer.title': 'Bau-Haftungsausschluss & Einschränkungen der Schätzungen',
    'disclaimer.meta': 'Zuletzt überarbeitet: September 2026 · Transparente Schätzungsrichtlinien',
    'disclaimer.noticeTitle': 'Hinweis zu allgemeinen Bau- und Planungsschätzungen',
    'disclaimer.noticeLead':
      'MixTally liefert mathematische Mengen- und Materialschätzungen, die ausschließlich der vorläufigen Planung, der Einkaufslogistik und der Budgetkoordination dienen. MixTally ',
    'disclaimer.noticeStrong': 'stellt keine',
    'disclaimer.noticeTail':
      ' lizenzierten Tragwerksplanungsleistungen, zertifizierten Architekturspezifikationen, abgezeichneten Planunterlagen, geotechnischen Fundamentanalysen oder Bauvorschriften-Konformitätszertifizierungen bereit.',
    'disclaimer.s1Title': '1. Was MixTally nicht bereitstellt',
    'disclaimer.card1Title': 'Keine Tragwerksplanungsleistungen',
    'disclaimer.card1Body':
      'Die Berechnungen bewerten weder die Bodentragfähigkeit, die Frostlinientiefe, permanente/variable Traglasten, seismische Gefahrenkategorien noch die Erfordernisse der Bewehrungsdimensionierung.',
    'disclaimer.card2Title': 'Keine abgezeichneten oder genehmigten Planunterlagen',
    'disclaimer.card2Body':
      'Visuelle 3D-Renderings und erstellte Mengenermittlungen können nicht als Planungsunterlagen oder Architekturpläne bei kommunalen Bauämtern eingereicht werden.',
    'disclaimer.card3Title': 'Keine geotechnische / Bodenuntersuchung',
    'disclaimer.card3Body':
      'Tatsächliche Untergrundbedingungen, Schotterverdichtung, Entwässerungsgefälle und Unterschichtstabilität variieren je nach geografischem Standort und Geländetopografie erheblich.',
    'disclaimer.card4Title': 'Keine Garantie für Bauvorschriften-Konformität',
    'disclaimer.card4Body':
      'Lokale Behörden übernehmen unterschiedliche Ausgaben des International Building Code (IBC), des International Residential Code (IRC) oder lokaler kommunaler Änderungen.',
    'disclaimer.s2Title': '2. Feldbedingungen & Materialzulagen',
    'disclaimer.s2Lead':
      'Reale Bauumgebungen weichen von idealisierten mathematischen Formeln ab. Faktoren, die Materialabweichungen verursachen, sind:',
    'disclaimer.var1Label': 'Untergrundunebenheiten:',
    'disclaimer.var1Body':
      'Aushub und Schotterbasen sind nie vollkommen eben; Untergrundsenkungen erfordern regelmäßig 5 % bis 10 % zusätzlichen Beton.',
    'disclaimer.var2Label': 'Schalungsverformung & Durchbiegung:',
    'disclaimer.var2Body':
      'Nasser Beton übt hohen hydrostatischen Druck auf Holzschalungen aus und erzeugt Wölbungen, die den Volumenverbrauch steigern.',
    'disclaimer.var3Label': 'Unterschiedliche Herstellerverpackungen:',
    'disclaimer.var3Body':
      'Sackausbeuten (z. B. 80-lb- oder 60-lb-Vormischungssäcke) variieren je nach Herstellermischung, Zuschlagstoffdichte und Wassergehalt.',
    'disclaimer.var4Label': 'Mauerwerk- & Mörtelverluste:',
    'disclaimer.var4Body':
      'Beim Transport abgesplitterte Steine, an Wandecken geschnittene Teile und auf dem Gerüst gefallener Mörtel erfordern realistische Baulos-Zuschläge.',
    'disclaimer.var5Label': 'Untergrundporosität:',
    'disclaimer.var5Body':
      'Ungestrichene Trockenbauwände, strukturierter Putz oder poröses Mauerwerk nehmen deutlich mehr Farbe auf als glatte, versiegelte Oberflächen.',
    'disclaimer.s3Title': '3. Verantwortung für die Überprüfung',
    'disclaimer.s3Body':
      'Der Nutzer trägt die volle Verantwortung, alle Maße auf der Baustelle vor der Bestellung bei Lieferanten oder dem Betonieren eigenständig zu überprüfen. Ziehen Sie für sicherheitskritische und lastabtragende Entscheidungen stets einen lizenzierten Berufsbauingenieur (PE), einen registrierten Architekten oder einen lizenzierten Bauunternehmer hinzu.',

    'cookiePolicy.eyebrow': 'Speicher- & Tracking-Technologien',
    'cookiePolicy.title': 'Cookie- & Local-Storage-Richtlinie',
    'cookiePolicy.meta': 'Zuletzt überarbeitet: September 2026 · Technische Transparenz',
    'cookiePolicy.s1Title': '1. Was sind Cookies und Local Storage?',
    'cookiePolicy.s1Body':
      'Cookies und HTML5-Local-Storage sind Standard-Webtechnologien, die kleine Textzeichenfolgen oder Konfigurationswerte im Browser Ihres Geräts speichern. Sie ermöglichen es Webanwendungen, Ihre ausgewählten Präferenzen über Seitenneuladen und Surfsitzungen hinweg zu merken.',
    'cookiePolicy.s2Title': '2. Wie MixTally Local Storage nutzt',
    'cookiePolicy.s2LeadA':
      'Anders als schwere Multi-Tenant-Plattformen arbeitet MixTally überwiegend clientseitig. Wir verwenden den Browserspeicher ',
    'cookiePolicy.s2Code': 'localStorage',
    'cookiePolicy.s2LeadB': ' für folgende essenzielle Betriebszwecke:',
    'cookiePolicy.essential': 'ESSENZIELL',
    'cookiePolicy.unitTitle': 'Einheitensystem',
    'cookiePolicy.unitBody': 'Merkt sich, ob Sie Imperial (Fuß/Zoll) oder Metrisch (Meter/cm) gewählt haben.',
    'cookiePolicy.themeTitle': 'Farbschema',
    'cookiePolicy.themeBody': 'Merkt sich Ihre Präferenz für das dunkle oder helle Oberflächenfarbschema.',
    'cookiePolicy.consentTitle': 'Einwilligungsstatus',
    'cookiePolicy.consentBody': 'Speichert Ihre gespeicherten Datenschutzauswahlen, um wiederholte Banner-Aufforderungen zu vermeiden.',
    'cookiePolicy.s3Title': '3. Werbe-Cookies von Drittanbietern & Partnern',
    'cookiePolicy.s3Body':
      'Wenn Anzeigen über Google AdSense oder zertifizierte Netzwerkpartner ausgeliefert werden, können diese Dritten Cookies in Ihrem Browser platzieren und lesen oder Web-Beacons verwenden, um Informationen zu sammeln. Diese Cookies ermöglichen relevante Werbung und Frequenzbegrenzungen.',
    'cookiePolicy.s4Title': '4. Verwalten Ihrer Präferenzen',
    'cookiePolicy.s4Body':
      'Sie können Cookies jederzeit in den Einstellungen Ihres Browsers konfigurieren oder blockieren. Die meisten Browser erlauben es, Cookies abzulehnen oder bestimmte Cookies zu löschen. Beachten Sie, dass das Deaktivieren des essenziellen Speichers Ihr Einheitensystem oder Ihre Farbschema-Auswahl bei jedem Besuch zurücksetzen kann.',

    'advertising.eyebrow': 'Transparenz & Monetarisierung',
    'advertising.title': 'Werbeoffenlegung',
    'advertising.meta': 'Zuletzt aktualisiert: September 2026 · Transparentes Finanzierungsmodell',
    'advertising.s1Title': '1. Warum wir Anzeigen anzeigen',
    'advertising.s1Body':
      'MixTally stellt professionelle 3D-Bau-Rechner, Materialmengenermittlungen und ingenieurwissenschaftliche Nachschlagewerkzeuge kostenfrei für Auftragnehmer, Architekten, Studierende und Bauherren weltweit zur Verfügung. Um laufende Cloud-Hosting-Kosten, GPU-WebGL-Renderbandbreite und Domain-Infrastrukturkosten zu decken, kann MixTally Anzeigen von Werbepartnern Dritter einblenden, wie etwa Google AdSense.',
    'advertising.s2Title': '2. Platzierung & Verpflichtung zur Nutzererfahrung',
    'advertising.s2Lead': 'Wir setzen auf unserer Plattform streng folgende Werbegrundsätze um:',
    'advertising.p1Label': 'Klare Kennzeichnung:',
    'advertising.p1Body':
      'Alle Werbeplätze sind ausdrücklich als „WERBUNG“ gekennzeichnet und visuell von Tool-Eingaben und Formeln getrennt.',
    'advertising.p2Label': 'Keine Täuschung:',
    'advertising.p2Body':
      'Anzeigen ahmen niemals Calculator-Download-Schaltflächen, Berechnungsauslöser oder Maßeingaben nach.',
    'advertising.p3Label': 'Keine aufdringlichen Überlagerungen:',
    'advertising.p3Body':
      'Wir setzen keine aufdringlichen Pop-ups, ganzbildigen Zwischenbildschirme oder schwebenden Überlagerungen ein, die 3D-Ansichten blockieren.',
    'advertising.p4Label': 'Formelintegrität:',
    'advertising.p4Body':
      'Werbetreibende haben keinen redaktionellen Einfluss auf mathematische Gleichungen, nominale Verhältnisse oder Berechnungsergebnisse.',
    'advertising.s3Title': '3. Netzwerke Dritter & Cookie-Steuerungen',
    'advertising.s3Lead':
      'Drittanbieter, darunter Google, verwenden Cookies, um Anzeigen auf Basis früherer Besuche dieses Nutzers auf dieser Website oder anderen Websites auszuspielen. Sie können Ihre Anzeigenpersonalisierungspräferenzen prüfen oder personalisierte Werbung abbestellen, indem Sie das offizielle ',
    'advertising.s3Link': 'Mein Anzeigen-Center',
    'advertising.s3Tail': ' von Google besuchen.',

    'paint.headerBody':
      'Berechnen Sie Farbgallonen, kommerzielle 5-Gal-Eimer und Deckungsanforderungen mit Öffnungsabzügen und Live-3D-Raumschnittvisualisierung.',
    'paint.imperial': 'Imperial (ft / gal)',
    'paint.metric': 'Metrisch (m / L)',
    'paint.paramsTitle': 'Raumparameter & Öffnungen',
    'paint.presetsLabel': 'Schnellvorlagen:',
    'paint.presetBedroom': "Schlafzimmer (12×12')",
    'paint.presetBedroomMetric': 'Schlafzimmer (3,6×3,6 m)',
    'paint.presetLiving': "Wohnzimmer (20×14')",
    'paint.presetLivingMetric': 'Wohnzimmer (6×4,2 m)',
    'paint.presetExterior': "Außenfassade (40×30')",
    'paint.presetExteriorMetric': 'Außenfassade (12×9 m)',
    'paint.realtimeTakeoff': 'Echtzeit-Mengenermittlung',
    'paint.roomLength': 'Raumlänge',
    'paint.roomWidth': 'Raumbreite',
    'paint.ceilingHeight': 'Deckenhöhe',
    'paint.doorsLabel': 'Türen (-{deduction})',
    'paint.windowsLabel': 'Fenster (-{deduction})',
    'paint.coatsLabel': 'Anzahl der Schlussanstriche',
    'paint.coatsSummarySingular': 'Anstrich (Grundierung/Neufärbung)',
    'paint.coatsSummaryPlural': 'Anstriche (empfohlener Standard)',
    'paint.coatSingular': 'Anstrich',
    'paint.coatPlural': 'Anstriche',
    'paint.costTitle': 'Kostenschätzung für Farbmaterial',
    'paint.costActive': 'Aktiv',
    'paint.costAdd': '+ Einheitspreis hinzufügen',
    'paint.priceLabel': 'Farbpreis ($ pro {unit}):',
    'paint.unitLiter': 'Liter',
    'paint.unitGallon': 'Gallon',
    'paint.pricePlaceholder': 'z. B. 52,00',
    'paint.estimatedCost': 'Geschätzte Farbkosten:',
    'paint.sceneTitle': 'Live-3D-Raumschnittinspektor',
    'paint.sceneHint': 'Visuelle Abzüge · Orbit 360°',
    'paint.sceneAria': '3D-Raum-Farbinspektor',
    'paint.netAreaLabel': 'Nettofläche:',
    'paint.deductionsLabel': 'Abzüge:',
    'paint.coverageLabel': 'Deckung:',
    'paint.requiredWithCoats': 'Benötigte Farbe ({count} {coat})',
    'paint.liters': 'Liter',
    'paint.gallons': 'Gallon',
    'paint.exactLabel': 'Exakt:',
    'paint.totalCoatedLabel': 'Gesamtfläche:',
    'paint.packagingStrategy': 'Verpackungsstrategie',
    'paint.pailsOf5': '{count} × 5 gal',
    'paint.oneGalCans': '1-Gal-Dosen',
    'paint.extraCans': '+ {count} × 1-Gal-Dosen',
    'paint.cansTotal': '{count} Dosen insgesamt',
    'paint.preventsOverbuy': 'Verhindert den Kauf von zu vielen Eimern',
    'paint.breakdownTitle': 'Transparente Aufschlüsselung der Farb- und Flächenberechnung',
    'paint.step1Title': 'Schritt 1: Wandumfang und Bruttowandfläche',
    'paint.step1Line1': 'Umfang = ({a} + {b}) × 2 = {c} {unit}',
    'paint.step1Line2Lead': 'Bruttofläche = {a} × {b} =',
    'paint.step2Title': 'Schritt 2: Architekturabzüge',
    'paint.step2Line1': 'Türen: {doors} ({doorsDeduction}) + Fenster: {windows} ({windowsDeduction})',
    'paint.step2Line2Lead': 'Nettowandfläche = {a} - {b} =',
    'paint.step3Title': 'Schritt 3: Deckung & Volumenermittlung',
    'paint.step3Line1': '{area} × {coats} Anstriche ÷ {rate} {unit}',
    'paint.step3Line2Lead': '=',
    'paint.step3Line2Tail': 'insgesamt erforderlich.',
    'paint.relatedConcreteSub': 'Volumetrische 3D-Plattenermittlung',
    'paint.relatedBrickSub': 'Mauerwerksverband & Mörtelsäcke',
    'paint.relatedGuidesTitle': 'Ratgeber zu Reichweite, Kosten & Grundierung',
    'paint.guideCoverageTitle': 'Wie viel Fläche deckt eine Gallone Farbe? (Gebinde)',
    'paint.guideExteriorTitle': 'Außenfassaden-Farbrechner & Kostenratgeber',
    'paint.guideCostTitle': 'Was kostet es, ein Zimmer zu streichen?',
    'paint.guidePrimerTitle': 'Wie viel Grundierung braucht man? (Türen)',
    'paint.guideRoomTitle': 'Wie viel Farbe brauche ich für ein Zimmer?',
    'paint.copy.header': 'MIXTALLY ARCHITEKTURFARB-ERMITTLUNG',
    'paint.copy.room': 'Raumabmessungen: {l} {u} L × {w} {u} B × {h} {u} Deckenhöhe',
    'paint.copy.perimeter': 'Wandomfang: {v} {u}',
    'paint.copy.gross': 'Bruttowandfläche: {v} {u}',
    'paint.copy.deductions': 'Öffnungsabzüge: -{v} {u} (Türen: {d}, Fenster: {w})',
    'paint.copy.net': 'Nettowandfläche: {v} {u}',
    'paint.copy.coated': 'Gesamte gestrichene Fläche ({c} Anstriche): {v} {u}',
    'paint.copy.volume': 'Benötigtes Farbvolumen: {v} {u}',
    'paint.copy.packaging': 'Verpackungsaufteilung: {p} × 5-Gal-Eimer + {e} × 1-Gal-Dosen',
    'paint.copy.cost': 'Geschätzte Farbmaterialkosten: ${cost} (@ ${price}/{unit})',

    'concrete.eyebrow1': 'Volumetrische Materialmengenermittlung',
    'concrete.eyebrow2': '3D-Raum-Engine',
    'concrete.headerBody':
      'Berechnen Sie Kubikyards, Kubikfuß, Trockenmischsäcke und Lieferantenbestellungen mit Live-3D-Bemaßungsprüfung und transparenten mathematischen Formeln.',
    'concrete.imperial': 'Imperial (ft / in)',
    'concrete.metric': 'Metrisch (m / cm)',
    'concrete.slabDimensions': 'Plattenabmessungen',
    'concrete.unitsImperial': 'US-Maße (Fuß / Zoll)',
    'concrete.unitsMetric': 'Metrisch (Meter / Zentimeter)',
    'concrete.presetsLabel': 'Projektvorlagen:',
    'concrete.customActive': 'Eigenes Projekt aktiv',
    'concrete.presetWalkwayMetric': 'Weg (4×3 m)',
    'concrete.presetWalkwayImperial': 'Weg / Terrasse (12×10\')',
    'concrete.presetStandardMetric': 'Standard (6×3 m)',
    'concrete.presetStandardImperial': 'Standardplatte (20×10\')',
    'concrete.presetGarageMetric': 'Garage (7×6 m, 15 cm)',
    'concrete.presetGarageImperial': '2-Fahrzeug-Garage (24×20\', 6")',
    'concrete.presetPadMetric': 'Fundamentplatte (3×3 m)',
    'concrete.presetPadImperial': 'Betonplatte (10×10\')',
    'concrete.length': 'Länge',
    'concrete.lengthSliderAria': 'Schieberegler für die Plattenlänge',
    'concrete.width': 'Breite',
    'concrete.widthSliderAria': 'Schieberegler für die Plattenbreite',
    'concrete.thickness': 'Dicke / Tiefe',
    'concrete.thickHintSidewalk': 'Standardweg / Terrasse',
    'concrete.thickHintDriveway': 'Zufahrt / Garagenboden',
    // TODO(needs native review): was "Schwere Gewerkeplatte" (Gewerke = trades, not a slab).
    'concrete.thickHintCommercial': 'Schwere Gewerbeplatte',
    'concrete.thicknessSliderAria': 'Schieberegler für die Plattendicke',
    'concrete.wasteLabel': 'Ausschuss- / Überbestellzulage',
    'concrete.wasteHint':
      'Zusätzliche Menge für Einbauverluste, ungleichmäßige Schalungen und Bestellmarge.',
    'concrete.wasteSliderAria': 'Schieberegler für Ausschuss- und Überbestellprozentsatz',
    'concrete.wasteScale0': '0% (exakte CAD)',
    'concrete.wasteScale10': '10% (Branchenstandard)',
    'concrete.wasteScale20': '20% (unebenes Gelände)',
    'concrete.liveSlab': 'Live parametrische 3D-Platte',
    'concrete.dimensionsMeta': 'Abmessungen: {l}×{w} {unit}, {th} {thickUnit} dick',
    'concrete.regionAria': '3D-Parametrik-Betonplattenmodell',
    'concrete.sceneTitle': '3D-Plattenbemaßungsinspektor',
    'concrete.srSummary':
      'Aktuelle Plattengeometrie: Länge {length} {lenUnit}, Breite {width} {widUnit}, Dicke {thickness} {thickUnit}. Das insgesamt benötigte Betonvolumen beträgt {volume}.',
    'concrete.unitMeters': 'Meter',
    'concrete.unitFeet': 'Fuß',
    'concrete.unitCentimeters': 'Zentimeter',
    'concrete.unitInches': 'Zoll',
    'concrete.rotateHint':
      'Linksklick / Berührung zum Drehen (360°) · Scrollen oder Pinch zum Zoomen',
    'concrete.autoUpdate': 'Abmessungen aktualisieren sich automatisch',
    'concrete.resultsTitle': 'Geschätzter Bedarf an Beton',
    'concrete.resultsSubtitle': 'Rationale Genauigkeit mit gewerkkalibrierter Überbestellmarge',
    'concrete.astmLabel': 'ASTM-Mischer- & Trockenmisch-Äquivalente',
    'concrete.requiredLabel': 'ERFORDERLICHER BETON',
    'concrete.primaryTakeoff': 'Primäre Ermittlung',
    'concrete.baseVolumeLabel': 'Basisvolumen:',
    'concrete.planningAllowance': 'Planungszulage:',
    'concrete.orderingQuantity': 'Bestellmenge:',
    'concrete.readyMixDeliveries': 'Mischer-LKW-Lieferungen:',
    'concrete.trucks': '~{count} LKWs (~9-yd³-Trommel)',
    'concrete.baseGeoVolume': 'Basisgeometrisches Volumen',
    'concrete.yardsNet': '{v} yd³ netto',
    'concrete.baseGeoBody':
      'Theoretisches geometrisches Volumen aus den eingegebenen Abmessungen vor Berücksichtigung der Planungszulagen.',
    'concrete.overOrderAllowance': 'Überbestellzulage ({pct}%):',
    'concrete.preMixTitle': 'Alternative: Trockenmischung in Säcken',
    'concrete.bags80': 'Säcke (80 lb)',
    'concrete.orBags60': 'oder {count} Säcke (60 lb)',
    'concrete.preMixBody':
      'Wenn Sie Trockenmischbeton vor Ort mit einem mobilen Trommelmischer oder einer Schubkarre anmischen.',
    'concrete.yieldFactors': 'Ausbeutefaktoren:',
    'concrete.breakdownTitle': 'Transparente Aufschlüsselung der Berechnung',
    'concrete.step1Title': 'Schritt 1: Dicke umrechnen',
    'concrete.step1Note':
      'Die Dicke muss vor der Volumenberechnung in denselben Einheiten wie Länge und Breite angegeben sein.',
    'concrete.step2Title': 'Schritt 2: Netto-Basisvolumen',
    'concrete.step2NoteMetric': 'Nettogeometrische Verdrängung: {v} m³.',
    'concrete.step2NoteImperial': '{v} ft³ ÷ 27 = {y} Kubikyards netto.',
    'concrete.step3Title': 'Schritt 3: Überbestellung hinzufügen ({pct}%)',
    'concrete.step3NoteMetric': 'Endvolumen mit Sicherheitsmarge: {v} m³.',
    'concrete.step3NoteImperial': '{v} ft³ ÷ 27 = {y} Kubikyards zu bestellen.',
    'concrete.fieldNoteLead': 'Hinweis aus der Praxis:',
    'concrete.fieldNoteBody':
      'Fundamente sind nie laserplan. Kleine Senken, Schalungsverformung unter dem hydrostatischen Druck des frischen Betons und anhaftender Beton in der Lieferrinne verbrauchen regelmäßig 5 % bis 10 % mehr Volumen als die theoretischen Pläne ausweisen. Bestellen Sie stets mit ausreichender Marge.',
    'concrete.costTitle': 'Optionale Kostenschätzung für Material',
    'concrete.costSubtitle':
      'Geben Sie das Angebot Ihres lokalen Lieferanten ein, um die geschätzten Materialkosten zu berechnen',
    'concrete.enableCost': 'Kostenberechnung aktivieren',
    'concrete.priceLabel': 'Lokaler Betonpreis ({unit})',
    'concrete.pricePlaceholderMetric': 'z. B. 150,00',
    'concrete.pricePlaceholderImperial': 'z. B. 145,00',
    'concrete.priceHint': 'Kontaktieren Sie Ihre lokale Mischanlage für aktuelle Lieferpreise.',
    'concrete.estCostLabel': 'Geschätzte Betonmaterialkosten',
    'concrete.estCostNote':
      'Nur Schätzung. Schließt Umweltgebühren des Lieferanten, Zuschläge für Kleinstmengen, Pumpkosten, Schalholz, Bewehrungsstahl und Verarbeitungskosten aus.',
    'concrete.costDisabledNote':
      'Aktivieren Sie das Kästchen oben, um das Angebot Ihres Lieferanten pro Kubikmeter (oder pro Yard) einzugeben und die Materialkosten zu berechnen.',
    'concrete.saveExport': 'Diese Betonkalkulation speichern oder exportieren:',
    'concrete.copy.header': 'MIXTALLY BETONPLATTEN-ERMITTLUNG',
    'concrete.copy.dimensions': 'Projektabmessungen: {l} {u} × {w} {u} × {th}',
    'concrete.copy.baseVolume': 'Basisvolumen: {v}',
    'concrete.copy.waste': 'Ausschuss-/Überbestellzulage: {pct}% ({v})',
    'concrete.copy.finalQty': 'Endgültig erforderliche Menge: {v} ({alt})',
    'concrete.copy.bags': 'Sackbetonmischung: {b80} × 80-lb-Säcke (oder {b60} × 60-lb-Säcke)',
    'concrete.copy.trucks': 'Mischer-LKW-Lieferungen: ~{count} Fahrten (~9-yd³-Trommelkapazität)',
    'concrete.copy.cost': 'Geschätzte Materialkosten: ${cost} (@ ${price}/{unit})',
    'concrete.relatedBrickSub': 'Standardmäßiger Modulverband und Typ-N-Mörtelermittlung',
    'concrete.relatedPaintSub': 'Mehrschichtige Wanddeckung und kommerzielle Verpackung',
    'concrete.costGuideTitle': 'Platten-, Fundament- & Kostenplanung',
    'concrete.costGuideBody':
      'Transportbeton wird nach Kubikmeter berechnet, während kleinere Platten unter 1,1 m³ oft mit Sackware gemischt werden. Aktivieren Sie oben die Kostenschätzung, um Ihr Bestellvolumen inklusive Zuschlag mit dem Lieferantenpreis zu multiplizieren.',
    'concrete.relatedGuidesTitle': 'Beton-Ratgeber & Formeln',
    'concrete.guideYardsTitle': 'Betonvolumen und Kubikmeter berechnen',
    'concrete.guidePostsTitle': 'Wie viele Säcke Beton für einen Zaunpfosten',
    'concrete.guideMixTitle': 'Betonmischungsverhältnis (1-2-3 & 1-2-4)',
    'concrete.guide10x10Title': 'Betonbedarf für eine 10×10-Platte',
    'concrete.guideCostTitle': 'Kostenratgeber für Betonplatten und Einfahrten',
    'concrete.guideSonotubeTitle': 'Ratgeber für Streifen- und Punktfundamente',
    'concrete.guideStepsTitle': 'Betonbedarf für Treppen und Stufen berechnen',

    'common.faqTitle': 'Häufig gestellte Fragen',

    'concrete.faqQ1': 'Wie viele 80-lb-Säcke Beton entsprechen einem Kubikyard?',
    'concrete.faqA1':
      'Ein 80-Pfund-Sack liefert etwa 0,60 Kubikfuß. Da ein Kubikyard 27 Kubikfuß enthält, sind mathematisch etwa 45 Säcke à 80 lb (oder 60 Säcke à 60 lb) pro Kubikyard erforderlich — basierend auf dieser Planungsannahme.',
    'concrete.faqQ2': 'Wie dick sollte eine Betonplatte sein?',
    'concrete.faqA2':
      'Wege, Gehwege und Terrassen benötigen üblicherweise 4 Zoll (10 cm). Zufahrten, Garagenplatten und schwere Lagerflächen erfordern mindestens 5 bis 6 Zoll (13 bis 15 cm) mit Stahlbewehrung oder Schweißgitter.',
    'concrete.faqQ3': 'Wie viel wiegt ein Kubikyard Beton?',
    'concrete.faqA3':
      'Standardbeton mit normalem Gewicht wiegt etwa 4.050 Pfund (rund 2 Tonnen oder 1.840 kg) pro Kubikyard im nassen Zustand.',
    // TODO(needs native review): metric-native FAQ variants (locale-gated like the guide examples).
    'concrete.faqQ1Metric': 'Wie viele Säcke Beton entsprechen einem Kubikmeter?',
    'concrete.faqA1Metric':
      'Ein 36,3-kg-Sack liefert etwa 0,017 m³, sodass ein Kubikmeter mathematisch etwa 59 Säcke Betonmischung erfordert — basierend auf dieser Planungsannahme. Zur Referenz: Eine 6 m × 3 m Platte bei 10 cm Dicke benötigt 1,8 m³ Betonunterbau (1,98 m³ mit 10 % Zuschlag).',
    'concrete.faqA2Metric':
      'Wege, Gehwege und Terrassen benötigen üblicherweise 10 cm (4 Zoll). Zufahrten, Garagenplatten und schwere Lagerflächen erfordern mindestens 13 bis 15 cm (5 bis 6 Zoll) mit Stahlbewehrung oder Schweißgitter.',
    'concrete.faqQ3Metric': 'Wie viel wiegt ein Kubikmeter Beton?',
    'concrete.faqA3Metric':
      'Standardbeton mit normalem Gewicht wiegt etwa 2.407 kg (rund 2,4 Tonnen) pro Kubikmeter im nassen Zustand.',

    'brick.breadcrumb': 'Ziegelrechner',
    'brick.h1': 'Ziegelrechner',
    'brick.headerBody':
      'Schätzen Sie benötigte Steine, Wandfläche, Mörtelzulage und optional die Materialkosten für einreihige oder zweireihige Wände. Geben Sie metrische oder imperiale Abmessungen ein und prüfen Sie die interaktive 3D-Mauerwerksvisualisierung, bevor Sie Material bestellen.',
    'brick.imperial': 'Imperial (ft / in)',
    'brick.metric': 'Metrisch (m / mm)',
    'brick.wallSpecs': 'Wandabmessungen & Mauerwerkspezifikationen',
    'brick.realtimeTakeoff': 'Echtzeit-Mengenermittlung',
    'brick.standardLabel': 'Steinformat:',
    'brick.presetModular': 'Modular ({dims})',
    'brick.presetQueen': 'Queen ({dims})',
    'brick.presetKing': 'King ({dims})',
    'brick.presetCmu': 'Betonstein ({dims})',
    'brick.wallLength': 'Wandlänge',
    'brick.wallHeight': 'Wandhöhe',
    'brick.wythesLabel': 'Wandstärke (Reihen)',
    'brick.singleWythe': 'Einreihig (1 Blatt)',
    'brick.doubleWythe': 'Zweireihig (2 Blätter)',
    'brick.singleWytheTag': 'Einreihig',
    'brick.doubleWytheTag': 'Zweireihig',
    'brick.singleWytheMetric': 'nominale Verkleidung 10 cm',
    'brick.singleWytheImperial': 'nominale Verkleidung 4"',
    'brick.doubleWytheMetric': 'tragendes Mauerwerk 20 cm',
    'brick.doubleWytheImperial': 'tragende Hohl-/Vollwand 8"',
    'brick.wasteLabel': 'Zuschnittausschuss & Bruchmarge',
    'brick.costTitle': 'Kostenschätzung für Baumaterial',
    'brick.active': 'Aktiv',
    'brick.addUnitPrice': '+ Einheitspreis hinzufügen',
    'brick.priceLabel': 'Stein-Einheitspreis ($ / Stein geliefert):',
    'brick.pricePlaceholder': 'z. B. 0,85',
    'brick.estTakeoffLabel': 'Geschätzte Steinermittlung:',
    'brick.vizTitle': 'Interaktive 3D-Mauerwerksvisualisierung',
    'brick.vizMeta': 'Freier Maßstab · Orbit 360°',
    'brick.sceneTitle': '3D-Mauerwerksvisualisierung',
    'brick.surfaceLine': 'Fläche: {area} {unit} · {wythe}',
    'brick.bedJoints': 'Lagerfugen: {joint} Standard',
    'brick.totalLabel': 'Benötigte Steine gesamt (mit Ausschuss)',
    'brick.units': 'Modulsteine',
    'brick.baseLine': 'Basis: {count} Steine',
    'brick.cutsLine': '+{pct}% ({count} Zuschnitte)',
    'brick.typeN': 'Mörtel Typ N',
    'brick.bagsLabel': '80-lb-Trockenmischsäcke',
    'brick.dryMix': '~{v} ft³ Trockenmischung',
    'brick.breakdownTitle': 'Transparente Aufschlüsselung der Mauerwerksberechnung',
    'brick.step1Title': 'Schritt 1: Wandverbandsfläche',
    'brick.grossSurface': 'Bruttofläche',
    'brick.step2Title': 'Schritt 2: Effektive Steinfläche',
    'brick.bricksPerUnit': '{count} Steine pro {unit}',
    'brick.step2Note': 'Unter Berücksichtigung der {joint} breiten Lager- und Kopffugen.',
    'brick.step3Title': 'Schritt 3: Ausschuss & Mörtelermittlung',
    'brick.bricksWord': 'Steine',
    'brick.typeNBags': 'Säcke Typ N.',
    'brick.relatedConcreteSub': 'Volumetrische 3D-Plattenermittlung',
    'brick.relatedPaintSub': 'Raumoberflächenbeschichtungen & Öffnungen',
    'brick.relatedGuidesTitle': 'Mauerwerk- & Betonstein-Ratgeber',
    'brick.guideCmuTitle': 'Betonstein-Rechner-Ratgeber (8×8×16 CMU)',
    'brick.guideFirePitTitle': 'Wie viele Steine braucht man für eine Feuerstelle?',
    'brick.copy.header': 'MIXTALLY ZIEGEL- & MÖRTEL-ERMITTLUNG',
    'brick.copy.dimensions': 'Wandabmessungen: {l} {u} L × {h} {u} H',
    'brick.copy.faceArea': 'Wandverbandsfläche: {v} {u} ({wythe})',
    'brick.copy.baseCount': 'Grundsteinanzahl: {count} Steine',
    'brick.copy.waste': 'Ausschusszulage ({pct}%): +{count} Steine',
    'brick.copy.total': 'Benötigte Steine gesamt: {count} Steine',
    'brick.copy.mortar': 'Mörtel Typ N (80-lb-Säcke): {bags} Säcke (~{cuft} ft³)',
    'brick.copy.cost': 'Geschätzte Baumaterialkosten: ${cost} (@ ${price}/Stein)',
    'brick.faqQ1': 'Wie viele Steine brauche ich für eine Wand?',
    'brick.faqA1':
      'Geben Sie Wandlänge und Wandhöhe ein, wählen Sie eine Steinvorlage (die Steinformat und Mörtelfugendicke festlegt), und legen Sie anschließend die Anzahl der Reihen und die Ausschusszulage fest. Der Rechner multipliziert die Wandverbandsfläche mit der effektiven Steinfläche pro Einheit, um die Grundmenge zu erhalten, und fügt Ihre Ausschusszulage für die Planungsschätzung hinzu.',
    'brick.faqQ2': 'Wie viele Steine braucht man pro Quadratfuß?',
    'brick.faqA2':
      'Bei der Standard-Modulplatte (7 5/8 in × 2 1/4 in) in einer 3/8-in-Mörtelfuge verwendet der Rechner etwa 6,86 Steine pro Quadratfuß einreihiger Wand. In metrischen Einheiten ist der Standard ein Stein von 194 mm × 57 mm mit einer Fuge von 10 mm.',
    'brick.faqQ3': 'Wie berechne ich Steine für eine Wand?',
    'brick.faqA3':
      'Berechnen Sie die Wandverbandsfläche, bestimmen Sie die effektive Steinfläche einschließlich Mörtelfuge, teilen Sie die Wandfläche durch die effektive Steinfläche, um die Grundmenge zu erhalten, multiplizieren Sie mit der Anzahl der Reihen und fügen Sie eine Ausschusszulage hinzu.',
    'brick.faqQ4': 'Wie viel Mörtel brauche ich für Mauerwerk?',
    'brick.faqA4':
      'Der Rechner verwendet eine Planungsannahme von etwa 130 Modulsteinen pro 80-lb-Sack Mörtel Typ N und gibt die Sackanzahl sowie das ungefähre Trockenmischungsvolumen aus. Der tatsächliche Mörtelbedarf hängt von Steinformat, Fugendicke, Wandkonstruktion, Ausführung und Produktausbeute ab.',
    // TODO(needs native review): metric-native brick FAQ (per m² and kg-bag wording).
    'brick.faqQ2Metric': 'Wie viele Steine braucht man pro Quadratmeter?',
    'brick.faqA2Metric':
      'Bei der Standard-Modulplatte (194 mm × 57 mm) in einer 10-mm-Mörtelfuge verwendet der Rechner etwa 73,16 Steine pro Quadratmeter einreihiger Wand.',
    'brick.faqA4Metric':
      'Der Rechner verwendet eine Planungsannahme von etwa 130 Modulsteinen pro 36,3-kg-Sack Mörtel Typ N und gibt die Sackanzahl sowie das ungefähre Trockenmischungsvolumen in m³ aus. Der tatsächliche Mörtelbedarf hängt von Steinformat, Fugendicke, Wandkonstruktion, Ausführung und Produktausbeute ab.',
    'brick.faqQ5': 'Wie viel Ausschuss sollte ich bei der Steinbestellung hinzufügen?',
    'brick.faqA5':
      'Der Ausschuss hängt von der Wandgröße, dem Verband, den Zuschnitten und Brüchen ab. Der Rechner bietet Vorlagen von 5 %, 8 %, 10 % und 15 %, damit Sie eine zu Ihrem Projekt passende Marge wählen können, und zeigt die zusätzlichen Ausschusssteine zur Grundmenge an.',
    'brick.faqQ6': 'Was ist der Unterschied zwischen einreihigen und zweireihigen Wänden?',
    'brick.faqA6':
      'Eine einreihige Wand ist ein Steinblatt dick, eine zweireihige zwei Blätter. Der Rechner multipliziert die Grundmenge mit der gewählten Anzahl der Reihen — eine zweireihige Wand derselben Verbandsfläche benötigt daher etwa doppelt so viele Steine.',
    'brick.faqQ7': 'Welche Steinformate unterstützt dieser Rechner?',
    'brick.faqA7':
      'Drei Steinvorlagen: Modular, Queen und King. Jede Vorlage lädt eine passende Steinlänge, Steinhöhe und standardmäßige Mörtelfugendicke, und die Schaltfläche zeigt die verwendeten Maße. Wandlänge und Wandhöhe werden direkt in metrischen oder imperialen Einheiten eingegeben.',
    'brick.faqQ8': 'Kann ich Steine mit metrischen Abmessungen berechnen?',
    'brick.faqA8':
      'Ja. Stellen Sie die Einheitensteuerung auf Metrisch (m / mm) um, um Wandlänge und -höhe in Metern einzugeben. Steinvorlagen und Mörtelfuge verwenden dann Millimetermaße, etwa einen 194-mm-×-57-mm-Modulstein mit 10-mm-Fuge, und die Wandfläche wird in Quadratmetern angegeben.',
    // ── Blog ───────────────────────────────────────────────────────────
    'blog.eyebrow': 'Bauberechnungen',
    'blog.title': 'Bau-Blog',
    'blog.intro':
      'Praxisnahe Rechenleitfäden für Bauunternehmen und Kostenschätzer: Formeln, Einheitenumrechnungen, Wechsel zwischen Einheitensystemen und Bestellhinweise — jedes Beispiel mit den MixTally-Rechnern gegengeprüft.',
    'blog.filterNav': 'Beiträge nach Kategorie filtern',
    'blog.filterAll': 'Alle Beiträge',
    'blog.category.concrete': 'Beton',
    'blog.category.masonry': 'Mauerwerk',
    'blog.category.paint': 'Farbe',
    'blog.category.estimation': 'Kostenschätzung',
    'blog.emptyTitle': 'In dieser Kategorie gibt es noch keine Beiträge',
    'blog.emptyBody': 'Wählen Sie eine andere Kategorie, um den Rest des Blogs zu sehen.',
    'blog.readArticle': 'Beitrag lesen',
    'blog.readingTime': '{minutes} Min. Lesezeit',
    'blog.publishedLabel': 'Veröffentlicht',
    'blog.updatedLabel': 'Aktualisiert',
    'blog.tocTitle': 'Auf dieser Seite',
    'blog.breadcrumbBlog': 'Blog',
    'blog.relatedArticles': 'Verwandte Beiträge',
    'blog.backToListing': 'Alle Beiträge',

    // ── Leitfaden zum Betonplatten-Rechner ───────────────────────────────
    // TODO(needs native review): alle Schlüssel in diesem Block.
    'concrete.guide.title': 'Leitfaden zum Betonplatten-Rechner',
    'concrete.guide.intro':
      'Ob Sie eine Wohnhausterrasse, einen Gehweg, eine Geräteplatte oder eine freistehende Garagenplatte betonieren: Das geschätzte Betonvolumen zu berechnen, ist entscheidend, um teure Kaltfugen und Entsorgungskosten zu vermeiden. Dieser Leitfaden fasst die gebräuchlichen geometrischen Formeln, branchenübliche Zusatzmargen und praktische Mischtipps zusammen.',
    'concrete.guide.howTitle': 'So berechnen Sie Beton für eine Platte',
    'concrete.guide.unitsPara':
      'Beton wird in den USA in <strong>Kubikyards</strong> (yd³) und international in <strong>Kubikmetern</strong> (m³) gemessen und verkauft. Um das Volumen für eine rechteckige Platte zu berechnen:',
    'concrete.guide.step1': '<strong>Messen Sie Länge und Breite</strong> in Metern (oder in Fuß).',
    'concrete.guide.step2': '<strong>Bestimmen Sie die Plattendicke</strong> in Zentimetern (oder in Zoll).',
    'concrete.guide.step3':
      '<strong>Rechnen Sie die Dicke in Meter um</strong>, indem Sie durch 100 teilen (oder in Fuß durch 12).',
    'concrete.guide.step4':
      '<strong>Multiplizieren Sie Länge × Breite × Dicke</strong>, um die Kubikmeter (oder Kubikfuß) zu erhalten.',
    'concrete.guide.step5':
      '<strong>Wandeln Sie die Kubikmeter in Kubikyards um, indem Sie mit 1,308 multiplizieren</strong> (oder ab Kubikfuß durch 27 teilen), wenn Sie das US-amerikanische Äquivalent in Kubikyards benötigen.',
    'concrete.guide.step6':
      '<strong>Fügen Sie eine Zusatzmarge von 10 % hinzu</strong>, um Bodenunebenheiten und Schalungsverformung auszugleichen.',
    'concrete.guide.formulaTitle': 'Formel für das Betonvolumen',
    'concrete.guide.formulaImperialLabel': 'Imperiale Formel (Kubikyards)',
    'concrete.guide.formulaImperial':
      'Volumen (yd³) = [ Länge (ft) × Breite (ft) × (Dicke (in) ÷ 12) ] ÷ 27 × (1 + % Zusatz)',
    'concrete.guide.formulaMetricLabel': 'Metrische Formel (Kubikmeter)',
    'concrete.guide.formulaMetric':
      'Volumen (m³) = Länge (m) × Breite (m) × (Dicke (cm) ÷ 100) × (1 + % Zusatz)',
    'concrete.guide.exampleTitle': 'Rechenbeispiel',
    'concrete.guide.exampleIntroMetric':
      'Angenommen, Sie betonieren eine Terrasse von 6 m Länge bei 3 m Breite mit einer Standarddicke von 10 cm:',
    'concrete.guide.exampleStep1Metric': '1. Dicke umrechnen: 10 cm ÷ 100 = 0,1 m',
    'concrete.guide.exampleStep2Metric': '2. Basisvolumen berechnen: 6 m × 3 m × 0,1 m = 1,8 m³',
    'concrete.guide.exampleStep3Metric': '3. 10 % Zusatz hinzufügen: 1,8 m³ × 1,1 = 1,98 m³',
    'concrete.guide.exampleStep4Metric':
      '4. Sack-Äquivalent: 1,98 m³ ≈ 69,92 ft³ ÷ 0,60 ft³ = 117 Sack à 80 lb (≈ 36,3 kg)',
    'concrete.guide.exampleNoteMetric':
      'Für die Schüttware wird die Bestellung auf 2,0 m³ aufgerundet. Für Beton in Säcken sind 117 Sack à 80 lb (≈ 36,3 kg) oder 156 Sack à 60 lb (≈ 27,2 kg) erforderlich.',
    'concrete.guide.extraTitle': 'Wie viel zusätzlichen Beton sollte ich bestellen?',
    'concrete.guide.extraIntro':
      'Während eines Betonierens zu wenig Beton zu haben, ist der Albtraum jedes Bauunternehmers – es erzwingt eine Notlieferung und riskiert eine schwache, unansehnliche Kaltfuge, in der frischer Beton gegen bereits abgebundenen Beton anstößt. Die branchenüblichen Richtlinien empfehlen:',
    'concrete.guide.extraLi1': '<strong>Standardplatten auf ebenem Boden:</strong> <strong>10 % mehr bestellen</strong>.',
    'concrete.guide.extraLi2':
      '<strong>Tiefe Fundamente oder unregelmäßige Aushubungen:</strong> <strong>12 % bis 15 % mehr bestellen</strong>, wegen Bodenrutschungen und Aushubtoleranzen.',
    'concrete.guide.extraLi3':
      '<strong>Glatte, vorgefertigte erhöhte Terrassen:</strong> <strong>5 % mehr bestellen</strong>.',
    'concrete.guide.considerationsTitle': 'Wichtige Hinweise',
    'concrete.guide.surchargeTitle': 'Mindestbestellmengen und Kurzstreckenzuschläge',
    'concrete.guide.surchargeBody':
      'Die meisten Mischanlagen verlangen eine Mindestbestellung (normalerweise 4 bis 5 Kubikyards, also rund 3 bis 4 m³). Bestellungen darunter fallen Lieferzuschläge für kleine Mengen an.',
    'concrete.guide.subgradeTitle': 'Verdichtung des Untergrunds',
    'concrete.guide.subgradeBody':
      'Eine 4 Zoll (10 cm) verdichtete Schotterbettung (Schotter Nr. 57 oder Fahrbahnaufbau) verhindert Setzungen des Untergrunds, Frostschäden und unkontrollierte Plattenerisse.',

    // ── Leitfaden zum Farbrechner ────────────────────────────────────────
    // TODO(needs native review): alle Schlüssel in diesem Block.
    'paint.guide.title': 'So berechnen Sie Farbe für Innenwände und Decken',
    'paint.guide.intro':
      'Für die Schätzung von Innenfarbe muss die netto streichbare Gips- oder Trockenbaufläche ermittelt werden. Ein US-Gallon Innendispersions- oder Acrylfarbe deckt auf glattem, grundiertem Trockenbau etwa 32,5 bis 37,2 m² (350 bis 400 ft²), also rund 8,5 bis 10 m² pro Liter. Ungrundierter neuer Trockenbau, strukturierte Decken oder Putz saugen mehr Farbe auf; die Deckung fällt auf etwa 6 bis 7,5 m²/L.',
    'paint.guide.whyTwoCoatsTitle': 'Warum zwei Anstriche branchenüblich sind',
    'paint.guide.whyTwoCoatsBody':
      'Zwei Anstriche sorgen für eine gleichmäßige Filmdicke, verdecken Untergrundflickstellen oder kontrastierende Pigmente und erzeugen den tatsächlichen Fabrikglanz (matt, seidenmattsatin, halbglanz). Auch wenn manche Dispersionsfarben mit „Einstrichdeckung“ beworben werden, spezifizieren professionelle Malerbetriebe aus Haftungs- und Abriebgründen durchgängig zwei Deckanstriche über dem Grundieranstrich.',
    'paint.guide.deductionTitle': 'Standardabzüge für Öffnungen',
    'paint.guide.deductionBody':
      'Kalkulationsmaßstäbe ziehen 2,0 m² (21 ft²) für jede Standard-Innentür (0,91 × 2,13 m) und 1,4 m² (15 ft²) für jedes Standard-Flügel- oder Drehfenster (0,91 × 1,52 m) ab. Für große Panoramafenster oder Schiebetüren messen Sie die tatsächlichen Abzüge und ziehen sie manuell ab.',

    // ── Leitfaden zum Ziegelrechner ──────────────────────────────────────
    // TODO(needs native review): alle Schlüssel in diesem Block.
    'brick.guide.intro':
      'Dieser Ziegelrechner schätzt, wie viele Steine Sie für eine Mauer benötigen, anhand von Mauerlänge, Mauerhöhe, Steinmaßen, Fugenbreite, Steinlagenzahl und Verlustmarge. Mauermaße und Margen werden direkt eingegeben, während Steinmaße und Fugenbreite aus der gewählten Stein-Voreinstellung geladen werden. Aus diesen Werten berechnet er die Mauerfläche, eine Mörtelreserve für die Planung und optional die Materialkosten, zusammen mit einer interaktiven 3D-Mauer visualisierung. Metrische und imperiale Maße werden durchgehend unterstützt, und jedes Ergebnis aktualisiert sich bei jeder Eingabe.',
    'brick.guide.howManyTitle': 'Wie viele Steine brauche ich für eine Mauer?',
    'brick.guide.howManyIntro':
      'Die Ziegelermittlung für eine Mauer folgt den gleichen fünf Schritten, ob Sie sie von Hand oder mit dem Rechner oben durchführen:',
    'brick.guide.howManyStep1':
      '<strong class="text-slate-900 dark:text-white font-semibold">Berechnen Sie die Mauerfläche</strong>, indem Sie die Mauerlänge mit der Mauerhöhe multiplizieren.',
    'brick.guide.howManyStep2':
      '<strong class="text-slate-900 dark:text-white font-semibold">Ermitteln Sie die effektive Steinfläche</strong>, indem Sie die Fugenbreite zur Steinlänge und Steinhöhe addieren und die beiden Ergebnisse multiplizieren.',
    'brick.guide.howManyStep3':
      '<strong class="text-slate-900 dark:text-white font-semibold">Teilen Sie die Mauerfläche durch die effektive Steinfläche</strong>, um die Grundsteinanzahl zu erhalten.',
    'brick.guide.howManyStep4':
      '<strong class="text-slate-900 dark:text-white font-semibold">Multiplizieren Sie für zusätzliche Steinlagen</strong> — eine zweischalige Mauer benötigt doppelt so viele Steine wie eine einschalige Mauer mit gleicher Fläche.',
    'brick.guide.howManyStep5':
      '<strong class="text-slate-900 dark:text-white font-semibold">Fügen Sie eine Verlustmarge hinzu</strong>, um die zu bestellende Steinanzahl für Zuschnitte, Brüche und Transport zu erreichen.',
    'brick.guide.methodologyTitle': 'So berechnen Sie Steine für eine Mauer',
    'brick.guide.methodologyIntro':
      'Die folgenden Formeln sind dieselben, die dieser Rechner verwendet. Sie erzeugen eine Planungsschätzung aus Ihren Eingabemaßen, mit den Begriffen Mauerfläche, effektive Steinfläche, Grundsteine, Verluststeine und Gesamtsteine aus der Berechnungsdarstellung.',
    'brick.guide.step1Title': 'Schritt 1: Mauerfläche berechnen',
    'brick.guide.step1Formula': 'Mauerfläche = Mauerlänge × Mauerhöhe',
    'brick.guide.step1Example': 'Beispiel: 8 m × 2,5 m = 20 m² (imperial: ft × ft = ft²)',
    'brick.guide.step2Title': 'Schritt 2: Steinmaße und Fugen berücksichtigen',
    'brick.guide.step2Formula1': 'effektive Steinlänge = Steinlänge + Fugenbreite',
    'brick.guide.step2Formula2': 'effektive Steinhöhe = Steinhöhe + Fugenbreite',
    'brick.guide.step2Formula3': 'effektive Steinfläche = effektive Steinlänge × effektive Steinhöhe',
    'brick.guide.step2Formula4': 'Steine pro Flächeneinheit = 1 ÷ effektive Steinfläche',
    'brick.guide.step2Note':
      'Ein Modulstein (194 mm × 57 mm) mit 10 mm Fuge deckt eine effektive Fläche von 204 mm × 67 mm, also etwa 73 Steine pro m². Im imperialen System deckt die Modul-Voreinstellung (7⅝ in × 2¼ in) mit ⅜ in Fuge 8 in × 2⅝ in, also etwa 6,86 Steine pro ft².',
    'brick.guide.step3Title': 'Schritt 3: Grundsteinanzahl berechnen',
    'brick.guide.step3Formula1': 'Steine der einschaligen Mauer = Mauerfläche × Steine pro m² (gerundet)',
    'brick.guide.step3Formula2': 'Grundsteine = Steine der einschaligen Mauer × Anzahl der Steinlagen',
    'brick.guide.step4Title': 'Schritt 4: Verlustmarge hinzufügen',
    'brick.guide.step4Formula1': 'Verluststeine = Grundsteine × Verlustprozentsatz, aufgerundet',
    'brick.guide.step4Formula2': 'Gesamtsteine = Grundsteine + Verluststeine',
    'brick.guide.exampleTitle': 'Rechenbeispiel des Ziegelrechners',
    'brick.guide.exampleIntro':
      'Nur ein illustratives Beispiel — es zeigt, wie ein Satz von Eingaben durch die obige Berechnung fließt. Ihr eigenes Ergebnis hängt von Ihren Maßen, der Fugenbreite, der Steinlagenzahl und der Verlustmarge ab; behandeln Sie es als Planungsschätzung und nicht als feste Antwort für jede Mauer.',
    'brick.guide.exampleInputsLabel': 'Eingaben',
    'brick.guide.exampleInputsMetaMetric': 'Metrisch · einschalig · 10 % Verlust',
    'brick.guide.exampleInput1Metric': 'Mauerlänge: 8 m · Mauerhöhe: 2,5 m',
    'brick.guide.exampleInput2Metric': 'Stein: Modulstandard · Fuge: 10 mm',
    'brick.guide.exampleAreaMetric':
      'Mauerfläche: <span class="text-slate-900 dark:text-white font-bold">8 × 2,5 = 20 m²</span>',
    'brick.guide.exampleFaceMetric':
      'Effektive Steinfläche: <span class="text-slate-900 dark:text-white font-bold">204 mm × 67 mm</span>',
    'brick.guide.exampleRateMetric':
      'Steine pro m²: <span class="text-slate-900 dark:text-white font-bold">≈ 73,16</span>',
    'brick.guide.exampleBaseMetric':
      'Grundsteinanzahl: <span class="text-slate-900 dark:text-white font-bold">≈ 1.463 Steine</span>',
    'brick.guide.exampleWasteMetric':
      '10 % Verlust: <span class="text-accent font-bold">≈ 147 Steine</span>',
    'brick.guide.exampleTotalMetric':
      'Gesamt: <span class="text-accent font-bold">≈ 1.610 Steine</span>',
    'brick.guide.exampleMortarMetric':
      'Mörtel (Planungsannahme): <span class="text-slate-900 dark:text-white font-bold">13 Sack à 80 lb Typ N (≈ 36,3 kg)</span>',
    'brick.guide.exampleNoteMetric':
      'Die Rundung des Satzes auf 73,16 Steine pro m² ändert dieses Ergebnis nicht: die ungerundete effektive Fläche ergibt dieselben 1.463 Grundsteine.',
    'brick.guide.mortarTitle': 'Wie viel Mörtel brauche ich?',
    'brick.guide.mortarIntro':
      'Der Rechner wandelt Ihre Gesamtsteinanzahl in Sack à 80 lb vorgemischten Typ-N-Mörtel um und verwendet dabei eine Planungsannahme von etwa <strong class="text-slate-900 dark:text-white font-semibold">130 Modulsteinen pro Sack</strong>; zusätzlich wird das ungefähre Trockenmischvolumen neben der Sackzahl angezeigt. Dies ist eine Planungsannahme dieses Tools, kein universeller Bautandard.',
    'brick.guide.mortarCaveat':
      'Tatsächliche Mörtelbedarfe variieren je nach Steinmaßen, Fugenbreite, Mauerbauweise, Handwerksqualität und Produktausbeute. Die hier angezeigte Mörtelmenge ist eine Schätzung zur Planung; bestätigen Sie die Deckung des Produkts, das Sie kaufen möchten, und halten Sie einen Puffer für die Baustellenbedingungen bereit.',
    'brick.guide.wytheTitle': 'Einschalig vs. zweischalig',
    'brick.guide.wytheP1':
      'Eine <strong class="text-slate-900 dark:text-white font-semibold">einschalige</strong> Mauer ist eine einzige Lage (auch Blatt oder Schale genannt) aus Steinen — die Dicke einer auf der Fläche verlegten Lage. Eine <strong class="text-slate-900 dark:text-white font-semibold">zweischalige</strong> Mauer besteht aus zwei zusammenliegenden Steinalagen, sodass für jedes m² Mauerfläche zwei Blätter entstehen.',
    'brick.guide.wytheP2':
      'Der Rechner multipliziert die Grundsteinanzahl mit der gewählten Anzahl der Steinlagen; die Wahl von zwei Lagen verdoppelt daher annähernd Steine und Mörtelschätzung für dieselbe Fläche. Wählen Sie die Option, die zu Ihrer geplanten Mauer passt; das Tool weist nur Materialmengen aus und prüft nicht, ob eine bestimmte Mauer statisch ausreichend oder normkonform ist.',
    'brick.guide.sizesTitle': 'Steinformat und Fugen',
    'brick.guide.sizesP1':
      'Der Rechner bietet drei Stein-Voreinstellungen — <strong class="text-slate-900 dark:text-white font-semibold">Modular</strong>, <strong class="text-slate-900 dark:text-white font-semibold">Queen</strong> und <strong class="text-slate-900 dark:text-white font-semibold">King</strong>. Jede Voreinstellung lädt eine passende Steinlänge und -höhe sowie eine Standardfugenbreite, in metrischen (mm) oder imperialen (in) Einheiten je nach Einheitenregler; das Wechseln der Voreinstellung ändert die effektive Steinfläche und die resultierende Steinanzahl.',
    'brick.guide.sizesP2':
      'Die Fugenbreite ist Teil der effektiven Steinfläche und beeinflusst daher direkt die geschätzte Steinanzahl. Eine dickere Fuge vergrößert die Fläche, die jeder Stein abdeckt, und verringert die Anzahl pro Mauereinheit; eine dünnere Fuge bewirkt das Gegenteil. Die verwendete Fugenbreite wird unter der 3D-Mauer und in der Berechnungsdarstellung angezeigt, zusammen mit der resultierenden Steinanzahl pro Flächeneinheit.',
    'brick.guide.bondTitle': 'Überlegungen zum Verband',
    'brick.guide.bondP1':
      'Das Muster, in dem die Steine verlegt werden, heißt Verband. Zu den gängigen Beispielen gehören der <strong class="text-slate-900 dark:text-white font-semibold">Läuferverband</strong> (jede Lage mit Läufern und halbverband-Versatz), der <strong class="text-slate-900 dark:text-white font-semibold">englische Verband</strong> (abwechselnde Lagen aus Läufern und Bindern) und der <strong class="text-slate-900 dark:text-white font-semibold">flämische Verband</strong> (Läufer und Binder wechseln innerhalb jeder Lage).',
    'brick.guide.bondP2':
      'Verband und Lagerung können Zuschnitte, Details und Materialeinsatz an Ecken, Öffnungen und Lagenwechseln beeinflussen. Dieser Rechner schätzt die Menge hauptsächlich aus Mauermaßen, Steinmaßen, Fugenbreite und Steinlagenzahl sowie der gewählten Verlustmarge — er modelliert kein bestimmtes Verbandmuster, und es wurde kein Verbandwähler zum Tool hinzugefügt.',

    // ── Metrische Formulierung (nur bei `isMetric && locale !== 'en'`) ────
    // TODO(needs native review): alle Schlüssel in diesem Block.
    'concrete.headerBodyMetric':
      'Berechnen Sie Kubikmeter, Liter, Trockenmischsäcke und Lieferantenbestellungen mit Live-3D-Bemaßungsprüfung und transparenten mathematischen Formeln.',
    'concrete.trucksMetric': '~{count} LKWs (Trommel ~6,9 m³)',
    'concrete.baseNetMetric': '≈ {v} m³ netto',
    'concrete.bags80Metric': 'Säcke (80 lb ≈ 36,3 kg)',
    'concrete.orBags60Metric': 'oder {count} Säcke (60 lb ≈ 27,2 kg)',
    'concrete.copy.bagsMetric':
      'Sackbetonmischung: {b80} × 80-lb-Säcke (≈ 36,3 kg) oder {b60} × 60-lb-Säcke (≈ 27,2 kg)',
    'concrete.copy.trucksMetric':
      'Mischer-LKW-Lieferungen: ~{count} Fahrten (Trommelkapazität ~6,9 m³)',
    'concrete.yieldFactorsValue': '80 lb = 0,60 ft³ · 60 lb = 0,45 ft³',
    'concrete.yieldFactorsValueMetric':
      '80 lb ≈ 36,3 kg = 0,017 m³ · 60 lb ≈ 27,2 kg = 0,013 m³',
    // TODO(needs native review): intro now matches de's largest pack (10 L, was 19 L).
    'paint.headerBodyMetric':
      'Berechnen Sie Farbliter, kommerzielle 10-Liter-Eimer und Deckungsanforderungen mit Öffnungsabzügen und Live-3D-Raumschnittvisualisierung.',
    // TODO(needs native review): pack templates now carry a {size} param (de packs: 10 L, 5 L, 2.5 L).
    'paint.pailsOf5Metric': '{count} × {size} L',
    'paint.oneGalCansMetric': 'Dosen mit {size} L',
    'paint.extraCansMetric': '+ {count} L zusätzlich',
    'paint.cansTotalMetric': '{count} L insgesamt',
    'paint.copy.packagingMetric': 'Verpackungsaufteilung: {p} + {e} L',
    'paint.preventsOverbuyMetric': 'Verhindert den Kauf von zu viel Farbe',
    'brick.bagsLabelMetric': '80-lb-Trockenmischsäcke (≈ 36,3 kg)',
    'brick.dryMixMetric': '~{v} m³ Trockenmischung',
    'brick.typeNBagsMetric': '80-lb-Säcke Mörtel Typ N (≈ 36,3 kg).',
    'brick.copy.mortarMetric': 'Mörtel Typ N (80-lb-Säcke ≈ 36,3 kg): {bags} Säcke (~{m3} m³)',
  },
};
