import React from "react";
import img1 from "./../../assets/react.svg"
import img2 from "./../../assets/ai.jpeg"
export default function Tech() {
  const techPosts = [
    {
      id: 1,
      title: "React Basics",
      description: "Learn the fundamentals of React for modern web apps.",
      date: "2025-09-12",
      image: img1
    },
    {
      id: 2,
      title: "AI in 2025",
      description: "How AI is shaping the future of technology.",
      date: "2025-08-28",
      image: img2
    },
  ];

  return (
    <main className="p-6">
      <h2 className="text-2xl font-bold mb-6">Tech Posts</h2>
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {techPosts.map((post) => (
          <div
            key={post.id}
            className="bg-white rounded-lg shadow-md overflow-hidden"
          >
            <img
              src={post.image}
              alt={post.title}
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <h3 className="text-xl font-semibold">{post.title}</h3>
              <p className="text-gray-600 text-sm mb-2">{post.description}</p>
              <span className="text-gray-400 text-xs">{post.date}</span>
            </div>
          </div>
        ))}
      </section>
    </main>
  );
}
