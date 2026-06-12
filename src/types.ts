export interface Booking {
  id: number;
  guestName: string;
  checkIn: string;
  checkOut: string;
  status: "pending" | "confirmed" | "cancelled";
  totalFCFA: number;
}
