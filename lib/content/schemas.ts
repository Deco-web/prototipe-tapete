import { z } from "zod";

export const HomeContentSchema = z.object({
  heroImageUrl: z.string().min(1),
  heroEyebrow: z.string().min(1),
  heroTitle: z.string().min(1),
  heroSubtitle: z.string().min(1),
  aboutImageUrl: z.string().min(1),
  aboutEyebrow: z.string().min(1),
  aboutTitle: z.string().min(1),
  aboutParagraph1: z.string().min(1),
  aboutParagraph2: z.string().min(1),
});
export type HomeContent = z.infer<typeof HomeContentSchema>;

export const EmpresaContentSchema = z.object({
  heroImageUrl: z.string().min(1),
  heroEyebrow: z.string().min(1),
  headline: z.string().min(1),
  paragraph1: z.string().min(1),
  paragraph2: z.string().min(1),
  paragraph3: z.string().min(1),
});
export type EmpresaContent = z.infer<typeof EmpresaContentSchema>;

export const ContatoContentSchema = z.object({
  eyebrow: z.string().min(1),
  intro: z.string().min(1),
  endereco: z.string().min(1),
  email: z.string().min(1),
  telefone: z.string().min(1),
  telefoneHref: z.string().min(1),
});
export type ContatoContent = z.infer<typeof ContatoContentSchema>;

export const PAGE_SCHEMAS = {
  home: HomeContentSchema,
  empresa: EmpresaContentSchema,
  contato: ContatoContentSchema,
} as const;

export type PageKey = keyof typeof PAGE_SCHEMAS;

export const PAGE_LABELS: Record<PageKey, string> = {
  home: "Home",
  empresa: "Empresa",
  contato: "Contato",
};

export const PAGE_PATHS: Record<PageKey, string> = {
  home: "/",
  empresa: "/empresa",
  contato: "/contato",
};

// Conteúdo hoje hardcoded nas páginas — vira o valor padrão exibido no
// formulário do admin (e o fallback público) enquanto ninguém edita nada.
export const PAGE_DEFAULTS: {
  home: HomeContent;
  empresa: EmpresaContent;
  contato: ContatoContent;
} = {
  home: {
    heroImageUrl:
      "https://www.tapetessaocarlos.com.br/wp-content/uploads/2025/08/Dali_1516_Marine_Amb2.jpg",
    heroEyebrow: "Desde 1951 · 74 anos de tecelagem",
    heroTitle: "Tapetes e carpetes para viver, não só para decorar.",
    heroSubtitle:
      "Compre online direto da tecelagem mais antiga e grandiosa do Brasil, com o mesmo padrão que equipa lojas e projetos pelo país.",
    aboutImageUrl:
      "https://www.tapetessaocarlos.com.br/wp-content/uploads/2026/02/Rede_0405_Mostarda-Queimada_Amb-copiar.jpg",
    aboutEyebrow: "Pioneirismo desde sempre",
    aboutTitle: "Sobre a empresa",
    aboutParagraph1:
      "Há 74 anos, tecemos mais que fios. Tecemos histórias, vidas e sonhos. Somos tradição, mas sempre pulsamos com a vitalidade de quem carrega a alma jovem.",
    aboutParagraph2:
      "Três gerações entrelaçadas em um único propósito: entregar o melhor que o mundo dos teares pode oferecer. Não apenas pioneiros, mas visionários.",
  },
  empresa: {
    heroImageUrl:
      "https://www.tapetessaocarlos.com.br/wp-content/uploads/2026/02/Artesania_1718__Jade_200x300_Amb.png",
    heroEyebrow: "Pioneirismo desde sempre",
    headline: "Há 74 anos, tecemos mais que fios. Tecemos histórias, vidas e sonhos.",
    paragraph1:
      "Somos tradição, mas sempre pulsamos com a vitalidade de quem carrega a alma jovem.",
    paragraph2:
      "Três gerações entrelaçadas em um único propósito: entregar o melhor que o mundo dos teares pode oferecer. Nossa trajetória é marcada por capítulos gloriosos, representados pelos logos que traduziram cada grande momento. Mas, em todos eles, um ponto em comum: a busca incansável pela excelência. Foi essa dedicação que nos fez a tecelagem mais antiga e grandiosa do Brasil. Não apenas pioneiros, mas visionários.",
    paragraph3:
      "2025. Um novo capítulo. Um novo logo. Uma nova São Carlos. E o verde que nos veste é mais que uma cor: é um manifesto.",
  },
  contato: {
    eyebrow: "Fale conosco",
    intro: "Dúvidas sobre um pedido, uma coleção ou um projeto personalizado? Fale com a nossa equipe.",
    endereco: "Rua Miguel Giometti, 340 — São Carlos/SP",
    email: "sac@tapetessaocarlos.com.br",
    telefone: "(16) 3362-4000",
    telefoneHref: "tel:+551633624000",
  },
};

export interface ContentField {
  name: string;
  label: string;
  type: "text" | "textarea" | "image";
}

export const PAGE_FIELDS: Record<PageKey, ContentField[]> = {
  home: [
    { name: "heroImageUrl", label: "Imagem do topo", type: "image" },
    { name: "heroEyebrow", label: "Selo (acima do título)", type: "text" },
    { name: "heroTitle", label: "Título principal", type: "textarea" },
    { name: "heroSubtitle", label: "Subtítulo", type: "textarea" },
    { name: "aboutImageUrl", label: "Imagem da seção \"Sobre a empresa\"", type: "image" },
    { name: "aboutEyebrow", label: "Selo da seção \"Sobre a empresa\"", type: "text" },
    { name: "aboutTitle", label: "Título da seção \"Sobre a empresa\"", type: "text" },
    { name: "aboutParagraph1", label: "Parágrafo 1", type: "textarea" },
    { name: "aboutParagraph2", label: "Parágrafo 2", type: "textarea" },
  ],
  empresa: [
    { name: "heroImageUrl", label: "Imagem do topo", type: "image" },
    { name: "heroEyebrow", label: "Selo (acima do título)", type: "text" },
    { name: "headline", label: "Frase de destaque", type: "textarea" },
    { name: "paragraph1", label: "Parágrafo 1", type: "textarea" },
    { name: "paragraph2", label: "Parágrafo 2", type: "textarea" },
    { name: "paragraph3", label: "Parágrafo 3", type: "textarea" },
  ],
  contato: [
    { name: "eyebrow", label: "Selo (acima do título)", type: "text" },
    { name: "intro", label: "Texto introdutório", type: "textarea" },
    { name: "endereco", label: "Endereço", type: "text" },
    { name: "email", label: "E-mail", type: "text" },
    { name: "telefone", label: "Telefone (texto exibido)", type: "text" },
    { name: "telefoneHref", label: "Link do telefone (ex: tel:+551633624000)", type: "text" },
  ],
};
