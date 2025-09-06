// lib/api.js
const API_URL = "http://localhost:4000/api";

export async function fetchListings() {
  const res = await fetch(`${API_URL}/listings`);
  return res.json();
}

export async function createListing(listing) {
  const res = await fetch(`${API_URL}/listings`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(listing),
  });
  return res.json();
}
