export default function HomePage() {
  return (
    <section className="text-center py-16 space-y-8">
      <h1 className="text-5xl font-extrabold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
        Welcome to My Stylish Project
      </h1>
      <p className="text-lg text-gray-600 max-w-2xl mx-auto">
        Ye mera Home Page hai. Yahan se aap About, Services, Gallery aur Contact pages dekh sakte ho.
      </p>
      <img
        src="/g.jpg"
        alt="My Picture"
        className="w-50 h-auto mx-auto rounded-2xl shadow-xl border-4 border-gray-200"
      />
    </section>
  );
}
