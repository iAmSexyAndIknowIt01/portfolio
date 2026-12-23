import { Github } from "lucide-react";
import { githubUrl } from "@/data";

export default function GitHubButton() {
  return (
    <a
      href={githubUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex min-h-12 items-center gap-2 whitespace-nowrap rounded-lg border px-4 sm:px-6 text-sm font-semibold transition-colors hover:border-foreground"
    >
      <Github size={18} aria-hidden />
      GitHub
    </a>
  );
}
