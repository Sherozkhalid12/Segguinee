import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import WordPressContent from "@/components/WordPressContent";
import {
  decodeHtml,
  formatDate,
  getAllSlugs,
  getFeaturedImage,
  getPageBySlug,
  getPostBySlug,
  getPosts,
} from "@/lib/wordpress";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const slugs = await getAllSlugs();
  return slugs.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const page = await getPageBySlug(slug);
  const post = page ? null : await getPostBySlug(slug);
  const content = page || post;

  if (!content) return { title: "Page introuvable" };

  return {
    title: decodeHtml(content.title.rendered),
    description: decodeHtml(content.excerpt?.rendered || "").slice(0, 160),
  };
}

export default async function DynamicPage({ params }: PageProps) {
  const { slug } = await params;

  if (slug === "annonces-actualites") {
    return <NewsArchivePage />;
  }

  const page = await getPageBySlug(slug);
  if (page) {
    return (
      <article className="py-12">
        <div className="mx-auto max-w-4xl px-4 lg:px-6">
          <h1 className="font-[family-name:var(--font-montserrat)] text-3xl font-bold text-[#444] md:text-4xl">
            {decodeHtml(page.title.rendered)}
          </h1>
          <div className="mt-8">
            <WordPressContent html={page.content.rendered} />
          </div>
        </div>
      </article>
    );
  }

  const post = await getPostBySlug(slug);
  if (post) {
    const image = getFeaturedImage(post);
    return (
      <article className="py-12">
        <div className="mx-auto max-w-4xl px-4 lg:px-6">
          <time className="text-sm text-gray-500">{formatDate(post.date)}</time>
          <h1 className="mt-2 font-[family-name:var(--font-montserrat)] text-3xl font-bold text-[#444] md:text-4xl">
            {decodeHtml(post.title.rendered)}
          </h1>
          {image && (
            <div className="relative mt-6 aspect-video overflow-hidden rounded-lg">
              <Image
                src={image}
                alt={decodeHtml(post.title.rendered)}
                fill
                className="object-cover"
                priority
                sizes="(max-width: 768px) 100vw, 896px"
              />
            </div>
          )}
          <div className="mt-8">
            <WordPressContent html={post.content.rendered} />
          </div>
        </div>
      </article>
    );
  }

  notFound();
}

async function NewsArchivePage() {
  const posts = await getPosts();

  return (
    <div className="py-12">
      <div className="mx-auto max-w-7xl px-4 lg:px-6">
        <h1 className="font-[family-name:var(--font-montserrat)] text-3xl font-bold text-[#444] md:text-4xl">
          Annonces et Actualités
        </h1>
        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => {
            const image = getFeaturedImage(post);
            return (
              <article key={post.id} className="overflow-hidden rounded-lg bg-white shadow-md">
                <Link href={`/${post.slug}`} className="group block">
                  <div className="relative h-48 overflow-hidden bg-gray-200">
                    {image ? (
                      <Image
                        src={image}
                        alt={decodeHtml(post.title.rendered)}
                        fill
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                        sizes="(max-width: 768px) 100vw, 33vw"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center bg-[#0066cc] text-white">
                        SEG
                      </div>
                    )}
                  </div>
                  <div className="p-5">
                    <time className="text-xs text-gray-500">{formatDate(post.date)}</time>
                    <h2 className="mt-2 text-lg font-semibold text-[#444] group-hover:text-[#d20505]">
                      {decodeHtml(post.title.rendered)}
                    </h2>
                  </div>
                </Link>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}
