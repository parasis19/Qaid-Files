"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Package, Briefcase, BookOpen, FileText, ArrowRight } from "lucide-react"

export default function ProductsSection() {
  const products = [
    {
      title: "Cobra Files",
      description: "The standard for professional filing.",
      icon: Package,
    },
    {
      title: "Lever Arch Files",
      description: "High-capacity, secure document storage.",
      icon: Briefcase,
    },
    {
      title: "School Notebooks",
      description: "Quality paper for students of all ages.",
      icon: BookOpen,
    },
    {
      title: "Bill & Receipt Books",
      description: "Essential for business record-keeping.",
      icon: FileText,
    },
  ]

  return (
    <section id="products" className="px-4 py-12 sm:px-6 lg:px-8 bg-secondary/20">
      <div className="max-w-6xl mx-auto">
        <h3 className="text-3xl sm:text-4xl font-bold text-foreground text-center mb-10">
          Our Core Product Categories
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8">
          {products.map((product, index) => {
            const Icon = product.icon
            return (
              <Card
                key={index}
                className="p-6 hover:shadow-lg hover:border-primary transition-all border-border cursor-pointer group"
              >
                <div className="mb-4 p-3 bg-primary/10 rounded-lg w-fit group-hover:bg-primary/20 transition">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <h4 className="text-lg font-semibold text-foreground mb-2">{product.title}</h4>
                <p className="text-sm text-muted-foreground">{product.description}</p>
              </Card>
            )
          })}
        </div>

        <div className="flex justify-center">
          <Button className="bg-primary hover:bg-primary/90 text-white flex items-center gap-2">
            View All Products
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </section>
  )
}
