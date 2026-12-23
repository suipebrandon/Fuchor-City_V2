import React, { useState } from "react";

// The host's WhatsApp number, also used by the site's other WhatsApp links.
const HOST_WHATSAPP = "237653207528";

function dayAfter(date: string) {
  const next = new Date(`${date}T00:00:00Z`);
  next.setUTCDate(next.getUTCDate() + 1);
  return next.toISOString().slice(0, 10);
}

export function BookingForm() {
  const [checkIn, setCheckIn] = useState("");
  const [whatsappUrl, setWhatsappUrl] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const message = [
      "Hello, I would like to request a booking at Fuchor City Guest House.",
      `Name: ${data.get("guestName")}`,
      `Check-in: ${data.get("checkIn")}`,
      `Check-out: ${data.get("checkOut")}`,
      `Payment preference: ${data.get("payment")}`,
    ].join("\n");
    const url = `https://wa.me/${HOST_WHATSAPP}?text=${encodeURIComponent(message)}`;
    setWhatsappUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="bg-white dark:bg-dark-gray p-8 rounded-2xl shadow-xl border border-gray-200 dark:border-gray-800 h-full flex flex-col justify-center transition-colors">
      <h3 className="text-2xl font-display font-bold text-primary-black dark:text-primary-gold mb-2">
        Reserve Your Stay
      </h3>
      <p className="text-gray-500 dark:text-gray-400 mb-6">
        Experience Buea in comfort. Bookings are open.
      </p>

      <form
        className="space-y-4"
        onSubmit={handleSubmit}
        onChange={() => setWhatsappUrl("")}
      >
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Full Name
          </label>
          <input
            type="text"
            name="guestName"
            className="w-full bg-white dark:bg-rich-black border-gray-300 dark:border-gray-700 text-gray-900 dark:text-gray-100 rounded-lg p-3 border focus:ring-primary-black dark:focus:ring-primary-gold focus:border-primary-black dark:focus:border-primary-gold outline-none"
            placeholder="Mr. Nfor"
            required
          />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Check-in
            </label>
            <input
              type="date"
              name="checkIn"
              value={checkIn}
              onChange={(e) => setCheckIn(e.target.value)}
              className="w-full bg-white dark:bg-rich-black border-gray-300 dark:border-gray-700 text-gray-900 dark:text-gray-100 rounded-lg p-3 border focus:ring-primary-black dark:focus:ring-primary-gold focus:border-primary-black dark:focus:border-primary-gold outline-none"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Check-out
            </label>
            <input
              type="date"
              name="checkOut"
              min={checkIn ? dayAfter(checkIn) : undefined}
              className="w-full bg-white dark:bg-rich-black border-gray-300 dark:border-gray-700 text-gray-900 dark:text-gray-100 rounded-lg p-3 border focus:ring-primary-black dark:focus:ring-primary-gold focus:border-primary-black dark:focus:border-primary-gold outline-none"
              required
            />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Payment Preference
          </label>
          <select
            name="payment"
            className="w-full bg-white dark:bg-rich-black border-gray-300 dark:border-gray-700 text-gray-900 dark:text-gray-100 rounded-lg p-3 border focus:ring-primary-black dark:focus:ring-primary-gold focus:border-primary-black dark:focus:border-primary-gold outline-none"
          >
            <option>MTN Mobile Money</option>
            <option>Orange Money</option>
            <option>Pay on Arrival</option>
          </select>
        </div>
        <button
          type="submit"
          className="w-full bg-primary-black dark:bg-primary-gold text-white dark:text-primary-black font-bold py-4 rounded-lg hover:bg-gray-800 dark:hover:bg-yellow-400 transition-colors shadow-md mt-4"
        >
          Request Booking on WhatsApp
        </button>
        {whatsappUrl ? (
          <p
            role="status"
            className="text-sm text-center text-gray-700 dark:text-gray-300"
          >
            Your request is not sent yet. Press Send in WhatsApp to send it to
            the host.{" "}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="font-bold underline"
            >
              Open WhatsApp again
            </a>
          </p>
        ) : (
          <p className="text-sm text-center text-gray-500 dark:text-gray-400">
            This opens WhatsApp with your details filled in. The host will
            reply there to confirm.
          </p>
        )}
        <p className="text-xs text-center text-gray-400 dark:text-gray-500 mt-4">
          Base 35,000–40,000 FCFA/night. Discounts applied for extended stays.
        </p>
      </form>
    </div>
  );
}
