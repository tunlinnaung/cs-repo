import Link from "next/link"
import { ArrowLeft, ThumbsUp, ThumbsDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"

const faqDetails = {
  1: {
    id: 1,
    question: "How do I file a claim?",
    category: "Claims",
    answer: `Filing a claim is a straightforward process. Here's what you need to do:

1. **Gather Required Documents**
   - Death certificate (original or certified copy)
   - Completed claim form
   - Policy document
   - Claimant's identification

2. **Submit Your Claim**
   - Log into your account and go to the Claims section
   - Click "File New Claim"
   - Fill out the claim form with accurate information
   - Upload all required documents

3. **Wait for Review**
   - Our claims team will review your submission within 2-3 business days
   - You'll receive a confirmation email once received
   - We may contact you if additional information is needed

4. **Claim Processing**
   - Most claims are processed within 7-10 business days
   - You can track your claim status in the app
   - Payment will be made via your preferred method

**Need Help?**
If you have questions during the process, contact our claims department at 1-800-CLAIMS or use the live chat feature.`,
    relatedFaqs: [
      { id: 5, question: "What documents do I need for a claim?" },
      { id: 6, question: "How long does claim processing take?" },
    ],
  },
}

export default function FAQDetailPage({ params }: { params: { id: string } }) {
  const faq = faqDetails[params.id as keyof typeof faqDetails]

  if (!faq) {
    return (
      <div className="min-h-screen bg-background">
        <div className="sticky top-0 z-10 bg-card border-b">
          <div className="flex items-center gap-3 px-4 py-4 max-w-md mx-auto">
            <Link href="/support/faq">
              <Button variant="ghost" size="icon">
                <ArrowLeft className="h-5 w-5" />
              </Button>
            </Link>
            <h1 className="text-lg font-semibold">FAQ</h1>
          </div>
        </div>
        <div className="px-4 py-6 max-w-md mx-auto">
          <p>FAQ not found</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background pb-8">
      <div className="sticky top-0 z-10 bg-card border-b">
        <div className="flex items-center gap-3 px-4 py-4 max-w-md mx-auto">
          <Link href="/support/faq">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <h1 className="text-lg font-semibold">FAQ</h1>
        </div>
      </div>

      <main className="px-4 py-6 space-y-6 max-w-md mx-auto">
        <div>
          <p className="text-sm text-primary font-medium mb-2">{faq.category}</p>
          <h2 className="text-2xl font-bold">{faq.question}</h2>
        </div>

        <Card className="p-4">
          <div className="prose prose-sm max-w-none">
            {faq.answer.split("\n").map((paragraph, index) => (
              <p key={index} className="mb-3 last:mb-0 whitespace-pre-line">
                {paragraph}
              </p>
            ))}
          </div>
        </Card>

        <Card className="p-4">
          <p className="text-sm font-medium mb-3">Was this helpful?</p>
          <div className="flex gap-2">
            <Button variant="outline" className="flex-1 bg-transparent">
              <ThumbsUp className="h-4 w-4 mr-2" />
              Yes
            </Button>
            <Button variant="outline" className="flex-1 bg-transparent">
              <ThumbsDown className="h-4 w-4 mr-2" />
              No
            </Button>
          </div>
        </Card>

        {faq.relatedFaqs && faq.relatedFaqs.length > 0 && (
          <div>
            <h3 className="font-semibold mb-3">Related Questions</h3>
            <div className="space-y-2">
              {faq.relatedFaqs.map((related) => (
                <Link key={related.id} href={`/support/faq/${related.id}`}>
                  <Card className="p-4 hover:shadow-md transition-shadow cursor-pointer">
                    <p className="font-medium text-sm">{related.question}</p>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        )}

        <Separator />

        <Card className="p-4 bg-primary/5 border-primary/20">
          <p className="text-sm font-medium mb-2">Still need help?</p>
          <p className="text-xs text-muted-foreground mb-3">Contact our support team for personalized assistance</p>
          <Link href="/support">
            <Button className="w-full">Contact Support</Button>
          </Link>
        </Card>
      </main>
    </div>
  )
}
