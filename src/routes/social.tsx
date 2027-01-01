import { createFileRoute } from "@tanstack/react-router";
import { ExternalLink, Share2 } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { socialPlatformMeta, useSocialLinks } from "@/components/SocialFollow";

export const Route = createFileRoute("/social")({
  head: () => ({
    meta: [
      { title: "Social — Track Sales AI" },
      { name: "description", content: "Find and follow Track Sales AI on our official social media channels." },
      { property: "og:title", content: "Social — Track Sales AI" },
      { property: "og:description", content: "Follow Track Sales AI on our official social media channels." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: () => (
    <AppShell>
      <SocialPage />
    </AppShell>
  ),
});

function SocialPage() {
  const { links, loading } = useSocialLinks();
  const channels = links.flatMap((link) => {
    const meta = socialPlatformMeta[link.platform];
    if (!meta) return [];

    try {
      const url = new URL(link.url);
      if (url.protocol !== "https:" && url.protocol !== "http:") return [];
      const displayHandle = `${url.hostname.replace(/^www\./, "")}${url.pathname.replace(/\/+$/, "")}${url.search}${url.hash}`;
      return [{ href: url.toString(), displayHandle, meta }];
    } catch {
      return [];
    }
  });

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <header className="flex items-start gap-4">
        <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-primary/10 text-primary">
          <Share2 className="h-6 w-6" />
        </div>
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Social</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Follow Track Sales AI on our official social channels.
          </p>
        </div>
      </header>

      {loading ? (
        <div className="rounded-2xl border bg-card p-8 text-center text-sm text-muted-foreground" role="status">
          Loading social channels…
        </div>
      ) : channels.length > 0 ? (
        <div className="grid gap-3 sm:grid-cols-2">
          {channels.map(({ href, displayHandle, meta }) => {
            const Icon = meta.Icon;
            return (
              <Card key={meta.label}>
                <CardContent className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:p-5">
                  <div className="flex min-w-0 flex-1 items-center gap-3">
                    <div
                      className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl text-white shadow-sm"
                      style={{ backgroundColor: meta.brand }}
                    >
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <h2 className="font-semibold">{meta.label}</h2>
                      <p className="mt-1 break-all text-sm text-muted-foreground">{displayHandle}</p>
                    </div>
                  </div>
                  <Button asChild size="sm" variant="outline" className="shrink-0">
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Follow Track Sales AI on ${meta.label}`}
                    >
                      Follow <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      ) : (
        <Card className="border-dashed">
          <CardContent className="flex flex-col items-center gap-3 p-8 text-center">
            <div className="grid h-12 w-12 place-items-center rounded-full bg-muted text-muted-foreground">
              <Share2 className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h2 className="font-semibold">Our social channels are coming soon</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                There are no active social links to show right now. Please check back soon.
              </p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}