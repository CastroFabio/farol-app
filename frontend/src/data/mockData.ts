export const VagaStatus = {
  New: "nova",
  Applied: "aplicada",
  Saved: "salva",
  Interview: "entrevista",
  Terminated: "encerrada",
} as const;

export type Vaga = {
  id: number;
  title: string;
  company: string;
  portais: string[];
  location: string;
  tipo: string;
  score: number;
  stack: string[];
  AIreasoning: string;
  url: string;
  status: VagaStatus;
  mod?: undefined;
};

export const JOBS: Vaga[] = [
  {
    id: 1,
    title: "Desenvolvedor Backend Júnior",
    company: "Nuvem Fluxo",
    portais: ["LinkedIn", "Gupy"],
    location: "Remoto",
    tipo: "Júnior",
    score: 92,
    stack: ["Python", "FastAPI", "PostgreSQL", "Docker"],
    AIreasoning:
      "Stack idêntica à do seu perfil e aceita júnior com projetos próprios. Salário informado e processo curto.",
    url: "https://example.com/1",
    status: "nova",
  },
  {
    id: 2,
    title: "Estágio em Engenharia de Dados",
    company: "Baía Analytics",
    portais: ["Gupy"],
    location: "Niterói, RJ · Híbrido",
    tipo: "Estágio",
    score: 88,
    stack: ["SQL", "Python", "Airflow"],
    AIreasoning:
      "Vaga na sua cidade, 3 dias presenciais. Pede SQL e Python, que você já tem. Airflow é aprendizado rápido.",
    url: "https://example.com/2",
    status: "nova",
  },
  {
    id: 3,
    title: "Desenvolvedor Full Stack Júnior",
    company: "Carioca Pay",
    portais: ["LinkedIn", "Indeed", "Vagas.com"],
    location: "Rio de Janeiro, RJ · Híbrido",
    tipo: "Júnior",
    score: 81,
    stack: ["React", "Node.js", "TypeScript"],
    AIreasoning:
      "Boa aderência no front-end. Pede 1 ano de experiência com Node, o que pesa um pouco na nota.",
    url: "https://example.com/3",
    status: "nova",
  },
  {
    id: 4,
    title: "Estágio em Desenvolvimento Web",
    company: "Studio Pedra Azul",
    portais: ["Catho"],
    location: "Niterói, RJ · Presencial",
    tipo: "Estágio",
    score: 74,
    stack: ["JavaScript", "HTML/CSS", "Git"],
    AIreasoning:
      "Perto de casa e aceita iniciante. A stack é básica e pode limitar o aprendizado.",
    url: "https://example.com/4",
    status: "nova",
  },
  {
    id: 5,
    title: "Analista de Dados Júnior",
    company: "Orla Seguros",
    portais: ["Indeed", "Gupy"],
    location: "Remoto",
    tipo: "Júnior",
    score: 69,
    stack: ["Power BI", "SQL", "Excel"],
    AIreasoning:
      "SQL combina, mas o foco em BI e Power BI foge da sua trilha principal.",
    url: "https://example.com/5",
    status: "nova",
  },
  {
    id: 6,
    title: "Desenvolvedor Java Júnior",
    company: "Grupo Tamoios",
    portais: ["Vagas.com"],
    location: "Rio de Janeiro, RJ · Presencial",
    tipo: "Júnior",
    score: 52,
    stack: ["Java", "Spring", "Oracle"],
    AIreasoning:
      "Stack diferente da sua, 5 dias presenciais no Centro e salário abaixo da faixa que você definiu.",
    url: "https://example.com/6",
    status: "nova",
  },
  {
    id: 7,
    title: "Estágio em QA e Automação",
    company: "Ponte Digital",
    portais: ["LinkedIn"],
    location: "Remoto",
    tipo: "Estágio",
    score: 63,
    stack: ["Cypress", "JavaScript", "Jira"],
    AIreasoning:
      "Aceita iniciantes e é remota. A área de testes é um desvio em relação ao seu objetivo de backend.",
    url: "https://example.com/7",
    status: "salva",
  },
  {
    id: 8,
    title: "Desenvolvedor Python Júnior",
    company: "Maré Tech",
    portais: ["LinkedIn", "Gupy"],
    location: "Remoto",
    tipo: "Júnior",
    score: 90,
    stack: ["Python", "Django", "AWS"],
    AIreasoning:
      "Alta aderência a Python e Django. Já entrou na fase de triagem, aguardando retorno.",
    url: "https://example.com/8",
    status: "aplicada",
  },
  {
    id: 9,
    title: "Desenvolvedor Backend Júnior",
    company: "Rota Logística",
    portais: ["Indeed", "LinkedIn"],
    location: "Remoto",
    tipo: "Júnior",
    score: 77,
    stack: ["Python", "SQL"],
    AIreasoning: "Boa aderência em Python e SQL.",
    url: "https://example.com/9",
    status: "aplicada",
  },
  {
    id: 10,
    title: "Estágio em Desenvolvimento Python",
    company: "Farol Soluções",
    portais: ["LinkedIn", "Gupy"],
    location: "Niterói, RJ · Híbrido",
    tipo: "Estágio",
    score: 85,
    stack: ["Python", "Git"],
    AIreasoning: "Na sua cidade e com a sua stack.",
    url: "https://example.com/10",
    status: "entrevista",
  },
  {
    id: 11,
    title: "Desenvolvedor Júnior Node.js",
    company: "Cais Sistemas",
    portais: ["Gupy"],
    location: "Remoto",
    tipo: "Júnior",
    score: 66,
    stack: ["Node.js", "SQL"],
    AIreasoning: "Parcialmente aderente.",
    url: "https://example.com/11",
    status: "encerrada",
  },
];
