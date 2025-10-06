"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";

export default function HomePage() {
  return (
    <section className="text-center py-20">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h1 className="text-5xl font-bold mb-4 text-gray-800">
          Build Your Portfolio with AI 🚀
        </h1>
        <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
          Let AI design and write your portfolio content in seconds.
        </p>
        <Link
          href="/generate"
          className="px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-lg shadow-lg hover:opacity-90 transition"
        >
          Generate My Portfolio
        </Link>
      </motion.div>

      <div className="mt-12 flex justify-center">
        <Image
          src="/hero.jpg"
          alt="AI Portfolio Builder"
          width={600}
          height={400}
          className="rounded-2xl shadow-xl"
        />
      </div>
    </section>
  );
}
