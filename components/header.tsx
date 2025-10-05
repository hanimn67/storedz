"use client"

import { useState } from "react"
import { ShoppingCart, Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useCart } from "@/components/cart-context"
import { CartDrawer } from "@/components/cart-drawer"
import { StoreIcon } from "@/components/store-icon"

interface HeaderProps {
  onCheckout?: () => void
}

export function Header({ onCheckout }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isCartOpen, setIsCartOpen] = useState(false)
  const { items } = useCart()

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0)

  const handleCheckout = () => {
    if (onCheckout) {
      onCheckout()
    } else {
      const orderSection = document.getElementById("order")
      if (orderSection) {
        orderSection.scrollIntoView({ behavior: "smooth" })
      }
    }
  }

  return (
    <>
      <header className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <StoreIcon className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">Storewaydz</h1>
                <p className="text-sm text-muted-foreground">Online Store</p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-6">
              <a href="#products" className="text-foreground hover:text-primary transition-colors">
                المنتجات / Produits
              </a>
              <a href="#order" className="text-foreground hover:text-primary transition-colors">
                طلب / Commander
              </a>
              <a href="#about" className="text-foreground hover:text-primary transition-colors">
                حول / À propos
              </a>
            </nav>

            {/* Cart and Mobile Menu */}
            <div className="flex items-center space-x-4">
              <Button
                variant="outline"
                size="sm"
                className="relative bg-transparent"
                onClick={() => setIsCartOpen(true)}
              >
                <ShoppingCart className="w-4 h-4" />
                {totalItems > 0 && (
                  <Badge className="absolute -top-2 -right-2 h-5 w-5 flex items-center justify-center p-0 text-xs">
                    {totalItems}
                  </Badge>
                )}
              </Button>

              <Button variant="ghost" size="sm" className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                {isMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              </Button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <nav className="md:hidden mt-4 pb-4 border-t border-border pt-4">
              <div className="flex flex-col space-y-2">
                <a href="#products" className="text-foreground hover:text-primary transition-colors py-2">
                  المنتجات / Produits
                </a>
                <a href="#order" className="text-foreground hover:text-primary transition-colors py-2">
                  طلب / Commander
                </a>
                <a href="#about" className="text-foreground hover:text-primary transition-colors py-2">
                  حول / À propos
                </a>
              </div>
            </nav>
          )}
        </div>
      </header>

      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} onCheckout={handleCheckout} />
    </>
  )
}
