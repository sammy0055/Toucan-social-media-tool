"use client"

import { useState } from "react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Search, Check, Tag, Calendar, Folder } from "lucide-react"
import { cn } from "@/lib/utils"

interface ImageLibraryProps {
  open: boolean
  onClose: () => void
  onSelect: (imageUrl: string) => void
}

const campaigns = [
  { id: "all", name: "All Campaigns" },
  { id: "summer-sale", name: "Summer Sale 2025" },
  { id: "back-to-school", name: "Back to School" },
  { id: "local-products", name: "Local Products" },
  { id: "weekly-promo", name: "Weekly Promotions" },
]

const contentTypes = [
  { id: "all", name: "All Types" },
  { id: "promotion", name: "Promotion" },
  { id: "branding", name: "Branding" },
  { id: "event", name: "Event" },
  { id: "emotional", name: "Emotional" },
]

const mockImages = [
  {
    id: 1,
    url: "/placeholder.svg?height=200&width=200&text=Summer+Sale",
    campaign: "summer-sale",
    type: "promotion",
    date: "2025-01-15",
    title: "Summer Sale Banner",
  },
  {
    id: 2,
    url: "/placeholder.svg?height=200&width=200&text=Fresh+Produce",
    campaign: "local-products",
    type: "branding",
    date: "2025-01-14",
    title: "Fresh Local Produce",
  },
  {
    id: 3,
    url: "/placeholder.svg?height=200&width=200&text=30%+Off",
    campaign: "summer-sale",
    type: "promotion",
    date: "2025-01-13",
    title: "30% Off Discount",
  },
  {
    id: 4,
    url: "/placeholder.svg?height=200&width=200&text=School+Supplies",
    campaign: "back-to-school",
    type: "promotion",
    date: "2025-01-12",
    title: "School Supplies Promo",
  },
  {
    id: 5,
    url: "/placeholder.svg?height=200&width=200&text=Store+Team",
    campaign: "local-products",
    type: "emotional",
    date: "2025-01-11",
    title: "Our Store Team",
  },
  {
    id: 6,
    url: "/placeholder.svg?height=200&width=200&text=Weekly+Deals",
    campaign: "weekly-promo",
    type: "promotion",
    date: "2025-01-10",
    title: "Weekly Deals Flyer",
  },
  {
    id: 7,
    url: "/placeholder.svg?height=200&width=200&text=Grand+Opening",
    campaign: "local-products",
    type: "event",
    date: "2025-01-09",
    title: "Store Event Banner",
  },
  {
    id: 8,
    url: "/placeholder.svg?height=200&width=200&text=Organic+Products",
    campaign: "local-products",
    type: "branding",
    date: "2025-01-08",
    title: "Organic Products Display",
  },
]

export function ImageLibrary({ open, onClose, onSelect }: ImageLibraryProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCampaign, setSelectedCampaign] = useState("all")
  const [selectedType, setSelectedType] = useState("all")
  const [selectedImageId, setSelectedImageId] = useState<number | null>(null)

  const filteredImages = mockImages.filter((image) => {
    const matchesSearch = image.title
      .toLowerCase()
      .includes(searchQuery.toLowerCase())
    const matchesCampaign =
      selectedCampaign === "all" || image.campaign === selectedCampaign
    const matchesType = selectedType === "all" || image.type === selectedType
    return matchesSearch && matchesCampaign && matchesType
  })

  const selectedImage = mockImages.find((img) => img.id === selectedImageId)

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-h-[90vh] max-w-4xl overflow-hidden">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Folder className="h-5 w-5 text-primary" />
            Toucan Image Library
          </DialogTitle>
          <DialogDescription>
            Select an image from your existing campaigns and promotions
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search images..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>

          {/* Filters */}
          <Tabs defaultValue="campaigns" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="campaigns" className="gap-2">
                <Calendar className="h-4 w-4" />
                By Campaign
              </TabsTrigger>
              <TabsTrigger value="type" className="gap-2">
                <Tag className="h-4 w-4" />
                By Type
              </TabsTrigger>
            </TabsList>
            <TabsContent value="campaigns" className="mt-3">
              <div className="flex flex-wrap gap-2">
                {campaigns.map((campaign) => (
                  <Badge
                    key={campaign.id}
                    variant={
                      selectedCampaign === campaign.id ? "default" : "outline"
                    }
                    className="cursor-pointer"
                    onClick={() => setSelectedCampaign(campaign.id)}
                  >
                    {campaign.name}
                  </Badge>
                ))}
              </div>
            </TabsContent>
            <TabsContent value="type" className="mt-3">
              <div className="flex flex-wrap gap-2">
                {contentTypes.map((type) => (
                  <Badge
                    key={type.id}
                    variant={selectedType === type.id ? "default" : "outline"}
                    className="cursor-pointer"
                    onClick={() => setSelectedType(type.id)}
                  >
                    {type.name}
                  </Badge>
                ))}
              </div>
            </TabsContent>
          </Tabs>

          {/* Image Grid */}
          <div className="max-h-[40vh] overflow-y-auto rounded-lg border border-border p-2">
            {filteredImages.length > 0 ? (
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
                {filteredImages.map((image) => (
                  <button
                    key={image.id}
                    onClick={() => setSelectedImageId(image.id)}
                    className={cn(
                      "group relative aspect-square overflow-hidden rounded-lg border-2 transition-all",
                      selectedImageId === image.id
                        ? "border-primary ring-2 ring-primary/20"
                        : "border-transparent hover:border-muted-foreground/50"
                    )}
                  >
                    <img
                      src={image.url || "/placeholder.svg"}
                      alt={image.title}
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                    <p className="absolute bottom-1 left-1 right-1 truncate text-xs text-white opacity-0 transition-opacity group-hover:opacity-100">
                      {image.title}
                    </p>
                    {selectedImageId === image.id && (
                      <div className="absolute right-2 top-2 flex h-6 w-6 items-center justify-center rounded-full bg-primary text-primary-foreground">
                        <Check className="h-4 w-4" />
                      </div>
                    )}
                  </button>
                ))}
              </div>
            ) : (
              <div className="flex h-32 items-center justify-center text-muted-foreground">
                No images found matching your criteria
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="flex items-center justify-between border-t border-border pt-4">
            <p className="text-sm text-muted-foreground">
              {selectedImage
                ? `Selected: ${selectedImage.title}`
                : "Select an image to continue"}
            </p>
            <div className="flex gap-2">
              <Button variant="outline" onClick={onClose}>
                Cancel
              </Button>
              <Button
                onClick={() => selectedImage && onSelect(selectedImage.url)}
                disabled={!selectedImage}
              >
                Use Selected Image
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
