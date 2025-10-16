"use client"

import Link from "next/link"
import { DashboardHeader } from "@/components/dashboard-header"
import { SupportCard } from "@/components/support-card"
import { BottomNav } from "@/components/bottom-nav"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Phone, Mail, MessageCircle, HelpCircle, FileQuestion, Clock } from "lucide-react"
import { useState } from "react"
import { LiveChatModal } from "@/components/live-chat-modal"

const supportOptions = [
  {
    id: 1,
    icon: Phone,
    title: "Call Us",
    description: "Speak with our support team",
    action: "1-800-LIFE-INS",
    available: "Mon-Fri, 8AM-8PM EST",
  },
  {
    id: 2,
    icon: MessageCircle,
    title: "Live Chat",
    description: "Chat with an agent now",
    action: "Start Chat",
    available: "Available now",
  },
  {
    id: 3,
    icon: Mail,
    title: "Email Support",
    description: "Send us a message",
    action: "support@lifeinsurance.com",
    available: "Response within 24 hours",
  },
]

const faqs = [
  {
    id: 1,
    question: "How do I file a claim?",
    category: "Claims",
  },
  {
    id: 2,
    question: "How can I update my beneficiary?",
    category: "Policy Management",
  },
  {
    id: 3,
    question: "What payment methods are accepted?",
    category: "Payments",
  },
  {
    id: 4,
    question: "How do I increase my coverage?",
    category: "Policy Management",
  },
]

export default function SupportPage() {
  const [isChatOpen, setIsChatOpen] = useState(false)

  return (
    <>
      <div className="min-h-screen bg-background pb-20">
        <DashboardHeader />

        <main className="px-4 py-6 space-y-6 max-w-md mx-auto">
          <div>
            <h1 className="text-2xl font-bold">Support</h1>
            <p className="text-sm text-muted-foreground mt-1">We're here to help you</p>
          </div>

          <div className="space-y-3">
            {supportOptions.map((option) => (
              <div key={option.id} onClick={() => option.id === 2 && setIsChatOpen(true)}>
                <SupportCard option={option} />
              </div>
            ))}
          </div>

          <div className="pt-4">
            <div className="flex items-center gap-2 mb-4">
              <HelpCircle className="h-5 w-5 text-primary" />
              <h2 className="text-lg font-semibold">Frequently Asked Questions</h2>
            </div>
            <div className="space-y-2">
              {faqs.map((faq) => (
                <Link key={faq.id} href={`/support/faq/${faq.id}`}>
                  <Card className="p-4 hover:shadow-md transition-shadow cursor-pointer">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <h3 className="font-medium text-sm">{faq.question}</h3>
                        <p className="text-xs text-muted-foreground mt-1">{faq.category}</p>
                      </div>
                      <FileQuestion className="h-4 w-4 text-muted-foreground flex-shrink-0 ml-2" />
                    </div>
                  </Card>
                </Link>
              ))}
            </div>
            <Link href="/support/faq">
              <Button variant="outline" className="w-full mt-3 bg-transparent">
                View All FAQs
              </Button>
            </Link>
          </div>

          <Card className="p-4 bg-primary/5 border-primary/20">
            <div className="flex gap-3">
              <Clock className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="font-semibold text-sm">Business Hours</h3>
                <p className="text-xs text-muted-foreground mt-1">Monday - Friday: 8:00 AM - 8:00 PM EST</p>
                <p className="text-xs text-muted-foreground">Saturday: 9:00 AM - 5:00 PM EST</p>
                <p className="text-xs text-muted-foreground">Sunday: Closed</p>
              </div>
            </div>
          </Card>
        </main>

        <BottomNav />
      </div>

      <LiveChatModal isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />
    </>
  )
}
