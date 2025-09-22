export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-white via-gray-50 to-gray-100">
      {/* Navbar */}
      <nav className="flex justify-between items-center px-8 py-4 shadow-sm bg-white sticky top-0 z-50">
        <h1 className="text-2xl font-bold text-indigo-600">Trendora</h1>
        <ul className="hidden md:flex gap-8 text-gray-700 font-medium">
          <li><a href="#" className="hover:text-indigo-600">Home</a></li>
          <li><a href="#" className="hover:text-indigo-600">Shop</a></li>
          <li><a href="#" className="hover:text-indigo-600">About</a></li>
          <li><a href="#" className="hover:text-indigo-600">Contact</a></li>
        </ul>
        <a
          href="#"
          className="px-4 py-2 rounded-xl bg-indigo-600 text-white font-medium shadow hover:bg-indigo-700 transition"
        >
          Sign In
        </a>
      </nav>

      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center px-6 py-20">
        <h2 className="text-4xl md:text-6xl font-extrabold text-gray-900 leading-tight">
          Discover Your Style with <span className="text-indigo-600">Trendora</span>
        </h2>
        <p className="mt-6 text-lg text-gray-600 max-w-2xl">
          Trendora brings you the latest fashion trends, modern outfits, and timeless designs
          that elevate your style. Shop smart, shop trendy.
        </p>
        <div className="mt-8 flex gap-4">
          <a
            href="#"
            className="px-6 py-3 rounded-xl bg-indigo-600 text-white font-medium shadow hover:bg-indigo-700 transition"
          >
            Shop Now
          </a>
          <a
            href="#"
            className="px-6 py-3 rounded-xl border border-gray-300 text-gray-700 font-medium hover:bg-gray-100 transition"
          >
            Learn More
          </a>
        </div>
      </section>

      {/* Featured Products */}
      <section className="px-8 py-16">
        <h3 className="text-3xl font-bold text-gray-900 text-center mb-12">Featured Collection</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {[
            { title: "Summer Dress", img: "https://source.unsplash.com/400x400/?fashion,dress" },
            { title: "Casual Jacket", img: "https://source.unsplash.com/400x400/?fashion,jacket" },
            { title: "Trendy Shoes", img: "https://source.unsplash.com/400x400/?fashion,shoes" },
          ].map((item, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl shadow hover:shadow-lg transition p-4"
            >
              <img
                src={item.img}
                alt={item.title}
                className="rounded-xl w-full h-64 object-cover"
              />
              <h4 className="mt-4 text-lg font-semibold text-gray-800">{item.title}</h4>
              <button className="mt-2 px-4 py-2 rounded-xl bg-indigo-600 text-white text-sm hover:bg-indigo-700 transition">
                View Details
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 text-center py-6 mt-12">
        <p>© {new Date().getFullYear()} Trendora. All rights reserved.</p>
      </footer>
    </main>
  );
}
