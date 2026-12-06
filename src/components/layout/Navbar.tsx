"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Menu } from "lucide-react";

import { BrandMark } from "@/components/layout/BrandMark";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { foundationInfo } from "@/data/foundation";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = React.useState(false);

  if (pathname === "/") {
    return null;
  }

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-primary-foreground focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
      >
        Lewati ke konten utama
      </a>
      <header className="pointer-events-none sticky top-0 z-50 w-full px-3 pt-3 sm:px-6">
        <div className="pointer-events-auto mx-auto flex h-[60px] w-full max-w-[1240px] items-center justify-between gap-2 rounded-full border border-border/90 bg-background/85 pr-2.5 pl-3.5 shadow-[0_10px_40px_-18px_rgba(15,23,42,0.22)] backdrop-blur-md transition-colors sm:gap-4 sm:pl-5">
          <Link
            href="/"
            className="flex min-w-0 items-center gap-2 font-heading text-sm font-semibold tracking-tight text-foreground transition-opacity hover:opacity-85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 sm:gap-2.5 sm:text-lg"
          >
            <BrandMark className="size-6 shrink-0 text-primary sm:size-[26px]" />
            <span className="truncate">{foundationInfo.name}</span>
          </Link>

        <nav
          aria-label="Navigasi Utama"
          className="hidden items-center gap-1 rounded-full p-1 lg:flex"
        >
          {foundationInfo.navLinks.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname === item.href ||
                  pathname.startsWith(`${item.href}/`);

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "rounded-full px-3.5 py-2 text-sm font-medium transition-colors",
                  isActive
                    ? "bg-secondary text-secondary-foreground"
                    : "text-muted-foreground hover:bg-muted/80 hover:text-foreground"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/kontak"
            className={cn(
              buttonVariants({ variant: "default" }),
              "group hidden h-10 rounded-full px-5 text-sm font-medium sm:inline-flex"
            )}
          >
            <span>Kolaborasi</span>
            <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              render={
                <Button
                  variant="ghost"
                  size="icon"
                  className="size-10 rounded-full lg:hidden"
                  aria-label="Buka menu navigasi"
                />
              }
            >
              <Menu className="size-5" />
            </SheetTrigger>
            <SheetContent
              side="right"
              className="flex w-[88vw] max-w-sm flex-col bg-background p-6"
            >
              <SheetHeader className="border-b border-border p-0 pb-4 text-left">
                <div className="flex items-center gap-2.5">
                  <BrandMark className="size-6 text-primary" />
                  <SheetTitle className="font-heading text-base font-semibold">
                    {foundationInfo.name}
                  </SheetTitle>
                </div>
                <SheetDescription className="pt-1 text-xs leading-relaxed">
                  {foundationInfo.tagline}
                </SheetDescription>
              </SheetHeader>

              <nav
                aria-label="Navigasi Mobile"
                className="flex flex-1 flex-col gap-1.5 py-4"
              >
                {foundationInfo.navLinks.map((item, idx) => {
                  const isActive =
                    item.href === "/"
                      ? pathname === "/"
                      : pathname === item.href ||
                        pathname.startsWith(`${item.href}/`);

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setOpen(false)}
                      aria-current={isActive ? "page" : undefined}
                      className={cn(
                        "flex items-baseline gap-3.5 rounded-xl px-3 py-3 text-xl font-semibold tracking-tight transition-colors",
                        isActive
                          ? "bg-secondary text-secondary-foreground"
                          : "text-foreground hover:bg-muted"
                      )}
                    >
                      <span className="text-xs font-medium text-muted-foreground">
                        0{idx + 1}
                      </span>
                      <span>{item.label}</span>
                    </Link>
                  );
                })}
              </nav>

              <SheetFooter className="border-t border-border p-0 pt-4">
                <Link
                  href="/kontak"
                  onClick={() => setOpen(false)}
                  className={cn(
                    buttonVariants({ variant: "default" }),
                    "h-11 w-full rounded-full text-sm font-medium"
                  )}
                >
                  <span>Kolaborasi Bersama Kami</span>
                  <ArrowRight className="size-4" />
                </Link>
              </SheetFooter>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
    </>
  );
}
