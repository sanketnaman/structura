import type { LocaleCode } from '../i18n/config';
import type { ConcreteToolSlug, ConcreteToolFaq } from './concreteTools';

export interface ConcreteToolExtras {
  tipsTitle: string;
  tips: string[];
  extraFaq: ConcreteToolFaq[];
}

/**
 * Supplemental long-form content for the concrete utility calculators:
 * a short field-tips list and two extra FAQs per tool. Kept separate from the
 * core copy so the page stays easy to read while giving search engines and
 * AdSense reviewers more useful, original guidance.
 */
export const CONCRETE_TOOL_EXTRAS: Record<
  ConcreteToolSlug,
  Record<LocaleCode, ConcreteToolExtras>
> = {
  'concrete-bag-calculator': {
    en: {
      tipsTitle: 'Tips for ordering bagged concrete',
      tips: [
        'Convert slab thickness to feet before multiplying: 4 in ÷ 12 = 0.333 ft, 6 in ÷ 12 = 0.5 ft.',
        'Buy every bag from the same batch when you can, so color and setting time stay consistent.',
        'Mix and place one batch at a time with a helper, and keep the pour moving until the surface is finished.',
        'Store bags flat on a dry pallet and keep them dry; hardened bags lose yield and should not be used.',
      ],
      extraFaq: [
        {
          question: 'How much area does a 60 lb bag of concrete cover?',
          answer:
            'A 60 lb bag yields about 0.45 cubic feet. At 4 in thick that covers roughly 1.35 square feet, and at 2 in thick about 2.7 square feet. Divide your slab volume by 0.45 to get the bag count.',
        },
        {
          question: 'Can I use bagged concrete for a driveway or large slab?',
          answer:
            'Bagged mix is fine for small repairs, pads and post holes. A full driveway or patio usually needs many dozens of bags, so delivered ready-mix is faster, stronger and often cheaper per yard.',
        },
      ],
    },
    es: {
      tipsTitle: 'Consejos para pedir concreto en sacos',
      tips: [
        'Convierte el espesor a metros antes de multiplicar: 10 cm son 0,10 m y 15 cm son 0,15 m.',
        'Compra todos los sacos del mismo lote cuando puedas, así el color y el tiempo de fraguado son uniformes.',
        'Mezcla y coloca por tandas con un ayudante y mantén el vaciado constante hasta terminar el acabado.',
        'Guarda los sacos planos sobre una tarima seca y protégelos de la humedad; un saco endurecido pierde rendimiento.',
      ],
      extraFaq: [
        {
          question: '¿Cuánta superficie cubre un saco de 20 kg de concreto?',
          answer:
            'Un saco de 20 kg rinde unos 0,009 m³. Con 10 cm de espesor cubre cerca de 0,09 m², y con 5 cm unos 0,18 m². Divide el volumen total entre 0,009 para obtener los sacos.',
        },
        {
          question: '¿Puedo usar concreto en sacos para una entrada de autos?',
          answer:
            'Sirve para reparaciones pequeñas, patios y huecos de postes. Una entrada completa necesita decenas de sacos, así que el concreto premezclado resulta más rápido, resistente y a menudo más económico por metro cúbico.',
        },
      ],
    },
    pt: {
      tipsTitle: 'Dicas para comprar concreto em sacos',
      tips: [
        'Converta a espessura para metros antes de multiplicar: 10 cm são 0,10 m e 15 cm são 0,15 m.',
        'Compre todos os sacos do mesmo lote quando possível, para manter cor e tempo de pega uniformes.',
        'Misture e lance em pequenas tandas com um ajudante e mantenha o ritmo até terminar o acabamento.',
        'Guarde os sacos deitados sobre palete seco e protegidos da umidade; saco endurecido perde rendimento.',
      ],
      extraFaq: [
        {
          question: 'Quanta área cobre um saco de 20 kg de concreto?',
          answer:
            'Um saco de 20 kg rende cerca de 0,009 m³. Com 10 cm de espessura cobre perto de 0,09 m², e com 5 cm cerca de 0,18 m². Divida o volume total por 0,009 para achar a quantidade de sacos.',
        },
        {
          question: 'Posso usar concreto em sacos para uma entrada de garagem?',
          answer:
            'Serve para reparos pequenos, pátios e buracos de poste. Uma entrada completa exige dezenas de sacos, então o concreto usinado é mais rápido, resistente e costuma sair mais barato por metro cúbico.',
        },
      ],
    },
    fr: {
      tipsTitle: 'Conseils pour commander du béton en sacs',
      tips: [
        'Convertissez l’épaisseur en mètres avant de multiplier : 10 cm donnent 0,10 m et 15 cm donnent 0,15 m.',
        'Achetez tous les sacs du même lot si possible, pour garder une couleur et un temps de prise réguliers.',
        'Malaxez et coulez par petites quantités avec un aide, sans arrêter le chantier avant la finition.',
        'Stockez les sacs à plat sur une palette sèche et à l’abri de l’humidité ; un sac durci perd son rendement.',
      ],
      extraFaq: [
        {
          question: 'Quelle surface couvre un sac de 20 kg de béton ?',
          answer:
            'Un sac de 20 kg donne environ 0,009 m³. Sur 10 cm d’épaisseur, cela couvre près de 0,09 m², et sur 5 cm environ 0,18 m². Divisez le volume total par 0,009 pour trouver le nombre de sacs.',
        },
        {
          question: 'Peut-on utiliser du béton en sacs pour une allée de garage ?',
          answer:
            'Cela convient aux petites réparations, terrasses et trous de poteaux. Une allée complète demande des dizaines de sacs : le béton livré en toupie est plus rapide, plus résistant et souvent moins cher au mètre cube.',
        },
      ],
    },
    de: {
      tipsTitle: 'Tipps für den Einkauf von Sackbeton',
      tips: [
        'Rechnen Sie die Dicke vor dem Multiplizieren in Meter um: 10 cm sind 0,10 m und 15 cm sind 0,15 m.',
        'Kaufen Sie möglichst alle Säcke aus derselben Charge, damit Farbe und Abbindezeit gleich bleiben.',
        'Mischen und verfüllen Sie in kleinen Mengen mit einer Hilfe und arbeiten Sie zügig bis zur Oberfläche.',
        'Lagern Sie die Säcke flach auf einer trockenen Palette und schützen Sie sie vor Feuchtigkeit; harte Säcke verlieren Ergiebigkeit.',
      ],
      extraFaq: [
        {
          question: 'Wie viel Fläche deckt ein 20-kg-Sack Beton ab?',
          answer:
            'Ein 20-kg-Sack ergibt etwa 0,009 m³. Bei 10 cm Dicke reicht das für rund 0,09 m², bei 5 cm für etwa 0,18 m². Teilen Sie das Gesamtvolumen durch 0,009, um die Sackzahl zu erhalten.',
        },
        {
          question: 'Kann ich Sackbeton für eine Einfahrt verwenden?',
          answer:
            'Für kleine Reparaturen, Terrassen und Pfostenlöcher ist Sackbeton geeignet. Eine ganze Einfahrt braucht Dutzende Säcke; gelieferter Fertigbeton ist schneller, fester und pro Kubikmeter oft günstiger.',
        },
      ],
    },
  },
  'concrete-cost-calculator': {
    en: {
      tipsTitle: 'Ways to keep concrete costs under control',
      tips: [
        'Ask suppliers for a written quote that lists the base price per yard, minimum load fee and any pump or weekend charges.',
        'Add waste once only, either by hand or in the calculator, so you do not pay for the same over-order twice.',
        'Compare a pump truck quote with wheelbarrow labor when the pour is far from the driveway or on a slope.',
        'Choose a simple rectangular shape and a standard finish where possible; curves, stamping and exposed aggregate raise labor cost.',
      ],
      extraFaq: [
        {
          question: 'Does the concrete cost estimate include tax and delivery fees?',
          answer:
            'No. The calculator adds material, waste and finishing labor only. Add local sales tax, short-load or small-order fees, pump truck charges and permit costs from your supplier quote.',
        },
        {
          question: 'How much waste should I include in a concrete budget?',
          answer:
            'Use 5 to 10 percent for formed slabs and pads, and slightly more for rough trenches or footings. Waste covers uneven subgrade, spillage and small measuring errors, not a second over-order.',
        },
      ],
    },
    es: {
      tipsTitle: 'Cómo mantener el costo del concreto bajo control',
      tips: [
        'Pide una cotización escrita con precio base por unidad, cargo mínimo y cualquier cargo por bomba o fin de semana.',
        'Agrega la merma una sola vez, a mano o en la calculadora, para no pagar dos veces el mismo excedente.',
        'Compara la cotización de bomba con la mano de obra en carretilla cuando el vaciado esté lejos del acceso o en pendiente.',
        'Elige una forma rectangular sencilla y un acabado estándar cuando puedas; las curvas, el estampado y el agregado expuesto encarecen la mano de obra.',
      ],
      extraFaq: [
        {
          question: '¿El presupuesto de concreto incluye impuestos y flete?',
          answer:
            'No. La calculadora suma solo material, merma y mano de obra de acabado. Agrega el impuesto local, cargos por carga mínima, camión bomba y permisos según tu cotización.',
        },
        {
          question: '¿Cuánta merma debo incluir en el presupuesto de concreto?',
          answer:
            'Usa entre 5 y 10 % para losas y patios con encofrado, y un poco más en zanjas o zapatas irregulares. La merma cubre desniveles, derrames y errores de medición, no un segundo pedido extra.',
        },
      ],
    },
    pt: {
      tipsTitle: 'Como manter o custo do concreto sob controle',
      tips: [
        'Peça um orçamento escrito com preço base por unidade, taxa mínima e qualquer cobrança de bomba ou fim de semana.',
        'Acrescente a perda uma única vez, à mão ou na calculadora, para não pagar duas vezes pelo mesmo excedente.',
        'Compare o orçamento da bomba com a mão de obra em carrinho quando o lançamento estiver longe do acesso ou em declive.',
        'Escolha uma forma retangular simples e acabamento padrão quando possível; curvas, estampagem e agregado exposto aumentam a mão de obra.',
      ],
      extraFaq: [
        {
          question: 'O orçamento de concreto inclui impostos e frete?',
          answer:
            'Não. A calculadora soma apenas material, perda e mão de obra de acabamento. Inclua o imposto local, taxa de carga mínima, caminhão bomba e licenças conforme o orçamento do fornecedor.',
        },
        {
          question: 'Quanta perda devo incluir no orçamento de concreto?',
          answer:
            'Use de 5 a 10 % para lajes e pátios com formas, e um pouco mais em valas ou sapatas irregulares. A perda cobre desníveis, derrames e erros de medição, não um segundo pedido extra.',
        },
      ],
    },
    fr: {
      tipsTitle: 'Comment maîtriser le coût du béton',
      tips: [
        'Demandez un devis écrit avec le prix de base par unité, le minimum de charge et les frais de pompe ou de week-end.',
        'Ajoutez la marge une seule fois, à la main ou dans le calculateur, pour ne pas payer deux fois le même surplus.',
        'Comparez le devis de la pompe avec la main-d’œuvre en brouette quand le coulage est loin de l’accès ou en pente.',
        'Choisissez une forme rectangulaire simple et une finition standard si possible ; les courbes, le stamping et le béton exposé augmentent la main-d’œuvre.',
      ],
      extraFaq: [
        {
          question: 'L’estimation du coût du béton inclut-elle les taxes et la livraison ?',
          answer:
            'Non. Le calculateur additionne seulement les matériaux, la marge et la main-d’œuvre de finition. Ajoutez la taxe locale, les frais de petite charge, le camion pompe et les permis selon votre devis.',
        },
        {
          question: 'Quelle marge faut-il prévoir dans un budget béton ?',
          answer:
            'Prévoyez 5 à 10 % pour les dalles et terrasses coffrées, et un peu plus pour les tranchées ou semelles irrégulières. La marge couvre les écarts de niveau, les pertes et les erreurs de mesure, pas une seconde commande.',
        },
      ],
    },
    de: {
      tipsTitle: 'So bleiben die Betonkosten im Rahmen',
      tips: [
        'Lassen Sie sich ein schriftliches Angebot mit Grundpreis pro Einheit, Mindermengenzuschlag sowie Pump- und Wochenendkosten geben.',
        'Rechnen Sie die Reserve nur einmal ein, entweder von Hand oder im Rechner, damit Sie denselben Mehrbedarf nicht doppelt bezahlen.',
        'Vergleichen Sie das Pumpenangebot mit Schubkarrenarbeit, wenn die Einbaustelle weit vom Zugang entfernt oder geneigt ist.',
        'Wählen Sie möglichst eine einfache rechteckige Form und eine Standardoberfläche; Kurven, Prägung und freiliegende Gesteinskörnung erhöhen die Lohnkosten.',
      ],
      extraFaq: [
        {
          question: 'Enthält die Betonkosten-Schätzung Steuern und Liefergebühren?',
          answer:
            'Nein. Der Rechner addiert nur Material, Reserve und Lohn für die Oberfläche. Ergänzen Sie lokale Steuer, Kleinmengen- oder Mindermengenzuschlag, Pumpwagen und Genehmigungen aus dem Angebot.',
        },
        {
          question: 'Wie viel Reserve sollte ich im Betonbudget einplanen?',
          answer:
            'Planen Sie 5 bis 10 % für geschalte Platten und Flächen und etwas mehr für unebene Gräben oder Fundamente. Die Reserve deckt Unebenheiten, Verschütten und Messfehler ab, keine zweite Überbestellung.',
        },
      ],
    },
  },
  'concrete-footing-calculator': {
    en: {
      tipsTitle: 'Field tips for pouring concrete footings',
      tips: [
        'Confirm the required depth with your local building department; frost depth and soil bearing capacity change by region.',
        'Dig until you reach firm, undisturbed soil and remove all loose dirt from the bottom of each hole.',
        'Brace Sonotube forms and check them with a level before pouring so the piers stay plumb while the concrete sets.',
        'Add only the water listed on the bag and consolidate each lift with a rod or vibration tool to remove air pockets.',
      ],
      extraFaq: [
        {
          question: 'How many bags of concrete do four 12 inch Sonotube piers need?',
          answer:
            'A 12 inch Sonotube pier 4 ft deep holds about 3.14 cubic feet. Four piers need 12.57 cubic feet, or 13.82 cubic feet with 10% waste, which is about 24 bags of 80 lb concrete.',
        },
        {
          question: 'Can concrete footings be poured directly against a cardboard Sonotube?',
          answer:
            'Yes, Sonotube forms are designed to hold wet concrete and can stay in the ground. Some codes require a wider bell or specific backfill for frost heave, so check local rules before you dig.',
        },
      ],
    },
    es: {
      tipsTitle: 'Consejos para vaciar zapatas de concreto',
      tips: [
        'Confirma la profundidad requerida con tu departamento de obras; la línea de heladas y la capacidad del suelo cambian por región.',
        'Excava hasta encontrar suelo firme y sin alterar, y limpia todo el material suelto del fondo de cada hueco.',
        'Arriostra los sonotubos y verifica la plomada con un nivel antes de vaciar, para que los pilares no se inclinen mientras fragua el concreto.',
        'Agrega solo el agua indicada en el saco y compacta cada capa con una varilla para eliminar bolsas de aire.',
      ],
      extraFaq: [
        {
          question: '¿Cuántos sacos de concreto necesitan cuatro pilares de sonotubo de 30 cm?',
          answer:
            'Un pilar de sonotubo de 30 cm y 1,2 m de profundidad contiene unos 0,085 m³. Cuatro pilares suman 0,34 m³, o 0,37 m³ con 10 % de merma, es decir unos 34 sacos de 25 kg.',
        },
        {
          question: '¿Se puede vaciar el concreto directamente contra un sonotubo de cartón?',
          answer:
            'Sí, los sonotubos están hechos para contener concreto húmedo y pueden quedarse enterrados. Algunos códigos exigen una base más ancha o relleno especial contra heladas, así que revisa la norma local antes de excavar.',
        },
      ],
    },
    pt: {
      tipsTitle: 'Dicas de obra para lançar concreto em sapatas',
      tips: [
        'Confirme a profundidade exigida com o órgão de obras local; a linha de geada e a capacidade do solo mudam por região.',
        'Cave até encontrar solo firme e não revolvido, e remova todo o material solto do fundo de cada buraco.',
        'Escore as formas de tubo e confira o prumo com nível antes do lançamento, para os pilares não inclinarem durante a pega.',
        'Acrescente só a água indicada no saco e adense cada camada com uma barra para eliminar bolhas de ar.',
      ],
      extraFaq: [
        {
          question: 'Quantos sacos de concreto precisam quatro pilares de tubo de 30 cm?',
          answer:
            'Um pilar de tubo de 30 cm e 1,2 m de profundidade contém cerca de 0,085 m³. Quatro pilares somam 0,34 m³, ou 0,37 m³ com 10 % de perda, ou seja, uns 34 sacos de 25 kg.',
        },
        {
          question: 'Pode-se lançar concreto direto contra um tubo de papelão?',
          answer:
            'Sim, os tubos são feitos para conter concreto úmido e podem ficar enterrados. Alguns códigos exigem base mais larga ou aterro específico contra geada, então confira a norma local antes de cavar.',
        },
      ],
    },
    fr: {
      tipsTitle: 'Conseils de chantier pour couler les semelles',
      tips: [
        'Confirmez la profondeur exigée auprès du service d’urbanisme ; la profondeur de gel et la portance du sol varient selon la région.',
        'Creusez jusqu’au sol ferme et non remanié, puis retirez toute la terre meuble au fond de chaque trou.',
        'Étayez les tubes et vérifiez l’aplomb au niveau avant de couler, pour que les poteaux restent verticaux pendant la prise.',
        'Ajoutez seulement l’eau indiquée sur le sac et serrez chaque couche avec une tige pour chasser les bulles d’air.',
      ],
      extraFaq: [
        {
          question: 'Combien de sacs de béton faut-il pour quatre poteaux de 30 cm ?',
          answer:
            'Un poteau de 30 cm sur 1,2 m de profondeur contient environ 0,085 m³. Quatre poteaux représentent 0,34 m³, ou 0,37 m³ avec 10 % de marge, soit environ 34 sacs de 25 kg.',
        },
        {
          question: 'Peut-on couler le béton directement contre un tube en carton ?',
          answer:
            'Oui, les tubes sont conçus pour contenir le béton humide et peuvent rester enterrés. Certains règlements exigent une base plus large ou un remblai adapté au gel : vérifiez la règle locale avant de creuser.',
        },
      ],
    },
    de: {
      tipsTitle: 'Praxis-Tipps für das Betonieren von Fundamenten',
      tips: [
        'Lassen Sie die nötige Tiefe vom Bauamt bestätigen; Frosttiefe und Bodentragfähigkeit unterscheiden sich je nach Region.',
        'Graben Sie bis zum festen, ungestörten Boden und entfernen Sie loses Material vom Boden jedes Lochs.',
        'Stützen Sie die Hülsen ab und prüfen Sie sie vor dem Verfüllen mit der Wasserwaage, damit die Pfosten senkrecht bleiben.',
        'Geben Sie nur das auf dem Sack angegebene Wasser zu und verdichten Sie jede Lage mit einem Stab, um Lufteinschlüsse zu entfernen.',
      ],
      extraFaq: [
        {
          question: 'Wie viele Betonsäcke brauchen vier Pfosten mit 30 cm Durchmesser?',
          answer:
            'Ein Pfosten mit 30 cm Durchmesser und 1,2 m Tiefe fasst etwa 0,085 m³. Vier Pfosten ergeben 0,34 m³, mit 10 % Reserve 0,37 m³, also rund 34 Säcke à 25 kg.',
        },
        {
          question: 'Kann Beton direkt gegen eine Papphülse gegossen werden?',
          answer:
            'Ja, Sonotube-Hülsen halten Frischbeton aus und dürfen im Boden bleiben. Manche Vorschriften verlangen eine breitere Basis oder bestimmte Verfüllung gegen Frosthub; prüfen Sie die lokale Regel vor dem Graben.',
        },
      ],
    },
  },
  'concrete-weight-calculator': {
    en: {
      tipsTitle: 'Planning around concrete weight',
      tips: [
        'Use 145 lb/ft³ (about 2320 kg/m³) for normal-weight concrete and 150 lb/ft³ (about 2400 kg/m³) when reinforcement is included.',
        'Check floor, deck and trailer load limits before placing a slab or planter; weight adds up quickly with thickness.',
        'Tell the ready-mix plant about weight-restricted bridges, steep driveways or soft access paths before delivery day.',
        'Design formwork and shoring for the full wet weight, because fresh concrete is slightly heavier than cured concrete.',
      ],
      extraFaq: [
        {
          question: 'How many tons does a cubic yard of concrete weigh?',
          answer:
            'Normal-weight concrete at 145 lb/ft³ weighs about 3915 lb per cubic yard, or roughly 1.96 short tons. Reinforced concrete at 150 lb/ft³ is about 4050 lb, or 2.03 short tons.',
        },
        {
          question: 'Does rebar add much weight to concrete?',
          answer:
            'Typical reinforcement adds roughly 3 to 5 percent to the weight of a slab, which is why this calculator uses 150 lb/ft³ for reinforced concrete instead of 145 lb/ft³. Heavy steel or thick mats can add more.',
        },
      ],
    },
    es: {
      tipsTitle: 'Planificar según el peso del concreto',
      tips: [
        'Usa 145 lb/ft³ (unos 2320 kg/m³) para concreto de peso normal y 150 lb/ft³ (unos 2400 kg/m³) cuando haya refuerzo.',
        'Revisa los límites de carga de pisos, terrazas y remolques antes de colocar una losa o maceta; el peso crece rápido con el espesor.',
        'Avisa a la planta de concreto sobre puentes con límite de peso, pendientes fuertes o accesos blandos antes del día de entrega.',
        'Diseña el encofrado y los puntales para el peso húmedo completo, porque el concreto fresco pesa un poco más que el curado.',
      ],
      extraFaq: [
        {
          question: '¿Cuántas toneladas pesa una yarda cúbica de concreto?',
          answer:
            'El concreto de peso normal a 145 lb/ft³ pesa unas 3915 libras por yarda cúbica, es decir cerca de 1,96 toneladas cortas. El reforzado a 150 lb/ft³ llega a unas 4050 libras, o 2,03 toneladas cortas.',
        },
        {
          question: '¿El acero de refuerzo agrega mucho peso al concreto?',
          answer:
            'El refuerzo típico suma entre 3 y 5 % al peso de una losa, por eso esta calculadora usa 150 lb/ft³ para concreto reforzado en lugar de 145 lb/ft³. Acero pesado o mallas gruesas pueden sumar más.',
        },
      ],
    },
    pt: {
      tipsTitle: 'Planejar de acordo com o peso do concreto',
      tips: [
        'Use 145 lb/ft³ (cerca de 2320 kg/m³) para concreto de peso normal e 150 lb/ft³ (cerca de 2400 kg/m³) quando houver armadura.',
        'Verifique os limites de carga de pisos, pátios elevados e reboques antes de colocar uma laje ou vaso; o peso cresce rápido com a espessura.',
        'Avise a usina sobre pontes com limite de peso, rampas íngremes ou acessos moles antes do dia da entrega.',
        'Dimensione formas e escoras para o peso úmido total, porque o concreto fresco pesa um pouco mais que o curado.',
      ],
      extraFaq: [
        {
          question: 'Quantas toneladas pesa uma jarda cúbica de concreto?',
          answer:
            'O concreto de peso normal a 145 lb/ft³ pesa cerca de 3915 libras por jarda cúbica, ou perto de 1,96 tonelada curta. O armado a 150 lb/ft³ chega a cerca de 4050 libras, ou 2,03 toneladas curtas.',
        },
        {
          question: 'A armadura de aço acrescenta muito peso ao concreto?',
          answer:
            'A armadura típica soma de 3 a 5 % ao peso de uma laje, por isso esta calculadora usa 150 lb/ft³ para concreto armado em vez de 145 lb/ft³. Aço pesado ou malhas grossas podem somar mais.',
        },
      ],
    },
    fr: {
      tipsTitle: 'Planifier selon le poids du béton',
      tips: [
        'Utilisez 145 lb/ft³ (environ 2320 kg/m³) pour le béton courant et 150 lb/ft³ (environ 2400 kg/m³) avec armature.',
        'Vérifiez les limites de charge des planchers, terrasses et remorques avant de poser une dalle ou un bac ; le poids monte vite avec l’épaisseur.',
        'Prévenez la centrale des ponts à limite de poids, des pentes raides ou des accès mous avant le jour de la livraison.',
        'Dimensionnez coffrages et étaiements pour le poids humide total, car le béton frais pèse un peu plus que le béton durci.',
      ],
      extraFaq: [
        {
          question: 'Combien de tonnes pèse un yard cube de béton ?',
          answer:
            'Le béton courant à 145 lb/ft³ pèse environ 3915 livres par yard cube, soit près de 1,96 tonne courte. Le béton armé à 150 lb/ft³ atteint environ 4050 livres, ou 2,03 tonnes courtes.',
        },
        {
          question: 'Les barres d’acier ajoutent-elles beaucoup de poids au béton ?',
          answer:
            'L’armature courante ajoute environ 3 à 5 % au poids d’une dalle ; c’est pourquoi ce calculateur utilise 150 lb/ft³ pour le béton armé au lieu de 145 lb/ft³. Un acier lourd ou un treillis épais peut ajouter davantage.',
        },
      ],
    },
    de: {
      tipsTitle: 'Mit dem Betongewicht richtig planen',
      tips: [
        'Nutzen Sie 145 lb/ft³ (etwa 2320 kg/m³) für Normalbeton und 150 lb/ft³ (etwa 2400 kg/m³) mit Bewehrung.',
        'Prüfen Sie die Traglast von Decken, Terrassen und Anhängern, bevor Sie eine Platte oder einen Kübel aufstellen; das Gewicht steigt schnell mit der Dicke.',
        'Informieren Sie das Werk vor dem Liefertag über Brücken mit Gewichtslimit, steile Einfahrten oder weichen Zugang.',
        'Bemessen Sie Schalung und Stützen für das volle Frischgewicht, denn Frischbeton wiegt etwas mehr als erhärteter Beton.',
      ],
      extraFaq: [
        {
          question: 'Wie viele Tonnen wiegt ein Kubikyard Beton?',
          answer:
            'Normalbeton mit 145 lb/ft³ wiegt rund 3915 Pfund pro Kubikyard, also etwa 1,96 Short Tons. Stahlbeton mit 150 lb/ft³ kommt auf etwa 4050 Pfund oder 2,03 Short Tons.',
        },
        {
          question: 'Fügt Bewehrungsstahl dem Beton viel Gewicht hinzu?',
          answer:
            'Übliche Bewehrung erhöht das Gewicht einer Platte um etwa 3 bis 5 Prozent; deshalb rechnet dieser Rechner mit 150 lb/ft³ statt 145 lb/ft³. Schwerer Stahl oder dicke Matten können mehr ausmachen.',
        },
      ],
    },
  },
};

export function getConcreteToolExtras(slug: ConcreteToolSlug, locale: LocaleCode): ConcreteToolExtras {
  return CONCRETE_TOOL_EXTRAS[slug][locale];
}
