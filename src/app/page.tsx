// src/app/page.tsx

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center">
      <section className="bg-white p-10 rounded-3xl shadow-2xl text-center max-w-md">
        <h1 className="text-5xl font-extrabold text-gray-800 mb-6">
          Hello World 🌍
        </h1>
        <p className="text-gray-600 text-lg mb-4">
          Ye Next.js + Tailwind CSS ka ek aur simple example page hai.
        </p>
        <a
          href="/about"
          className="inline-block px-6 py-3 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition"
        >
          Go to About
        </a>
      </section>
    </main>
  );
}
