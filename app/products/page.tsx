"use client"

import { useState } from "react"
import Header from "@/components/header"
import Footer from "@/components/footer"
import { PRODUCT_CATEGORIES } from "@/lib/products-data"
import ProductCard from "@/components/product-card"
import { Button } from "@/components/ui/button"
import { Contact } from "lucide-react"

export default function ProductsPage() {
  const [expandedCategory, setExpandedCategory] = useState<string | null>(PRODUCT_CATEGORIES[0]?.name || null)

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="px-4 py-16 sm:px-6 lg:px-8 bg-gradient-to-br from-primary/5 to-primary/10">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-4 text-center text-balance">
            Complete Stationery & File Solutions
          </h1>
          <p className="text-lg text-muted-foreground text-center max-w-3xl mx-auto">
            Discover our extensive range of premium stationery products, from professional filing systems to school
            supplies. All manufactured with quality and durability in mind.
          </p>
        </div>
      </section>

      {/* Products by Category */}
      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="space-y-12">
            {PRODUCT_CATEGORIES.map((category) => (
              <div key={category.name} className="border-b border-border last:border-b-0 pb-12 last:pb-0">
                <button
                  onClick={() => setExpandedCategory(expandedCategory === category.name ? null : category.name)}
                  className="w-full flex items-center justify-between mb-6 hover:opacity-70 transition"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                      <category.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div className="text-left">
                      <h2 className="text-2xl font-bold text-foreground">{category.name}</h2>
                      <p className="text-sm text-muted-foreground">{category.description}</p>
                    </div>
                  </div>
                  <div
                    className={`transform transition-transform ${
                      expandedCategory === category.name ? "rotate-180" : ""
                    }`}
                  >
                    <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 14l-7 7m0 0l-7-7m7 7V3"
                      />
                    </svg>
                  </div>
                </button>

                {/* Expandable Products Grid */}
                {expandedCategory === category.name && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 animate-in fade-in duration-300">
                    {category.products.map((product) => (
                      <ProductCard key={product.id} product={product} />
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-4 py-16 sm:px-6 lg:px-8 bg-primary/5">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-foreground mb-4">Need Custom Solutions?</h2>
          <p className="text-lg text-muted-foreground mb-8">
            We specialize in customized stationery solutions for bulk orders. Contact us today for special pricing and
            options.
          </p>
          <a href="/#contact">
            <Button className="bg-primary hover:bg-primary/90 text-white flex items-center justify-center gap-2 mx-auto">
              <Contact className="w-4 h-4" />
              Get in Touch
            </Button>
          </a>
        </div>
      </section>

      <Footer />
    </div>
  )
}
