// app/page.js
import Listings from "../components/Listings";

export default function HomePage() {
  return (
    <main className="p-6">
      <h1 className="text-2xl font-bold mb-6">EcoFinds Marketplace</h1>
      <Listings />
    </main>
  );
}
