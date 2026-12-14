import type { IJourneyItem } from "./IJourneyItem";

export interface IJourney {
  id: string;
  label: string;
  description: string;
  items: IJourneyItem[];
}
