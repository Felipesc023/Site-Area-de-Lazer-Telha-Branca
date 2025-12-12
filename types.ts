import React from 'react';

export interface CalendarDay {
  date: string; // YYYY-MM-DD
  status: 'available' | 'pending' | 'reserved';
  isCurrentMonth: boolean;
}

export interface BookingResponse {
  month: string; // YYYY-MM
  reserved: string[]; // List of YYYY-MM-DD
}

export interface ScraperResult {
  month: string;
  reserved: string[];
}

export interface SocialLink {
  name: string;
  url: string;
  icon: React.ReactNode;
}