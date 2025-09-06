// components/Listings.js
"use client"; // required in Next.js app router for hooks

import { useEffect, useState } from "react";
import { fetchListings } from "../lib/api";

export default function Listings() {
  const [listings, setListings] = useState([]);

  useEffect(() => {
    fetchListings().then(setListings);
  }, []);

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Available Listings</h2>
      <ul className="space-y-2">
        {listings.map((item) => (
          <li
            key={item.id}
            className="p-3 border rounded shadow-sm bg-gray-100"
          >
            <h3 className="font-semibold">{item.title}</h3>
            <p>{item.description}</p>
            <p className="text-green-600">₹{item.price ?? "Free"}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
