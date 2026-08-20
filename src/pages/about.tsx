import { Footer } from "@/components/common/footer";
import { Header } from "@/components/common/header";
import profilePic from "@/assets/pic2.jpg";

export default function AboutPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <section className="relative overflow-hidden bg-indigo-50">
          <div className="hidden md:block absolute -top-10 -left-10 w-40 h-40 bg-amber-300 border-4 border-gray-900 -rotate-12" />
          <div className="hidden md:block absolute bottom-8 -left-6 w-16 h-16 rounded-full bg-indigo-400 border-4 border-gray-900" />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 lg:py-16 flex flex-col-reverse md:flex-row items-center gap-8 md:gap-12">
            <div className="flex-1 text-center md:text-left">
              <span className="inline-block text-xs font-bold tracking-wide uppercase bg-gray-900 text-white px-3 py-1 mb-4 border-2 border-gray-900">
                Get to know me
              </span>
              <h1 className="text-3xl sm:text-4xl font-extrabold mb-4 tracking-tight text-gray-900">
                <span className="bg-amber-300 px-2 border-2 border-gray-900 inline-block">About Me</span>
              </h1>
              <p className="text-sm sm:text-base text-gray-700 leading-relaxed bg-white border-2 border-gray-900 p-3 sm:p-4 text-left shadow-[3px_3px_0_0_#111827] sm:shadow-[6px_6px_0_0_#111827]">
                Hello! I'm a Bachelor of Science in Information Technology student passionate about
                web development. This React project was created to practice building reusable
                components, responsive layouts, and modern frontend development. My goal is to
                continuously improve my programming skills by creating simple and functional web
                applications.
              </p>
            </div>

            <div className="relative flex-shrink-0">
              <img
                src={profilePic}
                alt="Profile photo"
                className="relative w-36 h-36 sm:w-56 sm:h-56 md:w-64 md:h-64 lg:w-72 lg:h-72 object-cover border-2 sm:border-4 border-gray-900 shadow-[4px_4px_0_0_#111827] sm:shadow-[8px_8px_0_0_#111827]"
              />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}