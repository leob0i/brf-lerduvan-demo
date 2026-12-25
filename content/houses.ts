/** x och y är husets plats i områdesbilden, i procent. */
export type House = { id: string; street: "Kulfångsgatan" | "Vendelsövägen"; no: number; x: number; y: number };

export const houses: House[] = [
  { id: "k2", street: "Kulfångsgatan", no: 2, x: 31.1, y: 13.7 },
  { id: "k4", street: "Kulfångsgatan", no: 4, x: 41.6, y: 9.8 },
  { id: "k6", street: "Kulfångsgatan", no: 6, x: 51.7, y: 12.3 },
  { id: "k8", street: "Kulfångsgatan", no: 8, x: 62.6, y: 18.6 },
  { id: "k10", street: "Kulfångsgatan", no: 10, x: 73.2, y: 16.1 },
  { id: "v70", street: "Vendelsövägen", no: 70, x: 22.4, y: 20.1 },
  { id: "v72", street: "Vendelsövägen", no: 72, x: 19.2, y: 32.8 },
  { id: "v74", street: "Vendelsövägen", no: 74, x: 14.1, y: 40.7 },
  { id: "v76", street: "Vendelsövägen", no: 76, x: 79.1, y: 30.8 },
  { id: "v78", street: "Vendelsövägen", no: 78, x: 76.0, y: 44.2 },
];

export const houseName = (id: string) => {
  const h = houses.find((x) => x.id === id);
  return h ? `${h.street} ${h.no}` : "";
};
