export default function ServicesPage() {
  return (
    <section className="py-16 px-6 md:px-20 text-center space-y-12">
      {/* Heading */}
      <h1 className="text-5xl font-bold text-blue-700">
        Our Services
      </h1>

      <p className="text-gray-600 max-w-2xl mx-auto">
        Hum apko high-quality services provide karte hain. Neeche aapko hamari services ki detail milti hai.
      </p>

      {/* Services Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 mt-10">
        
        {/* Service 1 */}
        <div className="p-6 bg-white shadow-lg rounded-2xl hover:shadow-2xl transition duration-300">
          <h2 className="text-2xl font-semibold text-blue-600 mb-3">🌐 Web Development</h2>
          <p className="text-gray-600">
            Modern aur responsive websites banate hain jo fast aur secure hoti hain.
          </p>
        </div>

        {/* Service 2 */}
        <div className="p-6 bg-white shadow-lg rounded-2xl hover:shadow-2xl transition duration-300">
          <h2 className="text-2xl font-semibold text-blue-600 mb-3">📱 Mobile Apps</h2>
          <p className="text-gray-600">
            Android aur iOS dono platforms ke liye stylish aur functional apps banate hain.
          </p>
        </div>

        {/* Service 3 */}
        <div className="p-6 bg-white shadow-lg rounded-2xl hover:shadow-2xl transition duration-300">
          <h2 className="text-2xl font-semibold text-blue-600 mb-3">🎨 UI/UX Design</h2>
          <p className="text-gray-600">
            Creative aur user-friendly designs jo users ko pasand aayen.
          </p>
        </div>
      </div>
    </section>
  );
}
