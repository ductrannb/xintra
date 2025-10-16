"use client"

import {
  Home,
  ShoppingCart,
  Users,
  Package,
  FileText,
  BarChart3,
  Settings,
  CreditCard,
  Calendar,
  Mail,
  MessageSquare,
  Star,
  Layers,
  Grid,
  ChevronDown,
  ChevronRight,
} from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"

const menuItems = [
  { icon: Home, label: "Dashboards", href: "/" },
  { icon: ShoppingCart, label: "Sales", href: "/sales" },
  { icon: Users, label: "Customers", href: "/customers" },
  {
    icon: Package,
    label: "Apps",
    submenu: [
      {
        label: "Ecommerce",
        items: [
          { label: "Add Products", href: "/apps/ecommerce/add-products" },
          { label: "Cart", href: "/apps/ecommerce/cart" },
          { label: "Checkout", href: "/apps/ecommerce/checkout" },
          { label: "Edit Products", href: "/apps/ecommerce/edit-products" },
          { label: "Order Details", href: "/apps/ecommerce/order-details" },
          { label: "Orders", href: "/apps/ecommerce/orders" },
          { label: "Products", href: "/apps/ecommerce/products" },
          { label: "Product Details", href: "/apps/ecommerce/product-details" },
          { label: "Products List", href: "/apps/ecommerce/products-list" },
          { label: "Wishlist", href: "/apps/ecommerce/wishlist" },
        ],
      },
      { label: "Full Calendar", href: "/apps/full-calendar" },
      { label: "Gallery", href: "/apps/gallery" },
    ],
  },
  { icon: FileText, label: "CRM", href: "/crm" },
  { icon: BarChart3, label: "HRM", href: "/hrm" },
  { icon: Layers, label: "NFT", href: "/nft" },
  { icon: CreditCard, label: "Crypto", href: "/crypto" },
  { icon: Calendar, label: "Jobs", href: "/jobs" },
  { icon: Grid, label: "Projects", href: "/projects" },
  { icon: Star, label: "Task", href: "/task" },
  { icon: Mail, label: "Mail", href: "/mail" },
  { icon: MessageSquare, label: "Chat", href: "/chat" },
  { icon: FileText, label: "Invoices", href: "/invoices" },
  { icon: CreditCard, label: "POS System", href: "/pos" },
  { icon: Settings, label: "Settings", href: "/settings" },
]

export function Sidebar() {
  const pathname = usePathname()
  const [expandedMenus, setExpandedMenus] = useState<{ [key: string]: boolean }>({
    Apps: true,
    Ecommerce: true,
  })

  const toggleMenu = (label: string) => {
    setExpandedMenus((prev) => ({ ...prev, [label]: !prev[label] }))
  }

  return (
    <aside className="w-64 bg-[#1e293b] text-gray-300 h-screen fixed left-0 top-0 overflow-y-auto">
      <div className="p-6">
        <div className="flex items-center gap-2 mb-8">
          <div className="w-8 h-8 rounded-lg bg-purple-600 flex items-center justify-center">
            <span className="text-white font-bold text-sm">X</span>
          </div>
          <span className="text-white font-semibold text-xl">xintra</span>
        </div>

        <nav className="space-y-1">
          {menuItems.map((item, index) => {
            if (item.submenu) {
              const isExpanded = expandedMenus[item.label]
              return (
                <div key={index}>
                  <button
                    onClick={() => toggleMenu(item.label)}
                    className="flex items-center justify-between w-full px-3 py-2.5 rounded-lg text-gray-400 hover:bg-[#2d3748] hover:text-white transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <item.icon className="w-5 h-5" />
                      <span className="text-sm">{item.label}</span>
                    </div>
                    {isExpanded ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                  </button>
                  {isExpanded && (
                    <div className="ml-4 mt-1 space-y-1">
                      {item.submenu.map((subItem, subIndex) => {
                        if ("items" in subItem) {
                          const isSubExpanded = expandedMenus[subItem.label]
                          return (
                            <div key={subIndex}>
                              <button
                                onClick={() => toggleMenu(subItem.label)}
                                className="flex items-center justify-between w-full px-3 py-2 rounded-lg text-gray-400 hover:bg-[#2d3748] hover:text-white transition-colors text-sm"
                              >
                                <span>{subItem.label}</span>
                                {isSubExpanded ? (
                                  <ChevronDown className="w-4 h-4" />
                                ) : (
                                  <ChevronRight className="w-4 h-4" />
                                )}
                              </button>
                              {isSubExpanded && (
                                <div className="ml-4 mt-1 space-y-1">
                                  {subItem.items.map((nestedItem, nestedIndex) => {
                                    const isActive = pathname === nestedItem.href
                                    return (
                                      <Link
                                        key={nestedIndex}
                                        href={nestedItem.href}
                                        className={`block px-3 py-2 rounded-lg text-sm transition-colors ${
                                          isActive
                                            ? "bg-[#2d3748] text-white"
                                            : "text-gray-400 hover:bg-[#2d3748] hover:text-white"
                                        }`}
                                      >
                                        {nestedItem.label}
                                      </Link>
                                    )
                                  })}
                                </div>
                              )}
                            </div>
                          )
                        }
                        return (
                          <Link
                            key={subIndex}
                            href={subItem.href}
                            className="block px-3 py-2 rounded-lg text-sm text-gray-400 hover:bg-[#2d3748] hover:text-white transition-colors"
                          >
                            {subItem.label}
                          </Link>
                        )
                      })}
                    </div>
                  )}
                </div>
              )
            }

            const isActive = pathname === item.href
            return (
              <Link
                key={index}
                href={item.href}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${
                  isActive ? "bg-[#2d3748] text-white" : "text-gray-400 hover:bg-[#2d3748] hover:text-white"
                }`}
              >
                <item.icon className="w-5 h-5" />
                <span className="text-sm">{item.label}</span>
              </Link>
            )
          })}
        </nav>
      </div>
    </aside>
  )
}
