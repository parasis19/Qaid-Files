import type React from "react"
import { Package, BookOpen, FileText, FolderOpen } from "lucide-react"

export interface Product {
  id: string
  name: string
  description?: string
  image: string
}

export interface ProductCategory {
  name: string
  description: string
  icon: React.ComponentType<{ className?: string }>
  products: Product[]
}

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    name: "Cobra Files",
    description: "Durable and professional filing solutions for office use",
    icon: Package,
    products: [
      {
        id: "cobra-1",
        name: "millenial-cobra",
        description: "Heavy-duty file with metal clip and spine label",
        image: "/cobra/millenial-cobra.jpg",
      },
      {
        id: "cobra-2",
        name: "cobrafile-premium",
        description: "Premium finish with reinforced spine",
        image: "/cobra/cobrafile.jpg",
      },
      {
        id: "cobra-3",
        name: "diamond-cobra",
        description: "Durable PVC-coated file for long-term storage",
        image: "/cobra/diamond-cobra.jpg",
      },
      {
        id: "cobra-4",
        name: "shantipriya-cobra",
        description: "Custom printed shantipriya-cobra files for branding",
        image: "/cobra/shantipriya-cobra.jpg",
      },
      {
        id: "cobra-5",
        name: "jupiter-cobra",
        description: "Custom printed jupiter-cobra files for branding",
        image: "/cobra/jupiter-cobra.jpg",
      },{
        id: "cobra-6",
        name: "Kraft-Matt",
        description: "Custom printed Kraft-Matt files for branding",
        image: "/cobra/Kraft-Matt.jpg",
      },

    ],
  },
  {
    name: "Lever Files",
    description: "Efficient and spacious lever arch filing systems",
    icon: FolderOpen,
    products: [
      {
        id: "lever-1",
        name: "deluxe-lever",
        description: "High-capacity lever file with metal clamp",
        image: "/lever/deluxe-lever.jpg",
      },
      {
        id: "lever-2",
        name: "liver-file",
        description: "Extra-wide spine with label holder",
        image: "/lever/liver-file.jpg",
      },
      {
        id: "lever-3",
        name: "laminated-file",
        description: "Smooth PVC finish for professional appeal",
        image: "/lever/laminated-file.jpg",
      },
      {
        id: "lever-4",
        name: "gio-lever",
        description: "Strong lever system ideal for office use",
        image: "/lever/gio-lever.jpg",
      },
    ],
  },
  {
    name: "Four Flap Files",
    description: "Expandable files with secure flaps for safe document storage",
    icon: FolderOpen,
    products: [
      {
        id: "flap-1",
        name: "Standard Four Flap File",
        description: "Classic 4-flap file with elastic closure",
        image: "/flap/4flab.jpg",
      },
      {
        id: "flap-2",
        name: "Brightly Colored Flap File",
        description: "Brightly colored files for easy organization",
        image: "/flap/cloth-four.jpg",
      },
      
    ],
  },
  {
    name: "Voucher Files",
    description: "Secure filing systems for vouchers and receipts",
    icon: FileText,
    products: [
      {
        id: "voucher-1",
        name: "Standard Voucher book",
        description: "Ideal for voucher and record filing",
        image: "/voucher/voucher-book-250x250.jpg",
      },
      {
        id: "voucher-2",
        name: " Voucher File",
        description: "Durable File for long-term use",
        image: "/voucher/voucherfile.jpg",
      },
    ],
  },
  {
    name: "Bill Books",
    description: "Customizable billing and receipt books for businesses",
    icon: FileText,
    products: [
      {
        id: "bill-1",
        name: "Duplicate Bill Book",
        description: "Carbonless duplicate pages for accuracy",
        image: "/bill/60gsm.png",
      },
      {
        id: "bill-2",
        name: "Triplicate Bill Book",
        description: "Ideal for official multi-copy billing",
        image: "/bill/goldy-billbook.png",
      },
      {
        id: "bill-3",
        name: "Custom Printed Bill Book",
        description: "Printed with business name and logo",
        image: "/bill/cash-receipt.jpg",
      },
    ],
  },
  {
    name: "Cash Books",
    description: "Reliable accounting books for cash transaction records",
    icon: FileText,
    products: [
      {
        id: "cash-1",
        name: "Hard Bound Cash Book",
        description: "Durable binding for daily accounting",
        image: "/cash-book/invoice-book.jpg",
      },
     
    ],
  },
  {
    name: "Registers",
    description: "Organized record-keeping for offices and institutions",
    icon: BookOpen,
    products: [
      {
        id: "register-1",
        name: "Attendance Register",
        description: "Track attendance efficiently",
        image: "/register/attendance-register-250x250.png",
      },
      {
        id: "register-2",
        name: "Visitor Register",
        description: "Maintain visitor records securely",
        image: "/register/register.jpg",
      },
      {
        id: "register-3",
        name: "School Register",
        description: "Keep track of inventory items",
        image: "/register/school-register.jpg",
      },
      
    ],
  },
  {
    name: "School Notebooks",
    description: "Premium notebooks designed for students and learning",
    icon: BookOpen,
    products: [
      {
        id: "school-1",
        name: "Single Line Notebook",
        description: "Perfect for general school writing",
        image: "/school/a4book.jpg",
      },
      {
        id: "school-2",
        name: "Double Line Notebook",
        description: "Helps maintain neat handwriting",
        image: "/school/A5-book.jpeg",
      },
      {
        id: "school-3",
        name: "Square Line Notebook",
        description: "Ideal for mathematics and graphs",
        image: "/school/college-brown.jpg",
      },
      {
        id: "school-4",
        name: "College Book",
        description: "High-quality paper for colleges",
        image: "/school/college-books.jpeg",
      },
    ],
  },
  {
    name: "Paper Sheets",
    description: "Assorted premium quality paper for offices and schools",
    icon: Package,
    products: [

      {
        id: "sheet-1",
        name: "Colored Paper Sheets",
        description: "Vibrant colors for creative projects",
        image: "/sheets/board-paper.jpg",
      },
      {
        id: "sheet-2",
        name: "conference",
        description: "Thick GSM paper for Notes",
        image: "/sheets/conference.png",
      },
      {
        id: "sheet-3",
        name: "Notebook Paper Refills",
        description: "Loose-leaf ruled sheets for binders",
        image: "/sheets/papersheets.png",
      },
    ],
  },
]
