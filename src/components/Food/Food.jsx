import React from "react";
import img1 from "./../../assets/pizza.jpeg"
import img2 from "./../../assets/street.jpeg"
export default function Food() {
  const foodPosts = [
    {
      id: 1,
      title: "Best Pizza in Italy",
      description: "Tasting authentic Italian pizza in Naples.",
      date: "2025-09-05",
      image: img1
    },
    {
      id: 2,
      title: "Street Food in Thailand",
      description: "Exploring the flavors of Bangkok street markets.",
      date: "2025-08-18",
      image: img2
    },
  ];

  return (
    <main className="p-6">
      <h2 className="text-2xl font-bold mb-6">Food Posts</h2>
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {foodPosts.map((post) => (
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
