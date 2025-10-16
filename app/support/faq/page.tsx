import Link from "next/link"
import { ArrowLeft, Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"

const faqCategories = [
  {
    category: "Claims",
    faqs: [
      { id: 1, question: "How do I file a claim?" },
      { id: 5, question: "What documents do I need for a claim?" },
      { id: 6, question: "How long does claim processing take?" },
    ],
  },
  {
    category: "Policy Management",
    faqs: [
      { id: 2, question: "How can I update my beneficiary?" },
      { id: 4, question: "How do I increase my coverage?" },
      { id: 7, question: "Can I change my policy type?" },
    ],
  },
  {
    category: "Payments",
    faqs: [
      { id: 3, question: "What payment methods are accepted?" },
      { id: 8, question: "How do I set up automatic payments?" },
      { id: 9, question: "What happens if I miss a payment?" },
    ],
  },
]

export default function FAQListPage() {
  return (
    <div className="min-h-screen bg-background pb-8">
      <div className="sticky top-0 z-10 bg-card border-b">
        <div className="flex items-center gap-3 px-4 py-4 max-w-md mx-auto">
          <Link href="/support">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <h1 className="text-lg font-semibold">FAQs</h1>
        </div>
      </div>

      <main className="px-4 py-6 space-y-6 max-w-md mx-auto">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search FAQs..." className="pl-10" />
        </div>

        {faqCategories.map((category) => (
          <div key={category.category}>
            <h2 className="text-lg font-semibold mb-3">{category.category}</h2>
            <div className="space-y-2">
              {category.faqs.map((faq) => (
                <Link key={faq.id} href={`/support/faq/${faq.id}`}>
                  <Card className="p-4 hover:shadow-md transition-shadow cursor-pointer">
                    <p className="font-medium text-sm">{faq.question}</p>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        ))}
      </main>
    </div>
  )
}
