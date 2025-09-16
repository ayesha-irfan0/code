import Link from "next/link";
import React from "react";

const About: React.FC = () => {
  return (
    <main className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <nav className="w-full bg-white shadow-sm py-4 px-8 flex justify-end gap-6 text-gray-700 text-sm">
        <Link href="/" className="hover:text-black">Home</Link>
        <Link href="/about" className="hover:text-black">About</Link>
        <Link href="/contact" className="hover:text-black">Contact</Link>
      </nav>

      {/* Content */}
      <section className="flex items-center justify-center px-6 py-20 max-w-3xl mx-auto text-center">
        <div>
          <h1 className="text-4xl font-bold text-gray-800 mb-6">About Us</h1>
          <p className="text-gray-600 text-lg leading-relaxed">
            We build modern, clean, and professional web solutions for businesses and startups.
            Our goal is to deliver high-quality work with simple and elegant designs.
          </p>
        </div>
      </section>
    </main>
  );
};

export default About;
