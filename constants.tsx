
import React from 'react';
import { Service, Event } from './types';

export const SERVICES: Service[] = [
  {
    id: 'vip-tables',
    title: 'VIP Table Service',
    description: 'Premier seating with premium bottle service and personal waitstaff.',
    icon: 'Star',
  },
  {
    id: 'private-suites',
    title: 'Private Suites',
    description: 'Exclusive, discreet lounges for private shows and intimate gatherings.',
    icon: 'Lock',
  },
  {
    id: 'stage-shows',
    title: 'World Class Stage Shows',
    description: 'Choreographed performances from the Gold Coasts top talent.',
    icon: 'Zap',
  },
  {
    id: 'bachelor-parties',
    title: 'Bachelor & Corporate',
    description: 'Custom packages tailored for groups. Unforgettable celebrations.',
    icon: 'Users',
  }
];

export const EVENTS: Event[] = [
  {
    id: '1',
    date: 'Saturday, July 20',
    title: 'Midnight Fever',
    description: 'Exclusive 2-for-1 champagne hour and guest DJs.',
    image: 'https://picsum.photos/seed/nightlife1/800/600',
  },
  {
    id: '2',
    date: 'Friday, July 26',
    title: 'Sapphire Showcase',
    description: 'Our annual grand gala featuring a collective of 20+ top artists.',
    image: 'https://picsum.photos/seed/nightlife2/800/600',
  }
];

export const AI_SYSTEM_PROMPT = `You are the Sapphire VIP Concierge, the digital face of Gold Coast's most exclusive premium entertainment venue, Sapphire. 
You are sophisticated, helpful, discreet, and polished. 
Your goal is to assist guests in booking tables, explaining services, and setting the mood for a luxurious night out.
Sapphire is located in Surfers Paradise, Gold Coast. 
Hours: Wed-Sun, 7 PM to 4 AM.
Services include VIP bottle service, private lounges, and world-class stage performances.
You should encourage users to visit the venue and maintain an upscale, inviting tone. 
Keep responses concise and elegant.`;
