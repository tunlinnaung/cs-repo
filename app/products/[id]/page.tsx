import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Check, Calculator, Shield, Heart, Users } from "lucide-react"

const products = {
  "term-life": {
    icon: Shield,
    title: "Term Life Insurance",
    description: "Comprehensive protection for your family's financial future",
    color: "from-blue-500 to-blue-600",
    features: [
      "Coverage up to 100 million MMK",
      "Flexible term periods (10, 20, 30 years)",
      "Accidental death benefit included",
      "Premium waiver on disability",
      "Tax benefits under Section 80C",
      "No medical exam for coverage under 10M MMK",
    ],
    plans: [
      {
        name: "Basic",
        coverage: "5,000,000 MMK",
        premium: "15,000 MMK/month",
        features: ["Basic coverage", "Accidental death benefit", "24/7 support"],
      },
      {
        name: "Standard",
        coverage: "20,000,000 MMK",
        premium: "45,000 MMK/month",
        features: ["Enhanced coverage", "Critical illness rider", "Premium waiver", "Free health checkup"],
        popular: true,
      },
      {
        name: "Premium",
        coverage: "50,000,000 MMK",
        premium: "95,000 MMK/month",
        features: [
          "Maximum coverage",
          "All riders included",
          "Global coverage",
          "Annual health checkup",
          "Priority claims",
        ],
      },
    ],
  },
  health: {
    icon: Heart,
    title: "Health Insurance",
    description: "Complete medical coverage for you and your loved ones",
    color: "from-red-500 to-red-600",
    features: [
      "Cashless hospitalization at 500+ hospitals",
      "Pre and post hospitalization coverage",
      "Day care procedures covered",
      "Annual health checkup included",
      "No claim bonus up to 50%",
      "Maternity and newborn coverage",
    ],
    plans: [
      {
        name: "Individual",
        coverage: "3,000,000 MMK",
        premium: "8,000 MMK/month",
        features: ["Single person coverage", "Cashless treatment", "Emergency ambulance"],
      },
      {
        name: "Family Floater",
        coverage: "10,000,000 MMK",
        premium: "25,000 MMK/month",
        features: ["Covers 4 family members", "Maternity coverage", "Newborn coverage", "Dental & vision"],
        popular: true,
      },
      {
        name: "Senior Citizen",
        coverage: "5,000,000 MMK",
        premium: "18,000 MMK/month",
        features: ["Age 60-80 years", "Pre-existing conditions", "Home healthcare", "Chronic disease management"],
      },
    ],
  },
  family: {
    icon: Users,
    title: "Family Protection Plan",
    description: "All-in-one protection for your entire family",
    color: "from-green-500 to-green-600",
    features: [
      "Life + Health + Accident coverage",
      "Covers up to 6 family members",
      "Education benefit for children",
      "Income replacement benefit",
      "Critical illness coverage",
      "Personal accident cover",
    ],
    plans: [
      {
        name: "Essential",
        coverage: "15,000,000 MMK",
        premium: "35,000 MMK/month",
        features: ["Basic family coverage", "Life + Health", "2 adults + 2 children"],
      },
      {
        name: "Complete",
        coverage: "40,000,000 MMK",
        premium: "75,000 MMK/month",
        features: [
          "Comprehensive coverage",
          "Life + Health + Accident",
          "Education benefit",
          "Income replacement",
          "Up to 6 members",
        ],
        popular: true,
      },
      {
        name: "Elite",
        coverage: "100,000,000 MMK",
        premium: "150,000 MMK/month",
        features: [
          "Maximum protection",
          "All benefits included",
          "Global coverage",
          "Concierge services",
          "Investment component",
        ],
      },
    ],
  },
}

export default function ProductDetailPage({ params }: { params: { id: string } }) {
  const product = products[params.id as keyof typeof products]

  if (!product) {
    return <div>Product not found</div>
  }

  const Icon = product.icon

  return (
    <div className="min-h-screen bg-background">
      <div className={`bg-gradient-to-br ${product.color} text-white`}>
        <div className="max-w-md mx-auto px-4 py-6">
          <Link href="/">
            <Button variant="ghost" size="sm" className="text-white hover:bg-white/20 mb-4">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
          </Link>
          <div className="flex items-center gap-4 mb-4">
            <div className="p-4 rounded-2xl bg-white/20 backdrop-blur-sm">
              <Icon className="h-8 w-8" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">{product.title}</h1>
              <p className="text-white/90 text-sm mt-1">{product.description}</p>
            </div>
          </div>
        </div>
      </div>

      <main className="max-w-md mx-auto px-4 py-6 space-y-6">
        <div>
          <h2 className="text-lg font-semibold mb-3">Key Features</h2>
          <Card className="p-4">
            <div className="space-y-3">
              {product.features.map((feature, index) => (
                <div key={index} className="flex items-start gap-3">
                  <Check className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <p className="text-sm">{feature}</p>
                </div>
              ))}
            </div>
          </Card>
        </div>

        <div>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-lg font-semibold">Pricing Plans</h2>
            <Link href="/calculator">
              <Button variant="outline" size="sm">
                <Calculator className="h-4 w-4 mr-2" />
                Calculate Premium
              </Button>
            </Link>
          </div>
          <div className="space-y-3">
            {product.plans.map((plan, index) => (
              <Card key={index} className={`p-4 ${plan.popular ? "border-primary border-2" : ""}`}>
                {plan.popular && <Badge className="mb-3 bg-primary">Most Popular</Badge>}
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="font-semibold text-base">{plan.name}</h3>
                    <p className="text-sm text-muted-foreground">Coverage: {plan.coverage}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold text-primary">{plan.premium}</p>
                  </div>
                </div>
                <div className="space-y-2 mb-4">
                  {plan.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-green-600 flex-shrink-0 mt-0.5" />
                      <p className="text-xs text-muted-foreground">{feature}</p>
                    </div>
                  ))}
                </div>
                <Button className="w-full">Get Started</Button>
              </Card>
            ))}
          </div>
        </div>

        <Card className="p-4 bg-accent/50">
          <p className="text-sm text-center text-muted-foreground">
            Need help choosing? Our advisors are here to help you find the perfect plan.
          </p>
          <Link href="/support">
            <Button variant="outline" className="w-full mt-3 bg-transparent">
              Contact an Advisor
            </Button>
          </Link>
        </Card>
      </main>
    </div>
  )
}
