import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Calendar, Clock, User } from "lucide-react";

import { PageHeader } from "@/components/layout/PageHeader";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { foundationInfo } from "@/data/foundation";
import { newsArticles } from "@/data/news";
import { cn } from "@/lib/utils";

export const dynamicParams = false;

export function generateStaticParams() {
  return newsArticles.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = newsArticles.find((item) => item.slug === slug);

  if (!article) {
    return {
      title: "Artikel Tidak Ditemukan",
      description: `Artikel berita tidak tersedia di ${foundationInfo.name}.`,
    };
  }

  return {
    title: article.title,
    description: article.excerpt,
    authors: [{ name: article.author }],
    openGraph: {
      type: "article",
      locale: "id_ID",
      siteName: foundationInfo.name,
      url: `/berita/${article.slug}`,
      title: article.title,
      description: article.excerpt,
      authors: [article.author],
    },
  };
}

export default async function BeritaDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = newsArticles.find((item) => item.slug === slug);

  if (!article) {
    notFound();
  }

  const relatedArticles = newsArticles
    .filter((item) => item.slug !== article.slug)
    .slice(0, 2);

  return (
    <main id="main-content" className="flex-1">
      <PageHeader
        badge={article.category}
        title={article.title}
        description={article.excerpt}
        breadcrumbs={[
          { label: "Berita", href: "/berita" },
          { label: article.category },
        ]}
      >
        <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-muted-foreground sm:gap-5 sm:text-sm">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3.5 py-1.5 text-foreground">
            <User className="size-3.5 text-primary" />
            {article.author}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3.5 py-1.5 text-foreground">
            <Calendar className="size-3.5 text-primary" />
            {article.publishedAt}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3.5 py-1.5 text-foreground">
            <Clock className="size-3.5 text-primary" />
            {article.readTime}
          </span>
        </div>
      </PageHeader>

      <article className="bg-background py-12 sm:py-16">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <div className="space-y-6 text-base leading-relaxed text-foreground/90 sm:text-lg sm:leading-relaxed">
            {article.content.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          <Separator className="my-10" />

          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/berita"
              className={cn(
                buttonVariants({ variant: "outline" }),
                "h-10 rounded-full px-5 text-sm font-medium"
              )}
            >
              <ArrowLeft className="size-4" />
              <span>Kembali ke Daftar Berita</span>
            </Link>

            <Link
              href="/kontak"
              className={cn(
                buttonVariants({ variant: "default" }),
                "h-10 rounded-full px-5 text-sm font-medium"
              )}
            >
              <span>Kolaborasi Program Ini</span>
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </article>

      {relatedArticles.length > 0 ? (
        <section className="border-t border-border bg-muted/35 py-12 sm:py-16">
          <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-12">
            <div className="mb-8 flex items-center justify-between gap-4">
              <h2 className="font-heading text-xl font-bold text-foreground sm:text-2xl">
                Artikel &amp; Cerita Lainnya
              </h2>
              <Link
                href="/berita"
                className="text-sm font-semibold text-primary hover:underline"
              >
                Lihat Semua
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {relatedArticles.map((related) => (
                <Card
                  key={related.slug}
                  className="group flex flex-col justify-between rounded-2xl border-border bg-card p-6 transition-all duration-300 hover:ring-primary/45"
                >
                  <CardHeader className="gap-2.5 p-0">
                    <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground">
                      <Badge variant="secondary">{related.category}</Badge>
                      <span>{related.publishedAt}</span>
                    </div>
                    <CardTitle className="font-heading text-lg font-bold leading-snug text-foreground group-hover:text-primary">
                      <Link href={`/berita/${related.slug}`}>
                        {related.title}
                      </Link>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="mt-3 p-0">
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {related.excerpt}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </main>
  );
}
