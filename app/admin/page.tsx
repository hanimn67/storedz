"use client"

import { useState, useEffect } from "react"
import { AdminHeader } from "@/components/admin/admin-header"
import { ProductManagement } from "@/components/admin/product-management"
import { OrderStatistics } from "@/components/admin/order-statistics"
import { AdminSidebar } from "@/components/admin/admin-sidebar"
import { ContactManagement } from "@/components/admin/contact-management"
import { SocialMediaManagement } from "@/components/admin/social-media-management"
import { CustomerServiceManagement } from "@/components/admin/customer-service-management"
import { useRouter } from "next/navigation"
import { supabase } from "@/lib/supabaseClient"

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState("products")
    const router = useRouter()

      useEffect(() => {
          const checkUser = async () => {
                const { data: { user } } = await supabase.auth.getUser()
                      if (!user) {
                              router.push('/login')
                                    }
                                        }
                                            checkUser()
                                              }, [router])

                                                return (
                                                    <div className="min-h-screen bg-background">
                                                          <AdminHeader />
                                                                <div className="flex">
                                                                        <AdminSidebar activeTab={activeTab} onTabChange={setActiveTab} />
                                                                                <main className="flex-1 p-6">
                                                                                          {activeTab === "products" && <ProductManagement />}
                                                                                                    {activeTab === "orders" && <OrderStatistics />}
                                                                                                              {activeTab === "contact" && <ContactManagement />}
                                                                                                                        {activeTab === "social" && <SocialMediaManagement />}
                                                                                                                                  {activeTab === "customer-service" && <CustomerServiceManagement />}
                                                                                                                                          </main>
                                                                                                                                                </div>
                                                                                                                                                    </div>
                                                                                                                                                      )
                                                                                                                                                      }