"use client"
import { X, Package, MapPin, User, Plus, Minus } from "lucide-react"
import type React from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useCart } from "@/components/cart-context"
import { algerianStates } from "@/lib/algerian-data"
import { useState } from "react"
// --- استيراد الأدوات اللازمة للوظائف الجديدة ---
import { supabase } from "@/lib/supabaseClient"
import { toast } from "sonner"

interface CheckoutSectionProps {
  isVisible: boolean
  onClose: () => void
  onOrderConfirmed: (orderData: any) => void
}

export function CheckoutSection({ isVisible, onClose, onOrderConfirmed }: CheckoutSectionProps) {
  const { items, total, clearCart } = useCart()
  const [selectedState, setSelectedState] = useState("")
  const [itemVariants, setItemVariants] = useState<{
    [key: number]: { size?: string; color?: string; quantity: number }
  }>({})
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    address: "",
    municipality: "",
    couponCode: "",
  })
  const [discount, setDiscount] = useState(0)
  const [isSubmitting, setIsSubmitting] = useState(false)

  if (!isVisible) return null

  // --- كل الدوال المساعدة تبقى كما هي ---
  const productVariants = {
    1: { sizes: ["صغير", "متوسط", "كبير"], colors: ["أحمر", "أزرق", "أخضر", "أسود"] },
    2: { sizes: ["صغير", "متوسط"], colors: ["بني", "بيج", "ذهبي"] },
    3: { sizes: ["متوسط", "كبير"], colors: ["أبيض", "كريمي"] },
    4: { sizes: ["صغير", "متوسط", "كبير"], colors: ["أسود", "رمادي", "أبيض"] },
  }
  const updateItemVariant = (itemId: number, field: string, value: string | number) => { setItemVariants((prev) => ({ ...prev, [itemId]: { ...prev[itemId], [field]: value, ...(prev[itemId] ? {} : { quantity: 1 }), }, })) }
  const getItemVariant = (itemId: number) => { return itemVariants[itemId] || { quantity: 1 } }
  const calculateTotal = () => { return items.reduce((sum, item) => { const variant = getItemVariant(item.id); return sum + item.price * variant.quantity }, 0) }
  const dynamicTotal = calculateTotal()
  const coupons: { [key: string]: number } = { WELCOME10: 10, SAVE20: 20, FIRST15: 15, ALGERIA25: 25, }
  const applyCoupon = () => { const couponValue = coupons[formData.couponCode.toUpperCase()]; if (couponValue) { setDiscount(couponValue) } }
  const discountAmount = (dynamicTotal * discount) / 100
  const finalTotal = dynamicTotal - discountAmount
  const selectedStateData = algerianStates.find((state) => state.name === selectedState)


  // --- ## دالة تأكيد الطلب المحدثة والمدمجة ## ---
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const orderForDB = {
      customer_name: formData.fullName,
      customer_phone: formData.phone,
      customer_state: selectedState,
      customer_municipality: formData.municipality,
      street_address: formData.address,
      products: items.map(item => ({ ...item, ...getItemVariant(item.id) })),
      total_price: finalTotal,
      status: 'new'
    };

    const { data: newOrderData, error: insertError } = await supabase
      .from('orders')
      .insert([orderForDB])
      .select()
      .single();

    if (insertError) {
      toast.error('حدث خطأ أثناء تأكيد الطلب. يرجى المحاولة مرة أخرى.');
      
      // ## السطر الجديد والمهم هنا ##
      // هذا السطر سيظهر لنا تفاصيل الخطأ الحقيقية من قاعدة البيانات
      console.error('Detailed Supabase Error:', JSON.stringify(insertError, null, 2));
      
      setIsSubmitting(false);
      return;
    }
    
    try {
      await supabase.functions.invoke('telegram-notifier', { body: newOrderData });
    } catch (functionError) {
      console.error("Error invoking Telegram function:", functionError);
    }

    clearCart();
    onOrderConfirmed(newOrderData);
    setIsSubmitting(false);
};

    
    // --- تم حذف إشعار الواتساب بناءً على طلبك السابق ---

    clearCart();
    onOrderConfirmed(newOrderData);
    setIsSubmitting(false);
  };

  return (
    <div className="fixed inset-0 bg-background z-50 overflow-y-auto">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-3">
            <Package className="w-6 h-6 text-primary" />
            <h1 className="text-2xl font-bold">إتمام الطلب الآن</h1>
          </div>
          <Button variant="ghost" onClick={onClose}>
            <X className="w-5 h-5" />
          </Button>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Order Summary */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Package className="w-5 h-5" />
                  <span>ملخص الطلب</span>
                  <Badge variant="secondary">{items.length} منتج</Badge>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {items.map((item) => {
                  const hasVariants = productVariants[item.id as keyof typeof productVariants]
                  const variant = getItemVariant(item.id)

                  return (
                    <div key={item.id} className="p-4 border rounded-lg space-y-4">
                      <div className="flex items-center space-x-3">
                        <img
                          src={item.image || "/placeholder.svg"}
                          alt={item.name}
                          className="w-16 h-16 object-cover rounded-md"
                        />
                        <div className="flex-1">
                          <h4 className="font-medium">{item.name}</h4>
                          <p className="text-primary font-bold">{item.price.toLocaleString()} دج</p>
                        </div>
                      </div>

                      {hasVariants && (
                        <div className="grid md:grid-cols-3 gap-3 p-3 bg-muted/30 rounded-lg">
                          <h5 className="md:col-span-3 font-semibold text-primary text-sm mb-2">اختر خيارات المنتج:</h5>

                          {/* Size Selection */}
                          {hasVariants.sizes && (
                            <div>
                              <Label className="text-xs font-medium mb-1 block">الحجم:</Label>
                              <Select onValueChange={(value) => updateItemVariant(item.id, "size", value)}>
                                <SelectTrigger className="h-8 text-sm">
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
                              <Label className="text-xs font-medium mb-1 block">اللون:</Label>
                              <Select onValueChange={(value) => updateItemVariant(item.id, "color", value)}>
                                <SelectTrigger className="h-8 text-sm">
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

                           {/* ## قسم الكمية المحدث ## */}
                           <div>
                            <Label className="text-xs font-medium mb-1 block">الكمية:</Label>
                            <div className="flex items-center border rounded-md">
                              <Button
                                type="button" variant="ghost" size="sm" className="w-8 h-8"
                                disabled={variant.quantity <= 1}
                                onClick={() => updateItemVariant(item.id, "quantity", variant.quantity - 1)}
                              >
                                <Minus className="w-4 h-4" />
                              </Button>
                              <Input
                                type="number"
                                value={variant.quantity}
                                onChange={(e) => {
                                  const validQuantity = Math.max(1, Math.min(99, Number(e.target.value) || 1))
                                  updateItemVariant(item.id, "quantity", validQuantity)
                                }}
                                className="w-12 h-8 text-center border-l border-r rounded-none focus-visible:ring-0"
                              />
                              <Button
                                type="button" variant="ghost" size="sm" className="w-8 h-8"
                                disabled={variant.quantity >= 99}
                                onClick={() => updateItemVariant(item.id, "quantity", variant.quantity + 1)}
                              >
                                <Plus className="w-4 h-4" />
                              </Button>
                            </div>
                          </div>
                        </div>
                      )}

                      <div className="flex justify-between items-center pt-2 border-t">
                        <div className="text-xs text-muted-foreground">
                          {variant.size && <span className="mr-2">الحجم: {variant.size}</span>}
                          {variant.color && <span className="mr-2">اللون: {variant.color}</span>}
                          <span>الكمية: {variant.quantity}</span>
                        </div>
                        <p className="text-primary font-bold">{(item.price * variant.quantity).toLocaleString()} دج</p>
                      </div>
                    </div>
                  )
                })}

                <div className="border-t pt-4 space-y-2">
                  <div className="flex justify-between">
                    <span>المجموع الفرعي:</span>
                    <span>{dynamicTotal.toLocaleString()} دج</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-green-600">
                      <span>خصم ({discount}%):</span>
                      <span>-{discountAmount.toLocaleString()} دج</span>
                    </div>
                  )}
                  <div className="flex justify-between text-lg font-bold text-primary border-t pt-2">
                    <span>المجموع النهائي:</span>
                    <span>{finalTotal.toLocaleString()} دج</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Coupon Section */}
            <Card>
              <CardHeader>
                <CardTitle>كود الخصم</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex space-x-2">
                  <Input
                    placeholder="أدخل كود الخصم"
                    value={formData.couponCode}
                    onChange={(e) => setFormData({ ...formData, couponCode: e.target.value })}
                  />
                  <Button onClick={applyCoupon} variant="outline">
                    تطبيق
                  </Button>
                </div>
                {discount > 0 && <p className="text-green-600 text-sm mt-2">تم تطبيق خصم {discount}% بنجاح!</p>}
              </CardContent>
            </Card>
          </div>

          {/* Order Form */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <User className="w-5 h-5" />
                  <span>معلومات التوصيل</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <Label htmlFor="fullName">الاسم الكامل *</Label>
                    <Input
                      id="fullName"
                      required
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      placeholder="أدخل اسمك الكامل"
                    />
                  </div>

                  <div>
                    <Label htmlFor="phone">رقم الهاتف *</Label>
                    <Input
                      id="phone"
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="0555 123 456"
                    />
                  </div>

                  <div>
                    <Label htmlFor="email">البريد الإلكتروني</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="example@email.com"
                    />
                  </div>

                  <div>
                    <Label htmlFor="state">الولاية *</Label>
                    <Select value={selectedState} onValueChange={setSelectedState} required>
                      <SelectTrigger>
                        <SelectValue placeholder="اختر الولاية" />
                      </SelectTrigger>
                      <SelectContent>
                        {algerianStates.map((state) => (
                          <SelectItem key={state.code} value={state.name}>
                            {state.code} - {state.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {selectedState && (
                    <div>
                      <Label htmlFor="municipality">البلدية *</Label>
                      <Select
                        value={formData.municipality}
                        onValueChange={(value) => setFormData({ ...formData, municipality: value })}
                        required
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="اختر البلدية" />
                        </SelectTrigger>
                        <SelectContent>
                          {selectedStateData?.municipalities.map((municipality, index) => (
                            <SelectItem key={`${municipality}-${index}`} value={municipality}>
                                {municipality}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  )}

                  <div>
                    <Label htmlFor="address">العنوان التفصيلي *</Label>
                    <Textarea
                      id="address"
                      required
                      value={formData.address}
                      onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                      placeholder="أدخل عنوانك التفصيلي (الحي، الشارع، رقم المنزل...)"
                      rows={3}
                    />
                  </div>

                  <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                    <div className="flex items-center space-x-2 text-green-700 mb-2">
                      <MapPin className="w-4 h-4" />
                      <span className="font-medium">الدفع عند الاستلام</span>
                    </div>
                    <p className="text-sm text-green-600">ستدفع قيمة الطلب عند استلامه من المندوب</p>
                  </div>

                  <Button type="submit" className="w-full" size="lg" disabled={isSubmitting}>
                    {isSubmitting ? 'جاري التأكيد...' : `تأكيد الطلب - ${finalTotal.toLocaleString()} دج`}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}