"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { MapPin, User, CreditCard, Percent } from "lucide-react"
import { useCart } from "@/components/cart-context"
import { algerianStates } from "@/lib/algerian-data"
import { OrderConfirmationModal } from "@/components/order-confirmation-modal"

export function OrderForm() {
  const { items, total, clearCart } = useCart()
  const [selectedState, setSelectedState] = useState("")
  const [selectedMunicipality, setSelectedMunicipality] = useState("")
  const [orderNumber, setOrderNumber] = useState("")
  const [couponCode, setCouponCode] = useState("")
  const [discount, setDiscount] = useState(0)
  const [showConfirmation, setShowConfirmation] = useState(false)
  const [confirmedOrder, setConfirmedOrder] = useState<any>(null)
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    address: "",
    notes: "",
  })

  const generateOrderNumber = () => {
    const number = "DZ" + Date.now().toString().slice(-8)
    setOrderNumber(number)
  }

  const applyCoupon = () => {
    const coupons = {
      WELCOME10: 10,
      SAVE20: 20,
      FIRST15: 15,
      ALGERIA25: 25,
    }

    const discountPercent = coupons[couponCode as keyof typeof coupons] || 0
    setDiscount(discountPercent)
  }

  const discountAmount = (total * discount) / 100
  const finalTotal = total - discountAmount

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const finalOrderNumber = orderNumber || "DZ" + Date.now().toString().slice(-8)
    if (!orderNumber) setOrderNumber(finalOrderNumber)

    const selectedStateData = algerianStates.find((state) => state.code === selectedState)
    const stateName = selectedStateData ? `${selectedStateData.name} - ${selectedStateData.nameAr}` : selectedState

    const orderDetails = {
      orderNumber: finalOrderNumber,
      customerInfo: {
        fullName: formData.fullName,
        phone: formData.phone,
        state: stateName,
        municipality: selectedMunicipality,
        address: formData.address,
      },
      items: items,
      total: total,
      discount: discount,
      finalTotal: finalTotal,
    }

    const sendWhatsAppNotification = () => {
      const message = `🛍️ *طلب جديد - New Order*

📋 *رقم الطلب:* ${finalOrderNumber}

👤 *معلومات العميل:*
• الاسم: ${formData.fullName}
• الهاتف: ${formData.phone}
• العنوان: ${stateName}, ${selectedMunicipality}
• التفاصيل: ${formData.address}

📦 *المنتجات:*
${items.map((item) => `• ${item.name} - الكمية: ${item.quantity} - ${(item.price * item.quantity).toLocaleString()} دج`).join("\n")}

💰 *المجموع الفرعي:* ${total.toLocaleString()} دج
${discount > 0 ? `🎯 *الخصم:* ${discount}% (-${((total * discount) / 100).toLocaleString()} دج)\n` : ""}💰 *المجموع النهائي:* ${finalTotal.toLocaleString()} دج

🚚 *طريقة الدفع:* دفع عند الاستلام
${formData.notes ? `📝 *ملاحظات:* ${formData.notes}\n` : ""}
تاريخ الطلب: ${new Date().toLocaleDateString("ar-DZ")}`

      const whatsappUrl = `https://wa.me/213555123456?text=${encodeURIComponent(message)}`
      window.open(whatsappUrl, "_blank")
    }

    setConfirmedOrder(orderDetails)
    setShowConfirmation(true)
    clearCart()

    // Send WhatsApp notification automatically
    setTimeout(sendWhatsAppNotification, 1000)

    setFormData({
      fullName: "",
      phone: "",
      address: "",
      notes: "",
    })
    setSelectedState("")
    setSelectedMunicipality("")
    setOrderNumber("")
    setCouponCode("")
    setDiscount(0)
  }

  const selectedStateData = algerianStates.find((state) => state.code === selectedState)
  const municipalities = selectedStateData?.municipalities || []

  if (items.length === 0) {
    return null
  }

  return (
    <>
      <section id="order" className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge className="mb-4">إتمام الطلب / Finaliser la commande</Badge>
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">أكمل طلبك الآن</h2>
            <p className="text-muted-foreground text-lg">دفع آمن عند الاستلام في جميع أنحاء الجزائر</p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Order Form */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <User className="w-5 h-5 mr-2" />
                  معلومات الطلب
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Personal Information */}
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="fullName">الاسم الكامل *</Label>
                      <Input
                        id="fullName"
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        placeholder="أدخل اسمك الكامل"
                        required
                      />
                    </div>

                    <div>
                      <Label htmlFor="phone">رقم الهاتف *</Label>
                      <Input
                        id="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="0555 123 456"
                        required
                      />
                    </div>
                  </div>

                  {/* Location Selection */}
                  <div className="space-y-4">
                    <div>
                      <Label>الولاية *</Label>
                      <Select value={selectedState} onValueChange={setSelectedState}>
                        <SelectTrigger>
                          <SelectValue placeholder="اختر الولاية" />
                        </SelectTrigger>
                        <SelectContent>
                          {algerianStates.map((state) => (
                            <SelectItem key={state.code} value={state.code}>
                              {state.name} - {state.nameAr}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label>البلدية *</Label>
                      <Select
                        value={selectedMunicipality}
                        onValueChange={setSelectedMunicipality}
                        disabled={!selectedState}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="اختر البلدية" />
                        </SelectTrigger>
                        <SelectContent>
                          {municipalities.map((municipality) => (
                            <SelectItem key={municipality} value={municipality}>
                              {municipality}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label htmlFor="address">العنوان التفصيلي *</Label>
                      <Textarea
                        id="address"
                        value={formData.address}
                        onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                        placeholder="أدخل عنوانك التفصيلي..."
                        required
                      />
                    </div>
                  </div>

                  {/* Coupon Code */}
                  <div className="space-y-4">
                    <Label>كود الخصم (اختياري)</Label>
                    <div className="flex gap-2">
                      <Input
                        value={couponCode}
                        onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                        placeholder="أدخل كود الخصم"
                      />
                      <Button type="button" variant="outline" onClick={applyCoupon}>
                        <Percent className="w-4 h-4 mr-2" />
                        تطبيق
                      </Button>
                    </div>
                    {discount > 0 && <Badge className="bg-green-100 text-green-800">تم تطبيق خصم {discount}%</Badge>}
                  </div>

                  {/* Order Number Generation */}
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <Label>رقم الطلب</Label>
                      <Button type="button" variant="outline" size="sm" onClick={generateOrderNumber}>
                        إنشاء رقم
                      </Button>
                    </div>
                    {orderNumber && (
                      <div className="p-3 bg-muted rounded-lg">
                        <p className="font-mono text-lg font-bold text-primary">{orderNumber}</p>
                      </div>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="notes">ملاحظات إضافية</Label>
                    <Textarea
                      id="notes"
                      value={formData.notes}
                      onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                      placeholder="أي ملاحظات خاصة بالطلب..."
                    />
                  </div>

                  <Button type="submit" className="w-full" size="lg">
                    <CreditCard className="w-5 h-5 mr-2" />
                    تأكيد الطلب - دفع عند الاستلام
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Order Summary */}
            <Card>
              <CardHeader>
                <CardTitle>ملخص الطلب</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {items.map((item) => (
                  <div key={item.id} className="flex items-center space-x-4">
                    <img
                      src={item.image || "/placeholder.svg"}
                      alt={item.name}
                      className="w-16 h-16 object-cover rounded-lg"
                    />
                    <div className="flex-1">
                      <h4 className="font-medium">{item.name}</h4>
                      <p className="text-sm text-muted-foreground">الكمية: {item.quantity}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold">{(item.price * item.quantity).toLocaleString()} دج</p>
                    </div>
                  </div>
                ))}

                <Separator />

                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>المجموع الفرعي:</span>
                    <span>{total.toLocaleString()} دج</span>
                  </div>

                  {discount > 0 && (
                    <div className="flex justify-between text-green-600">
                      <span>الخصم ({discount}%):</span>
                      <span>-{discountAmount.toLocaleString()} دج</span>
                    </div>
                  )}

                  <div className="flex justify-between">
                    <span>التوصيل:</span>
                    <span className="text-green-600">مجاني</span>
                  </div>

                  <Separator />

                  <div className="flex justify-between text-lg font-bold">
                    <span>المجموع النهائي:</span>
                    <span className="text-primary">{finalTotal.toLocaleString()} دج</span>
                  </div>
                </div>

                <div className="bg-muted p-4 rounded-lg">
                  <div className="flex items-center space-x-2 mb-2">
                    <MapPin className="w-4 h-4 text-primary" />
                    <span className="font-medium">معلومات التوصيل</span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    • توصيل مجاني لجميع الولايات
                    <br />• مدة التوصيل: 2-5 أيام عمل
                    <br />• دفع آمن عند الاستلام
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {confirmedOrder && (
        <OrderConfirmationModal
          isOpen={showConfirmation}
          onClose={() => setShowConfirmation(false)}
          orderDetails={confirmedOrder}
        />
      )}
    </>
  )
}
