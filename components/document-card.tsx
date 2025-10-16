"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { FileText, Download, Share2 } from "lucide-react"
import { useState } from "react"
import { DocumentAccessModal } from "./document-access-modal"

interface DocumentCardProps {
  document: {
    id: number
    name: string
    type: string
    date: string
    size: string
    policyNumber: string
  }
}

export function DocumentCard({ document }: DocumentCardProps) {
  const [showAccessModal, setShowAccessModal] = useState(false)

  return (
    <>
      <Card className="p-4">
        <div className="flex gap-3">
          <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
            <FileText className="h-5 w-5 text-primary" />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-sm leading-tight">{document.name}</h3>
            <p className="text-xs text-muted-foreground mt-1">{document.type}</p>
            <div className="flex items-center gap-3 mt-2 text-xs text-muted-foreground">
              <span>{document.date}</span>
              <span>•</span>
              <span>{document.size}</span>
            </div>
            <p className="text-xs text-muted-foreground mt-1">Policy: {document.policyNumber}</p>
          </div>
          <div className="flex flex-col gap-2">
            <Button size="icon" variant="ghost" className="h-8 w-8" onClick={() => setShowAccessModal(true)}>
              <Download className="h-4 w-4" />
            </Button>
            <Button size="icon" variant="ghost" className="h-8 w-8">
              <Share2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </Card>

      <DocumentAccessModal
        isOpen={showAccessModal}
        onClose={() => setShowAccessModal(false)}
        documentName={document.name}
      />
    </>
  )
}
