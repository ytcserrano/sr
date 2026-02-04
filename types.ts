
export interface Product {
  id: string;
  name: string;
  subtitle: string;
  price: string;
  image: string;
  description: string;
  preorderNote: string;
}

export interface RitualStep {
  title: string;
  duration: string;
  steps: string[];
}

// Fix for components/WorkGrid.tsx: Added missing Project interface
export interface Project {
  id: string;
  title: string;
  category: string;
  imageUrl: string;
  year: string;
}

// Fix for components/Journal.tsx: Added missing Article interface
export interface Article {
  id: string;
  title: string;
  date: string;
  imageUrl: string;
}
