import React, { useEffect, useState } from "react";
import { motion } from "motion/react";
import {
  Users,
  CreditCard,
  CalendarDays,
  TrendingUp,
  Search,
} from "lucide-react";
import type { Booking } from "../types";

export default function Admin() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadFailed, setLoadFailed] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState("");

  const fetchBookings = async () => {
    try {
      const res = await fetch("/api/bookings");
      if (!res.ok) throw new Error(`Bookings API returned ${res.status}`);
      setBookings(await res.json());
    } catch (error) {
      setLoadFailed(true);
      console.error("Failed to fetch bookings:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      fetchBookings();
    }
  }, [isAuthenticated]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === "admin") {
      setIsAuthenticated(true);
    } else {
      alert('Invalid password! (For MVP, use "admin")');
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center bg-off-white dark:bg-primary-black px-4 transition-colors">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-md w-full bg-white dark:bg-dark-gray p-8 rounded-2xl shadow-xl dark:border dark:border-gray-800 text-center"
        >
          <h2 className="text-3xl font-display font-bold text-primary-black dark:text-primary-gold mb-2">
            Host Portal
          </h2>
          <p className="text-gray-500 dark:text-gray-400 mb-8">
            Sign in to manage your guest house
          </p>
          <form onSubmit={handleLogin} className="space-y-4">
            <input
              type="password"
              placeholder="Enter password..."
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 bg-white dark:bg-rich-black border border-gray-300 dark:border-gray-700 text-gray-900 dark:text-gray-100 rounded-lg focus:ring-primary-black dark:focus:ring-primary-gold focus:border-primary-black outline-none"
            />
            <button
              type="submit"
              className="w-full bg-primary-black dark:bg-primary-gold text-white dark:text-primary-black font-bold py-3 rounded-lg hover:bg-gray-800 dark:hover:bg-yellow-400 transition-colors"
            >
              Access Dashboard
            </button>
          </form>
          <p className="text-xs text-gray-400 mt-6">
            (Hint: password is "admin")
          </p>
        </motion.div>
      </div>
    );
  }

  const activeBookings = bookings.filter(
    (b) => b.status !== "cancelled",
  ).length;
  const totalRevenue = bookings.reduce(
    (sum, b) => (b.status !== "cancelled" ? sum + b.totalFCFA : sum),
    0,
  );

  return (
    <div className="bg-off-white dark:bg-primary-black min-h-screen py-12 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-display font-bold text-gray-900 dark:text-gray-100">
              Dashboard
            </h1>
            <p className="text-gray-500 dark:text-gray-400">
              Welcome back, Fuchor. Here's what's happening today.
            </p>
          </div>
          <div className="mt-4 md:mt-0 flex space-x-3">
            <button className="bg-white dark:bg-dark-gray border border-gray-200 dark:border-gray-800 text-gray-700 dark:text-gray-300 px-4 py-2 rounded-lg hover:bg-gray-50 dark:hover:bg-neutral-800 font-medium transition-colors">
              Export Report
            </button>
            <button className="bg-primary-black dark:bg-primary-gold text-white dark:text-primary-black px-4 py-2 rounded-lg hover:bg-gray-800 dark:hover:bg-yellow-400 font-medium transition-colors">
              Add Manual Booking
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white dark:bg-dark-gray p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-800 flex items-center space-x-4">
            <div className="bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 p-3 rounded-lg">
              <CalendarDays size={24} />
            </div>
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">
                Total Bookings
              </p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {bookings.length}
              </p>
            </div>
          </div>
          <div className="bg-white dark:bg-dark-gray p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-800 flex items-center space-x-4">
            <div className="bg-green-50 dark:bg-green-900/30 text-green-600 dark:text-green-400 p-3 rounded-lg">
              <TrendingUp size={24} />
            </div>
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">
                Active stays
              </p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {activeBookings}
              </p>
            </div>
          </div>
          <div className="bg-white dark:bg-dark-gray p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-800 flex items-center space-x-4">
            <div className="bg-yellow-50 dark:bg-yellow-900/30 text-yellow-600 dark:text-yellow-400 p-3 rounded-lg">
              <CreditCard size={24} />
            </div>
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">
                Est. Revenue
              </p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {new Intl.NumberFormat("fr-CM", {
                  style: "currency",
                  currency: "XAF",
                  maximumSignificantDigits: 3,
                }).format(totalRevenue)}
              </p>
            </div>
          </div>
          <div className="bg-white dark:bg-dark-gray p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-800 flex items-center space-x-4">
            <div className="bg-purple-50 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 p-3 rounded-lg">
              <Users size={24} />
            </div>
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">
                Guests Hosted
              </p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {bookings.length * 1.5} (Est)
              </p>
            </div>
          </div>
        </div>

        {/* Bookings Table */}
        <div className="bg-white dark:bg-dark-gray rounded-xl shadow-sm border border-gray-200 dark:border-gray-800 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-800 flex justify-between items-center bg-gray-50 dark:bg-rich-black">
            <h3 className="font-bold text-lg text-gray-800 dark:text-gray-200">
              Recent Bookings
            </h3>
            <div className="relative">
              <Search
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                size={16}
              />
              <input
                type="text"
                placeholder="Search..."
                className="pl-9 pr-4 py-2 text-sm bg-white dark:bg-rich-black border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-gray-100 rounded-lg outline-none focus:border-primary-black dark:focus:border-primary-gold"
              />
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-white dark:bg-dark-gray border-b border-gray-200 dark:border-gray-800 text-sm">
                  <th className="px-6 py-4 font-medium text-gray-500 dark:text-gray-400 whitespace-nowrap">
                    ID
                  </th>
                  <th className="px-6 py-4 font-medium text-gray-500 dark:text-gray-400 whitespace-nowrap">
                    Guest
                  </th>
                  <th className="px-6 py-4 font-medium text-gray-500 dark:text-gray-400 whitespace-nowrap">
                    Check In
                  </th>
                  <th className="px-6 py-4 font-medium text-gray-500 dark:text-gray-400 whitespace-nowrap">
                    Check Out
                  </th>
                  <th className="px-6 py-4 font-medium text-gray-500 dark:text-gray-400 whitespace-nowrap">
                    Total
                  </th>
                  <th className="px-6 py-4 font-medium text-gray-500 dark:text-gray-400 whitespace-nowrap">
                    Status
                  </th>
                  <th className="px-6 py-4 font-medium text-gray-500 dark:text-gray-400 whitespace-nowrap text-right">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                {loading ? (
                  <tr>
                    <td
                      colSpan={7}
                      className="px-6 py-8 text-center text-gray-500 dark:text-gray-400"
                    >
                      Loading bookings...
                    </td>
                  </tr>
                ) : loadFailed ? (
                  <tr>
                    <td
                      colSpan={7}
                      className="px-6 py-8 text-center text-gray-500 dark:text-gray-400"
                    >
                      Online bookings aren't connected yet. Booking requests
                      arrive on the host's WhatsApp.
                    </td>
                  </tr>
                ) : bookings.length === 0 ? (
                  <tr>
                    <td
                      colSpan={7}
                      className="px-6 py-8 text-center text-gray-500 dark:text-gray-400"
                    >
                      No bookings found.
                    </td>
                  </tr>
                ) : (
                  bookings.map((booking) => (
                    <tr
                      key={booking.id}
                      className="hover:bg-gray-50 dark:hover:bg-neutral-800/50 transition-colors"
                    >
                      <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-400">
                        #{booking.id}
                      </td>
                      <td className="px-6 py-4 font-medium text-gray-900 dark:text-gray-100">
                        {booking.guestName}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-400">
                        {booking.checkIn}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-400">
                        {booking.checkOut}
                      </td>
                      <td className="px-6 py-4 text-sm font-medium text-gray-900 dark:text-gray-100">
                        {booking.totalFCFA} FCFA
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-medium 
                          ${
                            booking.status === "confirmed"
                              ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
                              : booking.status === "pending"
                                ? "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400"
                                : "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400"
                          }`}
                        >
                          {booking.status.charAt(0).toUpperCase() +
                            booking.status.slice(1)}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right text-sm font-medium">
                        <a
                          href="#"
                          className="text-primary-black dark:text-primary-gold hover:text-gray-800 dark:hover:text-yellow-300"
                        >
                          Edit
                        </a>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
