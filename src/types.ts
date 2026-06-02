export interface Property {
  id: string;
  title: string;
  description: string;
  category: 'condominio' | 'apartamento' | 'casa' | 'terreno';
  value: string;
  address: string;
  specA: string; // e.g. "4 Suítes" or "Plano"
  specB: string; // e.g. "5 Banhos" or "Golf Club"
  specC: string; // e.g. "420m²" or "600m²"
  imageUrl: string;
  tag?: string; // e.g., "Destaque", "Vista Mar", "Oportunidade", "Exclusividade"
  createdAt: string;
}

export interface Lead {
  id: string;
  name: string;
  email: string;
  phone: string;
  interest: string;
  message?: string;
  status: 'Novo' | 'Em Atendimento' | 'Finalizado';
  createdAt: string;
}
