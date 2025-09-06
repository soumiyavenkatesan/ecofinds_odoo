"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ShoppingCart } from "lucide-react"
import { useCart } from "@/lib/cart-context"

export function CartIcon() {
  const { state } = useCart()

  return (
    <Button variant="outline" size="sm" asChild className="relative bg-transparent">
      <Link href="/cart">
        <ShoppingCart className="h-4 w-4" />
        {state.itemCount > 0 && (
          <Badge
            variant="destructive"
            className="absolute -top-2 -right-2 h-5 w-5 flex items-center justify-center p-0 text-xs"
          >
            {state.itemCount > 99 ? "99+" : state.itemCount}
          </Badge>
        )}
      </Link>
    </Button>
  )
}
