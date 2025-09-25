// import { Button } from "@/components/ui/button"

// export function ContactSection() {
//   return (
//     <section className="py-20 bg-card/50">
//       <div className="container mx-auto px-6 text-center">
//         <div className="max-w-3xl mx-auto space-y-8">
//           <h2 className="text-4xl font-bold">Ready to work together?</h2>
//           <p className="text-xl text-muted-foreground text-balance leading-relaxed">
//             Let's create something amazing. Reach out to discuss your project and discover how we can bring your vision
//             to life through compelling photography and videography.
//           </p>
//           <Button size="lg" className="text-lg px-8 py-6 hover:cursor-pointer">
//             Get In Touch
//           </Button>
//         </div>
//       </div>
//     </section>
//   )
// }

export function ContactSection() {
  return (
    <section className="py-20 bg-card/50">
      <div className="container mx-auto px-6 text-center">
        <div className="max-w-3xl mx-auto space-y-8">
          <h2 className="text-4xl font-bold">Ready to work together?</h2>
          <p className="text-xl text-muted-foreground text-balance leading-relaxed">
            Let's create something amazing. Reach out to discuss your project and discover how we can bring your vision
            to life through compelling photography and videography.
          </p>

          <div className="space-y-4 text-lg">
            <p>
              📧{"  "}
              <a
                href="mailto:ashriel123@icloud.com"
                className="text-primary hover:underline"
              >
                ashriel123@icloud.com
              </a>
            </p>
            <p>
              📞{"  "}
              <a
                href="sms:+14706992628"
                className="text-primary hover:underline"
              >
                (470) 699-2628
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
