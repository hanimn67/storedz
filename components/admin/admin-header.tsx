"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Store, User, LogOut, Home } from "lucide-react"
import Link from "next/link"

export function AdminHeader() {
  return (
    <header className="border-b bg-white">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Store className="w-8 h-8 text-primary" />
              <div>
                <h1 className="text-xl font-bold">لوحة التحكم</h1>
                <p className="text-sm text-muted-foreground">Admin Dashboard</p>
              </div>
            </div>
            <Badge variant="secondary">البائع / Vendeur</Badge>
          </div>

          <div className="flex items-center space-x-3">
            <Link href="/">
              <Button variant="outline" size="sm">
                <Home className="w-4 h-4 mr-2" />
                العودة للمتجر
              </Button>
            </Link>
            <Button variant="ghost" size="sm">
              <User className="w-4 h-4 mr-2" />
              الملف الشخصي
            </Button>
            <Button variant="ghost" size="sm">
              <LogOut className="w-4 h-4 mr-2" />
              تسجيل الخروج
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}
