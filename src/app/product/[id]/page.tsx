"use client";

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Star, Heart, Share2, ShoppingCart, Truck, Shield, RotateCcw, Sparkles, Zap, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { ModeToggle } from '@/components/theme-toggle';
import { cn } from '@/lib/utils';

// Mock product data - in a real app, this would come from an API
const product = {
    id: "1",
    name: "Classic White Cotton Shirt",
    brand: "Premium Essentials",
    price: 89.99,
    originalPrice: 129.99,
    discount: 31,
    rating: 4.8,
    reviewCount: 247,
    inStock: true,
    images: [
        'https://wrogn.com/cdn/shop/files/1_e6338cbd-c4df-4e6a-a231-c8b39d7fd257.jpg?v=1747288502&width=360'
    ],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    colors: [
        { name: "White", value: "#FFFFFF", available: true },
        { name: "Light Blue", value: "#E3F2FD", available: true },
        { name: "Navy", value: "#1A237E", available: false },
        { name: "Black", value: "#000000", available: true }
    ],
    description: "Crafted from premium 100% cotton, this classic white shirt is a wardrobe essential. Features a tailored fit, mother-of-pearl buttons, and French seams for durability.",
    features: [
        "100% Premium Cotton",
        "Tailored Fit",
        "Mother-of-Pearl Buttons",
        "French Seams",
        "Machine Washable",
        "Wrinkle Resistant"
    ],
    specifications: {
        "Material": "100% Cotton",
        "Fit": "Tailored",
        "Collar": "Spread Collar",
        "Cuff": "Barrel Cuff",
        "Care": "Machine Wash Cold",
        "Origin": "Made in Italy"
    }
};

export default function ProductPage() {
    const router = useRouter();
    const [selectedImage, setSelectedImage] = useState(0);
    const [selectedSize, setSelectedSize] = useState("");
    const [selectedColor, setSelectedColor] = useState(product.colors[0]);
    const [quantity, setQuantity] = useState(1);
    const [isWishlisted, setIsWishlisted] = useState(false);

    const handleVirtualTryOn = () => {
        router.push(`/?garmentImage=${product.images[0]}&garmentType=upper`);
    };

    const handleAddToCart = () => {
        if (!selectedSize) {
            alert('Please select a size');
            return;
        }
        // Add to cart logic here
        alert('Added to cart!');
    };

    const handleBuyNow = () => {
        if (!selectedSize) {
            alert('Please select a size');
            return;
        }
        // Buy now logic - typically redirects to checkout
        alert('Redirecting to checkout...');
    };

    return (
        <div className="min-h-screen bg-background transition-colors duration-300">
            {/* Header */}
            <header className="border-b border-border/50 bg-background/80 backdrop-blur-sm sticky top-0 z-40">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <Separator orientation="vertical" className="h-6" />
                            <div>
                                <h1 className="text-xl font-bold text-foreground">
                                    Product Details
                                </h1>
                            </div>
                        </div>
                        <ModeToggle />
                    </div>
                </div>
            </header>

            {/* Breadcrumb */}
            <div className="border-b border-border/50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
                    <nav className="text-sm text-muted-foreground">
                        <span className="hover:text-foreground cursor-pointer transition-colors">Home</span>
                        <span className="mx-2">/</span>
                        <span className="hover:text-foreground cursor-pointer transition-colors">Men</span>
                        <span className="mx-2">/</span>
                        <span className="hover:text-foreground cursor-pointer transition-colors">Shirts</span>
                        <span className="mx-2">/</span>
                        <span className="text-foreground">{product.name}</span>
                    </nav>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Product Images */}
                    <div className="space-y-4">
                        {/* Main Image */}
                        <div className="aspect-square bg-muted/30 rounded-xl overflow-hidden border border-border/50 shadow-sm">
                            <img
                                src={product.images[selectedImage]}
                                alt={product.name}
                                className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                            />
                        </div>

                        {/* Thumbnail Images */}
                        <div className="grid grid-cols-4 gap-3">
                            {product.images.map((image, index) => (
                                <button
                                    key={index}
                                    onClick={() => setSelectedImage(index)}
                                    className={cn(
                                        "aspect-square rounded-lg overflow-hidden border-2 transition-all duration-200 hover:shadow-md",
                                        selectedImage === index
                                            ? "border-primary shadow-md ring-2 ring-primary/20"
                                            : "border-border hover:border-primary/50"
                                    )}
                                >
                                    <img
                                        src={image}
                                        alt={`${product.name} view ${index + 1}`}
                                        className="w-full h-full object-cover"
                                    />
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Product Details */}
                    <div className="space-y-6">
                        {/* Header */}
                        <div>
                            <div className="flex items-center gap-2 mb-2">
                                <Badge variant="secondary" className="bg-muted text-muted-foreground">{product.brand}</Badge>
                                {product.discount > 0 && (
                                    <Badge variant="destructive">{product.discount}% OFF</Badge>
                                )}
                                {product.inStock && (
                                    <Badge variant="outline" className="text-green-600 border-green-600">In Stock</Badge>
                                )}
                            </div>
                            <h1 className="text-3xl font-bold text-foreground mb-2">
                                {product.name}
                            </h1>

                            {/* Rating */}
                            <div className="flex items-center gap-2 mb-4">
                                <div className="flex items-center">
                                    {[...Array(5)].map((_, i) => (
                                        <Star
                                            key={i}
                                            className={cn(
                                                "h-4 w-4",
                                                i < Math.floor(product.rating)
                                                    ? "fill-yellow-400 text-yellow-400"
                                                    : "text-muted-foreground"
                                            )}
                                        />
                                    ))}
                                </div>
                                <span className="text-sm text-muted-foreground">
                                    {product.rating} ({product.reviewCount} reviews)
                                </span>
                            </div>
                        </div>

                        {/* Price */}
                        <div className="flex items-center gap-3">
                            <span className="text-3xl font-bold text-foreground">
                                ${product.price}
                            </span>
                            {product.originalPrice > product.price && (
                                <span className="text-xl text-muted-foreground line-through">
                                    ${product.originalPrice}
                                </span>
                            )}
                            {product.discount > 0 && (
                                <Badge variant="destructive" className="text-sm">
                                    Save ${(product.originalPrice - product.price).toFixed(2)}
                                </Badge>
                            )}
                        </div>

                        {/* Color Selection */}
                        <div>
                            <h3 className="text-sm font-medium text-foreground mb-3">
                                Color: {selectedColor.name}
                            </h3>
                            <div className="flex gap-2">
                                {product.colors.map((color) => (
                                    <button
                                        key={color.name}
                                        onClick={() => color.available && setSelectedColor(color)}
                                        disabled={!color.available}
                                        className={cn(
                                            "w-8 h-8 rounded-full border-2 transition-all duration-200",
                                            selectedColor.name === color.name
                                                ? "border-primary shadow-md scale-110 ring-2 ring-primary/20"
                                                : "border-border hover:border-primary/50 hover:scale-105",
                                            !color.available && "opacity-50 cursor-not-allowed"
                                        )}
                                        style={{ backgroundColor: color.value }}
                                        aria-label={`Select ${color.name} color`}
                                    />
                                ))}
                            </div>
                        </div>

                        {/* Size Selection */}
                        <div>
                            <h3 className="text-sm font-medium text-foreground mb-3">Size</h3>
                            <div className="grid grid-cols-6 gap-2">
                                {product.sizes.map((size) => (
                                    <button
                                        key={size}
                                        onClick={() => setSelectedSize(size)}
                                        className={cn(
                                            "py-2 px-3 border rounded-md text-sm font-medium transition-all duration-200",
                                            selectedSize === size
                                                ? "border-primary bg-primary text-primary-foreground shadow-md"
                                                : "border-border hover:border-primary/50 hover:bg-muted/50"
                                        )}
                                    >
                                        {size}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Quantity */}
                        <div>
                            <h3 className="text-sm font-medium text-foreground mb-3">Quantity</h3>
                            <div className="flex items-center gap-3">
                                <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                    className="h-8 w-8 p-0"
                                >
                                    -
                                </Button>
                                <span className="w-8 text-center font-medium text-foreground">{quantity}</span>
                                <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() => setQuantity(quantity + 1)}
                                    className="h-8 w-8 p-0"
                                >
                                    +
                                </Button>
                            </div>
                        </div>

                        {/* Action Buttons - Compact and Beautiful */}

                        <div className="flex gap-3">
                            <Button
                                onClick={handleBuyNow}
                                className="flex-1 bg-blue-500 hover:bg-blue-600 text-white font-medium h-11 rounded-lg shadow-md hover:shadow-lg transition-all duration-200 hover:scale-[1.01]"
                            >
                                <Zap className="h-4 w-4 mr-2" />
                                Buy Now
                            </Button>
                            <Button
                                onClick={handleVirtualTryOn}
                                className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-medium h-11 rounded-lg shadow-md hover:shadow-lg transition-all duration-200 hover:scale-[1.01]"
                            >
                                <Sparkles className="h-4 w-4 mr-2" />
                                Virtual Try-On
                            </Button>
                            <Button
                                onClick={handleAddToCart}
                                variant="outline"
                                className="border-2 hover:bg-primary hover:text-primary-foreground transition-all duration-200 h-11 rounded-lg font-medium"
                            >
                                <ShoppingCart className="h-4 w-4" />
                            </Button>
                            <Button
                                variant="outline"
                                className="hover:bg-muted/50 transition-colors h-10 p-0 rounded-lg"
                                onClick={() => setIsWishlisted(!isWishlisted)}
                            >
                                <Heart className={cn(
                                    "h-4 w-4 transition-colors",
                                    isWishlisted && "fill-red-500 text-red-500"
                                )} />
                            </Button>
                            <Button
                                variant="outline"
                                className="hover:bg-muted/50 transition-colors h-10 w-10 p-0 rounded-lg"
                            >
                                <Share2 className="h-4 w-4" />
                            </Button>
                        </div>

                        {/* Features */}
                        <div className="grid grid-cols-3 gap-4 py-6 border-t border-border">
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                <Truck className="h-4 w-4" />
                                <span>Free Shipping</span>
                            </div>
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                <RotateCcw className="h-4 w-4" />
                                <span>30-Day Returns</span>
                            </div>
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                <Shield className="h-4 w-4" />
                                <span>2-Year Warranty</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Product Information Tabs */}
                <div className="mt-16">
                    <Tabs defaultValue="description" className="w-full">
                        <TabsList className="grid w-full grid-cols-4 bg-muted/30">
                            <TabsTrigger value="description">Description</TabsTrigger>
                            <TabsTrigger value="specifications">Specifications</TabsTrigger>
                            <TabsTrigger value="reviews">Reviews</TabsTrigger>
                            <TabsTrigger value="shipping">Shipping</TabsTrigger>
                        </TabsList>

                        <TabsContent value="description" className="mt-6">
                            <Card className="border-border/50 shadow-sm">
                                <CardContent className="p-6">
                                    <h3 className="text-lg font-semibold mb-4 text-foreground">Product Description</h3>
                                    <p className="text-muted-foreground mb-6 leading-relaxed">{product.description}</p>

                                    <h4 className="font-medium mb-3 text-foreground">Key Features:</h4>
                                    <ul className="grid grid-cols-2 gap-2">
                                        {product.features.map((feature, index) => (
                                            <li key={index} className="flex items-center gap-2 text-sm text-muted-foreground">
                                                <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                                                {feature}
                                            </li>
                                        ))}
                                    </ul>
                                </CardContent>
                            </Card>
                        </TabsContent>

                        <TabsContent value="specifications" className="mt-6">
                            <Card className="border-border/50 shadow-sm">
                                <CardContent className="p-6">
                                    <h3 className="text-lg font-semibold mb-4 text-foreground">Specifications</h3>
                                    <div className="space-y-3">
                                        {Object.entries(product.specifications).map(([key, value]) => (
                                            <div key={key} className="flex justify-between py-2 border-b border-border last:border-0">
                                                <span className="font-medium text-foreground">{key}</span>
                                                <span className="text-muted-foreground">{value}</span>
                                            </div>
                                        ))}
                                    </div>
                                </CardContent>
                            </Card>
                        </TabsContent>

                        <TabsContent value="reviews" className="mt-6">
                            <Card className="border-border/50 shadow-sm">
                                <CardContent className="p-6">
                                    <h3 className="text-lg font-semibold mb-4 text-foreground">Customer Reviews</h3>
                                    <div className="space-y-4">
                                        {/* Mock reviews */}
                                        {[
                                            { name: "John D.", review: "Great quality shirt, fits perfectly. The material feels premium and the virtual try-on feature helped me choose the right size!" },
                                            { name: "Sarah M.", review: "Love this shirt! The cotton is so soft and the fit is exactly what I expected from the virtual try-on. Highly recommend!" },
                                            { name: "Mike R.", review: "Excellent quality and the virtual try-on made shopping so much easier. Will definitely buy more from this brand." }
                                        ].map((review, index) => (
                                            <div key={index} className="border-b border-border pb-4 last:border-0">
                                                <div className="flex items-center gap-2 mb-2">
                                                    <div className="flex">
                                                        {[...Array(5)].map((_, i) => (
                                                            <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                                                        ))}
                                                    </div>
                                                    <span className="font-medium text-foreground">{review.name}</span>
                                                    <Badge variant="outline" className="text-xs">Verified Purchase</Badge>
                                                </div>
                                                <p className="text-sm text-muted-foreground leading-relaxed">
                                                    {review.review}
                                                </p>
                                            </div>
                                        ))}
                                    </div>
                                </CardContent>
                            </Card>
                        </TabsContent>

                        <TabsContent value="shipping" className="mt-6">
                            <Card className="border-border/50 shadow-sm">
                                <CardContent className="p-6">
                                    <h3 className="text-lg font-semibold mb-4 text-foreground">Shipping Information</h3>
                                    <div className="space-y-4">
                                        <div className="p-4 bg-muted/30 rounded-lg">
                                            <h4 className="font-medium mb-2 text-foreground">Standard Shipping (Free)</h4>
                                            <p className="text-sm text-muted-foreground">5-7 business days</p>
                                        </div>
                                        <div className="p-4 bg-muted/30 rounded-lg">
                                            <h4 className="font-medium mb-2 text-foreground">Express Shipping ($9.99)</h4>
                                            <p className="text-sm text-muted-foreground">2-3 business days</p>
                                        </div>
                                        <div className="p-4 bg-muted/30 rounded-lg">
                                            <h4 className="font-medium mb-2 text-foreground">Next Day Delivery ($19.99)</h4>
                                            <p className="text-sm text-muted-foreground">Order by 2 PM for next day delivery</p>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        </TabsContent>
                    </Tabs>
                </div>
            </div>

            {/* Footer */}
            <footer className="border-t border-border/50 bg-muted/30 mt-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                    <p className="text-center text-sm text-muted-foreground">
                        Premium Essentials • Quality Fashion with Virtual Try-On Technology
                    </p>
                </div>
            </footer>
        </div>
    );
}