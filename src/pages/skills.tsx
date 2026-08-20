import { Footer } from "@/components/common/footer";
import { Header } from "@/components/common/header";
import { Card } from "@/components/ui/card";

const skills = [
  { icon: "📄", title: "HTML", description: "The markup language used to structure content on the web." },
  { icon: "🎨", title: "CSS", description: "Styles and lays out HTML elements to create visual designs." },
  { icon: "⚡", title: "JavaScript", description: "Adds interactivity and logic to web pages." },
  { icon: "⚛️", title: "React", description: "A JavaScript library for building reusable UI components." },
];

export default function SkillsPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <section className="relative overflow-hidden bg-indigo-50">
          <div className="hidden md:block absolute top-6 right-8 w-24 h-24 rounded-full bg-amber-300 border-4 border-gray-900" />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 lg:py-16">
            <span className="inline-block text-xs font-bold tracking-wide uppercase bg-gray-900 text-white px-3 py-1 mb-4 border-2 border-gray-900">
              What I work with
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold mb-6 sm:mb-8 tracking-tight text-gray-900">
              <span className="bg-amber-300 px-2 border-2 border-gray-900 inline-block">Skills</span>
            </h1>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {skills.map((skill) => (
                <Card key={skill.title} icon={skill.icon} title={skill.title} description={skill.description} />
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}