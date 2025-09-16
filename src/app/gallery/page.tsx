export default function GalleryPage() {
  return (
    <section className="text-center py-16 space-y-10">
      {/* Heading */}
      <h1 className="text-5xl font-extrabold text-green-700">
        My Gallery
      </h1>

      {/* Subtitle */}
      <p className="text-gray-600 max-w-2xl mx-auto">
        Yahan par meri tasveerain display hongi. Aap apne public folder me images daal kar yahan show kar sakte ho.
      </p>

      {/* Gallery Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 mt-10">
        <img src="/g.jpg" alt="Gallery Image 1" className="w-full h-90 object-cover rounded-xl shadow-lg" />
        <img src="/gg.jpg" alt="Gallery Image 2" className="w-full h-90 object-cover rounded-xl shadow-lg" />
        <img src="/g.jpg" alt="Gallery Image 3" className="w-full h-90 object-cover rounded-xl shadow-lg" />
      </div>
    </section>
  );
}
