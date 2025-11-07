import { Card } from "@/components/ui/card"
import Image from "next/image"

interface ProductCardProps {
  product: {
    id: string
    name: string
    description?: string
    image: string
  }
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Card className="overflow-hidden hover:shadow-lg transition-all border-border hover:border-primary group cursor-pointer">
      <div className="relative aspect-square bg-secondary overflow-hidden">
        <Image
          src={product.image || "/placeholder.svg"}
          alt={product.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-foreground mb-2 text-center">{product.name}</h3>
        {product.description && (
          <p className="text-sm text-muted-foreground text-center line-clamp-2">
            {product.description}
          </p>
        )}
      </div>
    </Card>
  )
}
