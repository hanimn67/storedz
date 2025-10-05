// file: components/admin/testimonial-management.tsx
"use client"

import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabaseClient";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";

interface Testimonial {
  id: number;
    customer_name: string;
      location: string;
        rating: number;
          comment: string;
          }

          export function TestimonialManagement() {
            const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
              const [newTestimonial, setNewTestimonial] = useState({ customer_name: '', location: '', rating: 5, comment: '' });

                const fetchTestimonials = async () => {
                    const { data } = await supabase.from('testimonials').select('*').order('created_at', { ascending: false });
                        if (data) setTestimonials(data);
                          }

                            useEffect(() => {
                                fetchTestimonials();
                                  }, []);

                                    const handleAdd = async () => {
                                        const { error } = await supabase.from('testimonials').insert([newTestimonial]);
                                            if (error) {
                                                  toast.error(error.message);
                                                      } else {
                                                            toast.success("Testimonial added!");
                                                                  setNewTestimonial({ customer_name: '', location: '', rating: 5, comment: '' });
                                                                        fetchTestimonials();
                                                                            }
                                                                              }

                                                                                const handleDelete = async (id: number) => {
                                                                                    if (confirm("Are you sure?")) {
                                                                                          const { error } = await supabase.from('testimonials').delete().eq('id', id);
                                                                                                if (error) toast.error(error.message);
                                                                                                      else {
                                                                                                              toast.success("Testimonial deleted.");
                                                                                                                      fetchTestimonials();
                                                                                                                            }
                                                                                                                                }
                                                                                                                                  }

                                                                                                                                    return (
                                                                                                                                        <div className="space-y-6">
                                                                                                                                              <Card>
                                                                                                                                                      <CardHeader><CardTitle>Add New Testimonial</CardTitle></CardHeader>
                                                                                                                                                              <CardContent className="space-y-4">
                                                                                                                                                                        <Input placeholder="Customer Name" value={newTestimonial.customer_name} onChange={(e) => setNewTestimonial({...newTestimonial, customer_name: e.target.value})} />
                                                                                                                                                                                  <Input placeholder="Location (e.g., Oran)" value={newTestimonial.location} onChange={(e) => setNewTestimonial({...newTestimonial, location: e.target.value})} />
                                                                                                                                                                                            <Input type="number" min="1" max="5" placeholder="Rating (1-5)" value={newTestimonial.rating} onChange={(e) => setNewTestimonial({...newTestimonial, rating: parseInt(e.target.value)})} />
                                                                                                                                                                                                      <Textarea placeholder="Comment" value={newTestimonial.comment} onChange={(e) => setNewTestimonial({...newTestimonial, comment: e.target.value})} />
                                                                                                                                                                                                                <Button onClick={handleAdd}><Plus className="w-4 h-4 mr-2" />Add Testimonial</Button>
                                                                                                                                                                                                                        </CardContent>
                                                                                                                                                                                                                              </Card>

                                                                                                                                                                                                                                    <Card>
                                                                                                                                                                                                                                            <CardHeader><CardTitle>Existing Testimonials</CardTitle></CardHeader>
                                                                                                                                                                                                                                                    <CardContent className="space-y-3">
                                                                                                                                                                                                                                                              {testimonials.map(t => (
                                                                                                                                                                                                                                                                          <div key={t.id} className="flex justify-between items-center p-3 bg-muted rounded-lg">
                                                                                                                                                                                                                                                                                        <div>
                                                                                                                                                                                                                                                                                                        <p className="font-bold">{t.customer_name} <span className="font-normal text-gray-500">- {t.location}</span></p>
                                                                                                                                                                                                                                                                                                                        <p className="text-sm italic">"{t.comment}"</p>
                                                                                                                                                                                                                                                                                                                                      </div>
                                                                                                                                                                                                                                                                                                                                                    <Button variant="ghost" size="sm" onClick={() => handleDelete(t.id)}>
                                                                                                                                                                                                                                                                                                                                                                    <Trash2 className="w-4 h-4 text-red-500" />
                                                                                                                                                                                                                                                                                                                                                                                  </Button>
                                                                                                                                                                                                                                                                                                                                                                                              </div>
                                                                                                                                                                                                                                                                                                                                                                                                        ))}
                                                                                                                                                                                                                                                                                                                                                                                                                </CardContent>
                                                                                                                                                                                                                                                                                                                                                                                                                      </Card>
                                                                                                                                                                                                                                                                                                                                                                                                                          </div>
                                                                                                                                                                                                                                                                                                                                                                                                                            );
                                                                                                                                                                                                                                                                                                                                                                                                                            }