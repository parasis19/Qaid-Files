import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import Link from "next/link"

export default function HeroSection() {
  return (
    <section id="home" className="px-4 py-12 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-secondary/30">
      <div className="max-w-3xl mx-auto text-center space-y-6">
        <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground text-balance leading-tight">
          Leading Manufacturer of Quality Files & Stationery
        </h2>
        <p className="text-lg sm:text-xl text-muted-foreground text-pretty leading-relaxed">
          Durable office and school supplies from Nagpur, India. 14+ Years of Trust.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center pt-6">
          <Link href="/products">
          <Button
            size="lg"
            className="bg-primary hover:bg-white text-white hover:text-[#10B981] w-full sm:w-auto flex items-center justify-center gap-2 border-2 hover:border-[#10B981]"
          >
            Explore Products
            <ArrowRight className="w-4 h-4" />
          </Button>
          </Link>
          <Link
            href="/#contact"
          >
          <Button
            size="lg"
            variant="outline"
            className="w-full sm:w-auto border-primary text-primary hover:bg-[#10B981] bg-transparent"
          >
            Contact Sales
          </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
