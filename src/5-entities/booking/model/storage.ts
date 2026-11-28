"use client";

import { useStoredValue } from "@/src/6-shared/hooks";

import type { Booking } from "./types";

const EMPTY: Booking[] = [];

/** Demo: zakazani termini u browseru. TODO(BE): GET/POST /me/bookings */
export function useBookings() {
  const [bookings, setBookings] = useStoredValue<Booking[]>("bookings", EMPTY);
  const add = (booking: Booking) => setBookings([...bookings, booking].sort((a, b) => a.start.localeCompare(b.start)));
  const remove = (id: string) => setBookings(bookings.filter((booking) => booking.id !== id));
  return { bookings, add, remove };
}
