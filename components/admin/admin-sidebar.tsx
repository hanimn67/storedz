"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Package, BarChart3, Settings, Users, Phone, Share2, HeadphonesIcon } from "lucide-react"

interface AdminSidebarProps {
  activeTab: string
  onTabChange: (tab: string) => void
}

export function AdminSidebar({ activeTab, onTabChange }: AdminSidebarProps) {
  const menuItems = [
    {
      id: "products",
      label: "إدارة المنتجات",
      labelEn: "Product Management",
      icon: Package,
    },
    {
      id: "orders",
      label: "إحصائيات الطلبات",
      labelEn: "Order Statistics",
      icon: BarChart3,
    },
    {
      id: "contact",
      label: "معلومات التواصل",
      labelEn: "Contact Information",
      icon: Phone,
    },
    {
      id: "social",
      label: "وسائل التواصل",
      labelEn: "Social Media",
      icon: Share2,
    },
    {
      id: "customer-service",
      label: "خدمة العملاء",
      labelEn: "Customer Service",
      icon: HeadphonesIcon,
    },
    {
      id: "customers",
      label: "العملاء",
      labelEn: "Customers",
      icon: Users,
    },
    {
      id: "settings",
      label: "الإعدادات",
      labelEn: "Settings",
      icon: Settings,
    },
  ]

  return (
    <aside className="w-64 bg-muted/30 min-h-screen p-4">
      <Card className="p-4">
        <nav className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon
            return (
              <Button
                key={item.id}
                variant={activeTab === item.id ? "default" : "ghost"}
                className="w-full justify-start"
                onClick={() => onTabChange(item.id)}
              >
                <Icon className="w-4 h-4 mr-3" />
                <div className="text-left">
                  <div className="font-medium">{item.label}</div>
                  <div className="text-xs text-muted-foreground">{item.labelEn}</div>
                </div>
              </Button>
            )
          })}
        </nav>
      </Card>
    </aside>
  )
}
