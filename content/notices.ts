import type { L } from "@/lib/i18n";

export type Notice = {
  id: string;
  kind: "project" | "water" | "inspection" | "elevator" | "info";
  /** ISO-datum då det börjar gälla */
  date: string;
  when: L;
  title: L;
  summary: L;
  body: L[];
  /** Tom lista betyder alla hus */
  houses: string[];
  image?: string;
  featured?: boolean;
};

export const kinds: Record<Notice["kind"], L> = {
  project: { sv: "Aktuellt projekt", en: "Current project" },
  water: { sv: "Vatten", en: "Water" },
  inspection: { sv: "Besiktning", en: "Inspection" },
  elevator: { sv: "Hiss", en: "Lift" },
  info: { sv: "Information", en: "Information" },
};

export const notices: Notice[] = [
  {
    id: "undercentral",
    kind: "project",
    featured: true,
    date: "2027-02-08",
    when: { sv: "8 februari till 30 april 2027", en: "8 February to 30 April 2027" },
    title: { sv: "Modernisering av undercentralen (UC)", en: "Upgrading the district heating substation" },
    summary: {
      sv: "Vi byter värmeväxlare, pumpar och styrning. Du kan märka kortare avbrott i varmvattnet, och vi meddelar varje avbrott minst fem dagar i förväg. §",
      en: "We are replacing heat exchangers, pumps and controls. You may notice short hot water interruptions, and we will announce each one at least five days ahead. §",
    },
    body: [
      {
        sv: "Undercentralen är platsen där fjärrvärmen kommer in och fördelas till husens element och varmvatten. Utrustningen har nått sin tekniska livslängd och byts därför i ett sammanhang. §",
        en: "The substation is where district heating enters the property and is distributed to radiators and hot water. The equipment has reached the end of its service life, so we are replacing it all at once. §",
      },
      {
        sv: "Arbetet sker vardagar mellan 08.00 och 16.00. Entreprenören behöver inte komma in i din lägenhet, men det kan låta mer än vanligt i husen närmast. §",
        en: "Work takes place on weekdays between 08:00 and 16:00. The contractor does not need access to your flat, but the closest buildings may be noisier than usual. §",
      },
      {
        sv: "När allt är klart får vi jämnare värme och lägre energianvändning. Avgiften påverkas inte av projektet. §",
        en: "Once finished, we will have more even heating and lower energy use. The project does not affect the monthly fee. §",
      },
    ],
    houses: [],
    image: "/bilder/undercentral.webp",
  },
  {
    id: "julgranar",
    kind: "info",
    date: "2027-01-13",
    when: { sv: "Onsdag 13 januari, före 07.00", en: "Wednesday 13 January, before 07:00" },
    title: { sv: "Lämna julgranen vid miljöhuset", en: "Leave your Christmas tree by the recycling house" },
    summary: {
      sv: "Granarna hämtas på morgonen. Ta bort pynt och ställ granen till höger om miljöhuset. §",
      en: "Trees are collected in the morning. Remove decorations and leave yours to the right of the recycling house. §",
    },
    body: [
      {
        sv: "Granar som ställs ut efter hämtningen får du själv köra till återvinningscentralen. Lämna dem inte i trapphuset, det är en utrymningsväg. §",
        en: "If you miss the collection you will need to take the tree to the recycling centre yourself. Do not leave it in the stairwell, which is an escape route. §",
      },
    ],
    houses: [],
  },
  {
    id: "vatten-kulfangsgatan",
    kind: "water",
    date: "2027-01-19",
    when: { sv: "Tisdag 19 januari, 09.00–14.00", en: "Tuesday 19 January, 09:00–14:00" },
    title: { sv: "Vattnet stängs av på Kulfångsgatan 2, 4 och 6", en: "Water shut off at Kulfångsgatan 2, 4 and 6" },
    summary: {
      sv: "Vi byter en ventil i källaren. Tappa upp vatten till kaffe och toalett innan klockan nio. §",
      en: "We are replacing a valve in the basement. Fill what you need for coffee and the toilet before nine. §",
    },
    body: [
      {
        sv: "Både kallt och varmt vatten stängs av. Kontrollera att alla kranar är stängda innan du går hemifrån, så att det inte rinner när vattnet kommer tillbaka. §",
        en: "Both cold and hot water will be off. Check that every tap is closed before you leave home, so nothing runs when the water returns. §",
      },
      {
        sv: "Vattnet kan vara missfärgat en stund efteråt. Spola kallvatten tills det är klart, och vänta med tvätten till dagen efter. §",
        en: "The water may be discoloured for a while afterwards. Run the cold tap until it is clear, and save your laundry for the next day. §",
      },
    ],
    houses: ["k2", "k4", "k6"],
  },
  {
    id: "hiss-74",
    kind: "elevator",
    date: "2027-01-28",
    when: { sv: "Torsdag 28 januari, 10.00–12.00", en: "Thursday 28 January, 10:00–12:00" },
    title: { sv: "Hissen på Vendelsövägen 74 får service", en: "Lift service at Vendelsövägen 74" },
    summary: {
      sv: "Hissen står still i ungefär två timmar. Behöver du hjälp under tiden? Ring förvaltaren dagen innan. §",
      en: "The lift will be out of use for about two hours. If you need help meanwhile, call the property manager the day before. §",
    },
    body: [
      {
        sv: "Det här är den årliga servicen. Om teknikern hittar fel som tar längre tid att laga sätter vi upp en lapp i entrén och uppdaterar den här sidan. §",
        en: "This is the annual service. If the technician finds a fault that takes longer to repair, we will put up a note in the entrance and update this page. §",
      },
    ],
    houses: ["v74"],
  },
  {
    id: "ovk",
    kind: "inspection",
    date: "2027-02-02",
    when: { sv: "2–4 februari, 08.00–16.00", en: "2–4 February, 08:00–16:00" },
    title: { sv: "Ventilationskontroll (OVK) på Vendelsövägen", en: "Ventilation inspection (OVK) on Vendelsövägen" },
    summary: {
      sv: "Teknikern behöver komma in i alla lägenheter. Din tid står på lappen i brevlådan. §",
      en: "The technician needs access to every flat. Your time is on the note in your letterbox. §",
    },
    body: [
      {
        sv: "Rengör ventilerna i kök och badrum före besöket och se till att de går att nå. Besöket tar ungefär 15 minuter. §",
        en: "Clean the vents in the kitchen and bathroom before the visit and make sure they can be reached. The visit takes about 15 minutes. §",
      },
      {
        sv: "Är du inte hemma? Lämna nyckel till en granne eller använd nyckelläget i dörren. §",
        en: "Not at home? Leave a key with a neighbour or use the service position in your door lock. §",
      },
    ],
    houses: ["v70", "v72", "v74", "v76", "v78"],
  },
];

export const calendar: { date: string; title: L; place: L }[] = [
  { date: "2027-01-13", title: { sv: "Julgranarna hämtas §", en: "Christmas tree collection §" }, place: { sv: "Miljöhuset", en: "Recycling house" } },
  { date: "2027-03-02", title: { sv: "Sista dag att lämna motioner §", en: "Last day to submit motions §" }, place: { sv: "Till styrelsen", en: "To the board" } },
  { date: "2027-04-24", title: { sv: "Vårstädning och korv på gården §", en: "Spring clean-up and hot dogs §" }, place: { sv: "Lekplatsen, 10.00", en: "The playground, 10:00" } },
  { date: "2027-05-20", title: { sv: "Årsstämma §", en: "Annual general meeting §" }, place: { sv: "Föreningslokalen, 18.30", en: "The community room, 18:30" } },
];
