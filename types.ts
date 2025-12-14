import React from 'react';

export interface ServiceItem {
  id: string;
  title: string;
  points: string[];
  icon: React.ReactNode;
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  text: string;
  rating: number;
}

export interface ContactFormData {
  name: string;
  phone: string;
  area: string;
  serviceNeeded: string;
  roBrand?: string;
}