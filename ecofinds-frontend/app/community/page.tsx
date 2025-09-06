"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { CartIcon } from "@/components/cart-icon"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import {
  Leaf,
  Plus,
  Heart,
  MessageCircle,
  Share2,
  Clock,
  TrendingUp,
  Users,
  Lightbulb,
  Calendar,
  Search,
} from "lucide-react"

// Mock data for community posts
const mockPosts = [
  {
    id: "post-1",
    title: "10 Ways to Reduce Plastic Waste in Your Daily Life",
    content:
      "Living sustainably doesn't have to be overwhelming! Here are some simple swaps you can make today to reduce your plastic footprint. From reusable water bottles to bamboo toothbrushes, small changes make a big difference. I've been implementing these changes for 6 months and have reduced my household plastic waste by 70%!",
    author: {
      id: "user1",
      username: "eco_warrior",
      avatar: "/woman-profile.png",
    },
    category: "Tips",
    createdAt: "2024-01-20T14:30:00Z",
    likes: 24,
    comments: 8,
    isLiked: false,
  },
  {
    id: "post-2",
    title: "Community Swap Meet This Saturday!",
    content:
      "Join us this Saturday at Central Park for our monthly community swap meet! Bring items you no longer need and find treasures from your neighbors. It's completely free and a great way to give items a second life. We'll have refreshments and live music too! See you there from 10 AM to 4 PM.",
    author: {
      id: "user2",
      username: "community_organizer",
      avatar: "/man-profile.png",
    },
    category: "Events",
    createdAt: "2024-01-19T09:15:00Z",
    likes: 42,
    comments: 15,
    isLiked: true,
  },
  {
    id: "post-3",
    title: "My Journey to Zero Waste: 1 Year Update",
    content:
      "It's been exactly one year since I started my zero waste journey, and I wanted to share some insights! The biggest game-changer was switching to buying second-hand first. I've saved over $2,000 this year and diverted approximately 50 pounds of items from landfills. The key is to start small and be patient with yourself.",
    author: {
      id: "user3",
      username: "zero_waste_journey",
      avatar: "/woman-profile-two.png",
    },
    category: "Stories",
    createdAt: "2024-01-18T16:45:00Z",
    likes: 67,
    comments: 23,
    isLiked: false,
  },
  {
    id: "post-4",
    title: "DIY: Upcycling Old Furniture",
    content:
      "Transform your old furniture into stunning pieces with these simple upcycling techniques! I recently turned a worn-out dresser into a beautiful plant stand using just some sandpaper, eco-friendly paint, and creativity. Not only did I save money, but I also kept furniture out of the landfill. Tutorial video in comments!",
    author: {
      id: "user4",
      username: "upcycle_queen",
      avatar: "/woman-profile.png",
    },
    category: "DIY",
    createdAt: "2024-01-17T11:20:00Z",
    likes: 35,
    comments: 12,
    isLiked: true,
  },
]

const categories = ["All", "Tips", "Stories", "Events", "DIY", "News"]

export default function CommunityPage() {
  const [posts, setPosts] = useState(mockPosts)
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [searchTerm, setSearchTerm] = useState("")
  const [isCreatePostOpen, setIsCreatePostOpen] = useState(false)
  const [newPost, setNewPost] = useState({ title: "", content: "", category: "Tips" })

  const filteredPosts = posts.filter((post) => {
    const matchesCategory = selectedCategory === "All" || post.category === selectedCategory
    const matchesSearch =
      post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.author.username.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const handleLike = (postId: string) => {
    setPosts((prev) =>
      prev.map((post) =>
        post.id === postId
          ? {
              ...post,
              isLiked: !post.isLiked,
              likes: post.isLiked ? post.likes - 1 : post.likes + 1,
            }
          : post,
      ),
    )
  }

  const handleCreatePost = () => {
    if (newPost.title.trim() && newPost.content.trim()) {
      const post = {
        id: `post-${Date.now()}`,
        title: newPost.title,
        content: newPost.content,
        author: {
          id: "current-user",
          username: "you",
          avatar: "/user-avatar-1.png",
        },
        category: newPost.category,
        createdAt: new Date().toISOString(),
        likes: 0,
        comments: 0,
        isLiked: false,
      }

      setPosts((prev) => [post, ...prev])
      setNewPost({ title: "", content: "", category: "Tips" })
      setIsCreatePostOpen(false)
    }
  }

  const formatTimeAgo = (timestamp: string) => {
    const date = new Date(timestamp)
    const now = new Date()
    const diffInHours = (now.getTime() - date.getTime()) / (1000 * 60 * 60)

    if (diffInHours < 1) return "Just now"
    if (diffInHours < 24) return `${Math.floor(diffInHours)}h ago`
    if (diffInHours < 168) return `${Math.floor(diffInHours / 24)}d ago`
    return date.toLocaleDateString()
  }

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "Tips":
        return <Lightbulb className="w-4 h-4" />
      case "Events":
        return <Calendar className="w-4 h-4" />
      case "Stories":
        return <Users className="w-4 h-4" />
      case "DIY":
        return <TrendingUp className="w-4 h-4" />
      default:
        return <Leaf className="w-4 h-4" />
    }
  }

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "Tips":
        return "bg-blue-100 text-blue-800"
      case "Events":
        return "bg-purple-100 text-purple-800"
      case "Stories":
        return "bg-green-100 text-green-800"
      case "DIY":
        return "bg-orange-100 text-orange-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2">
              <Leaf className="h-8 w-8 text-primary" />
              <h1 className="text-2xl font-bold text-foreground">EcoFinds</h1>
            </Link>
            <nav className="hidden md:flex items-center gap-6">
              <Link href="/browse" className="text-muted-foreground hover:text-foreground transition-colors">
                Browse
              </Link>
              <Link href="/sell" className="text-muted-foreground hover:text-foreground transition-colors">
                Sell
              </Link>
              <Link href="/community" className="text-primary font-medium">
                Community
              </Link>
            </nav>
            <div className="flex items-center gap-3">
              <CartIcon />
              <Button variant="outline" asChild>
                <Link href="/login">Login</Link>
              </Button>
              <Button asChild>
                <Link href="/register">Sign Up</Link>
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Community</h1>
          <p className="text-muted-foreground">
            Share tips, stories, and connect with fellow sustainability enthusiasts
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            {/* Create Post Button */}
            <Dialog open={isCreatePostOpen} onOpenChange={setIsCreatePostOpen}>
              <DialogTrigger asChild>
                <Button className="w-full" size="lg">
                  <Plus className="w-4 h-4 mr-2" />
                  Create Post
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-md">
                <DialogHeader>
                  <DialogTitle>Create New Post</DialogTitle>
                  <DialogDescription>
                    Share your sustainability tips, stories, or events with the community
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="post-title">Title</Label>
                    <Input
                      id="post-title"
                      value={newPost.title}
                      onChange={(e) => setNewPost({ ...newPost, title: e.target.value })}
                      placeholder="What's your post about?"
                    />
                  </div>
                  <div>
                    <Label htmlFor="post-category">Category</Label>
                    <select
                      id="post-category"
                      value={newPost.category}
                      onChange={(e) => setNewPost({ ...newPost, category: e.target.value })}
                      className="w-full p-2 border rounded-md"
                    >
                      <option value="Tips">Tips</option>
                      <option value="Stories">Stories</option>
                      <option value="Events">Events</option>
                      <option value="DIY">DIY</option>
                    </select>
                  </div>
                  <div>
                    <Label htmlFor="post-content">Content</Label>
                    <Textarea
                      id="post-content"
                      value={newPost.content}
                      onChange={(e) => setNewPost({ ...newPost, content: e.target.value })}
                      placeholder="Share your thoughts, tips, or story..."
                      className="min-h-[120px]"
                    />
                  </div>
                </div>
                <DialogFooter>
                  <Button variant="outline" onClick={() => setIsCreatePostOpen(false)}>
                    Cancel
                  </Button>
                  <Button onClick={handleCreatePost} disabled={!newPost.title.trim() || !newPost.content.trim()}>
                    Post
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>

            {/* Community Stats */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Community Stats</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Active Members</span>
                  <span className="font-semibold">1,247</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Posts This Week</span>
                  <span className="font-semibold">89</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">CO₂ Saved</span>
                  <span className="font-semibold text-emerald-600">2.4 tons</span>
                </div>
              </CardContent>
            </Card>

            {/* Popular Topics */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Popular Topics</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary">#zerowaste</Badge>
                  <Badge variant="secondary">#upcycling</Badge>
                  <Badge variant="secondary">#secondhand</Badge>
                  <Badge variant="secondary">#sustainability</Badge>
                  <Badge variant="secondary">#ecotips</Badge>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3 space-y-6">
            {/* Search and Filters */}
            <Card>
              <CardContent className="pt-6">
                <div className="space-y-4">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search posts..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                  <Tabs value={selectedCategory} onValueChange={setSelectedCategory}>
                    <TabsList className="grid w-full grid-cols-6">
                      {categories.map((category) => (
                        <TabsTrigger key={category} value={category} className="text-xs">
                          {category}
                        </TabsTrigger>
                      ))}
                    </TabsList>
                  </Tabs>
                </div>
              </CardContent>
            </Card>

            {/* Posts Feed */}
            <div className="space-y-6">
              {filteredPosts.length === 0 ? (
                <Card>
                  <CardContent className="pt-6">
                    <div className="text-center py-12">
                      <Users className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                      <h3 className="text-lg font-semibold text-foreground mb-2">No posts found</h3>
                      <p className="text-muted-foreground mb-4">
                        {searchTerm ? "Try adjusting your search terms" : "Be the first to share something!"}
                      </p>
                      <Button onClick={() => setIsCreatePostOpen(true)}>Create First Post</Button>
                    </div>
                  </CardContent>
                </Card>
              ) : (
                filteredPosts.map((post) => (
                  <Card key={post.id} className="hover:shadow-md transition-shadow">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-3">
                          <Avatar className="w-10 h-10">
                            <AvatarImage src={post.author.avatar || "/placeholder.svg"} />
                            <AvatarFallback>{post.author.username.charAt(0).toUpperCase()}</AvatarFallback>
                          </Avatar>
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-semibold text-foreground">@{post.author.username}</span>
                              <Badge className={getCategoryColor(post.category)}>
                                {getCategoryIcon(post.category)}
                                <span className="ml-1">{post.category}</span>
                              </Badge>
                            </div>
                            <div className="flex items-center gap-1 text-sm text-muted-foreground">
                              <Clock className="w-3 h-3" />
                              <span>{formatTimeAgo(post.createdAt)}</span>
                            </div>
                          </div>
                        </div>
                        <Button variant="ghost" size="sm">
                          <Share2 className="w-4 h-4" />
                        </Button>
                      </div>
                      <CardTitle className="text-xl">{post.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground leading-relaxed mb-4">{post.content}</p>
                      <div className="flex items-center gap-4">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleLike(post.id)}
                          className={post.isLiked ? "text-red-500" : ""}
                        >
                          <Heart className={`w-4 h-4 mr-1 ${post.isLiked ? "fill-current" : ""}`} />
                          {post.likes}
                        </Button>
                        <Button variant="ghost" size="sm">
                          <MessageCircle className="w-4 h-4 mr-1" />
                          {post.comments}
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))
              )}
            </div>

            {/* Load More */}
            {filteredPosts.length > 0 && (
              <div className="text-center">
                <Button variant="outline" size="lg" className="bg-transparent">
                  Load More Posts
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
