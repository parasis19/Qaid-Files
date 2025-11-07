import { Card } from "@/components/ui/card"

export default function AboutSection() {
  const stats = [
    { label: "Business Type", value: "Manufacturer" },
    { label: "Years in Business", value: "14+ Years" },
    { label: "Employee Strength", value: "11-25 People" },
    { label: "Annual Turnover", value: "₹1.5 - 5 Cr" },
  ]

  return (
    <section id="about" className="px-4 py-12 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <h3 className="text-3xl sm:text-4xl font-bold text-foreground text-center mb-10">Our Commitment to Quality</h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, index) => (
            <Card key={index} className="p-6 text-center hover:shadow-lg transition-shadow border-0 bg-secondary/50">
              <p className="text-sm text-muted-foreground font-medium mb-2">{stat.label}</p>
              <p className="text-2xl sm:text-3xl font-bold text-primary">{stat.value}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
