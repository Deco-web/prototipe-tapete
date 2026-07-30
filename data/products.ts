// Catálogo original do protótipo (Fase 1). Não é mais importado em runtime
// pelo app — só serve de fonte para `prisma/seed.ts` popular o banco.
// Os tipos aqui são propositalmente independentes de lib/catalog/types
// (que descreve o formato vindo do Prisma), já que este arquivo representa
// os dados "crus" de antes de existir banco.

export interface SeedCollection {
  slug: string;
  name: string;
  tagline: string;
  description: string;
}

export interface SeedProductVariant {
  id: string;
  size: string;
  color: string;
  priceCents: number;
  stockQty: number;
  weightKg: number;
  widthCm: number;
  heightCm: number;
}

export interface SeedProduct {
  id: string;
  slug: string;
  name: string;
  collection: string;
  designer?: string;
  shortDescription: string;
  description: string;
  image: { src: string; remote: boolean };
  variants: SeedProductVariant[];
}

export const collections: SeedCollection[] = [
  {
    slug: "basico",
    name: "Básico",
    tagline: "Conforto essencial, todos os dias",
    description:
      "Tapetes de trama simples e durável para o uso diário, com o acabamento Tapetes São Carlos.",
  },
  {
    slug: "bem-estar",
    name: "Bem-estar",
    tagline: "Fios macios, toque acolhedor",
    description:
      "Texturas felpudas pensadas para quartos e salas de estar — o primeiro passo do dia sobre algo macio.",
  },
  {
    slug: "casa",
    name: "Casa",
    tagline: "Versatilidade para todo ambiente",
    description:
      "A linha mais completa da coleção, com padrões neutros que conversam com qualquer decoração.",
  },
  {
    slug: "corporativo",
    name: "Corporativo",
    tagline: "Resistência para alto tráfego",
    description:
      "Carpetes e tapetes técnicos para escritórios e recepções, sem abrir mão do design.",
  },
  {
    slug: "design",
    name: "Design",
    tagline: "Peças autorais, edição limitada",
    description:
      "Estampas exclusivas desenvolvidas com designers convidados — cada tapete é uma peça de estar.",
  },
  {
    slug: "design-signature",
    name: "Design Signature",
    tagline: "A curadoria mais alta da casa",
    description:
      "Colaborações assinadas, materiais nobres e tiragens reduzidas para quem busca uma peça única.",
  },
  {
    slug: "eco",
    name: "Eco",
    tagline: "Fios de origem responsável",
    description:
      "Produção com fibras recicladas e processos de baixo impacto, sem abrir mão da durabilidade.",
  },
  {
    slug: "outdoor",
    name: "Outdoor",
    tagline: "Feito para áreas externas",
    description:
      "Resistentes a sol e umidade — para varandas, piscinas e jardins de inverno.",
  },
  {
    slug: "personalizada",
    name: "Personalizada",
    tagline: "Sob medida, do seu jeito",
    description:
      "Escolha cor, textura e dimensão — tapetes desenvolvidos sob encomenda para o seu projeto.",
  },
  {
    slug: "carpetes",
    name: "Carpetes",
    tagline: "Carpete de rolo, corte sob medida",
    description:
      "Carpetes vendidos por metro quadrado, ideais para ambientes corporativos e residenciais de grande metragem.",
  },
];

const SIZE_STEPS: Array<{
  size: string;
  widthCm: number;
  heightCm: number;
  weightKg: number;
  priceDeltaCents: number;
}> = [
  { size: "1,50 x 2,00m", widthCm: 150, heightCm: 200, weightKg: 4.2, priceDeltaCents: 0 },
  { size: "2,00 x 2,50m", widthCm: 200, heightCm: 250, weightKg: 6.8, priceDeltaCents: 32000 },
  { size: "2,50 x 3,00m", widthCm: 250, heightCm: 300, weightKg: 9.5, priceDeltaCents: 68000 },
];

function buildVariants(
  productId: string,
  basePriceCents: number,
  colors: string[],
  stockByIndex: number[] = [12, 6, 3],
): SeedProductVariant[] {
  const variants: SeedProductVariant[] = [];
  colors.forEach((color, colorIdx) => {
    SIZE_STEPS.forEach((step, sizeIdx) => {
      variants.push({
        id: `${productId}-${colorIdx}-${sizeIdx}`,
        size: step.size,
        color,
        priceCents: basePriceCents + step.priceDeltaCents,
        stockQty: Math.max(0, stockByIndex[sizeIdx] - colorIdx),
        weightKg: step.weightKg,
        widthCm: step.widthCm,
        heightCm: step.heightCm,
      });
    });
  });
  return variants;
}

const remote = (path: string) => ({
  src: `https://www.tapetessaocarlos.com.br/wp-content/uploads/${path}`,
  remote: true as const,
});

const local = (path: string) => ({ src: path, remote: false as const });

export const products: SeedProduct[] = [
  // --- Design / Design Signature: imagens reais das coleções atuais ---
  {
    id: "colorfull",
    slug: "colorfull",
    name: "Colorfull",
    collection: "design",
    shortDescription: "Estampa vibrante em degradê, tingimento Roselan Fiber®.",
    description:
      "A coleção Colorfull explora blocos de cor em degradê, tingidos fio a fio com a tecnologia Roselan Fiber®, que garante cor viva por muito mais tempo.",
    image: remote("2026/02/Colorfull_1516_Indigo_200x250_Ambi-scaled.png"),
    variants: buildVariants("colorfull", 189000, ["Indigo", "Terracota"]),
  },
  {
    id: "trama",
    slug: "trama",
    name: "Trama",
    collection: "design-signature",
    designer: "Pedro Franco",
    shortDescription: "Textura entrelaçada assinada pelo designer Pedro Franco.",
    description:
      "Parte da linha assinada por Pedro Franco, Trama brinca com a repetição de um entrelaçado gráfico em tons quentes.",
    image: remote("2026/02/Trama_0203_Amarelo-Mel_200x250_Ambii-scaled.png"),
    variants: buildVariants("trama", 249000, ["Amarelo Mel", "Grafite"]),
  },
  {
    id: "rede",
    slug: "rede",
    name: "Rede",
    collection: "design-signature",
    designer: "Pedro Franco",
    shortDescription: "Malha orgânica em tom terroso, edição Pedro Franco.",
    description:
      "Rede reproduz o desenho de uma malha artesanal ampliada, em uma paleta terrosa que aquece qualquer ambiente.",
    image: remote("2026/02/Rede_0405_Mostarda-Queimada_Amb-copiar.jpg"),
    variants: buildVariants("rede", 259000, ["Mostarda Queimada"]),
  },
  {
    id: "artesania",
    slug: "artesania",
    name: "Artesania",
    collection: "design",
    shortDescription: "Padrão artesanal em tom joia, alta densidade de fio.",
    description:
      "Artesania traduz o traço manual de tecelagens artesanais em um produto de alta densidade de fio e durabilidade.",
    image: remote("2026/02/Artesania_1718__Jade_200x300_Amb.png"),
    variants: buildVariants("artesania", 219000, ["Jade"]),
  },
  {
    id: "dali",
    slug: "dali",
    name: "Dali",
    collection: "design-signature",
    designer: "Pedro Franco",
    shortDescription: "Formas fluidas em azul marine, peça de assinatura.",
    description:
      "Inspirado no surrealismo, Dali propõe formas fluidas em um azul profundo — uma peça de destaque para ambientes de estar.",
    image: remote("2025/08/Dali_1516_Marine_Amb2.jpg"),
    variants: buildVariants("dali", 279000, ["Marine"]),
  },

  // --- Básico ---
  {
    id: "essencial",
    slug: "essencial",
    name: "Essencial",
    collection: "basico",
    shortDescription: "Trama lisa e resistente para o dia a dia.",
    description:
      "O ponto de partida da linha Básico: trama lisa, fácil de limpar e pensada para uso intenso no dia a dia.",
    image: local("/products/placeholder-basico-1.svg"),
    variants: buildVariants("essencial", 39900, ["Areia", "Grafite"]),
  },
  {
    id: "trilha",
    slug: "trilha",
    name: "Trilha",
    collection: "basico",
    shortDescription: "Listras discretas, acabamento antiderrapante.",
    description: "Listras discretas em tom neutro, com manta antiderrapante inclusa.",
    image: local("/products/placeholder-basico-2.svg"),
    variants: buildVariants("trilha", 44900, ["Cinza"]),
  },

  // --- Bem-estar ---
  {
    id: "nuvem",
    slug: "nuvem",
    name: "Nuvem",
    collection: "bem-estar",
    shortDescription: "Pelo alto e macio, ideal para quartos.",
    description: "Fios de pelo alto para um toque macio logo ao acordar — pensado para o quarto.",
    image: local("/products/placeholder-bemestar-1.svg"),
    variants: buildVariants("nuvem", 69900, ["Off-white", "Bege"]),
  },
  {
    id: "carinho",
    slug: "carinho",
    name: "Carinho",
    collection: "bem-estar",
    shortDescription: "Textura felpuda em tom rosé.",
    description: "Uma textura felpuda e envolvente, em uma paleta suave de tom rosé.",
    image: local("/products/placeholder-bemestar-2.svg"),
    variants: buildVariants("carinho", 74900, ["Rosé"]),
  },

  // --- Casa ---
  {
    id: "convivio",
    slug: "convivio",
    name: "Convívio",
    collection: "casa",
    shortDescription: "Neutro versátil para a sala de estar.",
    description: "Um tom neutro versátil, pensado para ser a base de qualquer sala de estar.",
    image: local("/products/placeholder-casa-1.svg"),
    variants: buildVariants("convivio", 59900, ["Marfim", "Cinza Chumbo"]),
  },
  {
    id: "varanda",
    slug: "varanda-casa",
    name: "Varanda",
    collection: "casa",
    shortDescription: "Padrão geométrico suave para qualquer cômodo.",
    description: "Geometria discreta em baixo contraste, para integrar ambientes internos.",
    image: local("/products/placeholder-casa-2.svg"),
    variants: buildVariants("varanda-casa", 64900, ["Verde Musgo"]),
  },

  // --- Corporativo ---
  {
    id: "recepcao",
    slug: "recepcao",
    name: "Recepção",
    collection: "corporativo",
    shortDescription: "Alta resistência ao tráfego intenso.",
    description: "Desenvolvido para recepções e áreas de alto tráfego, com fibra de alta resistência.",
    image: local("/products/placeholder-corporativo-1.svg"),
    variants: buildVariants("recepcao", 129900, ["Grafite", "Azul Corporativo"]),
  },
  {
    id: "sala-reuniao",
    slug: "sala-de-reuniao",
    name: "Sala de Reunião",
    collection: "corporativo",
    shortDescription: "Absorção acústica e visual discreta.",
    description: "Padrão discreto com boa absorção acústica, pensado para salas de reunião.",
    image: local("/products/placeholder-corporativo-2.svg"),
    variants: buildVariants("sala-de-reuniao", 139900, ["Cinza Escuro"]),
  },

  // --- Eco ---
  {
    id: "renova",
    slug: "renova",
    name: "Renova",
    collection: "eco",
    shortDescription: "Fibra reciclada, tingimento de baixo impacto.",
    description: "Produzido com fibra reciclada certificada e processo de tingimento de baixo impacto.",
    image: local("/products/placeholder-eco-1.svg"),
    variants: buildVariants("renova", 89900, ["Verde Oliva", "Terracota Natural"]),
  },
  {
    id: "raiz",
    slug: "raiz",
    name: "Raiz",
    collection: "eco",
    shortDescription: "Fibra natural, tons terrosos.",
    description: "Fibra de origem natural certificada, em uma paleta inspirada na terra.",
    image: local("/products/placeholder-eco-2.svg"),
    variants: buildVariants("raiz", 94900, ["Terra"]),
  },

  // --- Outdoor ---
  {
    id: "varanda-outdoor",
    slug: "varanda",
    name: "Varanda",
    collection: "outdoor",
    shortDescription: "Resistente a sol e chuva.",
    description: "Fibra sintética resistente à radiação UV e à umidade — pronto para áreas externas.",
    image: local("/products/placeholder-outdoor-1.svg"),
    variants: buildVariants("varanda-outdoor", 79900, ["Areia", "Azul Piscina"]),
  },
  {
    id: "jardim",
    slug: "jardim",
    name: "Jardim",
    collection: "outdoor",
    shortDescription: "Padrão tropical para áreas de lazer.",
    description: "Estampa inspirada em folhagens tropicais, feita para áreas de lazer.",
    image: local("/products/placeholder-outdoor-2.svg"),
    variants: buildVariants("jardim", 84900, ["Verde Tropical"]),
  },

  // --- Personalizada ---
  {
    id: "sob-medida",
    slug: "sob-medida",
    name: "Sob Medida",
    collection: "personalizada",
    shortDescription: "Escolha cor, textura e dimensão do seu projeto.",
    description:
      "Desenvolvido junto com nosso time para atender exatamente à dimensão e à paleta do seu projeto.",
    image: local("/products/placeholder-personalizada-1.svg"),
    variants: buildVariants("sob-medida", 159900, ["A definir no projeto"]),
  },

  // --- Carpetes ---
  {
    id: "carpete-classico",
    slug: "carpete-classico",
    name: "Carpete Clássico",
    collection: "carpetes",
    shortDescription: "Carpete de rolo, corte sob medida por m².",
    description:
      "Carpete vendido por metro quadrado, com corte sob medida para o seu ambiente — ideal para grandes metragens.",
    image: local("/products/placeholder-carpete-1.svg"),
    variants: buildVariants("carpete-classico", 12900, ["Grafite", "Bege"]),
  },
  {
    id: "carpete-corporativo",
    slug: "carpete-corporativo",
    name: "Carpete Corporativo",
    collection: "carpetes",
    shortDescription: "Alta resistência para escritórios, por m².",
    description: "Carpete técnico de alta resistência para escritórios, vendido por metro quadrado.",
    image: local("/products/placeholder-carpete-2.svg"),
    variants: buildVariants("carpete-corporativo", 14900, ["Cinza Corporativo"]),
  },
];

