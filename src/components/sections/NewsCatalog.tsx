"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, Calendar, Clock, User } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { newsArticles } from "@/data/news";
import { cn } from "@/lib/utils";
import type { NewsArticle } from "@/types";

type NewsFilter = "Semua" | NewsArticle["category"];

const NEWS_FILTERS: NewsFilter[] = [
  "Semua",
  "Berita Kegiatan",
  "Cerita Dampak",
  "Publikasi",
];

export function NewsCatalog() {
  const [selectedCategory, setSelectedCategory] =
    React.useState<NewsFilter>("Semua");

  const filteredArticles = React.useMemo(() => {
    if (selectedCategory === "Semua") {
      return newsArticles;
    }
    return newsArticles.filter(
      (article) => article.category === selectedCategory
    );
  }, [selectedCategory]);

  const getCount = (category: NewsFilter) => {
    if (category === "Semua") return newsArticles.length;
    return newsArticles.filter((article) => article.category === category)
      .length;
  };

  return (
    <section className="bg-background py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-12">
        {/* Filter Bar */}
        <div className="mb-10 flex flex-col gap-4 border-b border-border pb-6 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="tablist"
            aria-label="Filter kategori berita"
            className="flex flex-wrap gap-2"
          >
            {NEWS_FILTERS.map((category) => {
              const isActive = selectedCategory === category;
              const count = getCount(category);

              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(category)}
                  className={cn(
                    "inline-flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                    isActive
                      ? "border-primary bg-primary text-primary-foreground shadow-sm"
                      : "border-border bg-card text-muted-foreground hover:border-primary/40 hover:bg-muted/70 hover:text-foreground"
                  )}
                >
                  <span>{category}</span>
                  <span
                    className={cn(
                      "rounded-full px-2 py-0.5 text-xs font-semibold",
                      isActive
                        ? "bg-primary-foreground/20 text-primary-foreground"
                        : "bg-muted text-muted-foreground"
                    )}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          <p
            aria-live="polite"
            className="text-xs font-medium text-muted-foreground sm:text-sm"
          >
            Menampilkan{" "}
            <span className="font-semibold text-foreground">
              {filteredArticles.length}
            </span>{" "}
            dari {newsArticles.length} artikel &amp; publikasi
          </p>
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {filteredArticles.map((article) => (
            <Card
              key={article.slug}
              className="group flex h-full flex-col justify-between rounded-2xl border-border bg-card p-0 transition-all duration-300 hover:ring-primary/45"
            >
              <div className="flex flex-1 flex-col gap-4 p-6 sm:p-7">
                <CardHeader className="gap-3 p-0">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <Badge variant="secondary" className="px-2.5 py-0.5">
                      {article.category}
                    </Badge>
                    <div className="flex items-center gap-3 text-xs text-muted-foreground">
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="size-3.5 text-primary" />
                        {article.publishedAt}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="size-3.5 text-primary" />
                        {article.readTime}
                      </span>
                    </div>
                  </div>

                  <CardTitle className="font-heading text-xl font-bold leading-snug text-foreground transition-colors group-hover:text-primary">
                    <Link
                      href={`/berita/${article.slug}`}
                      className="focus-visible:outline-none focus-visible:underline"
                    >
                      {article.title}
                    </Link>
                  </CardTitle>
                </CardHeader>

                <CardContent className="p-0">
                  <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {article.excerpt}
                  </p>
                </CardContent>
              </div>

              <CardFooter className="justify-between gap-4 px-6 py-4 sm:px-7">
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                  <User className="size-3.5 text-primary" />
                  {article.author}
                </span>

                <Link
                  href={`/berita/${article.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-primary/80"
                >
                  <span>Baca Selengkapnya</span>
                  <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
