import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Shield, Heart, Users, Briefcase, ChevronRight, Check, ArrowLeft, Calculator } from "lucide-react"

const products = [
  {
    id: "term-life",
    icon: Shield,
    title: "Term Life Insurance",
    description: "Affordable protection for your family's future with coverage up to 100 million MMK",
    color: "from-blue-500/10 to-blue-600/5",
    iconColor: "text-blue-600",
    startingPrice: "15,000 MMK/month",
    features: ["Death benefit coverage", "Flexible term options", "Tax benefits", "Affordable premiums"],
    popular: true,
  },
  {
    id: "health",
    icon: Heart,
    title: "Health Insurance",
    description: "Comprehensive medical coverage with cashless hospitalization at 500+ hospitals",
    color: "from-red-500/10 to-red-600/5",
    iconColor: "text-red-600",
    startingPrice: "8,000 MMK/month",
    features: ["Cashless hospitalization", "Pre & post hospitalization", "Day care procedures", "Ambulance coverage"],
    popular: true,
  },
  {
    id: "family",
    icon: Users,
    title: "Family Protection Plan",
    description: "All-in-one protection covering life, health, and accident for your entire family",
    color: "from-green-500/10 to-green-600/5",
    iconColor: "text-green-600",
    startingPrice: "35,000 MMK/month",
    features: ["Covers entire family", "Life + Health + Accident", "Maternity benefits", "Child education benefit"],
    popular: false,
  },
  {
    id: "critical-illness",
    icon: Heart,
    title: "Critical Illness Insurance",
    description: "Financial protection against major illnesses like cancer, heart attack, and stroke",
    color: "from-purple-500/10 to-purple-600/5",
    iconColor: "text-purple-600",
    startingPrice: "12,000 MMK/month",
    features: ["Lump sum payout", "Covers 36 critical illnesses", "No claim bonus", "Worldwide coverage"],
    popular: false,
  },
  {
    id: "retirement",
    icon: Briefcase,
    title: "Retirement Savings Plan",
    description: "Build a secure retirement fund with guaranteed returns and life coverage",
    color: "from-orange-500/10 to-orange-600/5",
    iconColor: "text-orange-600",
    startingPrice: "25,000 MMK/month",
    features: ["Guaranteed returns", "Life coverage", "Pension options", "Tax savings"],
    popular: false,
  },
  {
    id: "child-education",
    icon: Users,
    title: "Child Education Plan",
    description: "Secure your child's educational future with guaranteed payouts at key milestones",
    color: "from-teal-500/10 to-teal-600/5",
    iconColor: "text-teal-600",
    startingPrice: "18,000 MMK/month",
    features: ["Milestone payouts", "Waiver of premium", "Maturity benefit", "Life coverage"],
    popular: false,
  },
]

export default function ProductsPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="bg-gradient-to-br from-primary to-primary/80 text-white">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <Link href="/">
            <Button variant="ghost" size="sm" className="text-white hover:bg-white/20 mb-4">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Home
            </Button>
          </Link>
          <div className="py-8">
            <h1 className="text-3xl font-bold mb-3">Our Insurance Products</h1>
            <p className="text-white/90 text-lg mb-6">Comprehensive protection plans designed for Myanmar families</p>
            <Link href="/calculator">
              <Button variant="secondary" size="lg">
                <Calculator className="h-5 w-5 mr-2" />
                Calculate Your Premium
              </Button>
            </Link>
          </div>
        </div>
      </div>

      <main className="max-w-4xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 gap-6">
          {products.map((product) => {
            const Icon = product.icon
            return (
              <Card key={product.id} className={`p-6 bg-gradient-to-br ${product.color} border-0 relative`}>
                {product.popular && (
                  <Badge className="absolute top-4 right-4 bg-primary text-white">Most Popular</Badge>
                )}
                <div className={`p-3 rounded-xl bg-background/80 ${product.iconColor} w-fit mb-4`}>
                  <Icon className="h-7 w-7" />
                </div>
                <h3 className="text-xl font-bold mb-2">{product.title}</h3>
                <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{product.description}</p>

                <div className="mb-4">
                  <p className="text-xs text-muted-foreground mb-2">Key Features:</p>
                  <ul className="space-y-1.5">
                    {product.features.map((feature, index) => (
                      <li key={index} className="flex items-start gap-2 text-sm">
                        <Check className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t">
                  <p className="text-xs text-muted-foreground mb-1">Starting from</p>
                  <p className="text-xl font-bold text-primary mb-4">{product.startingPrice}</p>
                  <Link href={`/products/${product.id}`}>
                    <Button className="w-full">
                      View Details
                      <ChevronRight className="h-4 w-4 ml-2" />
                    </Button>
                  </Link>
                </div>
              </Card>
            )
          })}
        </div>

        <Card className="mt-12 p-8 bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20">
          <div className="text-center">
            <h2 className="text-2xl font-bold mb-3">Need Help Choosing?</h2>
            <p className="text-muted-foreground mb-6">
              Our insurance experts are here to help you find the perfect plan for your needs
            </p>
            <div className="flex gap-3 justify-center flex-wrap">
              <Link href="/support">
                <Button size="lg">Contact Us</Button>
              </Link>
              <Link href="/calculator">
                <Button size="lg" variant="outline">
                  Calculate Premium
                </Button>
              </Link>
            </div>
          </div>
        </Card>
      </main>
    </div>
  )
}
