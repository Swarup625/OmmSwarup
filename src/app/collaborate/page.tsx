import { collaborations } from "@/data/collaborations";
import CollaborationCard from "@/components/CollaborationCard";

export default function CollaboratePage() {
  return (
    <main className="min-h-screen pt-28 pb-20 px-6">
      <div className="mx-auto max-w-6xl">
        <h1 className="text-5xl font-bold mb-4">
          Collaborate With Me
        </h1>

        <p className="text-gray-400 mb-12 max-w-2xl">
          Interested in building exciting engineering and research projects?
          Explore the open projects below and apply if you'd like to contribute.
        </p>

        <div className="grid gap-8 md:grid-cols-2">
          {collaborations.map((project) => (
            <CollaborationCard
              key={project.title}
              project={project}
            />
          ))}
        </div>
      </div>
    </main>
  );
}