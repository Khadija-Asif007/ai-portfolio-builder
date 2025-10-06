"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import PortfolioCard from "@/components/portfoliocard";

export default function GeneratePage() {
  const [data, setData] = useState<any>({
    projects: [
      {
        title: "Creative Portfolio",
        desc: "Modern and elegant personal portfolio design.",
        img: "/portfolio1.jpg",
      },
      {
        title: "AI Art Showcase",
        desc: "Beautiful AI-generated artwork gallery.",
        img: "/portfolio2.jpg",
      },
      {
        title: "Tech Startup Website",
        desc: "Professional landing page for tech brands.",
        img: "/portfolio3.jpg",
      },
    ],
  });

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-center mb-6">
        Generate Your Portfolio ✨
      </h1>

      {/* Portfolio Cards */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {data.projects.map((p: any) => (
          <PortfolioCard key={p.title} project={p} />
        ))}
      </motion.div>
    </div>
  );
}
