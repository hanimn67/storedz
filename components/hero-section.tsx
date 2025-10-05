import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Truck, Shield, MapPin } from "lucide-react"
import { StoreIcon } from "@/components/store-icon"

export function HeroSection() {
  return (
    <section className="relative bg-gradient-to-br from-background to-muted py-20 overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <Badge className="bg-primary/10 text-primary border-primary/20">
                <StoreIcon className="w-4 h-4 inline mr-2" />
                متجر إلكتروني موثوق / Trusted Online Store
              </Badge>
              <h1 className="text-4xl lg:text-6xl font-bold text-balance leading-tight">
                <span className="text-primary">Storewaydz</span>
                <br />
                <span className="text-foreground">للتسوق الآمن</span>
              </h1>
              <p className="text-xl text-muted-foreground text-pretty max-w-lg">
                تسوق بثقة مع خدمة الدفع عند الاستلام في جميع أنحاء الجزائر
                <br />
                <span className="text-sm">Achetez en toute confiance avec paiement à la livraison</span>
              </p>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap gap-4">
              <div className="flex items-center space-x-2 bg-card p-3 rounded-lg">
                <Truck className="w-5 h-5 text-primary" />
                <span className="text-sm font-medium">توصيل مجاني</span>
              </div>
              <div className="flex items-center space-x-2 bg-card p-3 rounded-lg">
                <Shield className="w-5 h-5 text-primary" />
                <span className="text-sm font-medium">دفع آمن</span>
              </div>
              <div className="flex items-center space-x-2 bg-card p-3 rounded-lg">
                <MapPin className="w-5 h-5 text-primary" />
                <span className="text-sm font-medium">48 ولاية</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="text-lg px-8">
                تسوق الآن / Shop Now
              </Button>
              <Button variant="outline" size="lg" className="text-lg px-8 bg-transparent">
                تعرف أكثر / En savoir plus
              </Button>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative">
            <div className="relative z-10">
              <img
                src="/placeholder-ocyse.png"
                alt="Algerian Products"
                className="w-full h-auto rounded-2xl shadow-2xl animate-float"
              />
            </div>
            {/* Decorative Elements */}
            <div className="absolute -top-4 -right-4 w-72 h-72 bg-primary/10 rounded-full blur-3xl"></div>
            <div className="absolute -bottom-4 -left-4 w-72 h-72 bg-accent/10 rounded-full blur-3xl"></div>
          </div>
        </div>
      </div>
    </section>
  )
}
