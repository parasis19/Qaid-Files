"use client"

import { Card } from "@/components/ui/card"
import { Mail, Phone, MapPin, Truck, DollarSign } from "lucide-react"

export default function ContactSection() {
  return (
    <section id="contact" className="px-4 py-12 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <h3 className="text-3xl sm:text-4xl font-bold text-foreground text-center mb-10">
          Get in Touch
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {/* Address */}
          <Card className="p-6 bg-secondary/50 border-0 flex items-start gap-4 hover:shadow-md transition-all">
            <MapPin className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
            <div>
              <h4 className="font-semibold text-foreground mb-1">Address</h4>
              <p className="text-sm text-muted-foreground">
                0, Khamele Chambers, Iwari, Nagpur - 440002
              </p>
            </div>
          </Card>

          {/* Phone */}
          <Card className="p-6 bg-secondary/50 border-0 flex items-start gap-4 hover:shadow-md transition-all">
            <Phone className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
            <div>
              <h4 className="font-semibold text-foreground mb-1">Phone</h4>
              <a
                href="tel:+918044466667"
                className="text-sm text-primary hover:underline break-all"
              >
                +91 8044464576
              </a>
            </div>
          </Card>

          {/* Email */}
          <Card className="p-6 bg-secondary/50 border-0 flex items-start gap-4 hover:shadow-md transition-all">
            <Mail className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
            <div>
              <h4 className="font-semibold text-foreground mb-1">E-mail</h4>
              <a
                href="mailto:info@qaidfile.com"
                className="text-sm text-primary hover:underline break-all"
              >
                info@qaidfile.com
              </a>
            </div>
          </Card>

          {/* Payment Modes */}
          <Card className="p-6 bg-secondary/50 border-0 flex items-start gap-4 hover:shadow-md transition-all">
            <DollarSign className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
            <div>
              <h4 className="font-semibold text-foreground mb-1">Payment Modes</h4>
              <p className="text-sm text-muted-foreground">Cash, Cheque, DD</p>
            </div>
          </Card>

          {/* Shipment Mode */}
          <Card className="p-6 bg-secondary/50 border-0 flex items-start gap-4 hover:shadow-md transition-all sm:col-span-2">
            <Truck className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
            <div>
              <h4 className="font-semibold text-foreground mb-1">Shipment Mode</h4>
              <p className="text-sm text-muted-foreground">By Road</p>
            </div>
          </Card>
        </div>
      </div>
    </section>
  )
}
