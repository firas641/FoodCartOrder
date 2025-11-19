import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { Minus, Plus, Trash2, ArrowRight, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

interface CartItem {
  id: string;
  name: string;
  nameAr: string;
  price: string;
  image: string;
  quantity: number;
}

export default function Cart() {
  const [, setLocation] = useLocation();
  const [cart, setCart] = useState<CartItem[]>([]);

  useEffect(() => {
    const savedCart = localStorage.getItem("cart");
    if (savedCart) {
      setCart(JSON.parse(savedCart));
    }
  }, []);

  const updateCart = (newCart: CartItem[]) => {
    setCart(newCart);
    localStorage.setItem("cart", JSON.stringify(newCart));
  };

  const updateQuantity = (id: string, change: number) => {
    const newCart = cart
      .map((item) =>
        item.id === id
          ? { ...item, quantity: Math.max(0, item.quantity + change) }
          : item
      )
      .filter((item) => item.quantity > 0);
    updateCart(newCart);
  };

  const removeItem = (id: string) => {
    const newCart = cart.filter((item) => item.id !== id);
    updateCart(newCart);
  };

  const subtotal = cart.reduce(
    (sum, item) => sum + parseFloat(item.price) * item.quantity,
    0
  );
  const deliveryFee = subtotal > 0 ? 15 : 0;
  const total = subtotal + deliveryFee;

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-background">
        <header className="border-b sticky top-0 bg-background z-10">
          <div className="max-w-4xl mx-auto px-4 md:px-6 py-4 flex items-center justify-between">
            <h1 className="text-2xl font-bold" data-testid="text-page-title">سلة المشتريات</h1>
            <Button
              variant="ghost"
              onClick={() => setLocation("/")}
              data-testid="button-back-home"
            >
              <ArrowRight className="w-5 h-5 ml-2" />
              العودة
            </Button>
          </div>
        </header>

        <div className="max-w-4xl mx-auto px-4 md:px-6 py-20 text-center">
          <ShoppingBag className="w-20 h-20 mx-auto text-muted-foreground mb-6" />
          <h2 className="text-2xl font-bold mb-4" data-testid="text-empty-cart">السلة فارغة</h2>
          <p className="text-muted-foreground mb-8">
            أضف بعض الأصناف الشهية إلى سلتك لتبدأ الطلب
          </p>
          <Button onClick={() => setLocation("/")} size="lg" data-testid="button-browse-menu">
            تصفح القائمة
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-6">
      <header className="border-b sticky top-0 bg-background z-10">
        <div className="max-w-4xl mx-auto px-4 md:px-6 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold" data-testid="text-page-title">سلة المشتريات</h1>
          <Button
            variant="ghost"
            onClick={() => setLocation("/")}
            data-testid="button-back-home"
          >
            <ArrowRight className="w-5 h-5 ml-2" />
            العودة
          </Button>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 md:px-6 py-8">
        <div className="space-y-4 mb-8">
          {cart.map((item) => (
            <Card key={item.id} className="p-4" data-testid={`card-cart-item-${item.id}`}>
              <div className="flex gap-4">
                <img
                  src={item.image}
                  alt={item.nameAr}
                  className="w-20 h-20 md:w-24 md:h-24 object-cover rounded-md"
                />
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-lg mb-1" data-testid={`text-cart-item-name-${item.id}`}>
                    {item.nameAr}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-2">
                    {item.name}
                  </p>
                  <p className="text-lg font-bold text-primary" data-testid={`text-cart-item-price-${item.id}`}>
                    {parseFloat(item.price).toFixed(2)} ر.س
                  </p>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => removeItem(item.id)}
                    data-testid={`button-remove-item-${item.id}`}
                  >
                    <Trash2 className="w-4 h-4 text-destructive" />
                  </Button>
                  <div className="flex items-center gap-2 border rounded-md">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => updateQuantity(item.id, -1)}
                      disabled={item.quantity <= 1}
                      data-testid={`button-decrease-${item.id}`}
                    >
                      <Minus className="w-4 h-4" />
                    </Button>
                    <span className="w-8 text-center font-semibold" data-testid={`text-quantity-${item.id}`}>
                      {item.quantity}
                    </span>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => updateQuantity(item.id, 1)}
                      data-testid={`button-increase-${item.id}`}
                    >
                      <Plus className="w-4 h-4" />
                    </Button>
                  </div>
                  <p className="text-sm font-semibold" data-testid={`text-item-subtotal-${item.id}`}>
                    {(parseFloat(item.price) * item.quantity).toFixed(2)} ر.س
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <Card className="p-6 space-y-4">
          <h2 className="text-xl font-bold mb-4">ملخص الطلب</h2>
          <div className="flex justify-between text-muted-foreground">
            <span>المجموع الفرعي</span>
            <span data-testid="text-subtotal">{subtotal.toFixed(2)} ر.س</span>
          </div>
          <div className="flex justify-between text-muted-foreground">
            <span>رسوم التوصيل</span>
            <span data-testid="text-delivery-fee">{deliveryFee.toFixed(2)} ر.س</span>
          </div>
          <Separator />
          <div className="flex justify-between text-xl font-bold">
            <span>الإجمالي</span>
            <span className="text-primary" data-testid="text-total">
              {total.toFixed(2)} ر.س
            </span>
          </div>
          <Button
            size="lg"
            className="w-full"
            onClick={() => setLocation("/checkout")}
            data-testid="button-checkout"
          >
            إتمام الطلب
          </Button>
        </Card>
      </div>
    </div>
  );
}
