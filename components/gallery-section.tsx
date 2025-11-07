"use client"

import Link from "next/link"
import { useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { GALLERY_PRODUCTS, getAllCategories } from "@/lib/gallery-products"

interface GalleryItem {
  id: string
  name: string
  image: string
  category: string
}

export default function GallerySection() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)

  const filteredItems = selectedCategory
    ? GALLERY_PRODUCTS.filter((item) => item.category === selectedCategory)
    : GALLERY_PRODUCTS

  const displayedItems = filteredItems.slice(0, 4)

  const categories = getAllCategories()

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % filteredItems.length)
  }

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex === 0 ? filteredItems.length - 1 : prevIndex - 1))
  }

  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
            Our Manufacturing Excellence
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore the complete range of products we craft with precision and quality
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          <button
            onClick={() => setSelectedCategory(null)}
            className={`px-6 py-2 rounded-full font-medium transition-all ${
              selectedCategory === null ? "bg-accent text-white" : "bg-muted text-foreground hover:bg-accent/20"
            }`}
          >
            All Products
          </button>
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-2 rounded-full font-medium transition-all ${
                selectedCategory === category ? "bg-accent text-white" : "bg-muted text-foreground hover:bg-accent/20"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="relative bg-muted rounded-lg overflow-hidden">
          {/* Image Container */}
          <div className="relative w-full aspect-video md:aspect-auto md:h-[500px] bg-gradient-to-br from-muted to-muted-foreground/10">
            {filteredItems.length > 0 && (
              <>
                <img
                  src={filteredItems[currentIndex].image || "/placeholder.svg"}
                  alt={filteredItems[currentIndex].name}
                  className="w-full h-full object-cover transition-opacity duration-500"
                />
                {/* Overlay with product info */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex flex-col justify-end p-6 md:p-8">
                  <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">{filteredItems[currentIndex].name}</h3>
                  <p className="text-sm md:text-base text-gray-200">{filteredItems[currentIndex].category}</p>
                </div>
              </>
            )}
          </div>

          {/* Navigation Buttons */}
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-accent hover:bg-accent/90 text-white p-2 rounded-full transition-all z-10"
            aria-label="Previous slide"
          >
            <ChevronLeft size={24} />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-accent hover:bg-accent/90 text-white p-2 rounded-full transition-all z-10"
            aria-label="Next slide"
          >
            <ChevronRight size={24} />
          </button>

          {/* Slide Indicators */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10">
            {filteredItems.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-2 h-2 rounded-full transition-all ${
                  index === currentIndex ? "bg-white w-8" : "bg-white/50 hover:bg-white/75"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Thumbnail Grid - Show only 4 cards */}
        <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {displayedItems.map((item, index) => (
            <button
              key={item.id}
              onClick={() => setCurrentIndex(index)}
              className={`relative aspect-square rounded-lg overflow-hidden border-2 transition-all ${
                index === currentIndex ? "border-accent scale-105" : "border-muted hover:border-accent/50"
              }`}
            >
              <img src={item.image || "/placeholder.svg"} alt={item.name} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-black/0 hover:bg-black/20 transition-colors" />
            </button>
          ))}
        </div>

        <div className="text-center mt-8">
          <Link
            href="/products"
            className="inline-block px-8 py-3 bg-accent hover:bg-accent/90 text-white font-semibold rounded-lg transition-all"
          >
            View All Products
          </Link>
          <p className="text-muted-foreground mt-4">Showing 4 of {filteredItems.length} products</p>
        </div>
      </div>
    </section>
  )
}
