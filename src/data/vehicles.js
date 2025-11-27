import tacomaImage from '../assets/toyota-tacoma-2011.jpg';
import runnerImage from '../assets/toyota-4runner-2004.jpg';
import crvImage from '../assets/honda-crv-2005.jpg';

export const vehicles = [
  {
    id: 1,
    make: 'Toyota',
    model: 'Tacoma',
    year: 2011,
    price: '$18,500',
    imageUrl: tacomaImage,
    specs: ['159 HP', '4 Cilindros', 'Automático'],
    tags: ['toyota', 'tacoma', '2011', 'pickup', '4x2'],
  },
  {
    id: 2,
    make: 'Toyota',
    model: '4Runner',
    year: 2004,
    price: '$12,000',
    imageUrl: runnerImage,
    specs: ['245 HP', 'V6', '4x4'],
    tags: ['toyota', '4runner', '2004', 'suv', '4x4'],
  },
  {
    id: 3,
    make: 'Honda',
    model: 'CR-V',
    year: 2005,
    price: '$8,500',
    imageUrl: crvImage,
    specs: ['160 HP', 'Real-Time 4WD', 'Automático'],
    tags: ['honda', 'cr-v', 'crv', '2005', 'suv', '4wd'],
  },
];