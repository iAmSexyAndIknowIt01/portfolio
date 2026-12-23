import { Github } from "lucide-react";
import { githubUrl } from "@/data";
import { secondaryButton } from "./buttonStyles";

export default function GitHubButton() {
  return (
    <a
      href={githubUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={secondaryButton}
    >
      <Github size={18} aria-hidden />
      GitHub
    </a>
  );
}
