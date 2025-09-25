import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import Image from "next/image"

const skillsConfig: { title: string; description: string }[] = [
  {
    title: "Sports Photography",
    description:
      "Capturing high-energy moments with precision timing and expert knowledge of sports dynamics.",
  },
  {
    title: "Event Videography",
    description:
      "Creating compelling video narratives that showcase the essence and excitement of live events.",
  },
  {
    title: "Portrait Photography",
    description:
      "Bringing out authentic personalities through thoughtful composition and lighting techniques.",
  },
  {
    title: "Post-Production",
    description:
      "Expert editing and color grading to enhance the visual impact of every image and video.",
  },
  {
    title: "Creative Direction",
    description:
      "Developing visual concepts and guiding projects from initial idea to final delivery.",
  },
  {
    title: "Equipment Mastery",
    description:
      "Proficient with professional cameras, lenses, lighting, and audio equipment for any situation.",
  },
]

export default function AboutPage() {
  return (
    <main className="min-h-screen">
      <Navigation />

      <section className="pt-32 pb-20">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <h1 className="text-5xl font-bold">About Ashriel Dixon</h1>
              <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
                <p>
                  My passion for visual storytelling began with a simple belief: every moment has the potential to
                  become extraordinary. Through my lens, I seek to capture not just what happens, but the emotion,
                  energy, and essence that makes each moment unique.
                </p>
                <p>
                  With years of experience in sports photography and videography, I've developed an eye for anticipating
                  the decisive moment—that split second when everything aligns to create something truly special. My
                  approach combines technical precision with creative intuition.
                </p>
                <p>
                  Whether I'm on the sidelines of a championship game or behind the scenes of a creative project, I'm
                  committed to delivering work that exceeds expectations and tells your story with authenticity and
                  impact.
                </p>
              </div>
            </div>

            <div className="relative">
              <Image
                src="/ash.webp"
                alt="Ashriel Dixon, Professional Photographer"
                width={300}
                height={400}
                className="w-full h-auto object-cover rounded-lg"
              />
            </div>
          </div>

          {/* Skills Section */}
          <div className="mt-20">
            <h2 className="text-4xl font-bold mb-12 text-center">Skills & Expertise</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {skillsConfig.map((skill) => (
                <div key={skill.title} className="bg-white text-black p-6 rounded-lg border">
                  <h3 className="text-xl font-semibold mb-4">{skill.title}</h3>
                  <p>{skill.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
