export interface Scholarship {
  id: string;
  title: string;
  category: string;
  description: string;
  details: string[];
  image: string;
  deadline?: string;
  amount?: string;
}
