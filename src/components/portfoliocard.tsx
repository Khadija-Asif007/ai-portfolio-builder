"use client";
import Image from "next/image";

export default function PortfolioCard({ project }: { project: any }) {
  return (
    <div className="bg-white shadow-lg rounded-2xl overflow-hidden hover:shadow-xl transition">
      <Image
        src={project.img}
        alt={project.title}
        width={400}
        height={250}
        className="w-full h-48 object-cover"
      />
      <div className="p-4">
        <h3 className="text-xl font-semibold">{project.title}</h3>
        <p className="text-gray-600">{project.desc}</p>
      </div>
    </div>
  );
}
