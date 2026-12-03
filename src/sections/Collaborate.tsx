import SectionHeader from "@/components/SectionHeader";
import CollaborationCard from "@/components/CollaborationCard";
import { collaborations } from "@/data/collaborations";

export default function Collaborate() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
      <SectionHeader
        code="COLLABORATE // OPEN LABS"
        title="Build & Research Together"
        description="Interested in wireless systems, edge AI, digital twins, or quantum ML? Explore open collaborative tracks below and reach out to join."
      />

      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {collaborations.map((project) => (
          <CollaborationCard key={project.title} project={project} />
        ))}
      </div>
    </section>
  );
}
