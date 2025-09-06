"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Plus, Search, Edit, Trash2, Eye, MoreHorizontal, Package } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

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
    available: true,
    createdAt: "2024-01-15",
  },
  {
    id: "2",
    title: "iPhone 12 Pro",
    description: "Unlocked iPhone 12 Pro, 128GB, minor scratches",
    category: "Electronics",
    type: "SELL",
    price: 320,
    imageUrl: "/iphone-12-pro.jpg",
    available: false,
    createdAt: "2024-01-10",
  },
  {
    id: "3",
    title: "Wooden Coffee Table",
    description: "Handcrafted oak coffee table, perfect for living room",
    category: "Furniture",
    type: "SELL",
    price: 85,
    imageUrl: "/wooden-coffee-table.png",
    available: true,
    createdAt: "2024-01-12",
  },
  {
    id: "4",
    title: "Power Drill",
    description: "Cordless power drill with battery and charger",
    category: "Tools",
    type: "LEND",
    price: null,
    imageUrl: "/power-drill.png",
    available: true,
    createdAt: "2024-01-08",
  },
  {
    id: "5",
    title: "Board Games Collection",
    description: "Various board games in good condition",
    category: "Entertainment",
    type: "SWAP",
    price: null,
    imageUrl: "/diverse-board-game-gathering.png",
    available: true,
    createdAt: "2024-01-05",
  },
]

export default function ListingsPage() {
  const [listings, setListings] = useState(mockListings)
  const [searchTerm, setSearchTerm] = useState("")
  const [filterType, setFilterType] = useState("all")
  const [filterStatus, setFilterStatus] = useState("all")

  const filteredListings = listings.filter((listing) => {
    const matchesSearch = listing.title.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesType = filterType === "all" || listing.type === filterType
    const matchesStatus =
      filterStatus === "all" ||
      (filterStatus === "active" && listing.available) ||
      (filterStatus === "sold" && !listing.available)

    return matchesSearch && matchesType && matchesStatus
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

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this listing?")) {
      setListings(listings.filter((listing) => listing.id !== id))
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">My Listings</h1>
          <p className="text-muted-foreground">Manage your product listings</p>
        </div>
        <Button asChild>
          <Link href="/dashboard/listings/new">
            <Plus className="h-4 w-4 mr-2" />
            Create Listing
          </Link>
        </Button>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search your listings..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Select value={filterType} onValueChange={setFilterType}>
              <SelectTrigger className="w-full sm:w-[180px]">
                <SelectValue placeholder="Filter by type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="SELL">For Sale</SelectItem>
                <SelectItem value="LEND">For Lend</SelectItem>
                <SelectItem value="SWAP">For Swap</SelectItem>
                <SelectItem value="FREE">Free</SelectItem>
              </SelectContent>
            </Select>
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-full sm:w-[180px]">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="sold">Sold/Inactive</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Listings Grid */}
      {filteredListings.length === 0 ? (
        <Card>
          <CardContent className="pt-6">
            <div className="text-center py-12">
              <Package className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-foreground mb-2">No listings found</h3>
              <p className="text-muted-foreground mb-4">
                {searchTerm || filterType !== "all" || filterStatus !== "all"
                  ? "Try adjusting your filters or search terms"
                  : "Create your first listing to get started"}
              </p>
              <Button asChild>
                <Link href="/dashboard/listings/new">Create Your First Listing</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredListings.map((listing) => (
            <Card key={listing.id} className="overflow-hidden">
              <div className="aspect-square relative">
                <img
                  src={listing.imageUrl || "/placeholder.svg"}
                  alt={listing.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-2 left-2">
                  <Badge className={getTypeColor(listing.type)}>{listing.type}</Badge>
                </div>
                <div className="absolute top-2 right-2">
                  <Badge variant={listing.available ? "default" : "secondary"}>
                    {listing.available ? "Active" : "Sold"}
                  </Badge>
                </div>
              </div>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardTitle className="text-lg line-clamp-1">{listing.title}</CardTitle>
                    <CardDescription className="line-clamp-2">{listing.description}</CardDescription>
                  </div>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="sm">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem asChild>
                        <Link href={`/listing/${listing.id}`}>
                          <Eye className="h-4 w-4 mr-2" />
                          View
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem asChild>
                        <Link href={`/dashboard/listings/${listing.id}/edit`}>
                          <Edit className="h-4 w-4 mr-2" />
                          Edit
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => handleDelete(listing.id)} className="text-destructive">
                        <Trash2 className="h-4 w-4 mr-2" />
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Category: {listing.category}</p>
                    <p className="text-sm text-muted-foreground">Listed: {listing.createdAt}</p>
                  </div>
                  {listing.price && <p className="text-lg font-bold text-primary">${listing.price}</p>}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
