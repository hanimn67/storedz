"use client"

// 1. تم التأكد من استيراد الأدوات اللازمة
import { useState, useEffect } from "react"
import { supabase } from "@/lib/supabaseClient" // استيراد supabase

// باقي المكونات الخاصة بك
import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { ProductShowcase } from "@/components/ProductShowcase"
import { TrustSection } from "@/components/trust-section"
import { Footer } from "@/components/footer"
import { CheckoutSection } from "@/components/checkout-section"
import { OrderConfirmation } from "@/components/order-confirmation"
import { CartProvider, useCart } from "@/components/cart-context"

function HomePageContent() {
  const [showCheckout, setShowCheckout] = useState(false)
    const [showOrderConfirmation, setShowOrderConfirmation] = useState(false)
      const [orderData, setOrderData] = useState<any>(null)
        const { addItem } = useCart()

          // 2. تمت إضافة الكود الخاص بتتبع الزوار هنا
            useEffect(() => {
                const trackVisit = async () => {
                      // هذه الدالة الخاصة تقوم بزيادة العدد بمقدار 1 في قاعدة البيانات
                            await supabase.rpc('increment_visit_count', { row_id: 1, increment_value: 1 });
                                };
                                    trackVisit();
                                      }, []); // المصفوفة الفارغة تضمن أن هذا الكود يعمل مرة واحدة فقط عند تحميل الصفحة

                                        const handleBuyNow = (product: any) => {
                                            addItem(product)
                                                setShowCheckout(true)
                                                  }

                                                    const handleOrderConfirmed = (data: any) => {
                                                        setOrderData(data)
                                                            setShowCheckout(false)
                                                                setShowOrderConfirmation(true)
                                                                  }

                                                                    const handleCloseOrderConfirmation = () => {
                                                                        setShowOrderConfirmation(false)
                                                                            setOrderData(null)
                                                                              }

                                                                                return (
                                                                                    <div className="min-h-screen bg-background">
                                                                                          <Header onCheckout={() => setShowCheckout(true)} />
                                                                                                <main>
                                                                                                        <HeroSection />
                                                                                                                <ProductShowcase onBuyNow={handleBuyNow} />
                                                                                                                        <TrustSection />
                                                                                                                              </main>
                                                                                                                                    <Footer />

                                                                                                                                          <CheckoutSection
                                                                                                                                                  isVisible={showCheckout}
                                                                                                                                                          onClose={() => setShowCheckout(false)}
                                                                                                                                                                  onOrderConfirmed={handleOrderConfirmed}
                                                                                                                                                                        />

                                                                                                                                                                              {orderData && (
                                                                                                                                                                                      <OrderConfirmation
                                                                                                                                                                                                isVisible={showOrderConfirmation}
                                                                                                                                                                                                          onClose={handleCloseOrderConfirmation}
                                                                                                                                                                                                                    orderData={orderData}
                                                                                                                                                                                                                            />
                                                                                                                                                                                                                                  )}
                                                                                                                                                                                                                                      </div>
                                                                                                                                                                                                                                        )
                                                                                                                                                                                                                                        }

                                                                                                                                                                                                                                        export default function HomePage() {
                                                                                                                                                                                                                                          return (
                                                                                                                                                                                                                                              <CartProvider>
                                                                                                                                                                                                                                                    <HomePageContent />
                                                                                                                                                                                                                                                        </CartProvider>
                                                                                                                                                                                                                                                          )
                                                                                                                                                                                                                                                          }