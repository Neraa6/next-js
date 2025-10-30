import Link from "next/link";
import posts from "../data/posts.json";

export default function BlogList() {
  return (
    <section className="max-w-4xl mx-auto px-6 py-12">
      <h1 className="text-4xl font-bold text-center mb-10 title-gradient">Blog Posts</h1>
      <div className="grid sm:grid-cols-2 gap-6">
        {posts.map((post) => (
          <div key={post.slug} className="card text-left">
            <h2 className="text-2xl font-semibold mb-2 text-gray-800">{post.title}</h2>
            <p className="text-gray-600 mb-4">{post.content.substring(0, 80)}...</p>
            <Link
              href={`/blog/${post.slug}`}
              className="text-blue-600 font-medium hover:underline"
            >
              Baca Selengkapnya →
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}
