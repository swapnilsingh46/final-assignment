// data.ts
// Temporary in-memory data for the application

export interface Mountain {
  id: number;
  name: string;
  height: number;
  description: string;
}

export const mountainsData: Mountain[] = [
  {
    id: 1,
    name: "Machapuchare",
    height: 6993,
    description: "Sacred Fishtail mountain visible from Pokhara"
  },
  {
    id: 2,
    name: "Langtang Lirung",
    height: 7234,
    description: "Dominant peak of the Langtang range"
  },
  {
    id: 3,
    name: "Shivapuri",
    height: 2732,
    description: "Popular hiking destination north of Kathmandu"
  }
];
