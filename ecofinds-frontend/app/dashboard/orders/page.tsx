"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Search, Package, Clock, CheckCircle, XCircle, Eye } from "lucide-react"

// Mock data for orders
const mockOrders = [
  {
    id: "ORD-001",
    item: "Vintage Leather Jacket",
    seller: "Sarah Johnson",
    price: 89.99,
    status: "delivered",
    date: "2024-01-15",
    image: "/vintage-leather-jacket.png",
    type: "SELL",
  },
  {
    id: "ORD-002",
    item: "iPhone 12 Pro",
    seller: "Mike Chen",
    price: 599.99,
    status: "shipped",
    date: "2024-01-18",
    image: "/iphone-12-pro.jpg",
    type: "SELL",
  },
  {
    id: "ORD-003",
    item: "Yoga Mat Set",
    seller: "Emma Wilson",
    price: 0,
    status: "pending",
    date: "2024-01-20",
    image: "/yoga-mat-set.png",
    type: "FREE",
  },
  {
    id: "ORD-004",
    item: "Mountain Bike",
    seller: "Alex Rodriguez",
    price: 0,
    status: "active",
    date: "2024-01-22",
    image: "/mountain-bike-trail.png",
    type: "LEND",
  },
]

const statusConfig = {
  pending: { color: "bg-yellow-100 text-yellow-800", icon: Clock, label: "Pending" },
  shipped: { color: "bg-blue-100 text-blue-800", icon: Package, label: "Shipped" },
  delivered: { color: "bg-green-100 text-green-800", icon: CheckCircle, label: "Delivered" },
  cancelled: { color: "bg-red-100 text-red-800", icon: XCircle, label: "Cancelled" },
  active: { color: "bg-emerald-100 text-emerald-800", icon: CheckCircle, label: "Active" },
}

const typeConfig = {
  SELL: { color: "bg-blue-100 text-blue-800", label: "Purchase" },
  FREE: { color: "bg-green-100 text-green-800", label: "Free Item" },
  LEND: { color: "bg-purple-100 text-purple-800", label: "Borrowed" },
  SWAP: { color: "bg-orange-100 text-orange-800", label: "Swapped" },
}

export default function OrdersPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [activeTab, setActiveTab] = useState("all")

  const filteredOrders = mockOrders.filter((order) => {
    const matchesSearch =
      order.item.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.seller.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.id.toLowerCase().includes(searchTerm.toLowerCase())

    if (activeTab === "all") return matchesSearch
    if (activeTab === "purchases") return matchesSearch && order.type === "SELL"
    if (activeTab === "free") return matchesSearch && order.type === "FREE"
    if (activeTab === "borrowed") return matchesSearch && order.type === "LEND"

    return matchesSearch
  })

  const OrderCard = ({ order }: { order: (typeof mockOrders)[0] }) => {
    const StatusIcon = statusConfig[order.status as keyof typeof statusConfig]?.icon || Clock

    return (
      <Card className="hover:shadow-md transition-shadow">
        <CardContent className="p-6">
          <div className="flex items-start gap-4">
            <img
              src={order.image || "/placeholder.svg"}
              alt={order.item}
              className="w-20 h-20 object-cover rounded-lg bg-gray-100"
            />
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between mb-2">
                <div>
                  <h3 className="font-semibold text-gray-900 truncate">{order.item}</h3>
                  <p className="text-sm text-gray-600">by {order.seller}</p>
                  <p className="text-xs text-gray-500 mt-1">Order #{order.id}</p>
                </div>
                <div className="text-right flex-shrink-0">
                  {order.price > 0 ? (
                    <p className="font-semibold text-gray-900">${order.price}</p>
                  ) : (
                    <p className="font-semibold text-emerald-600">Free</p>
                  )}
                  <p className="text-xs text-gray-500">{order.date}</p>
                </div>
              </div>

              <div className="flex items-center gap-2 mb-3">
                <Badge className={statusConfig[order.status as keyof typeof statusConfig]?.color}>
                  <StatusIcon className="w-3 h-3 mr-1" />
                  {statusConfig[order.status as keyof typeof statusConfig]?.label}
                </Badge>
                <Badge variant="outline" className={typeConfig[order.type as keyof typeof typeConfig]?.color}>
                  {typeConfig[order.type as keyof typeof typeConfig]?.label}
                </Badge>
              </div>

              <div className="flex gap-2">
                <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                  <Eye className="w-4 h-4 mr-2" />
                  View Details
                </Button>
                {order.status === "delivered" && (
                  <Button variant="outline" size="sm">
                    Leave Review
                  </Button>
                )}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">My Orders</h1>
        <p className="text-gray-600 mt-2">Track your purchases, free items, and borrowed goods</p>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
        <Input
          placeholder="Search orders by item, seller, or order ID..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Order Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="all">All Orders</TabsTrigger>
          <TabsTrigger value="purchases">Purchases</TabsTrigger>
          <TabsTrigger value="free">Free Items</TabsTrigger>
          <TabsTrigger value="borrowed">Borrowed</TabsTrigger>
        </TabsList>

        <TabsContent value={activeTab} className="mt-6">
          {filteredOrders.length > 0 ? (
            <div className="space-y-4">
              {filteredOrders.map((order) => (
                <OrderCard key={order.id} order={order} />
              ))}
            </div>
          ) : (
            <Card>
              <CardContent className="p-12 text-center">
                <Package className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">No orders found</h3>
                <p className="text-gray-600 mb-4">
                  {searchTerm ? "Try adjusting your search terms" : "You haven't made any orders yet"}
                </p>
                <Button>Browse Items</Button>
              </CardContent>
            </Card>
          )}
        </TabsContent>
      </Tabs>

      {/* Order Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">Total Orders</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900">{mockOrders.length}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">Total Spent</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900">
              $
              {mockOrders
                .filter((o) => o.type === "SELL")
                .reduce((sum, o) => sum + o.price, 0)
                .toFixed(2)}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">CO₂ Saved</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-emerald-600">24.5 kg</div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
