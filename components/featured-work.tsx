import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import Image from "next/image"
import Link from "next/link"

export function FeaturedWork() {
  return (
    <section className="py-20 bg-card/50">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Photography Section */}
          <div className="space-y-8">
            <div>
              <h2 className="text-4xl font-bold mb-6">Photography</h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                Specializing in sports photography, I capture the raw emotion, intensity, and decisive moments that
                define athletic competition. From high school games to professional events, every shot tells a story of
                dedication and triumph.
              </p>
              <Button asChild className="text-lg px-6 py-3 hover:cursor-pointer">
                <Link href="/photography">View Portfolio</Link>
              </Button>
            </div>
          </div>

          <Card className="overflow-hidden py-0">
            <CardContent className="p-0">
              <Image
                src="/intense-sports-photography-moment-with-athlete-in-.jpg"
                alt="Sports photography sample"
                width={800}
                height={600}
                className="w-full h-auto object-cover"
              />
            </CardContent>
          </Card>

          <Card className="overflow-hidden py-0">
            <CardContent className="p-0">
              <Image
                src="/bball.png"
                alt="Videography sample - DSC09322"
                width={800}
                height={600}
                className="w-full h-auto object-cover"
              />
            </CardContent>
          </Card>

          <div className="space-y-8 lg:order-last">
            <div>
              <h2 className="text-4xl font-bold mb-6">Videography</h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                Creating compelling visual narratives through dynamic videography. Whether it's capturing the energy of
                live events or crafting cinematic stories, I bring technical expertise and creative vision to every
                project.
              </p>
              <Button asChild className="text-lg px-6 py-3 hover:cursor-pointer">
                <Link href="/videography">Watch Videos</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
