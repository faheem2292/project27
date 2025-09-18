export default function HomePage() {
  return (
    <main className="min-h-screen bg-orange-50">
      {/* Header */}
      <header className=" bg-orange-600 text-white py-4 text-center text-2xl font-bold">
        TastyBites
      </header>

      {/* Hero */}
      <section className="text-center py-12">
        <h1 className="text-4xl font-bold mb-4">Delicious Food, Anytime</h1>
        <p className="text-gray-700 mb-6">
          Experience authentic flavors and fresh meals made with love.
        </p>
        <img 
          src="https://images.unsplash.com/photo-1600891964599-f61ba0e24092"
          alt="Food"
          className="mx-auto w-96 rounded shadow-lg"
        />
      </section>
    </main>
  );
}
