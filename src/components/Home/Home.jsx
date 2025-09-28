// Home.jsx
import React, { useState } from "react";
import foodImg1 from "./../../assets/pizza.jpeg";
import foodImg2 from "./../../assets/street.jpeg";
import travelImg1 from "./../../assets/cairo.jpeg";
import travelImg2 from "./../../assets/paris.jpeg";
import techImg1 from "./../../assets/react.svg";
import techImg2 from "./../../assets/ai.jpeg";

export default function Home() {
  const [search, setSearch] = useState("");

  const allPosts = [
    // Food
    {
      id: 1,
      title: "Best Pizza in Italy",
      description: "Tasting authentic Italian pizza in Naples.",
      date: "2025-09-05",
      image: foodImg1,
      category: "Food",
    },
    {
      id: 2,
      title: "Street Food in Thailand",
      description: "Exploring the flavors of Bangkok street markets.",
      date: "2025-08-18",
      image: foodImg2,
      category: "Food",
    },
    // Travel
    {
      id: 3,
      title: "Trip to Cairo",
      description: "Exploring the pyramids and Egyptian culture.",
      date: "2025-09-10",
      image: travelImg1,
      category: "Travel",
    },
    {
      id: 4,
      title: "Discovering Paris",
      description: "Walking through the city of love.",
      date: "2025-08-22",
      image: travelImg2,
      category: "Travel",
    },
    // Tech
    {
      id: 5,
      title: "React Basics",
      description: "Learn the fundamentals of React for modern web apps.",
      date: "2025-09-12",
      image: techImg1,
      category: "Tech",
    },
    {
      id: 6,
      title: "AI in 2025",
      description: "How AI is shaping the future of technology.",
      date: "2025-08-28",
      image: techImg2,
      category: "Tech",
    },
  ];

  // فلترة بالبحث
  const filteredPosts = allPosts.filter(
    (post) =>
      post.title.toLowerCase().includes(search.toLowerCase()) ||
      post.description.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main className="p-6">
      <h2 className="text-3xl font-bold mb-6">All Posts</h2>

      {/* Search Box */}
      <div className="mb-6">
        <input
          type="text"
          placeholder="🔍 Search posts..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full p-3 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
      </div>

      {/* Conditional Rendering */}
      {filteredPosts.length > 0 ? (
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPosts.map((post) => (
            <div
              key={post.id}
              className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition"
            >
              <img
                src={post.image}
                alt={post.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-4">
                <h3 className="text-xl font-semibold">{post.title}</h3>
                <p className="text-gray-600 text-sm mb-2">{post.description}</p>
                <div className="flex justify-between items-center">
                  <span className="text-gray-400 text-xs">{post.date}</span>
                  <span className="text-blue-500 text-xs font-medium">
                    {post.category}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </section>
      ) : (
        <p className="text-center text-gray-500 text-lg">😢 No posts found</p>
      )}
    </main>
  );
}
