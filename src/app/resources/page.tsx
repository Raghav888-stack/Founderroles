import React from "react";
import type { Metadata } from "next";
import blogsData from "@/data/blogs.json";
import { SiteShell } from "@/components/SiteShell";
import {
  BlogDirectory,
  type BlogArticle,
} from "@/components/resources/BlogDirectory";

export const metadata: Metadata = {
  title: "Blog & Resources — FounderRoles.in",
  description:
    "Operator playbooks, Chief of Staff career guides, cold outreach templates, and startup case competition strategies.",
};

const articles: BlogArticle[] = blogsData;

export default function ResourcesPage() {
  return (
    <SiteShell>
      <BlogDirectory articles={articles} />
    </SiteShell>
  );
}
