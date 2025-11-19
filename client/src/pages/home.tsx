import { useQuery } from "@tanstack/react-query";
import { MenuItem as MenuItemType } from "@shared/schema";
import { ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useLocation } from "wouter";
import { useState, useEffect } from "react";
import heroImage from "@assets/generated_images/Restaurant_hero_background_image_d549d571.png";

interface CartItem {
  id: string;
  name: string;
  nameAr: string;
  price: string;
  image: string;
  quantity: number;
}

export default function Home() {
  const [, setLocation] = useLocation();
  const [cart, setCart] = useState<CartItem[]>([]);
  const [activeCategory, setActiveCategory] = useState<string>("الكل");

  useEffect(() => {
    const savedCart = localStorage.getItem("cart");
    if (savedCart) {
      setCart(JSON.parse(savedCart));
    }
  }, []);

  const { data: menuItems, isLoading } = useQuery<MenuItemType[]>({
    queryKey: ["/api/menu"],
  });

  const categories = ["الكل", "المقبلات", "الأطباق الرئيسية", "السلطات", "الحلويات", "المشروبات"];

  const filteredItems = menuItems?.filter(
    (item) => activeCategory === "الكل" || item.categoryAr === activeCategory
  );

  const addToCart = (item: MenuItemType) => {
    const existingItem = cart.find((cartItem) => cartItem.id === item.id);
    let newCart: CartItem[];

    if (existingItem) {
      newCart = cart.map((cartItem) =>
        cartItem.id === item.id
          ? { ...cartItem, quantity: cartItem.quantity + 1 }
          : cartItem
      );
    } else {
      newCart = [
        ...cart,
        {
          id: item.id,
          name: item.name,
          nameAr: item.nameAr,
          price: item.price,
          image: item.image,
          quantity: 1,
        },
      ];
    }

    setCart(newCart);
    localStorage.setItem("cart", JSON.stringify(newCart));
  };

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce(
    (sum, item) => sum + parseFloat(item.price) * item.quantity,
    0
  );

  const scrollToMenu = () => {
    document.getElementById("menu")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative h-[70vh] md:h-[80vh] overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url(${heroImage})`,
          }}
        />
        <div className="relative h-full flex flex-col items-center justify-center text-center px-4 max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4" data-testid="text-hero-title">
            مطعم الذوق الرفيع
          </h1>
          <p className="text-lg md:text-2xl text-white/90 mb-8" data-testid="text-hero-subtitle">
            استمتع بألذ المأكولات الشرقية والعالمية
          </p>
          <Button
            size="lg"
            onClick={scrollToMenu}
            className="text-lg px-8 py-6 bg-primary/90 backdrop-blur-md hover:bg-primary border-2 border-primary-foreground/20"
            data-testid="button-view-menu"
          >
            شاهد القائمة
          </Button>
        </div>
      </section>

      {/* Categories Navigation */}
      <div className="sticky top-0 z-40 bg-background/95 backdrop-blur-sm border-b" id="menu">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-4">
          <div className="flex gap-2 overflow-x-auto no-scrollbar">
            {categories.map((category) => (
              <Button
                key={category}
                variant={activeCategory === category ? "default" : "outline"}
                onClick={() => setActiveCategory(category)}
                className="whitespace-nowrap"
                data-testid={`button-category-${category}`}
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
      </div>

      {/* Menu Grid */}
      <section className="max-w-7xl mx-auto px-4 md:px-6 py-12 md:py-20">
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {[...Array(6)].map((_, i) => (
              <Card key={i} className="overflow-hidden">
                <Skeleton className="aspect-square w-full" />
                <div className="p-4 md:p-6 space-y-3">
                  <Skeleton className="h-6 w-3/4" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-2/3" />
                  <Skeleton className="h-10 w-full" />
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {filteredItems?.map((item) => (
              <Card
                key={item.id}
                className="overflow-hidden hover-elevate transition-all duration-300"
                data-testid={`card-menu-item-${item.id}`}
              >
                <div className="aspect-square overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.nameAr}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-4 md:p-6 space-y-3">
                  <div>
                    <h3 className="text-xl md:text-2xl font-semibold text-foreground mb-1" data-testid={`text-item-name-${item.id}`}>
                      {item.nameAr}
                    </h3>
                    <p className="text-sm text-muted-foreground" data-testid={`text-item-name-en-${item.id}`}>
                      {item.name}
                    </p>
                  </div>
                  <p className="text-sm text-muted-foreground line-clamp-2" data-testid={`text-item-description-${item.id}`}>
                    {item.descriptionAr}
                  </p>
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-2xl font-bold text-primary" data-testid={`text-item-price-${item.id}`}>
                      {parseFloat(item.price).toFixed(2)} ر.س
                    </span>
                    <Button
                      onClick={() => addToCart(item)}
                      className="flex-1"
                      data-testid={`button-add-to-cart-${item.id}`}
                    >
                      أضف للسلة
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}

        {filteredItems && filteredItems.length === 0 && (
          <div className="text-center py-20">
            <p className="text-xl text-muted-foreground" data-testid="text-no-items">
              لا توجد أصناف في هذه الفئة
            </p>
          </div>
        )}
      </section>

      {/* Floating Cart Button */}
      {totalItems > 0 && (
        <div className="fixed bottom-4 left-4 md:bottom-8 md:left-8 z-50">
          <Button
            size="lg"
            onClick={() => setLocation("/cart")}
            className="gap-3 px-6 py-6 shadow-lg"
            data-testid="button-floating-cart"
          >
            <ShoppingCart className="w-5 h-5" />
            <span className="font-semibold">السلة</span>
            <Badge variant="secondary" className="px-2" data-testid="badge-cart-count">
              {totalItems}
            </Badge>
            <span className="font-bold" data-testid="text-cart-total">
              {totalPrice.toFixed(2)} ر.س
            </span>
          </Button>
        </div>
      )}
    </div>
  );
}
