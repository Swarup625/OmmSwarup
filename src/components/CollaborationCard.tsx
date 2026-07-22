import Link from "next/link";
import { CollaborationProject } from "@/data/collaborations";

interface Props {
  project: CollaborationProject;
}

export default function CollaborationCard({ project }: Props) {
  return (
    <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6 backdrop-blur-sm hover:border-cyan-500 transition-all">

      {/* Status */}
      <span className="inline-flex items-center rounded-full bg-green-500/20 px-3 py-1 text-sm text-green-400">
        ● {project.status}
      </span>

      {/* Title */}
      <h2 className="text-2xl font-semibold mt-5 mb-3">
        {project.title}
      </h2>

      {/* Description */}
      <p className="text-gray-400 mb-6">
        {project.description}
      </p>

      {/* Skills */}
      <div className="flex flex-wrap gap-2 mb-8">
        {project.skills.map((skill) => (
          <span
            key={skill}
            className="rounded-full bg-zinc-800 px-3 py-1 text-sm"
          >
            {skill}
          </span>
        ))}
      </div>

      {/* Apply Button */}
      <a
        href="https://docs.google.com/forms/d/e/1FAIpQLSdpXhqYi46U3ZfjyZqPqqqlvtosX9BLKfHrLTgXQq326kIZ4w/viewform?usp=dialog"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center rounded-lg bg-cyan-500 px-5 py-3 font-medium text-black transition hover:bg-cyan-400"
        >
        Apply to Collaborate →
        </a>
    </div>
  );
}