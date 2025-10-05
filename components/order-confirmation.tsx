"use client"

import { useState } from "react"
import { CheckCircle, Package, MapPin, Clock, Truck, Home, ShoppingBag } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

interface OrderItem {
  id: number
  name: string
  price: number
  quantity: number
  image?: string
  category?: string
  size?: string
  color?: string
}

interface OrderConfirmationProps {
  isVisible: boolean
  onClose: () => void
  orderData: {
    orderNumber: string
    customerInfo: {
      fullName: string
      email: string
      phone: string
      state: string
      municipality: string
      address: string
    }
    items: OrderItem[]
    subtotal: number
    discount: number
    total: number
    orderDate: string
  }
}

export function OrderConfirmation({ isVisible, onClose, orderData }: OrderConfirmationProps) {
  const [itemVariants, setItemVariants] = useState<{
    [key: number]: { size?: string; color?: string; quantity: number }
  }>({})

  const productVariants = {
    1: { sizes: ["صغير", "متوسط", "كبير"], colors: ["أحمر", "أزرق", "أخضر", "أسود"] },
    2: { sizes: ["صغير", "متوسط"], colors: ["بني", "بيج", "ذهبي"] },
    4: { sizes: ["متوسط", "كبير"], colors: ["أبيض", "كريمي"] },
  }

  const updateItemVariant = (itemId: number, field: string, value: string | number) => {
    setItemVariants((prev) => ({
      ...prev,
      [itemId]: {
        ...prev[itemId],
        [field]: value,
        quantity: prev[itemId]?.quantity || 1,
      },
    }))
  }

  const getItemVariant = (itemId: number) => {
    return itemVariants[itemId] || { quantity: 1 }
  }

  if (!isVisible) return null

  const deliverySteps = [
    {
      title: "Order Confirmed",
      titleAr: "تم تأكيد الطلب",
      description: "Your order has been received and confirmed",
      descriptionAr: "تم استلام وتأكيد طلبك",
      icon: CheckCircle,
      status: "completed",
    },
    {
      title: "Processing",
      titleAr: "قيد المعالجة",
      description: "We're preparing your items for shipment",
      descriptionAr: "نحن نحضر منتجاتك للشحن",
      icon: Package,
      status: "current",
    },
    {
      title: "Shipped",
      titleAr: "تم الشحن",
      description: "Your order will be on its way soon",
      descriptionAr: "سيكون طلبك في الطريق قريباً",
      icon: Truck,
      status: "pending",
    },
    {
      title: "Delivered",
      titleAr: "تم التوصيل",
      description: "Expected delivery in 2-5 business days",
      descriptionAr: "التوصيل المتوقع خلال 2-5 أيام عمل",
      icon: Home,
      status: "pending",
    },
  ]

  return (
    <div className="fixed inset-0 bg-background z-50 overflow-y-auto">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-12 h-12 text-green-600" />
          </div>
          <h1 className="text-3xl font-bold mb-2">Order Confirmed!</h1>
          <p className="text-muted-foreground">Thank you for your purchase. Your order has been placed successfully.</p>
        </div>

        {/* Order Details */}
        <Card className="mb-6">
          <CardHeader>
            <div className="flex justify-between items-center">
              <CardTitle>Order Details</CardTitle>
              <div className="text-right">
                <p className="text-sm text-muted-foreground">Order ID</p>
                <p className="font-mono font-bold">{orderData.orderNumber}</p>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-6">
              {/* Delivery Information */}
              <div>
                <div className="flex items-center mb-3">
                  <MapPin className="w-5 h-5 mr-2" />
                  <h3 className="font-semibold">Delivery Information</h3>
                </div>
                <div className="space-y-2 text-sm">
                  <div>
                    <span className="font-medium">Name:</span> {orderData.customerInfo.fullName}
                  </div>
                  <div>
                    <span className="font-medium">Email:</span> {orderData.customerInfo.email}
                  </div>
                  <div>
                    <span className="font-medium">Phone:</span> {orderData.customerInfo.phone}
                  </div>
                  <div>
                    <span className="font-medium">State:</span> {orderData.customerInfo.state}
                  </div>
                  <div>
                    <span className="font-medium">Municipality:</span> {orderData.customerInfo.municipality}
                  </div>
                  <div>
                    <span className="font-medium">Address:</span> {orderData.customerInfo.address}
                  </div>
                </div>
              </div>

              {/* Order Summary */}
              <div>
                <div className="flex items-center mb-3">
                  <ShoppingBag className="w-5 h-5 mr-2" />
                  <h3 className="font-semibold">Order Summary</h3>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Order Date:</span>
                    <span>{orderData.orderDate}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Items:</span>
                    <span>{orderData.items.length} products</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Subtotal:</span>
                    <span>{orderData.subtotal.toLocaleString()} DZ</span>
                  </div>
                  {orderData.discount > 0 && (
                    <div className="flex justify-between text-green-600">
                      <span>Discount:</span>
                      <span>-{((orderData.subtotal * orderData.discount) / 100).toLocaleString()} DZ</span>
                    </div>
                  )}
                  <div className="flex justify-between font-bold text-lg text-primary border-t pt-2">
                    <span>Total:</span>
                    <span className="text-green-600">{orderData.total.toLocaleString()} DZ</span>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Ordered Items with Variant Selection */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Ordered Items - Select Your Options</CardTitle>
            <p className="text-sm text-muted-foreground">Please choose size, color, and quantity for each item</p>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {orderData.items.map((item) => {
                const hasVariants = productVariants[item.id as keyof typeof productVariants]
                const variant = getItemVariant(item.id)

                return (
                  <div key={item.id} className="border rounded-lg p-6">
                    <div className="flex items-start space-x-4 mb-4">
                      <img
                        src={item.image || "/placeholder.svg"}
                        alt={item.name}
                        className="w-20 h-20 object-cover rounded-md"
                      />
                      <div className="flex-1">
                        <h4 className="font-medium text-lg">{item.name}</h4>
                        <p className="text-sm text-muted-foreground">{item.category || "Home & Garden"}</p>
                        <p className="text-lg font-bold text-primary mt-2">{item.price.toLocaleString()} DZ</p>
                      </div>
                    </div>

                    {hasVariants && (
                      <div className="grid md:grid-cols-3 gap-4 mb-4 p-4 bg-muted/30 rounded-lg">
                        <h5 className="md:col-span-3 font-semibold text-primary mb-2">اختر خيارات المنتج:</h5>

                        {/* Size Selection */}
                        {hasVariants.sizes && (
                          <div>
                            <Label className="text-sm font-medium mb-2 block">الحجم / Size:</Label>
                            <Select onValueChange={(value) => updateItemVariant(item.id, "size", value)}>
                              <SelectTrigger className="w-full">
                                <SelectValue placeholder="اختر الحجم" />
                              </SelectTrigger>
                              <SelectContent>
                                {hasVariants.sizes.map((size) => (
                                  <SelectItem key={size} value={size}>
                                    {size}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </div>
                        )}

                        {/* Color Selection */}
                        {hasVariants.colors && (
                          <div>
                            <Label className="text-sm font-medium mb-2 block">اللون / Color:</Label>
                            <Select onValueChange={(value) => updateItemVariant(item.id, "color", value)}>
                              <SelectTrigger className="w-full">
                                <SelectValue placeholder="اختر اللون" />
                              </SelectTrigger>
                              <SelectContent>
                                {hasVariants.colors.map((color) => (
                                  <SelectItem key={color} value={color}>
                                    {color}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </div>
                        )}

                        {/* Quantity Selection */}
                        <div>
                          <Label className="text-sm font-medium mb-2 block">الكمية / Quantity:</Label>
                          <div className="flex items-center space-x-2">
                            <Button
                              variant="outline"
                              size="sm"
                              className="w-10 h-10 bg-transparent"
                              onClick={() => {
                                const current = variant.quantity
                                if (current > 1) updateItemVariant(item.id, "quantity", current - 1)
                              }}
                            >
                              -
                            </Button>
                            <Input
                              type="number"
                              min="1"
                              value={variant.quantity}
                              onChange={(e) =>
                                updateItemVariant(item.id, "quantity", Number.parseInt(e.target.value) || 1)
                              }
                              className="w-20 text-center font-semibold"
                            />
                            <Button
                              variant="outline"
                              size="sm"
                              className="w-10 h-10 bg-transparent"
                              onClick={() => {
                                const current = variant.quantity
                                updateItemVariant(item.id, "quantity", current + 1)
                              }}
                            >
                              +
                            </Button>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Selected Options Summary */}
                    <div className="flex justify-between items-center pt-4 border-t">
                      <div className="text-sm">
                        {variant.size && (
                          <span className="mr-4">
                            Size: <strong>{variant.size}</strong>
                          </span>
                        )}
                        {variant.color && (
                          <span className="mr-4">
                            Color: <strong>{variant.color}</strong>
                          </span>
                        )}
                        <span>
                          Quantity: <strong>{variant.quantity}</strong>
                        </span>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-lg">{(item.price * variant.quantity).toLocaleString()} DZ</p>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>

        {/* Delivery Timeline */}
        <Card className="mb-8">
          <CardHeader>
            <div className="flex items-center">
              <Clock className="w-5 h-5 mr-2" />
              <CardTitle>Delivery Timeline</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {deliverySteps.map((step, index) => {
                const Icon = step.icon
                return (
                  <div key={index} className="flex items-start space-x-4">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        step.status === "completed"
                          ? "bg-green-100 text-green-600"
                          : step.status === "current"
                            ? "bg-yellow-100 text-yellow-600"
                            : "bg-gray-100 text-gray-400"
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium">{step.title}</h4>
                      <p className="text-sm text-muted-foreground">{step.description}</p>
                    </div>
                    {step.status === "completed" && (
                      <Badge variant="secondary" className="bg-green-100 text-green-700">
                        ✓
                      </Badge>
                    )}
                    {step.status === "current" && (
                      <Badge variant="secondary" className="bg-yellow-100 text-yellow-700">
                        ●
                      </Badge>
                    )}
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>

        {/* Continue Shopping Button */}
        <div className="text-center">
          <Button onClick={onClose} size="lg" className="px-8">
            Continue Shopping
          </Button>
          <p className="text-sm text-muted-foreground mt-4">
            We'll send you updates about your order to {orderData.customerInfo.email}
          </p>
        </div>
      </div>
    </div>
  )
}
