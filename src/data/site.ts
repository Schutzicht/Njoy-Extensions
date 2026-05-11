// Centrale demo data voor Njoy Extensions

export const services = [
  {
    id: 'tape',
    name: 'Tape Extensions',
    tagline: 'Onzichtbaar plat. Zacht aanvoelend.',
    description:
      'Voorgekleefde plakken Russisch Remy haar, perfect aaneengesloten geplaatst voor een onzichtbaar resultaat. Ideaal voor fijn tot normaal haar dat extra volume en lengte nodig heeft.',
    image: '/img/portrait-beach-waves.webp',
    duration: '2,5-3,5 uur',
    lifespan: '6-8 weken',
    from: '€ 495',
    bullets: [
      'Vlakke, onzichtbare plaatsing',
      'Comfortabel, geen druk op de hoofdhuid',
      'Verplaatsbaar tot 3× per set',
    ],
  },
  {
    id: 'microring',
    name: 'Micro Ring',
    tagline: 'Geen lijm. Geen warmte. Geen compromis.',
    description:
      'Lokjes haar worden één voor één door een mini-ringetje getrokken en koud aangedrukt. Voor wie geen lijm of hitte wil en maximale flexibiliteit zoekt.',
    image: '/img/portrait-balayage.webp',
    duration: '3-4,5 uur',
    lifespan: '8-12 weken',
    from: '€ 595',
    bullets: [
      'Koude techniek, 100% haarvriendelijk',
      'Per lokje bij te stellen',
      'Tot 4× herplaatsbaar',
    ],
  },
  {
    id: 'weave',
    name: 'Weave / Inweave',
    tagline: 'Maximale densiteit. Stijlvast.',
    description:
      'Een dun vlechtje aan de onderkant van het hoofd vormt de basis waarop een weft van premium haar wordt vastgenaaid. De gouden standaard voor dik, vol en langdurig resultaat.',
    image: '/img/portrait-dark-curls.webp',
    duration: '3,5-5 uur',
    lifespan: '8-10 weken',
    from: '€ 695',
    bullets: [
      'Maximale dichtheid en volume',
      'Geen lijm, geen ringen',
      'Eindeloze styling mogelijk',
    ],
  },
  {
    id: 'toppers',
    name: 'Hair Toppers',
    tagline: 'Volume waar het op de scheiding telt.',
    description:
      'Een handgeknoopte topper bedekt dunner wordend haar op het kruintje en de scheiding. Onzichtbaar, ademend en perfect ingekleurd op uw eigen haar.',
    image: '/img/blond-curls-back.webp',
    duration: '2-3 uur',
    lifespan: '1-2 jaar',
    from: '€ 850',
    bullets: [
      'Handgeknoopte, ademende basis',
      'Op maat ingekleurd & geknipt',
      'Discrete clip-bevestiging',
    ],
  },
  {
    id: 'kleur',
    name: 'Kleur & Balayage',
    tagline: 'Ammoniakvrij. Eindeloos dimensieuw.',
    description:
      'Wij werken uitsluitend met Zenz Therapy Alternative Color, een 100% ammoniakvrije lijn die uw haar én onze extensions tegelijk respecteert. Van zachte balayage tot dimensieuze blondering.',
    image: '/img/color-lavender.webp',
    duration: '1,5-4 uur',
    lifespan: 'Toner: 4-6 wkn',
    from: '€ 95',
    bullets: [
      '100% ammoniakvrij, Zenz Therapy',
      'Veilig voor extensions',
      'Op maat afgestemd op uw huidtint',
    ],
  },
] as const;

export type Service = (typeof services)[number];

// Voor de galerij: een mix van lokale foto's én vergelijkbaar materiaal
export const gallery = [
  { src: '/img/blond-curls-back.webp',                                                                  alt: 'Lange blonde extensies, glanzende krullen', tag: 'Tape · Blond, 60 cm' },
  { src: '/img/portrait-beach-waves.webp',                                                              alt: 'Beach waves balayage portret',              tag: 'Balayage · Sun-kissed' },
  { src: '/img/portrait-dark-curls.webp',                                                               alt: 'Donkere dichte krullen',                    tag: 'Weave · Volume' },
  { src: '/img/portrait-balayage.webp',                                                                 alt: 'Dimensieuze balayage brunette',             tag: 'Balayage · Honey' },
  { src: '/img/color-lavender.webp',                                                                    alt: 'Lavendel grijze kleurbehandeling',          tag: 'Color · Lavender' },
  { src: '/img/color-pastel-pink.jpeg',                                                                 alt: 'Pastel roze blondering',                    tag: 'Color · Rosé' },
  { src: 'https://images.unsplash.com/photo-1605980776566-0486c3ac7617?w=1200&q=80&auto=format&fit=crop', alt: 'Honey blond tape extensions',              tag: 'Tape · Honey' },
  { src: 'https://images.unsplash.com/photo-1554519515-242161756769?w=1200&q=80&auto=format&fit=crop',   alt: 'Micro ring brunette',                       tag: 'Micro ring · Brunette' },
  { src: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=1200&q=80&auto=format&fit=crop', alt: 'Glanzend warm bruin',                      tag: 'Color · Chestnut' },
  { src: 'https://images.unsplash.com/photo-1560869713-7d0a29430803?w=1200&q=80&auto=format&fit=crop',   alt: 'Lange extensies styling',                   tag: 'Lengte · 65 cm' },
  { src: 'https://images.unsplash.com/photo-1583001931096-959e9a1a6223?w=1200&q=80&auto=format&fit=crop', alt: 'Bridal styling extensions',                tag: 'Bridal · Updo' },
  { src: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=1200&q=80&auto=format&fit=crop', alt: 'Koperrode tonen',                          tag: 'Copper · Auburn' },
];

export const testimonials = [
  {
    quote:
      'Ik had vijf jaar lang twijfels over extensions. Eén consult bij Sasha en alles viel op zijn plek. Mijn haar voelt licht, ziet er ongelooflijk natuurlijk uit en ik krijg dagelijks complimenten.',
    name: 'Iris van Loon',
    location: 'Amsterdam',
    treatment: 'Tape extensions, 50 cm',
  },
  {
    quote:
      'Na de chemo durfde ik niet meer naar buiten. De topper die hier voor mij is gemaakt is niet van mijn eigen haar te onderscheiden. Ik voel me eindelijk weer mezelf.',
    name: 'Margreet de Vries',
    location: 'Haarlem',
    treatment: 'Hair topper, op maat',
  },
  {
    quote:
      'Mijn fijne haar liet zich niet meer styleren. Na een microring set heb ik volume zonder dat ik er iets van voel. Drie maanden later nog steeds vlekkeloos.',
    name: 'Lotte Hendriks',
    location: 'Utrecht',
    treatment: 'Micro ring, volume',
  },
];

export const faqs = [
  {
    q: 'Hoe lang gaan jullie extensions mee?',
    a: 'Bij de juiste verzorging gaan onze Russische Remy lokjes 9 tot 18 maanden mee, afhankelijk van uw haartype en hoe vaak u ze wast en stylet. Het kwalitatieve haar verdraagt meerdere herplaatsingen, waardoor u alleen de service betaalt en niet steeds een nieuwe set.',
  },
  {
    q: 'Beschadigt dit mijn eigen haar?',
    a: 'Nee, mits het op de juiste manier wordt aangebracht en onderhouden. Wij gebruiken uitsluitend koude technieken (micro ring, tape, weave), geen hitte of keratine die uw haarschacht aantast. Daarnaast werken wij met ammoniakvrije kleurproducten van Zenz Therapy.',
  },
  {
    q: 'Welk type extensions past bij mijn haar?',
    a: 'Dat bepalen we tijdens uw gratis consult van 30 minuten. We kijken naar uw haartype, dichtheid, levensstijl en budget. Vaak adviseren we een combinatie van technieken voor het meest natuurlijke resultaat.',
  },
  {
    q: 'Hoe vaak moet ik terugkomen voor onderhoud?',
    a: 'Tape elke 6 tot 8 weken, micro ring elke 8 tot 12 weken en weave elke 8 tot 10 weken. Hair toppers vragen een check elke 4 tot 6 weken. Bij elke afspraak controleren we uw eigen haar, reinigen we de aanhechtingen en herplaatsen waar nodig.',
  },
  {
    q: 'Kunnen jullie ook werken met heel fijn of dun haar?',
    a: 'Absoluut, dit is juist onze specialisatie. Veel van onze klanten kwamen bij ons omdat andere salons zeiden dat extensions niet voor hen mogelijk waren. Met de juiste techniek en hoeveelheid is een natuurlijk resultaat ook bij fijn haar haalbaar.',
  },
  {
    q: 'Waar komt het haar precies vandaan?',
    a: 'Onze lokjes zijn 100% Slavisch Remy haar, ethisch ingekocht via een vaste relatie met onze leverancier. De donoren worden eerlijk betaald en het haar wordt nooit chemisch gestript. Daardoor blijft de cuticula intact en glanst het haar natuurlijk.',
  },
];

export const stats = [
  { value: '13+',    label: 'Jaar ervaring' },
  { value: '4.200+', label: 'Tevreden klanten' },
  { value: '100%',   label: 'Russisch Remy haar' },
  { value: '4,9',    label: 'Google rating · 280+ reviews' },
];
