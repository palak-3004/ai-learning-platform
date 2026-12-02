export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">

      {/* Navbar */}
      <nav className="flex items-center justify-between px-6 py-5 md:px-16">

        <h1 className="text-2xl font-bold text-blue-400">
          PrepAI
        </h1>

        <div className="hidden gap-8 md:flex">
          <a href="#features" className="hover:text-blue-400">
            Features
          </a>

          <a href="#about" className="hover:text-blue-400">
            About
          </a>
        </div>

        <button className="rounded-lg bg-blue-600 px-5 py-2 hover:bg-blue-700">
          Get Started
        </button>

      </nav>

      {/* Hero Section */}
      <section className="flex min-h-[70vh] flex-col items-center justify-center px-6 text-center">

        <p className="mb-5 rounded-full bg-blue-500/10 px-5 py-2 text-sm text-blue-400">
          AI Powered Personalized Learning
        </p>

        <h2 className="max-w-3xl text-4xl font-bold leading-tight md:text-6xl">
          Learn Smarter with Your
          <span className="text-blue-400"> AI Personal Tutor</span>
        </h2>

        <p className="mt-6 max-w-2xl text-lg text-slate-400">
          Learn at your own pace with AI assistance,
          personalized study plans, educational videos
          and intelligent progress tracking.
        </p>

        <button className="mt-8 rounded-xl bg-blue-600 px-8 py-4 font-semibold hover:bg-blue-700">
          Start Learning
        </button>

      </section>

      {/* Features */}
      <section id="features" className="px-6 py-20 md:px-16">

        <h2 className="mb-12 text-center text-3xl font-bold">
          Platform Features
        </h2>

        <div className="grid gap-6 md:grid-cols-3">

          <FeatureCard
            title="AI Tutor"
            description="Ask questions and get personalized AI explanations."
          />

          <FeatureCard
            title="Smart Learning"
            description="Discover useful educational videos and resources."
          />

          <FeatureCard
            title="Progress Tracking"
            description="Track your learning performance and weak topics."
          />

        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 py-8 text-center text-slate-400">
        © 2026 PrepAI. All rights reserved.
      </footer>

    </main>
  );
}

function FeatureCard({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900 p-7 transition hover:-translate-y-1 hover:border-blue-500">

      <h3 className="mb-4 text-xl font-bold text-blue-400">
        {title}
      </h3>

      <p className="leading-7 text-slate-400">
        {description}
      </p>

    </div>
  );
}
