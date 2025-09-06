"use client"

import { useState, useEffect } from "react"
import { useParams, useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Separator } from "@/components/ui/separator"
import { useCart } from "@/lib/cart-context"
import { ContactSellerModal } from "@/components/contact-seller-modal"
import { CartIcon } from "@/components/cart-icon"
import {
  ArrowLeft,
  Heart,
  Share2,
  MapPin,
  Clock,
  Star,
  ShoppingCart,
  Flag,
  Leaf,
  ChevronLeft,
  ChevronRight,
  Check,
} from "lucide-react"

// Mock data - in real app this would come from API
const mockListing = {
  id: "1",
  title: "Vintage Leather Jacket",
  description:
    "Beautiful brown leather jacket in excellent condition. This classic piece has been well-maintained and shows minimal signs of wear. Perfect for fall and winter seasons. The jacket features genuine leather construction, multiple pockets, and a timeless design that never goes out of style. Originally purchased from a high-end boutique, now looking for a new home where it will be appreciated.",
  category: "Fashion",
  type: "SELL",
  price: 45,
  images: ["/vintage-leather-jacket.png", "/vintage-leather-jacket-front.jpg", "/vintage-leather-jacket-back.png"],
  location: "San Francisco, CA",
  createdAt: "2024-01-15",
  owner: {
    id: "user1",
    username: "vintage_lover",
    rating: 4.8,
    reviewCount: 24,
    joinedDate: "2023-06-15",
    avatar: "/user-avatar-1.png",
    responseTime: "Usually responds within 2 hours",
  },
  views: 156,
  favorites: 12,
}

const relatedListings = [
  {
    id: "2",
    title: "Denim Jacket",
    price: 35,
    imageUrl: "/denim-jacket.png",
    type: "SELL",
  },
  {
    id: "3",
    title: "Wool Coat",
    price: 65,
    imageUrl: "/wool-coat.png",
    type: "SELL",
  },
  {
    id: "4",
    title: "Bomber Jacket",
    price: 40,
    imageUrl: "/bomber-jacket.png",
    type: "SELL",
  },
]

export default function ListingDetailPage() {
  const params = useParams()
  const router = useRouter()
  const { dispatch } = useCart()
  const [listing, setListing] = useState(mockListing)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [isFavorited, setIsFavorited] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [isAddedToCart, setIsAddedToCart] = useState(false)

  useEffect(() => {
    // Simulate loading
    setTimeout(() => {
      setIsLoading(false)
    }, 500)
  }, [])

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % listing.images.length)
  }

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + listing.images.length) % listing.images.length)
  }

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

  const handleAddToCart = () => {
    if (listing.type === "SELL") {
      dispatch({
        type: "ADD_ITEM",
        payload: {
          id: listing.id,
          title: listing.title,
          price: listing.price,
          image: listing.images[0],
          seller: listing.owner.username,
          category: listing.category,
          type: listing.type,
        },
      })
      setIsAddedToCart(true)
      // Reset the success state after 2 seconds
      setTimeout(() => setIsAddedToCart(false), 2000)
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <header className="border-b border-border bg-card">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <Link href="/" className="flex items-center gap-2">
                <Leaf className="h-8 w-8 text-primary" />
                <h1 className="text-2xl font-bold text-foreground">EcoFinds</h1>
              </Link>
            </div>
          </div>
        </header>
        <div className="container mx-auto px-4 py-8">
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    )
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
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 mb-6">
          <Button variant="ghost" size="sm" onClick={() => router.back()}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
          <span className="text-muted-foreground">/</span>
          <Link href="/browse" className="text-muted-foreground hover:text-foreground">
            Browse
          </Link>
          <span className="text-muted-foreground">/</span>
          <span className="text-foreground">{listing.category}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Images */}
          <div className="lg:col-span-2">
            <Card className="overflow-hidden">
              <div className="relative aspect-square">
                <img
                  src={listing.images[currentImageIndex] || "/placeholder.svg"}
                  alt={listing.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 left-4">
                  <Badge className={getTypeColor(listing.type)}>{getTypeLabel(listing.type)}</Badge>
                </div>
                <div className="absolute top-4 right-4 flex gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-8 w-8 p-0 bg-white/80 hover:bg-white"
                    onClick={() => setIsFavorited(!isFavorited)}
                  >
                    <Heart className={`h-4 w-4 ${isFavorited ? "fill-red-500 text-red-500" : ""}`} />
                  </Button>
                  <Button variant="ghost" size="sm" className="h-8 w-8 p-0 bg-white/80 hover:bg-white">
                    <Share2 className="h-4 w-4" />
                  </Button>
                </div>
                {listing.images.length > 1 && (
                  <>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="absolute left-2 top-1/2 transform -translate-y-1/2 h-8 w-8 p-0 bg-white/80 hover:bg-white"
                      onClick={prevImage}
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="absolute right-2 top-1/2 transform -translate-y-1/2 h-8 w-8 p-0 bg-white/80 hover:bg-white"
                      onClick={nextImage}
                    >
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                  </>
                )}
              </div>
              {listing.images.length > 1 && (
                <div className="p-4">
                  <div className="flex gap-2 overflow-x-auto">
                    {listing.images.map((image, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentImageIndex(index)}
                        className={`flex-shrink-0 w-16 h-16 rounded-lg overflow-hidden border-2 transition-colors ${
                          index === currentImageIndex ? "border-primary" : "border-border"
                        }`}
                      >
                        <img
                          src={image || "/placeholder.svg"}
                          alt={`${listing.title} ${index + 1}`}
                          className="w-full h-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </Card>
          </div>

          {/* Details */}
          <div className="space-y-6">
            {/* Main Info */}
            <Card>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardTitle className="text-2xl mb-2">{listing.title}</CardTitle>
                    <div className="flex items-center gap-2 mb-4">
                      <Badge variant="outline">{listing.category}</Badge>
                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        <MapPin className="h-3 w-3" />
                        <span>{listing.location}</span>
                      </div>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm">
                    <Flag className="h-4 w-4" />
                  </Button>
                </div>
                {listing.price ? (
                  <div className="text-3xl font-bold text-primary">${listing.price}</div>
                ) : (
                  <div className="text-2xl font-medium text-muted-foreground">
                    {listing.type === "FREE" ? "Free" : "Contact for details"}
                  </div>
                )}
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <h3 className="font-semibold mb-2">Description</h3>
                    <p className="text-muted-foreground leading-relaxed">{listing.description}</p>
                  </div>
                  <Separator />
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      <span>Listed {new Date(listing.createdAt).toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center gap-4">
                      <span>{listing.views} views</span>
                      <span>{listing.favorites} favorites</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Seller Info */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Seller Information</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <Avatar className="h-12 w-12">
                      <AvatarImage src={listing.owner.avatar || "/placeholder.svg"} />
                      <AvatarFallback>{listing.owner.username.charAt(0).toUpperCase()}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <Link
                        href={`/user/${listing.owner.username}`}
                        className="font-semibold text-foreground hover:text-primary"
                      >
                        @{listing.owner.username}
                      </Link>
                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                        <span>{listing.owner.rating}</span>
                        <span>({listing.owner.reviewCount} reviews)</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-sm text-muted-foreground">
                    <p>Member since {new Date(listing.owner.joinedDate).toLocaleDateString()}</p>
                    <p>{listing.owner.responseTime}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Actions */}
            <Card>
              <CardContent className="pt-6">
                <div className="space-y-3">
                  {listing.type === "SELL" && (
                    <Button className="w-full" size="lg" onClick={handleAddToCart} disabled={isAddedToCart}>
                      {isAddedToCart ? (
                        <>
                          <Check className="h-4 w-4 mr-2" />
                          Added to Cart
                        </>
                      ) : (
                        <>
                          <ShoppingCart className="h-4 w-4 mr-2" />
                          Add to Cart
                        </>
                      )}
                    </Button>
                  )}
                  <ContactSellerModal listing={listing} />
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Related Items */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold text-foreground mb-6">Related Items</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedListings.map((item) => (
              <Card key={item.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <Link href={`/listing/${item.id}`}>
                  <div className="aspect-square relative">
                    <img
                      src={item.imageUrl || "/placeholder.svg"}
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-2 left-2">
                      <Badge className={getTypeColor(item.type)}>{getTypeLabel(item.type)}</Badge>
                    </div>
                  </div>
                  <CardHeader>
                    <CardTitle className="text-lg line-clamp-1">{item.title}</CardTitle>
                    <div className="text-xl font-bold text-primary">${item.price}</div>
                  </CardHeader>
                </Link>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
