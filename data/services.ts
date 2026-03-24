import type { Service } from '@/types';

export const services: Service[] = [
  {
    id: 'full-home',
    number: '01',
    icon: 'House',
    title: 'Complete Home Interiors',
    shortDesc: 'One design language across your entire home, from entrance to bedroom.',
    fullDesc:
      'We design and execute complete residential interiors with a single visual direction, one coordination flow and a finish level that stays consistent from room to room.',
    features: [
      'End-to-end execution',
      'Consistent material palette',
      'Room-by-room detailing',
      'Site coordination and handover',
    ],
  },
  {
    id: 'living',
    number: '02',
    icon: 'Tv2',
    title: 'Living Room & TV Units',
    shortDesc: 'Feature walls, crockery units, display systems and statement lighting.',
    fullDesc:
      'We turn the hall into the visual centre of the home through layered ceilings, entertainment walls, display cabinets and thoughtfully placed warm light.',
    features: [
      'TV wall design',
      'Display and crockery units',
      'Feature cladding',
      'Ceiling-light coordination',
    ],
  },
  {
    id: 'bedroom',
    number: '03',
    icon: 'BedDouble',
    title: 'Bedroom Design',
    shortDesc: 'Headboards, wardrobes, dressing units and restful lighting systems.',
    fullDesc:
      'Each bedroom is designed around comfort, storage and mood. We combine upholstered backdrops, wardrobes, dressing units and practical lighting in a clean premium composition.',
    features: [
      'Headboard walls',
      'Wardrobes and storage',
      'Dressing and study units',
      'Ambient lighting',
    ],
  },
  {
    id: 'kitchen',
    number: '04',
    icon: 'ChefHat',
    title: 'Modular Kitchens',
    shortDesc: 'Highly usable layouts with strong finishes and efficient storage.',
    fullDesc:
      'Our modular kitchens balance durability and elegance through efficient planning, strong counters, practical shutter systems and lighting that supports daily use.',
    features: ['L and parallel layouts', 'Storage planning', 'Countertop selection', 'Utility-first detailing'],
  },
  {
    id: 'ceiling',
    number: '05',
    icon: 'Layers3',
    title: 'False Ceiling & Lighting',
    shortDesc: 'POP work, cove lighting, recess details and statement ceiling moments.',
    fullDesc:
      'Ceilings shape the mood of the whole room. We design them as part of the architecture, not as afterthoughts, with layered light and integrated detailing.',
    features: ['POP ceiling design', 'LED cove lighting', 'Profile details', 'Electrical coordination'],
  },
  {
    id: 'foyer',
    number: '06',
    icon: 'DoorOpen',
    title: 'Entrance & Foyer Styling',
    shortDesc: 'First impressions through panelling, mirrors, lighting and shoe storage.',
    fullDesc:
      'The entrance establishes the entire tone of the home. We create welcoming foyer spaces with custom wall treatments, practical storage and warm lighting.',
    features: ['Wall panelling', 'Shoe storage', 'Decorative mirrors', 'Arrival-zone lighting'],
  },
];
