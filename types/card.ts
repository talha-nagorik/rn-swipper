export interface Card {
  id: string;
  title: string;
  description: string;
  image?: string;
  color?: string;
}

export const sampleCards: Card[] = [
  {
    id: '1',
    title: 'Sunset Dreams',
    description: 'A beautiful sunset over the ocean, painting the sky in shades of orange and pink.',
    color: '#FFB6C1', // Light pink
  },
  {
    id: '2',
    title: 'Ocean Breeze',
    description: 'Gentle waves crashing on the shore, bringing peace and tranquility to your day.',
    color: '#B0E0E6', // Powder blue
  },
  {
    id: '3',
    title: 'Forest Path',
    description: 'A serene walk through the forest, surrounded by tall trees and dappled sunlight.',
    color: '#C7E9C0', // Light green
  },
  {
    id: '4',
    title: 'Mountain Peak',
    description: 'Reaching new heights with breathtaking views from the mountain top.',
    color: '#DDA0DD', // Plum
  },
  {
    id: '5',
    title: 'City Lights',
    description: 'The vibrant energy of the city at night, with lights twinkling like stars.',
    color: '#F0E68C', // Khaki
  },
  {
    id: '6',
    title: 'Desert Mirage',
    description: 'Endless sand dunes stretching to the horizon under a clear blue sky.',
    color: '#FFE4B5', // Moccasin
  },
  {
    id: '7',
    title: 'Tropical Paradise',
    description: 'Palm trees swaying in the breeze, with crystal clear waters and white sandy beaches.',
    color: '#AFEEEE', // Pale turquoise
  },
  {
    id: '8',
    title: 'Autumn Leaves',
    description: 'The golden hues of autumn, with leaves falling gently to the ground.',
    color: '#FFDAB9', // Peach puff
  },
];

