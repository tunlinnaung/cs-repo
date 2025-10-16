"use client"

import type React from "react"

import { X, Mail, CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useState } from "react"

interface DocumentAccessModalProps {
  isOpen: boolean
  onClose: () => void
  documentName: string
}

export function DocumentAccessModal({ isOpen, onClose, documentName }: DocumentAccessModalProps) {
  const [email, setEmail] = useState("")
  const [submitted, setSubmitted] = useState(false)

  if (!isOpen) return null

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setEmail("")
      onClose()
    }, 3000)
  }

  return (
    <>
      <div className="fixed inset-0 bg-black/50 z-50" onClick={onClose} />
      <div className="fixed inset-x-4 top-1/2 -translate-y-1/2 z-50 bg-card rounded-2xl shadow-xl max-w-md mx-auto">
        {!submitted ? (
          <>
            <div className="flex items-center justify-between p-4 border-b">
              <h2 className="text-lg font-semibold">Request Document Access</h2>
              <Button variant="ghost" size="icon" onClick={onClose}>
                <X className="h-5 w-5" />
              </Button>
            </div>

            <form onSubmit={handleSubmit} className="p-4 space-y-4">
              <div>
                <p className="text-sm text-muted-foreground mb-4">
                  Enter your email address to receive a secure link to view and download:
                </p>
                <Card className="p-3 bg-accent/5">
                  <p className="text-sm font-medium">{documentName}</p>
                </Card>
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="your.email@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="pl-9"
                    required
                  />
                </div>
              </div>

              <div className="flex gap-2">
                <Button type="button" variant="outline" onClick={onClose} className="flex-1 bg-transparent">
                  Cancel
                </Button>
                <Button type="submit" className="flex-1" disabled={!email}>
                  Send Link
                </Button>
              </div>
            </form>
          </>
        ) : (
          <div className="p-6 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-green-500/10 flex items-center justify-center mx-auto">
              <CheckCircle2 className="h-8 w-8 text-green-500" />
            </div>
            <div>
              <h3 className="text-lg font-semibold">Email Sent!</h3>
              <p className="text-sm text-muted-foreground mt-2">
                We've sent a secure link to <span className="font-medium">{email}</span>
              </p>
              <p className="text-xs text-muted-foreground mt-2">The link will expire in 24 hours.</p>
            </div>
          </div>
        )}
      </div>
    </>
  )
}
