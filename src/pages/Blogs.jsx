import { useState, useEffect, useMemo } from "react";
import LoadingSpinner from "../components/LoadingSpinner";

const blogPosts = [
  {
    id: 1,
    title: "The Future of Smart Watches",
    author: "John Doe",
    date: "October 5, 2025",
    image: "https://images.unsplash.com/photo-1516574187841-cb9cc2ca948b",
    excerpt:
      "Discover how smartwatches are transforming our daily lives and what innovations await in the next generation of wearable tech.",
  },
  {
    id: 2,
    title: "Top 10 Smartphones of 2025",
    author: "Sarah Lee",
    date: "September 28, 2025",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9",
    excerpt:
      "Here’s our handpicked list of the best smartphones this year based on design, performance, and camera quality.",
  },
  {
    id: 3,
    title: "How to Choose the Perfect Gadget",
    author: "Michael Smith",
    date: "September 15, 2025",
    image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f",
    excerpt:
      "From smart devices to accessories — learn how to pick the perfect gadget that fits your lifestyle and budget.",
  },
];

export default function Blogs() {
  const [loading, setLoading] = useState(true);

  // Simulate fetching data for smoother UX
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  // useMemo to avoid re-creating the posts array unnecessarily
  const posts = useMemo(() => blogPosts, []);

  if (loading) return <LoadingSpinner />;

  return (
    <section className="max-w-6xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-10 text-center text-gray-800">
        Latest Blogs
      </h1>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {posts.map((post, index) => (
          <article
            key={post.id}
            className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col
                       hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
            style={{
              animation: `fadeInUp 0.5s ease ${index * 0.1}s forwards`,
              opacity: 0,
            }}
          >
            <img
              src={post.image}
              alt={post.title}
              loading="lazy"
              className="w-full h-52 object-cover transition-transform duration-500 hover:scale-105"
            />

            <div className="p-5 flex flex-col justify-between flex-grow">
              <div>
                <h2 className="text-lg font-semibold text-gray-800 mb-1">
                  {post.title}
                </h2>
                <p className="text-sm text-gray-500 mb-3">
                  By {post.author} — {post.date}
                </p>
                <p className="text-gray-600 text-sm mb-4 leading-relaxed line-clamp-3">
                  {post.excerpt}
                </p>
              </div>
              <button
                className="self-start mt-auto bg-blue-600 text-white px-4 py-2 rounded-lg 
                           hover:bg-blue-700 active:scale-95 transition-all duration-200"
              >
                Read More
              </button>
            </div>
          </article>
        ))}
      </div>

      <style>{`
        @keyframes fadeInUp {
          0% { opacity: 0; transform: translateY(20px); }
          100% { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  );
}
