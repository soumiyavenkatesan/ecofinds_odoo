"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Search, Send, MessageCircle, CheckCheck, MoreVertical, Archive, Trash2 } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

// Mock data for messages
const mockConversations = [
  {
    id: "conv-1",
    participant: {
      name: "Sarah Johnson",
      avatar: "/woman-profile.png",
      initials: "SJ",
    },
    item: "Vintage Leather Jacket",
    lastMessage: "Hi! Is this jacket still available? I'm very interested.",
    timestamp: "2024-01-20T10:30:00Z",
    unread: true,
    messages: [
      {
        id: "msg-1",
        sender: "Sarah Johnson",
        content: "Hi! Is this jacket still available? I'm very interested.",
        timestamp: "2024-01-20T10:30:00Z",
        isOwn: false,
      },
      {
        id: "msg-2",
        sender: "You",
        content: "Yes, it's still available! It's in excellent condition.",
        timestamp: "2024-01-20T10:35:00Z",
        isOwn: true,
      },
    ],
  },
  {
    id: "conv-2",
    participant: {
      name: "Mike Chen",
      avatar: "/man-profile.png",
      initials: "MC",
    },
    item: "iPhone 12 Pro",
    lastMessage: "Thanks for the quick delivery! Item was exactly as described.",
    timestamp: "2024-01-19T15:45:00Z",
    unread: false,
    messages: [
      {
        id: "msg-3",
        sender: "Mike Chen",
        content: "Is the phone unlocked?",
        timestamp: "2024-01-18T14:20:00Z",
        isOwn: false,
      },
      {
        id: "msg-4",
        sender: "You",
        content: "Yes, it's completely unlocked and works with all carriers.",
        timestamp: "2024-01-18T14:25:00Z",
        isOwn: true,
      },
      {
        id: "msg-5",
        sender: "Mike Chen",
        content: "Thanks for the quick delivery! Item was exactly as described.",
        timestamp: "2024-01-19T15:45:00Z",
        isOwn: false,
      },
    ],
  },
  {
    id: "conv-3",
    participant: {
      name: "Emma Wilson",
      avatar: "/woman-profile-two.png",
      initials: "EW",
    },
    item: "Yoga Mat Set",
    lastMessage: "When would be a good time to pick up the yoga mats?",
    timestamp: "2024-01-18T09:15:00Z",
    unread: true,
    messages: [
      {
        id: "msg-6",
        sender: "Emma Wilson",
        content: "When would be a good time to pick up the yoga mats?",
        timestamp: "2024-01-18T09:15:00Z",
        isOwn: false,
      },
    ],
  },
]

export default function MessagesPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedConversation, setSelectedConversation] = useState<string | null>(null)
  const [newMessage, setNewMessage] = useState("")
  const [conversations, setConversations] = useState(mockConversations)

  const filteredConversations = conversations.filter(
    (conv) =>
      conv.participant.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      conv.item.toLowerCase().includes(searchTerm.toLowerCase()) ||
      conv.lastMessage.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const selectedConv = conversations.find((conv) => conv.id === selectedConversation)

  const formatTime = (timestamp: string) => {
    const date = new Date(timestamp)
    const now = new Date()
    const diffInHours = (now.getTime() - date.getTime()) / (1000 * 60 * 60)

    if (diffInHours < 24) {
      return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    } else {
      return date.toLocaleDateString([], { month: "short", day: "numeric" })
    }
  }

  const handleSendMessage = () => {
    if (newMessage.trim() && selectedConv) {
      // In a real app, this would send the message to the backend
      const newMsg = {
        id: `msg-${Date.now()}`,
        sender: "You",
        content: newMessage.trim(),
        timestamp: new Date().toISOString(),
        isOwn: true,
      }

      // Update the conversation with the new message
      setConversations((prev) =>
        prev.map((conv) =>
          conv.id === selectedConversation
            ? {
                ...conv,
                messages: [...conv.messages, newMsg],
                lastMessage: newMessage.trim(),
                timestamp: new Date().toISOString(),
              }
            : conv,
        ),
      )

      setNewMessage("")
    }
  }

  const markAsRead = (conversationId: string) => {
    setConversations((prev) => prev.map((conv) => (conv.id === conversationId ? { ...conv, unread: false } : conv)))
  }

  const archiveConversation = (conversationId: string) => {
    setConversations((prev) => prev.filter((conv) => conv.id !== conversationId))
    if (selectedConversation === conversationId) {
      setSelectedConversation(null)
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Messages</h1>
        <p className="text-gray-600 mt-2">Communicate with buyers and sellers</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[600px]">
        {/* Conversations List */}
        <div className="lg:col-span-1 space-y-4">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <Input
              placeholder="Search conversations..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>

          {/* Conversations */}
          <div className="space-y-2 overflow-y-auto h-[500px]">
            {filteredConversations.map((conversation) => (
              <Card
                key={conversation.id}
                className={`cursor-pointer transition-colors hover:bg-gray-50 ${
                  selectedConversation === conversation.id ? "ring-2 ring-emerald-500" : ""
                }`}
                onClick={() => {
                  setSelectedConversation(conversation.id)
                  if (conversation.unread) {
                    markAsRead(conversation.id)
                  }
                }}
              >
                <CardContent className="p-4">
                  <div className="flex items-start gap-3">
                    <Avatar className="w-10 h-10">
                      <AvatarImage src={conversation.participant.avatar || "/placeholder.svg"} />
                      <AvatarFallback>{conversation.participant.initials}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <h3 className="font-semibold text-sm text-gray-900 truncate">
                          {conversation.participant.name}
                        </h3>
                        <div className="flex items-center gap-1">
                          {conversation.unread && <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>}
                          <span className="text-xs text-gray-500">{formatTime(conversation.timestamp)}</span>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                                <MoreVertical className="w-3 h-3" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem onClick={() => markAsRead(conversation.id)}>
                                Mark as read
                              </DropdownMenuItem>
                              <DropdownMenuItem onClick={() => archiveConversation(conversation.id)}>
                                <Archive className="w-4 h-4 mr-2" />
                                Archive
                              </DropdownMenuItem>
                              <DropdownMenuItem
                                onClick={() => archiveConversation(conversation.id)}
                                className="text-red-600"
                              >
                                <Trash2 className="w-4 h-4 mr-2" />
                                Delete
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </div>
                      </div>
                      <p className="text-xs text-gray-600 mb-1 truncate">{conversation.item}</p>
                      <p className="text-sm text-gray-700 truncate">{conversation.lastMessage}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Chat Area */}
        <div className="lg:col-span-2">
          {selectedConv ? (
            <Card className="h-full flex flex-col">
              {/* Chat Header */}
              <CardHeader className="border-b">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Avatar className="w-10 h-10">
                      <AvatarImage src={selectedConv.participant.avatar || "/placeholder.svg"} />
                      <AvatarFallback>{selectedConv.participant.initials}</AvatarFallback>
                    </Avatar>
                    <div>
                      <CardTitle className="text-lg">{selectedConv.participant.name}</CardTitle>
                      <CardDescription>About: {selectedConv.item}</CardDescription>
                    </div>
                  </div>
                  <Badge variant="outline" className="bg-emerald-50 text-emerald-700">
                    Active
                  </Badge>
                </div>
              </CardHeader>

              {/* Messages */}
              <CardContent className="flex-1 p-4 overflow-y-auto">
                <div className="space-y-4">
                  {selectedConv.messages.map((message) => (
                    <div key={message.id} className={`flex ${message.isOwn ? "justify-end" : "justify-start"}`}>
                      <div
                        className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                          message.isOwn ? "bg-emerald-500 text-white" : "bg-gray-100 text-gray-900"
                        }`}
                      >
                        <p className="text-sm">{message.content}</p>
                        <div className="flex items-center justify-end gap-1 mt-1">
                          <span className={`text-xs ${message.isOwn ? "text-emerald-100" : "text-gray-500"}`}>
                            {formatTime(message.timestamp)}
                          </span>
                          {message.isOwn && <CheckCheck className="w-3 h-3 text-emerald-100" />}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>

              {/* Message Input */}
              <div className="border-t p-4">
                <div className="flex gap-2">
                  <Textarea
                    placeholder="Type your message..."
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    className="flex-1 min-h-[40px] max-h-[120px] resize-none"
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && !e.shiftKey) {
                        e.preventDefault()
                        handleSendMessage()
                      }
                    }}
                  />
                  <Button onClick={handleSendMessage} disabled={!newMessage.trim()} className="self-end">
                    <Send className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </Card>
          ) : (
            <Card className="h-full flex items-center justify-center">
              <CardContent className="text-center">
                <MessageCircle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Select a conversation</h3>
                <p className="text-gray-600">Choose a conversation from the list to start messaging</p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>

      {/* Message Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">Total Conversations</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900">{conversations.length}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">Unread Messages</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-emerald-600">
              {conversations.filter((conv) => conv.unread).length}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">Response Rate</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900">95%</div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
