"use client"

import { useState } from "react"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"

export default function VideographyPage() {
  const [playingIndex, setPlayingIndex] = useState<number | null>(null)

  const videos = [
    {
      title: "Championship Game Highlights",
      description: "Epic moments from the season finale",
      thumbnail: "/basketball-championship-game-action.jpg",
      video: "/Video_1.mov",
    },
    {
      title: "Athlete Profile: Rising Star",
      description: "Behind-the-scenes documentary",
      thumbnail: "/placeholder-9e68w.png",
      video: "/Video.mov",
    },
    {
      title: "Team Training Montage",
      description: "Preparation meets dedication",
      thumbnail: "/team-training-session-montage.jpg",
      video: "/Video_2.mov",
    },
    {
      title: "Victory Celebration",
      description: "Pure joy captured in motion",
      thumbnail: "/sports-team-victory-celebration.jpg",
    },
    {
      title: "Pre-Game Rituals",
      description: "The calm before the storm",
      thumbnail: "/athletes-preparing-before-game.jpg",
    },
    {
      title: "Season Recap",
      description: "A journey through triumph and challenge",
      thumbnail: "/placeholder-n46id.png",
    },
  ]

  return (
    <main className="min-h-screen">
      <Navigation />

      <section className="pt-32 pb-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold mb-6">Videography</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Dynamic storytelling through motion, capturing the energy, emotion, and narrative that brings sports to
              life.
            </p>
          </div>

          {/* Video grid with consistent aspect ratios */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {videos.map((video, index) => (
              <div
                key={index}
                className="group cursor-pointer"
                onClick={() => setPlayingIndex(index)}
              >
                <div className="relative aspect-video bg-card rounded-lg overflow-hidden border border-border">
                  {playingIndex === index && video.video ? (
                    <video
                      src={video.video}
                      controls
                      autoPlay
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <>
                      <img
                        src={video.thumbnail || "/placeholder.svg"}
                        alt={video.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      {/* Play button overlay */}
                      {video.video && (
                        <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/30 transition-colors">
                          <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                            <svg
                              className="w-6 h-6 text-primary-foreground"
                              fill="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path d="M8 5v14l11-7z" />
                            </svg>
                          </div>
                        </div>
                      )}
                    </>
                  )}
                </div>
                <div className="mt-4 space-y-2">
                  <h3 className="text-xl font-semibold group-hover:text-primary transition-colors">
                    {video.title}
                  </h3>
                  <p className="text-muted-foreground">{video.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
