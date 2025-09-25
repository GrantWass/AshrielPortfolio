import { Button } from "@/components/ui/button"
import Image from "next/image"

export function AboutSection() {
  return (
    <section id="about" className="py-20">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <h2 className="text-4xl font-bold">About Ashriel Dixon</h2>
            <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
              <p>
                My passion for visual storytelling began with a simple belief: every moment has the potential to become
                extraordinary. Through my lens, I seek to capture not just what happens, but the emotion, energy, and
                essence that makes each moment unique.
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
            <Button className="text-lg px-6 py-3">Learn More About Me</Button>
          </div>

          <div className="relative">
            <Image
              src="/professional-photographer-eli-larson-with-camera-e.jpg"
              alt="Ashriel Dixon, Professional Photographer"
              width={500}
              height={600}
              className="w-full h-auto object-cover rounded-lg"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
