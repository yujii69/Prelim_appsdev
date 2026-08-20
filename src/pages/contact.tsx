import { Footer } from "@/components/common/footer";
import { Header } from "@/components/common/header";

export default function ContactPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <section className="relative overflow-hidden bg-indigo-50">
          <div className="hidden md:block absolute -top-8 right-10 w-32 h-32 bg-indigo-400 border-4 border-gray-900 rotate-12" />
          <div className="hidden md:block absolute bottom-10 right-24 w-14 h-14 rounded-full bg-amber-300 border-4 border-gray-900" />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 lg:py-16">
            <span className="inline-block text-xs font-bold tracking-wide uppercase bg-gray-900 text-white px-3 py-1 mb-4 border-2 border-gray-900">
              Let's connect
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold mb-4 tracking-tight text-gray-900">
              <span className="bg-amber-300 px-2 border-2 border-gray-900 inline-block">Get in Touch</span>
            </h1>
            <p className="text-sm sm:text-base text-gray-700 mb-6 max-w-xl font-medium">
              Feel free to reach out if you'd like to connect or collaborate.
            </p>
            <div className="max-w-md space-y-3 text-gray-700 bg-white border-2 border-gray-900 p-4 sm:p-6 shadow-[3px_3px_0_0_#111827] sm:shadow-[6px_6px_0_0_#111827]">
              <p className="text-sm sm:text-base break-words"><span className="font-bold text-gray-900">Email:</span> Paulosumalinog354@gmail.com</p>
              <p className="text-sm sm:text-base"><span className="font-bold text-gray-900">Location:</span> Cordova Cebu, Philippines</p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}