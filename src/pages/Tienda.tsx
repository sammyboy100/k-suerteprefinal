import { useState } from "react";
import { motion } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ShoppingCart } from "@/components/ShoppingCart";
import { ShoppingCart as CartIcon, Heart, Star } from "lucide-react";
import { toast } from "sonner";

interface CartItem {
  id: number;
  name: string;
  price: number;
  image: string;
  quantity: number;
}

const products = [
  {
    id: 1,
    name: "BTS Official Lightstick",
    category: "lightsticks",
    price: 189.90,
    originalPrice: 220.00,
    image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400",
    rating: 4.9,
    reviews: 234,
    badge: "Más vendido",
  },
  {
    id: 2,
    name: "BLACKPINK Photo Album",
    category: "albums",
    price: 159.90,
    image: "https://images.unsplash.com/photo-1598387993441-a364f854c3e1?w=400",
    rating: 4.8,
    reviews: 156,
  },
  {
    id: 3,
    name: "Hanbok Moderno Mujer",
    category: "moda",
    price: 299.90,
    image: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=400",
    rating: 4.7,
    reviews: 89,
    badge: "Nuevo",
  },
  {
    id: 4,
    name: "Skincare Set Coreano",
    category: "belleza",
    price: 249.90,
    originalPrice: 320.00,
    image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=400",
    rating: 4.9,
    reviews: 312,
    badge: "Oferta",
  },
  {
    id: 5,
    name: "Snack Box Coreano",
    category: "comida",
    price: 89.90,
    image: "https://images.unsplash.com/photo-1567337710282-00832b415979?w=400",
    rating: 4.6,
    reviews: 178,
  },
  {
    id: 6,
    name: "Stray Kids Poster Set",
    category: "albums",
    price: 49.90,
    image: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=400",
    rating: 4.8,
    reviews: 67,
  },
  {
    id: 7,
    name: "SEVENTEEN Lightstick",
    category: "lightsticks",
    price: 179.90,
    image: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=400",
    rating: 4.9,
    reviews: 145,
  },
  {
    id: 8,
    name: "Ramen Coreano Pack x12",
    category: "comida",
    price: 69.90,
    originalPrice: 89.90,
    image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400",
    rating: 4.7,
    reviews: 456,
    badge: "Popular",
  },
];

const categories = [
  { id: "todos", label: "Todos" },
  { id: "albums", label: "Álbumes" },
  { id: "lightsticks", label: "Lightsticks" },
  { id: "moda", label: "Moda" },
  { id: "belleza", label: "Belleza" },
  { id: "comida", label: "Comida" },
];

const Tienda = () => {
  const [activeCategory, setActiveCategory] = useState("todos");
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [favorites, setFavorites] = useState<number[]>([]);

  const filteredProducts = activeCategory === "todos" 
    ? products 
    : products.filter(p => p.category === activeCategory);

  const addToCart = (product: typeof products[0]) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id 
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { 
        id: product.id, 
        name: product.name, 
        price: product.price, 
        image: product.image,
        quantity: 1 
      }];
    });
    toast.success(`${product.name} agregado al carrito`);
  };

  const updateQuantity = (id: number, quantity: number) => {
    if (quantity <= 0) {
      setCartItems(prev => prev.filter(item => item.id !== id));
    } else {
      setCartItems(prev => prev.map(item => 
        item.id === id ? { ...item, quantity } : item
      ));
    }
  };

  const removeFromCart = (id: number) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
    toast.info("Producto eliminado del carrito");
  };

  const clearCart = () => {
    setCartItems([]);
    toast.info("Carrito vaciado");
  };

  const toggleFavorite = (id: number) => {
    setFavorites(prev => 
      prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]
    );
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero */}
      <section className="pt-32 pb-12 px-4 relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-1/4 -right-1/4 w-[600px] h-[600px] rounded-full bg-gradient-to-br from-primary/20 to-transparent blur-3xl" />
        </div>

        <div className="container max-w-6xl mx-auto relative z-10">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-space font-bold mb-4"
          >
            Tienda <span className="text-gradient-primary">Hallyu</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-muted-foreground max-w-xl"
          >
            Mercadería oficial y productos auténticos de la cultura coreana. 
            Envíos a todo el Perú.
          </motion.p>

      {/* Cart */}
      {cartItems.length > 0 && (
        <ShoppingCart
          items={cartItems}
          onUpdateQuantity={updateQuantity}
          onRemove={removeFromCart}
          onClear={clearCart}
        />
      )}
        </div>
      </section>

      {/* Products */}
      <section className="pb-20 px-4">
        <div className="container max-w-6xl mx-auto">
          {/* Categories */}
          <Tabs value={activeCategory} onValueChange={setActiveCategory} className="mb-8">
            <TabsList className="flex flex-wrap h-auto gap-2 bg-transparent">
              {categories.map(cat => (
                <TabsTrigger
                  key={cat.id}
                  value={cat.id}
                  className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground rounded-full px-4"
                >
                  {cat.label}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>

          {/* Product Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="group bg-card rounded-2xl border overflow-hidden hover:shadow-xl transition-all hover:-translate-y-1"
              >
                {/* Image */}
                <div className="relative aspect-square overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  {product.badge && (
                    <Badge className="absolute top-3 left-3 bg-primary">
                      {product.badge}
                    </Badge>
                  )}
                  <button
                    onClick={() => toggleFavorite(product.id)}
                    className="absolute top-3 right-3 w-9 h-9 rounded-full bg-background/80 backdrop-blur-sm flex items-center justify-center hover:bg-background transition-colors"
                  >
                    <Heart
                      className={`w-5 h-5 ${
                        favorites.includes(product.id)
                          ? "fill-primary text-primary"
                          : "text-muted-foreground"
                      }`}
                    />
                  </button>
                </div>

                {/* Info */}
                <div className="p-4">
                  <h3 className="font-medium mb-1 line-clamp-2">{product.name}</h3>
                  <div className="flex items-center gap-1 mb-2">
                    <Star className="w-4 h-4 fill-accent text-accent" />
                    <span className="text-sm font-medium">{product.rating}</span>
                    <span className="text-sm text-muted-foreground">
                      ({product.reviews})
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-lg font-bold text-primary">
                        S/{product.price.toFixed(2)}
                      </span>
                      {product.originalPrice && (
                        <span className="ml-2 text-sm text-muted-foreground line-through">
                          S/{product.originalPrice.toFixed(2)}
                        </span>
                      )}
                    </div>
                  </div>
                  <Button
                    variant="ksuerte"
                    size="sm"
                    className="w-full mt-3"
                    onClick={() => addToCart(product)}
                  >
                    <CartIcon className="w-4 h-4 mr-2" />
                    Agregar
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Tienda;
