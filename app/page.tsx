import TextLink from "./components/ui/atoms/text-link";
import ProjectShell from "./components/ui/molecules/project-shell";
import WritingList from "./components/ui/molecules/writing-list";
import { site, siteUrl, socialProfiles } from "./lib/site";
import {
  buddhistCreators,
  meditation,
  monlam,
  neykor,
  tibcat,
  translation,
  webuddhistApp,
  webuddhistCreate,
  webuddhistStudio,
  webuddhistWeb,
} from "./lib/project-images";

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    jobTitle: site.role,
    description: site.bio,
    email: `mailto:${site.email}`,
    url: siteUrl,
    image: `${siteUrl}/opengraph-image.jpg`,
    sameAs: socialProfiles,
    worksFor: { "@type": "Organization", name: "WeBuddhist", url: "https://webuddhist.com/" },
    address: { "@type": "PostalAddress", addressCountry: "IN" },
  };

  return (
    <main className="mx-auto w-full  px-6 py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <header className="reveal mb-4 flex flex-col items-start">
        <h1 className="font-medium">Tenzin Delek</h1>
        <p className="font-medium leading-none text-gray-1100">Design Engineer</p>
      </header>
      <div className="reveal delay-60  space-y-4 mb-8 max-w-4xl">
        <p>
          I am Tenzin, a software engineer based in India. I am currently working at WeBuddhist. This website is my Digital Garage on the internet, where I share my Crafts and writings about my Journey in Tech and Life.
        </p>
        <p>
          You can find me on <TextLink href="https://x.com/delek101">X</TextLink> and{" "}
          <TextLink href="https://www.linkedin.com/in/tenzdelek/">LinkedIn</TextLink>, or reach me
          via <TextLink href="mailto:tibetdelek@gmail.com">email</TextLink>.
        </p>
      </div>
      <div className=" w-fit mb-8">
        <WritingList />
      </div>
      <div className="mb-16">
        <ProjectShell
          featured
          aboveFold
          title="WeBuddhist Create"
          description="A creator studio for Buddhist teachings: search the WeBuddhist library for passages, write a story from them scene by scene with every quote cited, and publish it to every network from one place."
          githubLink="https://github.com/WeBuddhist/WeBuddhist-Create"
          liveLink="https://create.webuddhist.com/"
          images={[
            { src: webuddhistCreate.signin, alt: "WeBuddhist Create sign in page with Google and Apple sign in" },
            { src: webuddhistCreate.home, alt: "WeBuddhist Create home with the four tool cards and the publishing accounts" },
            { src: webuddhistCreate.canvas, alt: "WeBuddhist Create landing page canvas with the library, script, schedule and publish panels" },
            { src: webuddhistCreate.features, alt: "WeBuddhist Create feature cards for citations, stories, skills and publishing" },
            { src: webuddhistCreate.skills, alt: "WeBuddhist Create write page with the skills menu open" },
            { src: webuddhistCreate.script, alt: "WeBuddhist Create story plan for a script about greed and anger" },
            { src: webuddhistCreate.story, alt: "WeBuddhist Create story section explaining ask, scene by scene and skills" },
            { src: webuddhistCreate.footer, alt: "WeBuddhist Create closing section with the Mahavagga quote and illustrated creators" },
            { src: webuddhistCreate.worktable, alt: "WeBuddhist Create landing page styled as a green cutting mat worktable with a passage, a script and a storyboard pinned to it" },
            { src: webuddhistCreate.tools, alt: "WeBuddhist Create how it works section with four illustrated cards for citations, stories, publishing and video editing" },
          ]}
        />
      </div>
      <div className="columns-1 gap-x-16 md:columns-2 *:mb-16 *:break-inside-avoid">

        <ProjectShell
          title="WeBuddhist Web"
          description="A web app for daily Buddhist practice, chants, and a bilingual scripture reader for studying canonical texts."
          githubLink="https://github.com/OpenPecha/WeBuddhist"
          liveLink="https://webuddhist.com/"
          images={[
            { src: webuddhistWeb.logo, alt: "WeBuddhist web logo" },
            { src: webuddhistWeb.home, alt: "WeBuddhist web home screen" },
            { src: webuddhistWeb.textReader, alt: "WeBuddhist web text reader" },
          ]}
        />
        <ProjectShell
          title="Buddhist Creators"
          description="The home of a global network of creators carrying the Dharma to the digital age, with the convention, the awards and nominations, and a leaderboard of the most followed creators."
          githubLink="https://github.com/WeBuddhist/Buddhist-Creator-Web"
          liveLink="https://buddhistcreators.com"
          images={[
            { src: buddhistCreators.convention, alt: "Buddhist Creators Convention 2027 landing page", layout: "full" },
            { src: buddhistCreators.awards, alt: "Buddhist Creators awards nomination page with the gold medal", layout: "full" },
            { src: buddhistCreators.leaderboard, alt: "Buddhist Creators leaderboard with the podium cards", layout: "full" },
          ]}
        />
        <ProjectShell
          title="WeBuddhist App"
          description="A mobile app for daily Buddhist practice, mala counting, chants, practice plans, and a bilingual scripture reader for studying canonical texts."
          githubLink="https://github.com/OpenPecha/WeBuddhist-app"
          liveLink="https://apps.apple.com/in/app/webuddhist/id6745810914"
          images={[
            { src: webuddhistApp.home, alt: "WeBuddhist home screen" },
          ]}
        />
        <ProjectShell
          title="WeBuddhist Studio"
          description="A studio for creating and sharing Buddhist content, including text, audio, and video."
          githubLink="https://github.com/OpenPecha/WeBuddhist-Studio"
          liveLink="https://studio.webuddhist.com"
          images={[
            { src: webuddhistStudio.home, alt: "WeBuddhist Studio home screen", layout: "full" },
            { src: webuddhistStudio.inside, alt: "WeBuddhist Studio inside screen", layout: "full" },
            { src: webuddhistStudio.project, alt: "WeBuddhist Studio project screen", layout: "full" },
          ]}
        />
        <ProjectShell
          title="Monlam AI : Product Icons"
          description="A set of product icons for the Monlam suite, all built from the same offering bowl mark so translate, keyboard, and the browser extension read as one family."
          images={[
            { src: monlam.translate, alt: "Monlam Translate icon", layout: "icon" },
            { src: monlam.keyboard, alt: "Monlam Keyboard icon", layout: "icon" },
          ]}
        />
        <ProjectShell
          title="Neykor"
          description="One stop access to detailed information about holy places, festivals, and sacred statues."
          githubLink="https://github.com/MonlamAI/NeykorWeb"
          liveLink="https://neykor.net/en"
          images={[
            { src: neykor.list, alt: "Neykor list screen", layout: "full" },
            { src: neykor.text, alt: "Neykor text screen", layout: "full" },
          ]}
        />

        <ProjectShell
          title="Happiness"
          description="A meditation app concept that starts from how you feel, then shapes the session around it, guided narration, mood based background sounds, and daily words of happiness."
          figmaLink="https://www.figma.com/design/yG24Eitfs7ZI5ZtmcumiWK/MeditationApp?node-id=1-36&t=hPhkJCDIiI64zO1F-1"
          images={[
            { src: meditation.onboarding, alt: "Meditation onboarding screens", layout: "full" },
            { src: meditation.emotions, alt: "Meditation feature overview and emotion picker screens", layout: "full" },
            { src: meditation.session, alt: "Meditation session and background sounds screens", layout: "full" },
            { src: meditation.quotes, alt: "Word of the Happiness quote card screens", layout: "full" },
          ]}
        />
        <ProjectShell
          title="Buddhist AI Studio"
          description="A translation workspace for Tibetan texts, parallel editing, real time collaboration, and annotation, built so translators can work on a root text and its translation side by side."
          githubLink="https://github.com/OpenPecha/buddhistAI-translation"
          images={[
            { src: translation.logo, alt: "Buddhist AI Studio app icon" },
            { src: translation.dashboard, alt: "Buddhist AI Studio project dashboard" },
            { src: translation.landing, alt: "Buddhist AI Studio landing page" },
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
          title="TibCAT"
          figmaLink="https://www.figma.com/design/Z7JhxbMUQKRTDy5GDTVK12/Tibetan-CAT-Tool?node-id=0-1&t=CkagclAtZ9KtSZ5F-1"
          description="A computer assisted translation tool for Tibetan translators, segment by segment workspace with translation memory, machine translation suggestions, and real time collaboration."
          images={[
            { src: tibcat.about, alt: "TibCAT feature overview section", layout: "full" },
            { src: tibcat.dashboard, alt: "TibCAT translation workspace", layout: "full" },
          ]}
        />


      </div>
    </main>
  );
}
