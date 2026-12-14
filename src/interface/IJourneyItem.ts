export interface IJourneyItem {
  id: string;
  label: string;
  title: string;
  subtitle?: string;
  description: string;
  details?: string[];
  tags?: string[];
}
