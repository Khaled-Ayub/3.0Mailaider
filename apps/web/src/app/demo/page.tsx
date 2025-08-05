"use client"

import { EmailComposer } from "@/components/EmailComposer"

export default function DemoPage() {
  const sampleEmail = {
    subject: "Erreiche die Welt - mit mehrsprachigen E-Mails",
    sender: "Onepage <news@onepage.io>",
    content: "Hallo, wir möchten Ihnen unsere neuen mehrsprachigen E-Mail-Funktionen vorstellen..."
  }

  return (
    <div className="flex space-x-4 p-4">
      {/* Reply Mode */}
      <div className="flex-1">
        <h2 className="text-lg font-semibold mb-4 text-center">Antwort-Modus</h2>
        <EmailComposer 
          mode="reply" 
          originalEmail={sampleEmail}
        />
      </div>

      {/* Compose Mode */}
      <div className="flex-1">
        <h2 className="text-lg font-semibold mb-4 text-center">Verfassen-Modus</h2>
        <EmailComposer 
          mode="compose"
        />
      </div>
    </div>
  )
} 