/**
 * All läsning av innehåll går genom den här filen.
 * När adminpanelen (Payload) kopplas på byts bara funktionerna här,
 * sidorna och komponenterna behöver inte ändras.
 */
import { notices, type Notice } from "@/content/notices";

export const getNotices = async (): Promise<Notice[]> =>
  [...notices].sort((a, b) => a.date.localeCompare(b.date));

export const getNotice = async (id: string) => notices.find((n) => n.id === id);
