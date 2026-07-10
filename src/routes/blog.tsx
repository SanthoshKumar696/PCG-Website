import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, CalendarDays } from "lucide-react";
import { PageBanner } from "@/components/site/PageBanner";
import { SectionHeading } from "@/components/site/SectionHeading";
import { InquiryForm } from "@/components/site/InquiryForm";

export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      { title: "Blog — PCG Lubrication" },
      {
        name: "description",
        content: "Insights and practical guidance on lubrication, industrial maintenance and equipment reliability.",
      },
    ],
  }),
  component: BlogPage,
});

const posts = [
  {
    title: "How to build a stronger lubrication maintenance routine",
    date: "June 2026",
    excerpt: "A practical guide to improving lubrication planning, storage and regular maintenance checks for industrial teams.",
  },
  {
    title: "Recognizing early signs of lubrication-related performance issues",
    date: "May 2026",
    excerpt: "Learn how common equipment symptoms can point to lubrication gaps and where a technical review can help.",
  },
  {
    title: "Choosing the right lubricant for high-demand field equipment",
    date: "April 2026",
    excerpt: "A closer look at how operating conditions influence lubricant selection and maintenance outcomes.",
  },
];

function BlogPage() {
  return (
    <>
      <PageBanner
        crumbs={[{ label: "Home", to: "/" }, { label: "Blog" }]}
        eyebrow="Insights"
        title="Practical guidance for"
        highlight="lubrication teams"
        description="Explore articles focused on maintenance planning, equipment reliability and smarter lubrication decisions."
      />

      <section className="py-24 bg-background">
        <div className="mx-auto max-w-full px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Latest articles"
            title="Knowledge for"
            highlight="better operations"
            description="Our technical notes are designed to support maintenance teams, plant operators and procurement specialists."
          />
          <div className="mt-14 grid lg:grid-cols-3 gap-6">
            {posts.map((post) => (
              <article key={post.title} className="rounded-3xl border border-border bg-card p-8 shadow-card">
                <div className="flex items-center gap-2 text-sm text-orange">
                  <CalendarDays className="h-4 w-4" />
                  <span>{post.date}</span>
                </div>
                <h3 className="mt-5 font-display text-2xl font-bold text-navy">{post.title}</h3>
                <p className="mt-3 text-sm text-muted-foreground leading-7">{post.excerpt}</p>
                <a href="/contact" className="mt-6 inline-flex items-center gap-2 font-semibold text-navy hover:text-orange">
                  Request the full guide <ArrowRight className="h-4 w-4" />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-muted/40">
        <div className="mx-auto max-w-full px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12">
          <div className="space-y-4">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-navy">Need tailored guidance for your site?</h2>
            <p className="text-muted-foreground leading-7">
              Share your application details and our team will help you with product selection, lubrication planning and maintenance support.
            </p>
          </div>
          <InquiryForm />
        </div>
      </section>
    </>
  );
}
