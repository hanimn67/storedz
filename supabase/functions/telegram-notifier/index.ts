// file: supabase/functions/telegram-notifier/index.ts



import { serve } from "https://deno.land/std@0.168.0/http/server.ts"



// !! مهم: استبدل النصوص التالية بالمعلومات الحقيقية الخاصة بك

const BOT_TOKEN = "8340353085:AAHPNPXdn5kEZLVMXwEACoM5SVNDz8S5YS8" // <--- ضع رمز البوت هنا بين علامتي التنصيص

const CHAT_ID = "741859893"             // <--- ضع رقم التعريف الخاص بك هنا بين علامتي التنصيص



serve(async (req) => {

  try {

      const order = await req.json()



          // تنسيق الرسالة التي ستصلك

              let message = `🔔 *طلب جديد!*\n\n`

                  message += `*رقم الطلب:* #${order.order_id}\n`

                      message += `*العميل:* ${order.customer_name}\n`

                          message += `*الهاتف:* ${order.customer_phone}\n`

                              message += `*العنوان:* ${order.street_address}, ${order.customer_municipality}, ${order.customer_state}\n\n`

                                  message += `*السعر الإجمالي:* ${order.total_price.toLocaleString()} دج\n\n`

                                      message += `*المنتجات المطلوبة:*\n`

                                          

                                              // التأكد من أن حقل المنتجات موجود وهو عبارة عن مصفوفة

                                                  if (order.products && Array.isArray(order.products)) {

                                                          order.products.forEach((product: any) => {

                                                                    message += `- ${product.name} (x${product.quantity})\n`

                                                                            })

                                                                                }



                                                                                    const url = `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`



                                                                                        const response = await fetch(url, {

                                                                                              method: 'POST',

                                                                                                    headers: {

                                                                                                            'Content-Type': 'application/json',

                                                                                                                  },

                                                                                                                        body: JSON.stringify({

                                                                                                                                chat_id: CHAT_ID,

                                                                                                                                        text: message,

                                                                                                                                                parse_mode: 'Markdown',

                                                                                                                                                      }),

                                                                                                                                                          })



                                                                                                                                                              const responseData = await response.json()

                                                                                                                                                                  if (!response.ok) {

                                                                                                                                                                        throw new Error(responseData.description || "فشل إرسال رسالة تيليجرام")

                                                                                                                                                                            }



                                                                                                                                                                                return new Response(JSON.stringify({ message: "تم إرسال الإشعار!" }), {

                                                                                                                                                                                      headers: { "Content-Type": "application/json" },

                                                                                                                                                                                            status: 200,

                                                                                                                                                                                                })



                                                                                                                                                                                                  } catch (err) {

                                                                                                                                                                                                      const error = err as Error

                                                                                                                                                                                                          return new Response(JSON.stringify({ error: error.message }), {

                                                                                                                                                                                                                headers: { "Content-Type": "application/json" },

                                                                                                                                                                                                                      status: 500,

                                                                                                                                                                                                                          })

                                                                                                                                                                                                                            }

                                                                                                                                                                                                                            })