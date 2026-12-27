export type PlanStatus = 'Ativo' | 'Inativo';

export interface Plan {
  id: string;
  name: string;
  description: string;
  monthlyPrice: number;
  frequencyPerWeek: number | null;
  modalities: string[];
  benefits: string[];
  isPopular: boolean;
  status: PlanStatus;
}
