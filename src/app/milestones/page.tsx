import { getAllAgeSectionData } from "@/data/index";
import { Timeline } from "@/components/timeline/Timeline";
import { Header } from "@/components/layout/Header";
import { ChatDrawer } from "@/components/chat/ChatDrawer";
export const metadata = {
  title: "Milestone Timeline | Lullaby",
  description:
    "Explore developmental milestones and abilities for 0–36 months across Motor, Language, Social/Emotional, and Cognitive domains.",
};

export default function MilestonesPage() {
  const sections = getAllAgeSectionData();

  return (
    <>
      <Header />
      <main className="flex-1 overflow-hidden">
        <Timeline sections={sections} />
      </main>
      <ChatDrawer />
    </>
  );
}
