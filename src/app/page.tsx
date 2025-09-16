import Link from "next/link";
import Image from "next/image";
import React from "react";

const Home: React.FC = () => {
  return (
    <main className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <nav className="w-full bg-white shadow-sm py-4 px-8 flex justify-end gap-6 text-gray-700 text-sm">
        <Link href="/" className="hover:text-black">Home</Link>
        <Link href="/about" className="hover:text-black">About</Link>
        <Link href="/contact" className="hover:text-black">Contact</Link>
      </nav>

      {/* Hero Section */}
      <section className="relative w-full h-[70vh] flex items-center justify-center">
        {/* Background Image */}
        <Image
          src="/home.jpg"
          alt="Professional workspace"
          fill
          priority
          className="object-cover brightness-100"
        />

        {/* Overlay Text */}
        <div className="relative text-center text-pink px-6">
          <h1 className="text-5xl font-bold mb-4">Welcome to Our Website</h1>
          <p className="text-lg max-w-2xl mx-auto">
            Professional and minimal design built with Next.js, TypeScript, and TailwindCSS.
          </p>
        </div>
      </section>
    </main>
  );
};

export default Home;
