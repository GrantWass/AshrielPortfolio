import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import Image from "next/image"

export default function PhotographyPage() {
  const photos = [
    { src: "/image14.jpeg", alt: "TODO: Add alt text" },
    { src: "/intense-basketball-action-shot.jpg", alt: "Basketball action shot" },
    { src: "/image12.jpeg", alt: "TODO: Add alt text" },
    { src: "/portrait-of-athlete-in-dramatic-lighting.jpg", alt: "Athlete portrait" },
    { src: "/soccer-match-decisive-moment.jpg", alt: "Soccer match moment" },
    { src: "/image10.jpeg", alt: "TODO: Add alt text" },
    { src: "/tennis-player-mid-serve-action.jpg", alt: "Tennis serve action" },
    { src: "/team-celebration-after-victory.jpg", alt: "Team celebration" },
    { src: "/image3.jpeg", alt: "TODO: Add alt text" },
    { src: "/close-up-of-athlete-concentration.jpg", alt: "Athlete concentration" },
    { src: "/swimming-competition-underwater-shot.jpg", alt: "Swimming competition" },
    { src: "/rock-climbing-athlete-on-cliff.jpg", alt: "Rock climbing" },
    { src: "/cycling-race-peloton-action.jpg", alt: "Cycling race" },
    { src: "/image0.jpeg", alt: "TODO: Add alt text" },
    { src: "/image6.jpeg", alt: "TODO: Add alt text" },
    { src: "/image7.jpeg", alt: "TODO: Add alt text" },
  ]
  

  return (
    <main className="min-h-screen">
      <Navigation />

      <section className="pt-32 pb-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold mb-6">Photography</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              A collection of moments frozen in time, each telling its own unique story through the lens of sports and
              human emotion.
            </p>
          </div>

          <div className="columns-1 md:columns-2 lg:columns-3 xl:columns-4 gap-6 space-y-6 w-full mx-auto">
            {photos.map((photo, index) => (
              <div key={index} className="break-inside-avoid w-full ">
                <Image
                  src={photo.src || "/placeholder.svg"}
                  alt={photo.alt}
                  width={0}
                  height={0}
                  sizes="100vw"
                  className="w-full h-auto rounded-lg hover:scale-105 transition-transform duration-300 cursor-pointer"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
