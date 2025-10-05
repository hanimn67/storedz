"use client"

import { CheckCircle, Package, MapPin, Phone, User, Calendar } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"

interface OrderDetails {
  orderNumber: string
  customerInfo: {
    fullName: string
    phone: string
    state: string
    municipality: string
    address: string
  }
  items: Array<{
    id: number
    name: string
    price: number
    quantity: number
    image: string
  }>
  total: number
  discount: number
  finalTotal: number
}

interface OrderConfirmationModalProps {
  isOpen: boolean
  onClose: () => void
  orderDetails: OrderDetails
}

export function OrderConfirmationModal({ isOpen, onClose, orderDetails }: OrderConfirmationModalProps) {
  if (!isOpen) return null

  const estimatedDelivery = new Date()
  estimatedDelivery.setDate(estimatedDelivery.getDate() + 3)

  const sendWhatsAppConfirmation = () => {
    const message = `🛍️ *تأكيد الطلب - Order Confirmation*

📋 *رقم الطلب / Order Number:* ${orderDetails.orderNumber}

👤 *معلومات العميل / Customer Info:*
• الاسم: ${orderDetails.customerInfo.fullName}
• الهاتف: ${orderDetails.customerInfo.phone}
• العنوان: ${orderDetails.customerInfo.state}, ${orderDetails.customerInfo.municipality}

📦 *تفاصيل الطلب / Order Details:*
${orderDetails.items.map((item) => `• ${item.name} - الكمية: ${item.quantity} - ${(item.price * item.quantity).toLocaleString()} دج`).join("\n")}

💰 *المجموع النهائي / Total:* ${orderDetails.finalTotal.toLocaleString()} دج

🚚 *التوصيل المتوقع / Expected Delivery:* ${estimatedDelivery.toLocaleDateString("ar-DZ")}

✅ تم تأكيد طلبك بنجاح! سيتم التواصل معك قريباً.
Your order has been confirmed successfully! We will contact you soon.

شكراً لاختيارك Storewaydz 🙏`

    const whatsappUrl = `https://wa.me/213555123456?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, "_blank")
  }

  return (
    <>
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/50 z-50 transition-opacity" onClick={onClose} />

      {/* Modal */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div className="bg-background rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
          <div className="p-6">
            {/* Success Header */}
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-8 h-8 text-green-600" />
              </div>
              <h2 className="text-2xl font-bold text-green-600 mb-2">تم تأكيد طلبك بنجاح!</h2>
              <p className="text-muted-foreground">شكراً لك، سيتم التواصل معك قريباً لتأكيد التوصيل</p>
            </div>

            {/* Order Number */}
            <Card className="mb-6">
              <CardContent className="p-4">
                <div className="text-center">
                  <p className="text-sm text-muted-foreground mb-1">رقم الطلب</p>
                  <p className="text-2xl font-bold font-mono text-primary">{orderDetails.orderNumber}</p>
                  <Badge className="mt-2">احتفظ بهذا الرقم للمتابعة</Badge>
                </div>
              </CardContent>
            </Card>

            <div className="grid md:grid-cols-2 gap-6">
              {/* Customer Information */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center text-lg">
                    <User className="w-5 h-5 mr-2" />
                    معلومات العميل
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <User className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm">{orderDetails.customerInfo.fullName}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Phone className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm">{orderDetails.customerInfo.phone}</span>
                  </div>
                  <div className="flex items-start space-x-2">
                    <MapPin className="w-4 h-4 text-muted-foreground mt-0.5" />
                    <div className="text-sm">
                      <p>{orderDetails.customerInfo.state}</p>
                      <p>{orderDetails.customerInfo.municipality}</p>
                      <p className="text-muted-foreground">{orderDetails.customerInfo.address}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Delivery Information */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center text-lg">
                    <Package className="w-5 h-5 mr-2" />
                    معلومات التوصيل
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <Calendar className="w-4 h-4 text-muted-foreground" />
                    <div className="text-sm">
                      <p>التوصيل المتوقع</p>
                      <p className="text-primary font-medium">{estimatedDelivery.toLocaleDateString("ar-DZ")}</p>
                    </div>
                  </div>
                  <div className="text-sm space-y-1">
                    <p className="flex items-center">
                      <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                      دفع عند الاستلام
                    </p>
                    <p className="flex items-center">
                      <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                      توصيل مجاني
                    </p>
                    <p className="flex items-center">
                      <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                      ضمان الجودة
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Order Items */}
            <Card className="mt-6">
              <CardHeader>
                <CardTitle>تفاصيل الطلب</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {orderDetails.items.map((item) => (
                    <div key={item.id} className="flex items-center space-x-3">
                      <img
                        src={item.image || "/placeholder.svg"}
                        alt={item.name}
                        className="w-12 h-12 object-cover rounded-md"
                      />
                      <div className="flex-1">
                        <p className="font-medium text-sm">{item.name}</p>
                        <p className="text-xs text-muted-foreground">الكمية: {item.quantity}</p>
                      </div>
                      <p className="font-bold text-sm">{(item.price * item.quantity).toLocaleString()} دج</p>
                    </div>
                  ))}
                </div>

                <Separator className="my-4" />

                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>المجموع الفرعي:</span>
                    <span>{orderDetails.total.toLocaleString()} دج</span>
                  </div>
                  {orderDetails.discount > 0 && (
                    <div className="flex justify-between text-sm text-green-600">
                      <span>الخصم:</span>
                      <span>-{((orderDetails.total * orderDetails.discount) / 100).toLocaleString()} دج</span>
                    </div>
                  )}
                  <div className="flex justify-between text-sm">
                    <span>التوصيل:</span>
                    <span className="text-green-600">مجاني</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between font-bold">
                    <span>المجموع النهائي:</span>
                    <span className="text-primary">{orderDetails.finalTotal.toLocaleString()} دج</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Action Buttons */}
            <div className="flex gap-3 mt-6">
              <Button onClick={onClose} className="flex-1">
                متابعة التسوق
              </Button>
              <Button onClick={sendWhatsAppConfirmation} className="flex-1 bg-green-600 hover:bg-green-700">
                📱 إرسال للواتساب
              </Button>
              <Button variant="outline" onClick={() => window.print()} className="flex-1">
                طباعة الطلب
              </Button>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
