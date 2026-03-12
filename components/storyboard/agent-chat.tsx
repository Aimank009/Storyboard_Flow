"use client"

import { useState } from "react"
import { MessageCircle, X, Send, ChevronUp } from "lucide-react"
import { Button } from "@/components/ui/button"

export function AgentChat() {
  const [isOpen, setIsOpen] = useState(false)
  const [message, setMessage] = useState("")
  const [messages, setMessages] = useState<{ role: string; content: string; color: string }[]>([
    {
      role: "Director AI",
      content: "I'm here to help shape the visual narrative. Try @director for shot suggestions.",
      color: "#FF6B6B",
    },
  ])

  const handleSend = () => {
    if (!message.trim()) return

    setMessages([...messages, { role: "You", content: message, color: "#45B7D1" }])
    setMessage("")

    // Simulate AI response
    setTimeout(() => {
      let response = "I'll analyze your request and suggest adjustments."
      if (message.toLowerCase().includes("@dp") || message.toLowerCase().includes("lighting")) {
        response = "Adjusting the lighting setup. I recommend warming the key light by 500K and adding a subtle rim light to separate the subject from the background."
      } else if (message.toLowerCase().includes("@director")) {
        response = "For this emotional beat, consider pushing in slightly with a slow dolly. The intimacy will heighten the tension."
      }
      setMessages((prev) => [
        ...prev,
        { role: "Production Designer", content: response, color: "#F7DC6F" },
      ])
    }, 1000)
  }

  return (
    <>
      {/* Toggle Button */}
      {!isOpen && (
        <Button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-4 right-4 z-50 gap-2 bg-card border border-border hover:bg-secondary shadow-lg"
          variant="outline"
        >
          <MessageCircle className="h-4 w-4 text-primary" />
          <span>AI Crew Chat</span>
          <ChevronUp className="h-4 w-4" />
        </Button>
      )}

      {/* Chat Panel */}
      {isOpen && (
        <div className="fixed bottom-4 right-4 z-50 w-[360px] bg-card border border-border rounded-xl shadow-2xl overflow-hidden">
          {/* Header */}
          <div className="flex items-center justify-between p-3 border-b border-border bg-secondary/50">
            <div className="flex items-center gap-2">
              <MessageCircle className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium text-foreground">AI Crew Chat</span>
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="h-6 w-6"
              onClick={() => setIsOpen(false)}
            >
              <X className="h-4 w-4" />
            </Button>
          </div>

          {/* Messages */}
          <div className="h-[240px] overflow-y-auto p-3 space-y-3">
            {messages.map((msg, i) => (
              <div key={i} className="flex gap-2">
                <div
                  className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 text-[10px] font-bold"
                  style={{ backgroundColor: `${msg.color}20`, color: msg.color }}
                >
                  {msg.role.charAt(0)}
                </div>
                <div className="flex-1">
                  <p className="text-[10px] font-medium mb-0.5" style={{ color: msg.color }}>
                    {msg.role}
                  </p>
                  <p className="text-xs text-foreground/90">{msg.content}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Input */}
          <div className="p-3 border-t border-border bg-secondary/30">
            <div className="flex gap-2">
              <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSend()}
                placeholder="@dp make the lighting warmer..."
                className="flex-1 h-8 px-3 text-xs bg-secondary border border-border rounded-md text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary"
              />
              <Button
                size="icon"
                className="h-8 w-8 bg-primary hover:bg-primary/90"
                onClick={handleSend}
              >
                <Send className="h-3 w-3" />
              </Button>
            </div>
            <p className="text-[10px] text-muted-foreground mt-2">
              Use @director, @dp, @editor, or @designer to message specific agents
            </p>
          </div>
        </div>
      )}
    </>
  )
}
