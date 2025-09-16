import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "My Stylish Project",
  description: "Next.js 15 Stylish Multi Page Website",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gradient-to-br from-gray-50 to-gray-200 text-gray-900 min-h-screen flex flex-col">
        {/* Header */}
        <header className="bg-blue-700 text-white shadow-md">
          <nav className="container mx-auto flex justify-between items-center p-4">
            <h1 className="text-2xl font-bold">My Project</h1>
            <ul className="flex gap-6 font-medium">
              <li><a href="/" className="hover:underline">Home</a></li>
              <li><a href="/about" className="hover:underline">About</a></li>
              <li><a href="/services" className="hover:underline">Services</a></li>
              <li><a href="/gallery" className="hover:underline">Gallery</a></li>
              <li><a href="/contact" className="hover:underline">Contact</a></li>
            </ul>
          </nav>
        </header>

        {/* Main Content */}
        <main className="flex-1 container mx-auto p-6">{children}</main>

        {/* Footer */}
        <footer className="bg-gray-800 text-white text-center py-4">
          <p>© 2025 My Stylish Project. All Rights Reserved.</p>
        </footer>
      </body>
    </html>
  );
}
