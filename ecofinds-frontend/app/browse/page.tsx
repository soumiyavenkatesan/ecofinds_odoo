"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { CartIcon } from "@/components/cart-icon"
import { Search, Filter, Heart, MapPin, Clock, Leaf } from "lucide-react"

// Mock data - in real app this would come from API
const mockListings = [
  {
    id: "1",
    title: "Vintage Leather Jacket",
    description: "Beautiful brown leather jacket in excellent condition",
    category: "Fashion",
    type: "SELL",
    price: 45,
    imageUrl: "/vintage-leather-jacket.png",
    location: "San Francisco, CA",
    createdAt: "2024-01-15",
    owner: { username: "vintage_lover", rating: 4.8 },
  },
  {
    id: "2",
    title: "iPhone 12 Pro",
    description: "Unlocked iPhone 12 Pro, 128GB, minor scratches",
    category: "Electronics",
    type: "SELL",
    price: 320,
    imageUrl: "/iphone-12-pro.jpg",
    location: "New York, NY",
    createdAt: "2024-01-10",
    owner: { username: "tech_seller", rating: 4.9 },
  },
  {
    id: "3",
    title: "Wooden Coffee Table",
    description: "Handcrafted oak coffee table, perfect for living room",
    category: "Furniture",
    type: "SELL",
    price: 85,
    imageUrl: "/wooden-coffee-table.png",
    location: "Austin, TX",
    createdAt: "2024-01-12",
    owner: { username: "woodworker", rating: 5.0 },
  },
  {
    id: "4",
    title: "Power Drill",
    description: "Cordless power drill with battery and charger",
    category: "Tools",
    type: "LEND",
    price: null,
    imageUrl: "/power-drill.png",
    location: "Seattle, WA",
    createdAt: "2024-01-08",
    owner: { username: "handy_helper", rating: 4.7 },
  },
  {
    id: "5",
    title: "Board Games Collection",
    description: "Various board games in good condition",
    category: "Entertainment",
    type: "SWAP",
    price: null,
    imageUrl: "/diverse-board-game-gathering.png",
    location: "Portland, OR",
    createdAt: "2024-01-05",
    owner: { username: "game_master", rating: 4.6 },
  },
  {
    id: "6",
    title: "Yoga Mat Set",
    description: "Premium yoga mat with blocks and strap",
    category: "Sports",
    type: "FREE",
    price: null,
    imageUrl: "/yoga-mat-set.png",
    location: "Denver, CO",
    createdAt: "2024-01-03",
    owner: { username: "zen_giver", rating: 4.8 },
  },
  {
    id: "7",
    title: "Vintage Camera",
    description: "Film camera from the 80s, fully functional",
    category: "Electronics",
    type: "SELL",
    price: 120,
    imageUrl: "/vintage-camera.png",
    location: "Los Angeles, CA",
    createdAt: "2024-01-01",
    owner: { username: "photo_enthusiast", rating: 4.9 },
  },
  {
    id: "8",
    title: "Garden Tools Set",
    description: "Complete set of gardening tools, lightly used",
    category: "Home & Garden",
    type: "SELL",
    price: 35,
    imageUrl: "/garden-tools-set.png",
    location: "Phoenix, AZ",
    createdAt: "2023-12-28",
    owner: { username: "green_thumb", rating: 4.5 },
  },
]

const categories = [
  "Electronics",
  "Fashion",
  "Furniture",
  "Books",
  "Sports",
  "Tools",
  "Entertainment",
  "Home & Garden",
  "Automotive",
  "Other",
]

export default function BrowsePage() {
  const [listings, setListings] = useState(mockListings)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [selectedType, setSelectedType] = useState("all")
  const [sortBy, setSortBy] = useState("newest")

  const filteredListings = listings
    .filter((listing) => {
      const matchesSearch =
        listing.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        listing.description.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesCategory = selectedCategory === "all" || listing.category === selectedCategory
      const matchesType = selectedType === "all" || listing.type === selectedType
      return matchesSearch && matchesCategory && matchesType
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "newest":
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        case "oldest":
          return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
        case "price-low":
          return (a.price || 0) - (b.price || 0)
        case "price-high":
          return (b.price || 0) - (a.price || 0)
        default:
          return 0
      }
    })

  const getTypeColor = (type: string) => {
    switch (type) {
      case "SELL":
        return "bg-primary/10 text-primary"
      case "LEND":
        return "bg-secondary/10 text-secondary"
      case "SWAP":
        return "bg-accent/10 text-accent"
      case "FREE":
        return "bg-muted text-muted-foreground"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  const getTypeLabel = (type: string) => {
    switch (type) {
      case "SELL":
        return "For Sale"
      case "LEND":
        return "For Lend"
      case "SWAP":
        return "For Swap"
      case "FREE":
        return "Free"
      default:
        return type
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
              <Link href="/browse" className="text-primary font-medium">
                Browse
              </Link>
              <Link href="/sell" className="text-muted-foreground hover:text-foreground transition-colors">
                Sell
              </Link>
              <Link href="/community" className="text-muted-foreground hover:text-foreground transition-colors">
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
          <h1 className="text-3xl font-bold text-foreground mb-2">Browse Marketplace</h1>
          <p className="text-muted-foreground">Discover unique second-hand items from our sustainable community</p>
        </div>

        {/* Search and Filters */}
        <Card className="mb-8">
          <CardContent className="pt-6">
            <div className="space-y-4">
              {/* Search Bar */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search for items..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>

              {/* Filters */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                  <SelectTrigger>
                    <SelectValue placeholder="All Categories" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    {categories.map((category) => (
                      <SelectItem key={category} value={category}>
                        {category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <Select value={selectedType} onValueChange={setSelectedType}>
                  <SelectTrigger>
                    <SelectValue placeholder="All Types" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    <SelectItem value="SELL">For Sale</SelectItem>
                    <SelectItem value="LEND">For Lend</SelectItem>
                    <SelectItem value="SWAP">For Swap</SelectItem>
                    <SelectItem value="FREE">Free</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger>
                    <SelectValue placeholder="Sort by" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="newest">Newest First</SelectItem>
                    <SelectItem value="oldest">Oldest First</SelectItem>
                    <SelectItem value="price-low">Price: Low to High</SelectItem>
                    <SelectItem value="price-high">Price: High to Low</SelectItem>
                  </SelectContent>
                </Select>

                <Button variant="outline" className="bg-transparent">
                  <Filter className="h-4 w-4 mr-2" />
                  More Filters
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-muted-foreground">
            Showing {filteredListings.length} of {listings.length} items
          </p>
        </div>

        {/* Listings Grid */}
        {filteredListings.length === 0 ? (
          <Card>
            <CardContent className="pt-6">
              <div className="text-center py-12">
                <Search className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-foreground mb-2">No items found</h3>
                <p className="text-muted-foreground mb-4">
                  Try adjusting your search terms or filters to find what you're looking for
                </p>
                <Button
                  variant="outline"
                  onClick={() => {
                    setSearchTerm("")
                    setSelectedCategory("all")
                    setSelectedType("all")
                  }}
                >
                  Clear Filters
                </Button>
              </div>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredListings.map((listing) => (
              <Card key={listing.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <Link href={`/listing/${listing.id}`}>
                  <div className="aspect-square relative">
                    <img
                      src={listing.imageUrl || "/placeholder.svg"}
                      alt={listing.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-2 left-2">
                      <Badge className={getTypeColor(listing.type)}>{getTypeLabel(listing.type)}</Badge>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="absolute top-2 right-2 h-8 w-8 p-0 bg-white/80 hover:bg-white"
                      onClick={(e) => {
                        e.preventDefault()
                        // Handle favorite toggle
                      }}
                    >
                      <Heart className="h-4 w-4" />
                    </Button>
                  </div>
                </Link>
                <CardHeader className="pb-2">
                  <Link href={`/listing/${listing.id}`}>
                    <CardTitle className="text-lg line-clamp-1 hover:text-primary transition-colors">
                      {listing.title}
                    </CardTitle>
                  </Link>
                  <CardDescription className="line-clamp-2">{listing.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      {listing.price ? (
                        <p className="text-xl font-bold text-primary">${listing.price}</p>
                      ) : (
                        <p className="text-lg font-medium text-muted-foreground">
                          {listing.type === "FREE" ? "Free" : "Contact for details"}
                        </p>
                      )}
                      <Badge variant="outline">{listing.category}</Badge>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <MapPin className="h-3 w-3" />
                      <span>{listing.location}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Clock className="h-3 w-3" />
                      <span>{new Date(listing.createdAt).toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center justify-between pt-2">
                      <div className="flex items-center gap-1">
                        <span className="text-sm text-muted-foreground">by</span>
                        <Link
                          href={`/user/${listing.owner.username}`}
                          className="text-sm font-medium text-primary hover:underline"
                        >
                          @{listing.owner.username}
                        </Link>
                      </div>
                      <div className="flex items-center gap-1">
                        <span className="text-sm font-medium">{listing.owner.rating}</span>
                        <span className="text-sm text-muted-foreground">★</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Load More */}
        {filteredListings.length > 0 && (
          <div className="text-center mt-12">
            <Button variant="outline" size="lg" className="bg-transparent">
              Load More Items
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
