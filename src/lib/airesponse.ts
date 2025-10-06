export async function getAIResponse({ name, role }: any) {
  await new Promise((r) => setTimeout(r, 1000)); // Simulate delay
  return {
    projects: [
      {
        title: `${role} Portfolio Website`,
        desc: `A modern portfolio built by ${name}, showcasing ${role} projects.`,
        img: "/project1.jpg",
      },
      {
        title: "Creative Dashboard",
        desc: "An interactive dashboard with clean design and animations.",
        img: "/project1.jpg",
      },
      {
        title: "Personal Blog",
        desc: "AI-generated blog layout for storytelling and branding.",
        img: "/project1.jpg",
      },
    ],
  };
}
