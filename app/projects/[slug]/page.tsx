import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CaseStudy from "@/components/projects/CaseStudy";
import { getProject } from "@/data/projects";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return [
    { slug: "covenant" },
    { slug: "ed3hub" },
    { slug: "fundflow" },
    { slug: "stablecoin" },
  ];
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  return {
    title: project ? `${project.name} — Sharon Emmanuel` : "Project",
    description: project?.summary,
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return notFound();
  return <CaseStudy project={project} />;
}
