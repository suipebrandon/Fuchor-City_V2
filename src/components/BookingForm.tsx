export function BookingForm() {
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
        onSubmit={(e) => {
          e.preventDefault();
          alert("Booking requested!");
        }}
      >
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Full Name
          </label>
          <input
            type="text"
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
              className="w-full bg-white dark:bg-rich-black border-gray-300 dark:border-gray-700 text-gray-900 dark:text-gray-100 rounded-lg p-3 border focus:ring-primary-black dark:focus:ring-primary-gold focus:border-primary-black dark:focus:border-primary-gold outline-none"
              required
            />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Payment Preference
          </label>
          <select className="w-full bg-white dark:bg-rich-black border-gray-300 dark:border-gray-700 text-gray-900 dark:text-gray-100 rounded-lg p-3 border focus:ring-primary-black dark:focus:ring-primary-gold focus:border-primary-black dark:focus:border-primary-gold outline-none">
            <option>MTN Mobile Money</option>
            <option>Orange Money</option>
            <option>Pay on Arrival</option>
          </select>
        </div>
        <button
          type="submit"
          className="w-full bg-primary-black dark:bg-primary-gold text-white dark:text-primary-black font-bold py-4 rounded-lg hover:bg-gray-800 dark:hover:bg-yellow-400 transition-colors shadow-md mt-4"
        >
          Request Booking
        </button>
        <p className="text-xs text-center text-gray-400 dark:text-gray-500 mt-4">
          Base 35,000–40,000 FCFA/night. Discounts applied for extended stays.
        </p>
      </form>
    </div>
  );
}
