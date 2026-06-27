import Link from "next/link";
import Image from "next/image";
import { decodeHtml, formatDate, getFeaturedImage, getPosts } from "@/lib/wordpress";

export default async function NewsSection() {
  const posts = await getPosts(8);

  return (
    <section className="py-16">
      <div className="mx-auto max-w-7xl px-4 lg:px-6">
        <div className="mb-10 flex items-end justify-between">
          <h2 className="font-[family-name:var(--font-montserrat)] text-3xl font-bold text-[#444]">
            Annonces et Actualités
          </h2>
          <Link
            href="/annonces-actualites"
            className="hidden text-sm font-semibold text-[#d20505] hover:underline sm:block"
          >
            Voir toutes les actualités →
          </Link>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {posts.slice(0, 8).map((post) => {
            const image = getFeaturedImage(post);
            return (
              <article key={post.id} className="group overflow-hidden rounded-lg bg-white shadow-md">
                <Link href={`/${post.slug}`}>
                  <div className="relative h-44 overflow-hidden bg-gray-200">
                    {image ? (
                      <Image
                        src={image}
                        alt={decodeHtml(post.title.rendered)}
                        fill
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                        sizes="(max-width: 768px) 100vw, 25vw"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center bg-[#0066cc] text-white">
                        SEG
                      </div>
                    )}
                  </div>
                  <div className="p-4">
                    <time className="text-xs text-gray-500">{formatDate(post.date)}</time>
                    <h3 className="mt-2 line-clamp-3 text-sm font-semibold leading-snug text-[#444] group-hover:text-[#d20505]">
                      {decodeHtml(post.title.rendered)}
                    </h3>
                  </div>
                </Link>
              </article>
            );
          })}
        </div>

        <div className="mt-8 text-center sm:hidden">
          <Link
            href="/annonces-actualites"
            className="inline-block rounded bg-[#d20505] px-6 py-3 text-sm font-semibold text-white hover:bg-[#a00404]"
          >
            Voir toutes les actualités
          </Link>
        </div>
      </div>
    </section>
  );
}
