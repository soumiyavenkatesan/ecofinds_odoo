"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { MessageCircle, Send } from "lucide-react"

interface ContactSellerModalProps {
  listing: {
    id: string
    title: string
    price: number | null
    type: string
    owner: {
      username: string
      avatar?: string
    }
  }
  trigger?: React.ReactNode
}

export function ContactSellerModal({ listing, trigger }: ContactSellerModalProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [message, setMessage] = useState("")
  const [subject, setSubject] = useState(`Interested in: ${listing.title}`)
  const [isLoading, setIsLoading] = useState(false)

  const handleSendMessage = async () => {
    if (!message.trim()) return

    setIsLoading(true)

    // Simulate sending message
    await new Promise((resolve) => setTimeout(resolve, 1000))

    // In a real app, this would send the message to the backend
    console.log("Sending message:", {
      to: listing.owner.username,
      subject,
      message,
      listingId: listing.id,
    })

    setIsLoading(false)
    setIsOpen(false)
    setMessage("")
    setSubject(`Interested in: ${listing.title}`)

    // Show success notification (in real app)
    alert("Message sent successfully!")
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        {trigger || (
          <Button variant="outline" className="w-full bg-transparent" size="lg">
            <MessageCircle className="h-4 w-4 mr-2" />
            Contact Seller
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Contact Seller</DialogTitle>
          <DialogDescription>Send a message to the seller about this item</DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          {/* Seller Info */}
          <div className="flex items-center gap-3 p-3 bg-muted rounded-lg">
            <Avatar className="h-10 w-10">
              <AvatarImage src={listing.owner.avatar || "/placeholder.svg"} />
              <AvatarFallback>{listing.owner.username.charAt(0).toUpperCase()}</AvatarFallback>
            </Avatar>
            <div>
              <p className="font-medium">@{listing.owner.username}</p>
              <p className="text-sm text-muted-foreground">
                {listing.type === "SELL" && listing.price ? `${listing.title} - $${listing.price}` : listing.title}
              </p>
            </div>
          </div>

          {/* Message Form */}
          <div className="space-y-3">
            <div>
              <Label htmlFor="subject">Subject</Label>
              <Input
                id="subject"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Message subject"
              />
            </div>

            <div>
              <Label htmlFor="message">Message</Label>
              <Textarea
                id="message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Hi! I'm interested in your item. Is it still available?"
                className="min-h-[100px]"
              />
            </div>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => setIsOpen(false)}>
            Cancel
          </Button>
          <Button onClick={handleSendMessage} disabled={!message.trim() || isLoading}>
            {isLoading ? (
              "Sending..."
            ) : (
              <>
                <Send className="h-4 w-4 mr-2" />
                Send Message
              </>
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
