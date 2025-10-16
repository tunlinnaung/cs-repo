import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Shield, Heart, Users, Calculator, Phone, Mail, MapPin, ChevronRight } from "lucide-react"

const products = [
  {
    id: "term-life",
    icon: Shield,
    title: "Term Life Insurance",
    description: "Affordable protection for your family's future with coverage up to 100 million MMK",
    color: "from-blue-500/10 to-blue-600/5",
    iconColor: "text-blue-600",
    startingPrice: "15,000 MMK/month",
  },
  {
    id: "health",
    icon: Heart,
    title: "Health Insurance",
    description: "Comprehensive medical coverage with cashless hospitalization at 500+ hospitals",
    color: "from-red-500/10 to-red-600/5",
    iconColor: "text-red-600",
    startingPrice: "8,000 MMK/month",
  },
  {
    id: "family",
    icon: Users,
    title: "Family Protection Plan",
    description: "All-in-one protection covering life, health, and accident for your entire family",
    color: "from-green-500/10 to-green-600/5",
    iconColor: "text-green-600",
    startingPrice: "35,000 MMK/month",
  },
]

export default function PublicPage() {
  return (
    <div className="min-h-screen bg-background">
      <header className="bg-gradient-to-br from-primary to-primary/80 text-white">
        <div className="max-w-4xl mx-auto px-4 py-8">
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-2xl font-bold">LifeGuard Insurance</h1>
            <Link href="/">
              <Button variant="secondary" size="sm">
                Login
              </Button>
            </Link>
          </div>
          <div className="text-center py-12">
            <h2 className="text-4xl font-bold mb-4">Protect What Matters Most</h2>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              Comprehensive life and health insurance solutions tailored for Myanmar families
            </p>
            <div className="flex gap-3 justify-center flex-wrap">
              <Link href="/calculator">
                <Button size="lg" variant="secondary">
                  <Calculator className="h-5 w-5 mr-2" />
                  Calculate Premium
                </Button>
              </Link>
              <Link href="#products">
                <Button
                  size="lg"
                  variant="outline"
                  className="text-white border-white hover:bg-white/20 bg-transparent"
                >
                  View Products
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-12 space-y-16">
        <section id="products">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold mb-3">Our Insurance Products</h2>
            <p className="text-muted-foreground">Choose the perfect plan for your needs</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {products.map((product) => {
              const Icon = product.icon
              return (
                <Card key={product.id} className={`p-6 bg-gradient-to-br ${product.color} border-0`}>
                  <div className={`p-4 rounded-xl bg-background/80 ${product.iconColor} w-fit mb-4`}>
                    <Icon className="h-8 w-8" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">{product.title}</h3>
                  <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{product.description}</p>
                  <p className="text-lg font-semibold text-primary mb-4">Starting from {product.startingPrice}</p>
                  <Link href={`/products/${product.id}`}>
                    <Button className="w-full">
                      Learn More
                      <ChevronRight className="h-4 w-4 ml-2" />
                    </Button>
                  </Link>
                </Card>
              )
            })}
          </div>
        </section>

        <section className="bg-accent/50 rounded-2xl p-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold mb-3">Why Choose LifeGuard?</h2>
            <p className="text-muted-foreground">Trusted by over 100,000 families across Myanmar</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">500+</div>
              <p className="text-sm text-muted-foreground">Partner Hospitals</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">24/7</div>
              <p className="text-sm text-muted-foreground">Customer Support</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">98%</div>
              <p className="text-sm text-muted-foreground">Claim Settlement Rate</p>
            </div>
          </div>
        </section>

        <section>
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold mb-3">Get in Touch</h2>
            <p className="text-muted-foreground">Our team is here to help you find the right coverage</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="p-6 text-center">
              <Phone className="h-8 w-8 text-primary mx-auto mb-3" />
              <h3 className="font-semibold mb-2">Phone</h3>
              <p className="text-sm text-muted-foreground">+95 9 123 456 789</p>
            </Card>
            <Card className="p-6 text-center">
              <Mail className="h-8 w-8 text-primary mx-auto mb-3" />
              <h3 className="font-semibold mb-2">Email</h3>
              <p className="text-sm text-muted-foreground">support@lifeguard.com</p>
            </Card>
            <Card className="p-6 text-center">
              <MapPin className="h-8 w-8 text-primary mx-auto mb-3" />
              <h3 className="font-semibold mb-2">Office</h3>
              <p className="text-sm text-muted-foreground">Yangon, Myanmar</p>
            </Card>
          </div>
        </section>
      </main>

      <footer className="bg-accent/30 mt-16 py-8">
        <div className="max-w-4xl mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>&copy; 2025 LifeGuard Insurance. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
