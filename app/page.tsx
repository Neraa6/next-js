import Link from "next/link";

export default function Home() {
  return (
    <section className="flex flex-col items-center justify-center text-center min-h-[80vh] max-w-3xl mx-auto px-6">
      <h1 className="text-5xl font-extrabold mb-4 title-gradient">
        Welcome to MyNextWeb
      </h1>
      <p className="text-lg text-gray-600 mb-8">
        Website ini dibuat menggunakan Next.js 14, Tailwind CSS, dan TypeScript.  
        Dibuat sebagai latihan membangun web modern dengan performa tinggi.
      </p>
      <Link
        href="/blog"
        className="px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition shadow-md"
      >
        Lihat Blog
      </Link>
    </section>
  );
}
