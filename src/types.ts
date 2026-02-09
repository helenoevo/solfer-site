import type { ReactNode } from 'react';

export interface Project {
  id: number;
  title: string;
  category: string;
  location: string;
  area: string;
  bedrooms: number;
  imageUrl: string;
}

export interface Stat {
  id: number;
  value: string;
  label: string;
  description: string;
}

export interface Service {
  id: number;
  title: string;
  description: string;
  icon: ReactNode;
}