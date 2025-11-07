export interface GalleryProduct {
  id: string
  name: string
  category: string
  image: string
  description?: string
}

// Gallery products - Easy to manage and update individually
export const GALLERY_PRODUCTS: GalleryProduct[] = [
  // Filing Systems
  {
    id: "cobra-file-1",
    name: "Cobra File - Premium",
    category: "Filing Systems",
    image: "/cobra/cobrafile.jpg",
    description: "Durable cobra file with secure locking mechanism",
  },
  {
    id: "cobra-file-2",
    name: "Cobra File - Standard",
    category: "Filing Systems",
    image: "/cobra/grace.jpg",
    description: "Professional filing solution",
  },
  {
    id: "lever-file-1",
    name: "Lever File - Heavy Duty",
    category: "Filing Systems",
    image: "/lever/deluxe-lever.jpg",
    description: "High-capacity lever action file",
  },
  {
    id: "lever-file-2",
    name: "Lever File - Standard",
    category: "Filing Systems",
    image: "/lever/gio-lever.jpg",
    description: "Reliable document storage",
  },
  {
    id: "Bill Book",
    name: "Goldy Bill Book",
    category: "Bill Book",
    image: "/bill/goldy-billbook.png",
    description: "Space-saving storage solution",
  },

]

// Helper function to get products by category
export const getProductsByCategory = (category: string) => {
  return GALLERY_PRODUCTS.filter((product) => product.category === category)
}

// Helper function to get all categories
export const getAllCategories = () => {
  return Array.from(new Set(GALLERY_PRODUCTS.map((product) => product.category)))
}

