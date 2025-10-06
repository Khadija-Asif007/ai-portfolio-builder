"use client";
import { motion } from "framer-motion";
import Image from "next/image";

export default function AboutPage() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-6 py-16 bg-gray-50 text-center">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="max-w-2xl"
      >
        <Image
          src="/developer.jpg"
          alt="Khadija Asif"
          width={150}
          height={150}
          className="rounded-full mx-auto mb-6 shadow-lg"
        />
        <h1 className="text-4xl font-bold text-gray-800 mb-4">
          About the Creator ✨
        </h1>
        <p className="text-gray-600 leading-relaxed mb-6">
          Hi, I’m <span className="font-semibold">Khadija Asif</span> — a
          passionate web developer who loves building modern, creative, and
          AI-powered websites. My goal is to make design and development easier
          for everyone through smart automation.
        </p>
        <p className="text-gray-600 leading-relaxed">
          This project, <span className="font-semibold">AI Portfolio Builder</span>,
          helps users generate their own personal portfolios using AI prompts.
          From design to content — everything gets done in seconds!
        </p>
      </motion.div>
    </section>
  );
}
