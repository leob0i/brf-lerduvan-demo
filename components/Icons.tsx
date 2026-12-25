const paths = {
  wrench: "M14.5 6.5a4 4 0 0 1 5-3.8l-2.6 2.6.4 1.9 1.9.4 2.6-2.6a4 4 0 0 1-5.3 4.8L8 18.300a2.100 2.100 0 0 1-3-3l8.500-8.500Z",
  car: "M4 16v2.500M20 16v2.500M3 16h18v-4l-2-1-1.800-4.200A1.500 1.500 0 0 0 15.800 6H8.200a1.500 1.500 0 0 0-1.400.8L5 11l-2 1v4ZM5 11h14M6.500 13.500h1M16.500 13.500h1",
  drop: "M12 3s6.500 7 6.500 11.500a6.500 6.500 0 0 1-13 0C5.500 10 12 3 12 3Z",
  doc: "M6 3h8l4 4v14H6V3ZM14 3v4h4M9 12h6M9 16h6",
  chevron: "m9 5 7 7-7 7",
  down: "m6 9 6 6 6-6",
  search: "M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14ZM16 16l5 5",
  plus: "M12 5v14M5 12h14",
  lamp: "M12 3v2M7 10a5 5 0 0 1 10 0c0 3-2 3.500-2 6H9c0-2.500-2-3-2-6ZM9.500 20h5",
  phone: "M5 4h4l1.500 5L8 10.500a12 12 0 0 0 5.500 5.500L15 13.500l5 1.500v4a1.500 1.500 0 0 1-1.500 1.500C10.500 20.500 3.500 13.500 3.500 5.500A1.500 1.500 0 0 1 5 4Z",
};
export type IconName = keyof typeof paths;
export const Icon = ({ name, className = "size-6" }: { name: IconName; className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={paths[name]} />
  </svg>
);
