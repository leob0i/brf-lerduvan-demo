import type { L, PageKey } from "@/lib/i18n";

const l = (sv: string, en: string): L => ({ sv, en });

export type Section = { id: string; title: L; body: L[]; facts?: [L, L][] };
export type PageContent = { title: L; intro: L; image?: string; alt?: L; sections: Section[] };

/** Telefonnumren kommer från PTS serie för påhittade nummer (08-465 004 xx). */
export const contacts = {
  fault: { name: l("Felanmälan", "Fault reports"), tel: "08-465 004 10", hours: l("Vardagar 07.30–16.00 §", "Weekdays 07:30–16:00 §") },
  emergency: { name: l("Jour, akuta fel", "Out of hours, urgent faults"), tel: "08-465 004 20", hours: l("Kvällar, nätter och helger §", "Evenings, nights and weekends §") },
  finance: { name: l("Avgifter och avier", "Fees and invoices"), tel: "08-465 004 30", hours: l("Vardagar 09.00–15.00 §", "Weekdays 09:00–15:00 §") },
  board: { name: l("Styrelsen", "The board"), email: "styrelsen@brflerduvan.example", hours: l("Svar inom en vecka §", "Reply within a week §") },
};

export const nav: { page: PageKey; label: L; children?: { label: L; hash?: string; page?: PageKey }[] }[] = [
  { page: "news", label: l("Aktuellt", "News") },
  {
    page: "about",
    label: l("Om föreningen", "About us"),
    children: [
      { label: l("Husen och området", "The buildings and area"), hash: "husen" },
      { label: l("Styrelsen", "The board"), hash: "styrelsen" },
      { label: l("Ekonomi och avgift", "Finances and fee"), hash: "ekonomi" },
      { label: l("För mäklare och köpare", "For brokers and buyers"), page: "brokers" },
    ],
  },
  {
    page: "living",
    label: l("Boendeinformation", "Living here"),
    children: [
      { label: l("Avfall och återvinning", "Waste and recycling"), hash: "avfall" },
      { label: l("Renovera lägenheten", "Renovating your flat"), hash: "renovera" },
      { label: l("Vatten och värme", "Water and heating"), hash: "vatten" },
      { label: l("Felanmälan", "Report a fault"), page: "fault" },
    ],
  },
  { page: "parking", label: l("Parkering & garage", "Parking & garage") },
  { page: "contact", label: l("Kontakt & dokument", "Contact & documents") },
];

export const about: PageContent = {
  title: l("Om föreningen", "About the association"),
  intro: l(
    "BRF Lerduvan är 150 lägenheter i tio hus i Vendelsö, Haninge kommun. Vi som bor här äger föreningen tillsammans.",
    "BRF Lerduvan is 150 flats in ten buildings in Vendelsö, in the municipality of Haninge. We who live here own the association together.",
  ),
  image: "/bilder/gard.webp",
  alt: l("Illustration av gården med lekplats och gula tegelhus", "Illustration of the courtyard with a playground and yellow brick buildings"),
  sections: [
    {
      id: "husen",
      title: l("Husen och området", "The buildings and area"),
      body: [
        l(
          "Husen har fyra till sex våningar och ligger längs Kulfångsgatan och Vendelsövägen. Mellan dem finns en bilfri gård med lekplats, bänkar och träd. §",
          "The buildings have four to six floors and stand along Kulfångsgatan and Vendelsövägen. Between them is a car-free courtyard with a playground, benches and trees. §",
        ),
      ],
      facts: [
        [l("Förening bildad", "Association founded"), l("1989", "1989")],
        [l("Husen byggda", "Buildings completed"), l("1993", "1993")],
        [l("Lägenheter", "Flats"), l("150, alla bostadsrätter", "150, all tenant-owned")],
        [l("Fördelning", "Mix"), l("31 tvåor, 23 treor och 96 fyror", "31 two-room, 23 three-room and 96 four-room flats")],
        [l("Mark", "Land"), l("Ägs av föreningen", "Owned by the association")],
        [l("Organisationsnummer", "Registration number"), l("716420-4740", "716420-4740")],
      ],
    },
    {
      id: "styrelsen",
      title: l("Styrelsen", "The board"),
      body: [
        l(
          "Styrelsen väljs av medlemmarna på årsstämman och träffas en gång i månaden. Vill du ta upp en fråga? Skicka den senast en vecka före mötet. §",
          "The board is elected by the members at the annual general meeting and meets once a month. Want to raise a question? Send it at least a week before the meeting. §",
        ),
      ],
      facts: [
        [l("Ordförande", "Chair"), l("Förnamn Efternamn §", "First name Surname §")],
        [l("Sekreterare", "Secretary"), l("Förnamn Efternamn §", "First name Surname §")],
        [l("Kassör", "Treasurer"), l("Förnamn Efternamn §", "First name Surname §")],
        [l("Fastighetsansvarig", "Property lead"), l("Förnamn Efternamn §", "First name Surname §")],
        [l("Valberedning", "Nominating committee"), l("Förnamn Efternamn §", "First name Surname §")],
      ],
    },
    {
      id: "ekonomi",
      title: l("Ekonomi och avgift", "Finances and fee"),
      body: [
        l(
          "I månadsavgiften ingår värme, vatten, sophämtning och fastighetsunderhåll. Hushållsel och hemförsäkring har du själv.",
          "The monthly fee covers heating, water, waste collection and property maintenance. You arrange your own electricity and home insurance.",
        ),
        l(
          "Avgiften betalas i förskott, senast sista vardagen före varje månad. Årsredovisningen finns bland dokumenten. §",
          "The fee is paid in advance, no later than the last weekday before each month. The annual report is available among the documents. §",
        ),
      ],
    },
    {
      id: "lokalen",
      title: l("Fest- och möteslokalen", "The community room"),
      body: [
        l(
          "Boende kan hyra lokalen för kalas och möten. Den rymmer 80 personer och har allrum, hall och kök. Hyran är 1 000 kr.",
          "Residents can rent the room for parties and meetings. It holds 80 people and has a main room, hall and kitchen. The rent is SEK 1,000.",
        ),
        l("Boka genom att mejla styrelsen. Lokalen lämnas städad senast klockan 10 dagen efter. §", "Book by emailing the board. Leave the room clean by 10:00 the next day. §"),
      ],
    },
  ],
};

export type Topic = { id: string; title: L; body: L[]; words: string };
export const living: PageContent & { topics: Topic[] } = {
  title: l("Boendeinformation", "Living here"),
  intro: l(
    "Regler och praktiska svar för dig som bor i föreningen. Sök, eller bläddra från A till Ö.",
    "Rules and practical answers for everyone who lives here. Search, or browse the list.",
  ),
  image: "/bilder/fasad.webp",
  alt: l("Illustration av gul tegelfasad med balkonger", "Illustration of a yellow brick facade with balconies"),
  sections: [],
  topics: [
    { id: "andrahand", title: l("Andrahandsuthyrning", "Subletting"), words: "hyra ut airbnb rent sublet", body: [
      l("Du behöver styrelsens godkännande innan någon flyttar in. Ansök minst en månad i förväg och ange skäl, tid och vem som ska bo där. §", "You need the board's approval before anyone moves in. Apply at least a month ahead and state the reason, the period and who will live there. §"),
      l("Korttidsuthyrning till turister godkänns inte. §", "Short-term lets to tourists are not approved. §") ] },
    { id: "avfall", title: l("Avfall och återvinning", "Waste and recycling"), words: "sopor miljöhus matavfall grovsopor glas papper plast rubbish garbage bins", body: [
      l("Miljöhuset ligger mellan lekplatsen och parkeringen. Där lämnar du matavfall, restavfall, papper, plast, glas och metall. §", "The recycling house is between the playground and the car park. Leave food waste, residual waste, paper, plastic, glass and metal there. §"),
      l("Möbler, elektronik och byggavfall kör du själv till återvinningscentralen. Ställ aldrig något på golvet i miljöhuset. §", "Take furniture, electronics and building waste to the recycling centre yourself. Never leave anything on the floor of the recycling house. §") ] },
    { id: "balkong", title: l("Balkong och uteplats", "Balcony and patio"), words: "grilla inglasning blomlådor barbecue glazing", body: [
      l("Blomlådor hängs på insidan av räcket. Elgrill går bra, kol- och gasolgrill är inte tillåtet på balkongen. §", "Hang flower boxes on the inside of the railing. Electric grills are fine, charcoal and gas grills are not allowed on balconies. §"),
      l("Vill du glasa in balkongen behöver du styrelsens godkännande och bygglov. §", "To glaze in your balcony you need the board's approval and a building permit. §") ] },
    { id: "brand", title: l("Brandsäkerhet", "Fire safety"), words: "brandvarnare trapphus barnvagn utrymning smoke alarm stairwell pram", body: [
      l("Trapphuset är utrymningsväg och ska vara tomt. Barnvagnar, cyklar och skor får inte stå där. §", "The stairwell is an escape route and must be kept clear. No prams, bicycles or shoes. §"),
      l("Testa brandvarnaren en gång i månaden. Ring 112 om det brinner.", "Test your smoke alarm once a month. Call 112 if there is a fire.") ] },
    { id: "bredband", title: l("Bredband och tv", "Broadband and TV"), words: "internet fiber wifi", body: [
      l("Det finns fiber i alla lägenheter. Kontakta operatören direkt om något inte fungerar. §", "All flats have fibre. Contact the operator directly if something is not working. §") ] },
    { id: "cyklar", title: l("Cyklar och barnvagnar", "Bicycles and prams"), words: "cykelrum bike storage", body: [
      l("Cykelrummet ligger i källaren och öppnas med din vanliga nyckel. Märk cykeln med namn och lägenhetsnummer. §", "The bicycle room is in the basement and opens with your regular key. Label your bicycle with your name and flat number. §") ] },
    { id: "forsakring", title: l("Försäkring", "Insurance"), words: "hemförsäkring bostadsrättstillägg vattenskada insurance", body: [
      l("Du behöver en hemförsäkring. Kontrollera om bostadsrättstillägget redan ingår i föreningens försäkring innan du köper ett eget. §", "You need home insurance. Check whether the tenant-owner supplement is already covered by the association's policy before buying your own. §") ] },
    { id: "nycklar", title: l("Nycklar och namnskylt", "Keys and name plate"), words: "lås port kod key lock entrance", body: [
      l("Beställ extra nycklar och ny namnskylt hos förvaltaren. Ta med legitimation när du hämtar. §", "Order extra keys and a new name plate from the property manager. Bring ID when you collect them. §") ] },
    { id: "renovera", title: l("Renovera lägenheten", "Renovating your flat"), words: "badrum kök vägg våtrum renovering bathroom kitchen wall", body: [
      l("Måla, tapetsera och byt golv utan att fråga. Rör det väggar, vatten, avlopp, el eller ventilation behöver du styrelsens godkännande först. §", "Paint, wallpaper and change floors without asking. If it involves walls, water, drains, electricity or ventilation, you need the board's approval first. §"),
      l("Badrum ska göras av ett företag med våtrumsbehörighet. Skicka intyget till styrelsen när arbetet är klart. §", "Bathrooms must be done by a certified wet-room contractor. Send the certificate to the board when the work is finished. §"),
      l("Borra och bila vardagar 08.00–18.00 och lördagar 10.00–15.00. Sätt upp en lapp i trapphuset i god tid. §", "Drill and hammer on weekdays 08:00–18:00 and Saturdays 10:00–15:00. Put up a note in the stairwell well ahead. §") ] },
    { id: "tvattstuga", title: l("Tvättstuga", "Laundry room"), words: "tvätt boka tork washing machine booking", body: [
      l("Boka tid på tavlan utanför tvättstugan. Har du inte börjat inom 30 minuter får någon annan ta tiden. §", "Book a time on the board outside the laundry room. If you have not started within 30 minutes, someone else may take your slot. §"),
      l("Rensa luddfiltret och torka av maskinerna när du är klar. §", "Clear the lint filter and wipe down the machines when you are done. §") ] },
    { id: "storningar", title: l("Störningar och grannsämja", "Noise and neighbours"), words: "fest musik ljud noise party quiet", body: [
      l("Det ska vara tyst mellan 22.00 och 07.00. Planerar du fest? Berätta för grannarna några dagar innan. §", "Quiet hours are 22:00 to 07:00. Planning a party? Let your neighbours know a few days ahead. §"),
      l("Prata med grannen först om något stör. Hjälper det inte skriver du till styrelsen. §", "If something bothers you, talk to your neighbour first. If that does not help, write to the board. §") ] },
    { id: "vatten", title: l("Vatten och värme", "Water and heating"), words: "element kallt lufta droppar kran radiator cold tap", body: [
      l("Riktvärdet inomhus är 20–21 grader. Lufta elementet och ta bort sådant som står framför innan du felanmäler. §", "The target indoor temperature is 20–21 degrees. Bleed the radiator and move anything in front of it before reporting a fault. §"),
      l("En droppande kran i lägenheten lagar du själv, men läcker det från ett rör i väggen ringer du direkt. §", "A dripping tap in your flat is yours to fix, but if a pipe in the wall is leaking, call at once. §") ] },
  ],
};

export const parking: PageContent = {
  title: l("Parkering & garage", "Parking & garage"),
  intro: l("Platser att hyra, platser för gäster och vad som gäller när det ska plogas.", "Spaces to rent, spaces for guests, and what applies when snow needs clearing."),
  image: "/bilder/parkering.webp",
  alt: l("Illustration av parkeringen och garagelängan", "Illustration of the car park and the row of garages"),
  sections: [
    { id: "hyra", title: l("Hyra plats", "Rent a space"), body: [l("Platserna hyrs ut till boende i föreningen. Är det fullt ställer du dig i kö, och den som väntat längst får nästa lediga plats. §", "Spaces are rented to residents. If all are taken you join a queue, and whoever has waited longest gets the next one. §")], facts: [
      [l("Parkeringsplats", "Outdoor space"), l("300 kr i månaden §", "SEK 300 per month §")],
      [l("Plats med motorvärmare", "Space with engine heater"), l("400 kr i månaden §", "SEK 400 per month §")],
      [l("Garage", "Garage"), l("700 kr i månaden §", "SEK 700 per month §")],
      [l("Uppsägningstid", "Notice period"), l("En månad §", "One month §")],
    ] },
    { id: "gaster", title: l("Gästparkering", "Guest parking"), body: [l("Gäster får stå högst 24 timmar på platserna märkta Gäst. Boende använder inte gästplatserna. §", "Guests may park for up to 24 hours in the spaces marked Gäst. Residents do not use guest spaces. §")] },
    { id: "ladda", title: l("Ladda elbil", "Charging electric cars"), body: [l("Ladda bara på platser med laddstolpe. Motorvärmaruttagen är inte byggda för elbilar. Vill du ha laddplats, anmäl intresse till styrelsen. §", "Only charge at spaces with a charging post. The engine heater sockets are not built for electric cars. If you want a charging space, tell the board. §")] },
    { id: "sno", title: l("Snöröjning", "Snow clearing"), body: [l("Vid mer än fem centimeter snö plogas parkeringen från klockan 05. Flytta bilen enligt skyltarna. §", "When more than five centimetres of snow falls, the car park is cleared from 05:00. Move your car as the signs instruct. §")] },
  ],
};

export type Fault = { id: string; label: L; level: "now" | "call" | "self"; title: L; steps: L[]; who?: keyof typeof contacts };
export const faults: Fault[] = [
  { id: "lacka", label: l("Det läcker vatten", "Water is leaking"), level: "now", who: "emergency", title: l("Ring direkt, dygnet runt", "Call at once, day or night"), steps: [
    l("Stäng vattnet. Kranen sitter oftast i badrummet eller under diskbänken. §", "Turn off the water. The valve is usually in the bathroom or under the kitchen sink. §"),
    l("Ring jouren. Vardagar mellan 07.30 och 16.00 ringer du felanmälan. §", "Call the out-of-hours line. On weekdays between 07:30 and 16:00, call fault reports. §"),
    l("Torka upp och ta bilder till försäkringsbolaget. §", "Mop up and take photos for your insurance company. §") ] },
  { id: "varme", label: l("Elementen är kalla", "The radiators are cold"), level: "call", who: "fault", title: l("Felanmäl på vardagar", "Report it on weekdays"), steps: [
    l("Öppna termostaten helt och vänta en timme. §", "Open the thermostat fully and wait an hour. §"),
    l("Lufta elementet om det porlar. §", "Bleed the radiator if it gurgles. §"),
    l("Fortfarande kallt? Ring felanmälan och säg vilka rum det gäller. §", "Still cold? Call fault reports and say which rooms are affected. §") ] },
  { id: "hiss", label: l("Hissen står still", "The lift has stopped"), level: "now", who: "emergency", title: l("Sitter någon fast? Tryck på larmknappen", "Is someone stuck? Press the alarm button"), steps: [
    l("Larmknappen i hissen kopplar dig till hissjouren dygnet runt. §", "The alarm button in the lift connects you to the lift service around the clock. §"),
    l("Är hissen tom? Ring felanmälan nästa vardag. §", "Is the lift empty? Call fault reports the next weekday. §") ] },
  { id: "el", label: l("Strömmen har gått", "The power is out"), level: "self", who: "fault", title: l("Kontrollera säkringarna först", "Check the fuses first"), steps: [
    l("Titta om en säkring eller jordfelsbrytaren har löst ut i lägenheten. §", "See if a fuse or the residual current device in your flat has tripped. §"),
    l("Är det mörkt i hela huset gäller avbrottet elnätet. Kontakta elnätsbolaget. §", "If the whole building is dark, the fault is in the grid. Contact the grid company. §"),
    l("Är det bara trapphuset som är mörkt ringer du felanmälan. §", "If only the stairwell is dark, call fault reports. §") ] },
  { id: "las", label: l("Port, lås eller nyckel", "Door, lock or key"), level: "call", who: "fault", title: l("Ring felanmälan", "Call fault reports"), steps: [
    l("Porten är föreningens ansvar. Säg vilket hus det gäller. §", "The entrance door is the association's responsibility. Say which building it is. §"),
    l("Är du utelåst från lägenheten ringer du en låssmed och betalar själv. §", "If you are locked out of your flat, call a locksmith at your own expense. §") ] },
  { id: "vitvaror", label: l("Vitvaror eller kranar i lägenheten", "Appliances or taps in the flat"), level: "self", title: l("Det här ordnar du själv", "This one is yours to fix"), steps: [
    l("Spis, kyl, frys, diskmaskin, kranar och handfat hör till lägenheten. §", "The cooker, fridge, freezer, dishwasher, taps and basins belong to your flat. §"),
    l("Anlita en behörig elektriker eller rörmokare när det behövs. §", "Hire a qualified electrician or plumber when needed. §") ] },
];

export const documents: { group: L; items: { title: L; note: L }[] }[] = [
  { group: l("Regler", "Rules"), items: [
    { title: l("Stadgar", "Articles of association"), note: l("PDF läggs till §", "PDF to be added §") },
    { title: l("Ordningsregler", "House rules"), note: l("PDF läggs till §", "PDF to be added §") } ] },
  { group: l("Ekonomi", "Finances"), items: [
    { title: l("Årsredovisning 2025", "Annual report 2025"), note: l("PDF läggs till §", "PDF to be added §") },
    { title: l("Årsredovisning 2024", "Annual report 2024"), note: l("PDF läggs till §", "PDF to be added §") } ] },
  { group: l("Blanketter", "Forms"), items: [
    { title: l("Ansökan om andrahandsuthyrning", "Application to sublet"), note: l("PDF läggs till §", "PDF to be added §") },
    { title: l("Ansökan om renovering", "Application to renovate"), note: l("PDF läggs till §", "PDF to be added §") } ] },
];

export const contact: PageContent = {
  title: l("Kontakt & dokument", "Contact & documents"),
  intro: l("Ring om något är trasigt. Mejla styrelsen om allt annat.", "Call if something is broken. Email the board about everything else."),
  sections: [],
};

export const fault: PageContent = {
  title: l("Felanmälan", "Report a fault"),
  intro: l("Välj vad som har hänt så ser du vad du kan göra själv och vem du ska ringa.", "Choose what has happened to see what you can do yourself and who to call."),
  sections: [],
};

export const news: PageContent = {
  title: l("Aktuellt", "News"),
  intro: l("Avbrott, arbeten och meddelanden från styrelsen. Välj ditt hus för att bara se det som gäller dig.", "Interruptions, works and messages from the board. Choose your building to see only what affects you."),
  sections: [],
};

export const brokers: PageContent = {
  title: l("För mäklare och köpare", "For brokers and buyers"),
  intro: l("De vanligaste frågorna inför en försäljning i BRF Lerduvan.", "The most common questions ahead of a sale in BRF Lerduvan."),
  image: "/bilder/miljohus.webp",
  alt: l("Illustration av miljöhuset vid lekplatsen", "Illustration of the recycling house by the playground"),
  sections: [
    { id: "fakta", title: l("Fakta om föreningen", "Facts about the association"), body: [], facts: [
      [l("Typ av förening", "Type of association"), l("Äkta bostadsrättsförening", "Genuine housing association (äkta)")],
      [l("Lägenheter", "Flats"), l("150 bostadsrätter, inga hyresrätter", "150 tenant-owned, no rentals")],
      [l("Bostadsyta", "Living area"), l("14 991 m²", "14,991 m²")],
      [l("Mark", "Land"), l("Ägs av föreningen", "Owned by the association")],
      [l("Ingår i avgiften", "Included in the fee"), l("Värme, vatten, sophämtning och underhåll", "Heating, water, waste collection and maintenance")],
      [l("Överlåtelseavgift", "Transfer fee"), l("Betalas av köparen §", "Paid by the buyer §")],
      [l("Pantsättningsavgift", "Pledge fee"), l("Betalas av köparen §", "Paid by the buyer §")],
      [l("Juridisk person som köpare", "Companies as buyers"), l("Godkänns normalt inte §", "Not normally approved §")],
    ] },
    { id: "medlemskap", title: l("Medlemskap", "Membership"), body: [l("Skicka överlåtelseavtalet till förvaltaren. Styrelsen behandlar ansökan på nästa möte, normalt inom fyra veckor. §", "Send the transfer agreement to the property manager. The board considers the application at its next meeting, normally within four weeks. §")] },
    { id: "planerat", title: l("Genomfört och planerat underhåll", "Completed and planned maintenance"), body: [], facts: [
      [l("2027", "2027"), l("Modernisering av undercentralen §", "Upgrade of the heating substation §")],
      [l("2024", "2024"), l("Ny belysning på gården §", "New courtyard lighting §")],
      [l("2021", "2021"), l("Solpaneler på taken §", "Solar panels on the roofs §")],
    ] },
  ],
};

export const privacy: PageContent = {
  title: l("Personuppgifter", "Privacy"),
  intro: l("Den här webbplatsen använder inga kakor för spårning och samlar inte in personuppgifter.", "This website uses no tracking cookies and collects no personal data."),
  sections: [
    { id: "hus", title: l("Ditt valda hus", "Your chosen building"), body: [l("När du väljer hus sparas valet bara i din egen webbläsare. Det skickas inte till oss. Välj Alla hus för att ta bort det.", "When you choose a building, the choice is saved only in your own browser. It is not sent to us. Choose All buildings to remove it.")] },
    { id: "mejl", title: l("När du kontaktar oss", "When you contact us"), body: [l("Uppgifter i mejl används för att besvara ditt ärende och raderas när de inte längre behövs. Ansvarig är BRF Lerduvan, org.nr 716420-4740. §", "Details in emails are used to handle your matter and deleted when no longer needed. The controller is BRF Lerduvan, reg. no. 716420-4740. §")] },
  ],
};
