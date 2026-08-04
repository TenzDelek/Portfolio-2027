import Link from "next/link";

import ProjectShell from "./components/ui/molecules/project-shell";
import translationLogo from "@/public/projects/translation-tool/translation-logo.png";
import translationLanding from "@/public/projects/translation-tool/translation-home.png";
import translationDashboard from "@/public/projects/translation-tool/translation-hero.png";
import webuddhistHome from "@/public/projects/webuddhist-app/app-layout.png";
import webuddhistWebLogo from "@/public/projects/webuddhist-web/web-logo.png";
import webuddhistWeb from "@/public/projects/webuddhist-web/web-home.png";
import webuddhistWebTextReader from "@/public/projects/webuddhist-web/web-text.png";
import neykorList from "@/public/projects/neykor/Neykor-list.png";
import neykorText from "@/public/projects/neykor/Neykor-text.png";

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-5xl px-6 py-16">
      <header className=" mb-4 flex flex-col items-start">
        <Link href="/" className=" inline-block font-medium">Tenzin Delek</Link>
        <p className=" font-medium leading-none text-gray-1100">Design Engineer</p>
      </header>
      <div className="mb-16">
        <p>Tashi Delek, I am Tenzin, A Tibetan born and raised in India.</p>
      </div>

      <div className="flex flex-col gap-16">
        <ProjectShell
          title="WeBuddhist Web"
          description="A web app for daily Buddhist practice, chants, and a bilingual scripture reader for studying canonical texts."
          githubLink="https://github.com/OpenPecha/WeBuddhist-app"
          liveLink="https://webuddhist.org"
          images={[
            { src: webuddhistWebLogo, alt: "WeBuddhist web logo" },
            { src: webuddhistWeb, alt: "WeBuddhist web home screen" },
            { src: webuddhistWebTextReader, alt: "WeBuddhist web text reader" },
          ]}
        />
        <ProjectShell
          title="WeBuddhist App"
          description="A mobile app for daily Buddhist practice, mala counting, chants, practice plans, and a bilingual scripture reader for studying canonical texts."
          githubLink="https://github.com/OpenPecha/WeBuddhist-app"
          liveLink="https://apps.apple.com/in/app/webuddhist/id6745810914"
          images={[
            { src: webuddhistHome, alt: "WeBuddhist home screen" },
          ]}
        />
        <ProjectShell
          title="Buddhist AI Studio"
          description="A translation workspace for Tibetan texts, parallel editing, real time collaboration, and annotation, built so translators can work on a root text and its translation side by side."
          githubLink="https://github.com/OpenPecha/buddhistAI-translation"
          images={[
            { src: translationLogo, alt: "Buddhist AI Studio app icon" },
            { src: translationDashboard, alt: "Buddhist AI Studio project dashboard" },
            { src: translationLanding, alt: "Buddhist AI Studio landing page" },
          ]}
        />

        <ProjectShell
          title="Neykor"
          description="One stop access to detailed information about holy places, festivals, and sacred statues."
          githubLink="https://github.com/MonlamAI/NeykorWeb"
          liveLink="https://neykor.net/en"
          images={[
            { src: neykorList, alt: "Neykor list screen", layout: "full" },
            { src: neykorText, alt: "Neykor text screen", layout: "full" },
          ]}
        />

      </div>
    </main>
  );
}
