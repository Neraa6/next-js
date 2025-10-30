import posts from "../../data/posts.json";
import Link from "next/link";

interface Props {
  params: { slug: string };
}

export default function BlogDetail({ params }: Props) {
  const post = posts.find((p) => p.slug === params.slug);

  if (!post) {
    return (
      <div className="text-center py-20">
        <h1 className="text-2xl text-red-600 font-semibold">Post not found ❌</h1>
        <Link href="/blog" className="text-blue-600 hover:underline mt-4 block">
          ← Kembali ke Blog
        </Link>
      </div>
    );
  }

  return (
    <article className="max-w-3xl mx-auto px-6 py-12 bg-white rounded-2xl shadow">
      <h1 className="text-4xl font-bold mb-6 title-gradient">{post.title}</h1>
      <p className="text-gray-700 leading-relaxed mb-8">{post.content}</p>
      <Link
        href="/blog"
        className="text-blue-600 font-medium hover:underline"
      >
        ← Kembali ke Blog
      </Link>
    </article>
  );
}
