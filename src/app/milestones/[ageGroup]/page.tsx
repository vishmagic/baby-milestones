import { notFound } from "next/navigation";
import { getAllAgeSectionData, AGE_GROUPS } from "@/data/index";
import { Timeline } from "@/components/timeline/Timeline";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import type { AgeGroupId } from "@/types";

export function generateStaticParams() {
  return AGE_GROUPS.map((ag) => ({ ageGroup: ag.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ ageGroup: string }>;
}) {
  const { ageGroup } = await params;
  const ag = AGE_GROUPS.find((a) => a.id === ageGroup);
  if (!ag) return {};
  return {
    title: `${ag.label} Milestones | Baby Milestones`,
    description: `Developmental milestones and abilities for babies aged ${ag.label}. Motor, Language, Social/Emotional, and Cognitive development.`,
  };
}

export default async function AgeGroupPage({
  params,
}: {
  params: Promise<{ ageGroup: string }>;
}) {
  const { ageGroup } = await params;
  const validId = AGE_GROUPS.find((ag) => ag.id === ageGroup);
  if (!validId) notFound();

  const sections = getAllAgeSectionData();

  return (
    <>
      <Header />
      <main className="flex-1">
        <div className="border-b border-border bg-gradient-to-r from-primary/5 via-background to-background px-4 py-6">
          <h1 className="font-heading text-2xl font-extrabold text-foreground">
            Developmental Milestone Timeline
          </h1>
          <p className="mt-1 max-w-2xl text-sm text-muted-foreground">
            Track your child&apos;s development from newborn to 3 years.
          </p>
        </div>
        <Timeline
          sections={sections}
          initialAgeGroupId={ageGroup as AgeGroupId}
        />
      </main>
      <Footer />
    </>
  );
}
