// file: components/ProductShowcase.tsx
"use client"

import { useState, useEffect } from "react"
import { useCart } from "@/components/cart-context"
import { supabase } from "@/lib/supabaseClient"
import { Product } from '@/lib/types';
import { ProductCard } from "./ProductCard" // استدعاء بطاقة المنتج الجديدة

interface ProductShowcaseProps {
  onBuyNow?: (product: Product) => void
  }

  export function ProductShowcase({ onBuyNow }: ProductShowcaseProps) {
    const [products, setProducts] = useState<Product[]>([])
      const [loading, setLoading] = useState(true)
        const [error, setError] = useState<string | null>(null)
          
            const { addItem } = useCart()

              useEffect(() => {
                  const fetchProducts = async () => {
                        // جلب البيانات من Supabase...
                              const { data, error } = await supabase
                                      .from('products')
                                              .select('*')
                                                      .eq('is_available', true)

                                                            if (error) {
                                                                    console.error("Error fetching products:", error)
                                                                            setError("حدث خطأ أثناء جلب المنتجات.")
                                                                                  } else {
                                                                                          setProducts(data as Product[])
                                                                                                }
                                                                                                      setLoading(false)
                                                                                                          }

                                                                                                              fetchProducts()
                                                                                                                }, [])

                                                                                                                  // دالة إضافة المنتج للسلة (موجودة بالفعل)
                                                                                                                    const handleAddToCart = (product: Product) => {
                                                                                                                        addItem({
                                                                                                                              id: product.id,
                                                                                                                                    name: product.name,
                                                                                                                                          price: product.price,
                                                                                                                                                image: product.image_url,
                                                                                                                                                      quantity: 1,
                                                                                                                                                          })
                                                                                                                                                              // يمكنك إضافة رسالة تأكيد هنا، مثلاً:
                                                                                                                                                                  alert(`تمت إضافة "${product.name}" إلى السلة!`)
                                                                                                                                                                    }

                                                                                                                                                                      // دالة "اطلب الآن" (موجودة بالفعل)
                                                                                                                                                                        const handleBuyNow = (product: Product) => {
                                                                                                                                                                            if (onBuyNow) {
                                                                                                                                                                                  onBuyNow(product)
                                                                                                                                                                                      }
                                                                                                                                                                                        }

                                                                                                                                                                                          if (loading) return <p className="text-center py-10">جاري تحميل المنتجات...</p>
                                                                                                                                                                                            if (error) return <p className="text-center text-red-500 py-10">{error}</p>
                                                                                                                                                                                              
                                                                                                                                                                                                return (
                                                                                                                                                                                                    <section id="products" className="py-20 bg-muted/30">
                                                                                                                                                                                                          <div className="container mx-auto px-4">
                                                                                                                                                                                                                  <div className="text-center mb-16">
                                                                                                                                                                                                                            <h2 className="text-3xl lg:text-4xl font-bold mb-4">اكتشف أفضل المنتجات</h2>
                                                                                                                                                                                                                                    </div>

                                                                                                                                                                                                                                            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                                                                                                                                                                                                                                                      {products.map((product) => (
                                                                                                                                                                                                                                                                  // هذا هو الجزء الذي تم تعديله
                                                                                                                                                                                                                                                                              <ProductCard 
                                                                                                                                                                                                                                                                                            key={product.id} 
                                                                                                                                                                                                                                                                                                          product={product} 
                                                                                                                                                                                                                                                                                                                        onBuyNow={handleBuyNow}
                                                                                                                                                                                                                                                                                                                                      onAddToCart={handleAddToCart} // تم تمرير الدالة هنا
                                                                                                                                                                                                                                                                                                                                                  />
                                                                                                                                                                                                                                                                                                                                                            ))}
                                                                                                                                                                                                                                                                                                                                                                    </div>
                                                                                                                                                                                                                                                                                                                                                                          </div>
                                                                                                                                                                                                                                                                                                                                                                              </section>
                                                                                                                                                                                                                                                                                                                                                                                )
                                                                                                                                                                                                                                                                                                                                                                                }