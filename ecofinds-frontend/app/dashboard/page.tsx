import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Package, ShoppingCart, MessageSquare, TrendingUp, Plus } from "lucide-react"
import Link from "next/link"

export default function DashboardPage() {
  // Mock data - in real app this would come from API
  const stats = {
    activeListings: 12,
    totalSales: 28,
    pendingOrders: 3,
    unreadMessages: 5,
  }

  const recentListings = [
    { id: 1, title: "Vintage Leather Jacket", price: 45, status: "active" },
    { id: 2, title: "iPhone 12 Pro", price: 320, status: "sold" },
    { id: 3, title: "Wooden Coffee Table", price: 85, status: "active" },
  ]

  const recentOrders = [
    { id: 1, item: "Sustainable Water Bottle", price: 15, status: "completed" },
    { id: 2, item: "Organic Cotton T-Shirt", price: 22, status: "pending" },
  ]

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Welcome back!</h1>
          <p className="text-muted-foreground">Here's what's happening with your EcoFinds account</p>
        </div>
        <Button asChild>
          <Link href="/dashboard/listings/new">
            <Plus className="h-4 w-4 mr-2" />
            Create Listing
          </Link>
        </Button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Listings</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">{stats.activeListings}</div>
            <p className="text-xs text-muted-foreground">Items currently for sale</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Sales</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">{stats.totalSales}</div>
            <p className="text-xs text-muted-foreground">Items sold successfully</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Orders</CardTitle>
            <ShoppingCart className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">{stats.pendingOrders}</div>
            <p className="text-xs text-muted-foreground">Orders awaiting action</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Messages</CardTitle>
            <MessageSquare className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">{stats.unreadMessages}</div>
            <p className="text-xs text-muted-foreground">Unread messages</p>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Listings */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Listings</CardTitle>
            <CardDescription>Your latest items for sale</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentListings.map((listing) => (
                <div key={listing.id} className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-foreground">{listing.title}</p>
                    <p className="text-sm text-muted-foreground">${listing.price}</p>
                  </div>
                  <div
                    className={`
                    px-2 py-1 rounded-full text-xs font-medium
                    ${listing.status === "active" ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground"}
                  `}
                  >
                    {listing.status}
                  </div>
                </div>
              ))}
            </div>
            <Button variant="outline" className="w-full mt-4 bg-transparent" asChild>
              <Link href="/dashboard/listings">View All Listings</Link>
            </Button>
          </CardContent>
        </Card>

        {/* Recent Orders */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Orders</CardTitle>
            <CardDescription>Your latest purchases</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentOrders.map((order) => (
                <div key={order.id} className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-foreground">{order.item}</p>
                    <p className="text-sm text-muted-foreground">${order.price}</p>
                  </div>
                  <div
                    className={`
                    px-2 py-1 rounded-full text-xs font-medium
                    ${order.status === "completed" ? "bg-primary/10 text-primary" : "bg-secondary/10 text-secondary"}
                  `}
                  >
                    {order.status}
                  </div>
                </div>
              ))}
            </div>
            <Button variant="outline" className="w-full mt-4 bg-transparent" asChild>
              <Link href="/dashboard/orders">View All Orders</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
