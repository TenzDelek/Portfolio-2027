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
import StudioHome from "@/public/projects/webuddhist-studio/studio-home.png";
import StudioProject from "@/public/projects/webuddhist-studio/studio-slide.png";
import StudioInside from "@/public/projects/webuddhist-studio/studio-inside.png";
import meditationOnboarding from "@/public/projects/meditation/meditation-1.png";
import meditationEmotions from "@/public/projects/meditation/meditation-2.png";
import meditationSession from "@/public/projects/meditation/meditation-3.png";
import meditationQuotes from "@/public/projects/meditation/meditation-4.png";
import tibcatHome from "@/public/projects/tibcat/tibcat-home.png";
import tibcatAbout from "@/public/projects/tibcat/tibcat-about.png";
import tibcatDashboard from "@/public/projects/tibcat/tibcat-dashboard.png";
import monlamTranslate from "@/public/projects/monlam/monlam-translate.png";
import monlamKeyboard from "@/public/projects/monlam/monlam-keyboard.png";
import monlamExtension from "@/public/projects/monlam/monlam-extension.png";

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-2xl px-6 py-16">
      <header className="reveal mb-4 flex flex-col items-start">
        <h1 className="font-medium">Tenzin Delek</h1>
        <p className="font-medium leading-none text-gray-1100">Design Engineer</p>
      </header>
      <div className="reveal delay-60 space-y-4 mb-16">
        <p>
          Tashi Delek, I am Tenzin, a software engineer based in India. I am currently working at WeBuddhist.
        </p>
        <p>
          This website is my Digital Garage on the internet, where I share my Crafts and writings about software development, specifically JavaScript, TypeScript and web technologies in general.
        </p>
      </div>
      <div className="flex flex-col gap-16">
        <ProjectShell
          aboveFold
          title="WeBuddhist Web"
          description="A web app for daily Buddhist practice, chants, and a bilingual scripture reader for studying canonical texts."
          githubLink="https://github.com/OpenPecha/WeBuddhist"
          liveLink="https://webuddhist.com/"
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
          title="WeBuddhist Studio"
          description="A studio for creating and sharing Buddhist content, including text, audio, and video."
          githubLink="https://github.com/OpenPecha/WeBuddhist-Studio"
          liveLink="https://studio.webuddhist.com"
          images={[
            { src: StudioHome, alt: "WeBuddhist Studio home screen", layout: "full" },
            { src: StudioInside, alt: "WeBuddhist Studio inside screen", layout: "full" },
            { src: StudioProject, alt: "WeBuddhist Studio project screen", layout: "full" },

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
          title="My Land and My People"
          description="A Creative project to learn advance motion and scrolling effect"
          liveLink="https://my-land-and-my-people.vercel.app/"
          images={[
            {
              kind: "video",
              src: "/projects/myland/myland.mp4",
              alt: "My Land and My People film preview",
            },
          ]}
        />
        <ProjectShell
          title="Happiness"
          description="A meditation app concept that starts from how you feel, then shapes the session around it, guided narration, mood based background sounds, and daily words of happiness."
          figmaLink="https://www.figma.com/design/yG24Eitfs7ZI5ZtmcumiWK/MeditationApp?node-id=1-36&t=hPhkJCDIiI64zO1F-1"
          images={[
            { src: meditationOnboarding, alt: "Meditation onboarding screens", layout: "full" },
            { src: meditationEmotions, alt: "Meditation feature overview and emotion picker screens", layout: "full" },
            { src: meditationSession, alt: "Meditation session and background sounds screens", layout: "full" },
            { src: meditationQuotes, alt: "Word of the Happiness quote card screens", layout: "full" },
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
        <ProjectShell
          title="TibCAT"
          figmaLink="https://www.figma.com/design/Z7JhxbMUQKRTDy5GDTVK12/Tibetan-CAT-Tool?node-id=0-1&t=CkagclAtZ9KtSZ5F-1"
          description="A computer assisted translation tool for Tibetan translators, segment by segment workspace with translation memory, machine translation suggestions, and real time collaboration."
          images={[
            { src: tibcatHome, alt: "TibCAT landing page", layout: "full" },
            { src: tibcatAbout, alt: "TibCAT feature overview section", layout: "full" },
            { src: tibcatDashboard, alt: "TibCAT translation workspace", layout: "full" },
          ]}
        />
        <ProjectShell
          title="Monlam AI : Product Icons"
          description="A set of product icons for the Monlam suite, all built from the same offering bowl mark so translate, keyboard, and the browser extension read as one family."
          images={[
            { src: monlamTranslate, alt: "Monlam Translate icon", layout: "icon" },
            { src: monlamKeyboard, alt: "Monlam Keyboard icon", layout: "icon" },
            { src: monlamExtension, alt: "Monlam Extension icon", layout: "icon" },
          ]}
        />
      </div>
    </main>
  );
}
