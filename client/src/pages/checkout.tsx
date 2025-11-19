import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { useMutation } from "@tanstack/react-query";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { apiRequest } from "@/lib/queryClient";

interface CartItem {
  id: string;
  name: string;
  nameAr: string;
  price: string;
  image: string;
  quantity: number;
}

const checkoutSchema = z.object({
  customerName: z.string().min(2, "الاسم يجب أن يكون حرفين على الأقل"),
  customerPhone: z.string().min(10, "رقم الجوال يجب أن يكون 10 أرقام على الأقل"),
  deliveryAddress: z.string().min(10, "العنوان يجب أن يكون مفصلاً"),
  specialInstructions: z.string().optional(),
});

type CheckoutFormData = z.infer<typeof checkoutSchema>;

export default function Checkout() {
  const [, setLocation] = useLocation();
  const [cart, setCart] = useState<CartItem[]>([]);
  const { toast } = useToast();

  useEffect(() => {
    const savedCart = localStorage.getItem("cart");
    if (savedCart) {
      const parsedCart = JSON.parse(savedCart);
      setCart(parsedCart);
      if (parsedCart.length === 0) {
        setLocation("/");
      }
    } else {
      setLocation("/");
    }
  }, [setLocation]);

  const form = useForm<CheckoutFormData>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      customerName: "",
      customerPhone: "",
      deliveryAddress: "",
      specialInstructions: "",
    },
  });

  const createOrderMutation = useMutation({
    mutationFn: async (data: CheckoutFormData) => {
      // Re-read cart from localStorage to ensure it's still valid
      const savedCart = localStorage.getItem("cart");
      if (!savedCart) {
        throw new Error("السلة فارغة");
      }
      
      const currentCart = JSON.parse(savedCart);
      if (currentCart.length === 0) {
        throw new Error("السلة فارغة");
      }

      const subtotal = currentCart.reduce(
        (sum: number, item: CartItem) => sum + parseFloat(item.price) * item.quantity,
        0
      );
      const deliveryFee = 15;
      const total = subtotal + deliveryFee;

      const response = await apiRequest("POST", "/api/orders", {
        customerName: data.customerName,
        customerPhone: data.customerPhone,
        deliveryAddress: data.deliveryAddress,
        items: currentCart,
        total: total.toFixed(2),
      });
      return await response.json();
    },
    onSuccess: (data) => {
      localStorage.removeItem("cart");
      setLocation(`/order-confirmation/${data.id}`);
      toast({
        title: "تم إرسال الطلب بنجاح!",
        description: "سنقوم بالتواصل معك قريباً لتأكيد الطلب",
      });
    },
    onError: (error: Error) => {
      let message = "حدث خطأ. يرجى المحاولة مرة أخرى";
      let shouldRedirect = false;
      
      // Try to parse error response from backend
      try {
        const errorMatch = error.message.match(/\d+:\s*(.+)/);
        if (errorMatch) {
          const errorBody = JSON.parse(errorMatch[1]);
          if (errorBody.error) {
            const backendError = errorBody.error;
            
            if (backendError.includes("not found")) {
              message = "بعض الأصناف غير متوفرة. سيتم تحديث سلة التسوق.";
              shouldRedirect = true;
            } else if (backendError.includes("Invalid quantity")) {
              message = "كمية غير صحيحة. يرجى تحديث سلة التسوق.";
              shouldRedirect = true;
            } else if (backendError.includes("يجب أن يحتوي")) {
              message = "السلة فارغة. يرجى إضافة أصناف قبل إتمام الطلب";
              shouldRedirect = true;
            } else {
              message = backendError;
            }
          }
        }
      } catch {
        // Fallback for non-JSON errors
        if (error.message.includes("فارغة")) {
          message = "السلة فارغة. يرجى إضافة أصناف قبل إتمام الطلب";
          shouldRedirect = true;
        }
      }
      
      toast({
        title: "تعذر إتمام الطلب",
        description: message,
        variant: "destructive",
      });
      
      // Redirect to cart if needed
      if (shouldRedirect) {
        setTimeout(() => setLocation("/cart"), 2000);
      }
    },
  });

  const onSubmit = (data: CheckoutFormData) => {
    createOrderMutation.mutate(data);
  };

  const subtotal = cart.reduce(
    (sum, item) => sum + parseFloat(item.price) * item.quantity,
    0
  );
  const deliveryFee = 15;
  const total = subtotal + deliveryFee;

  return (
    <div className="min-h-screen bg-background pb-6">
      <header className="border-b sticky top-0 bg-background z-10">
        <div className="max-w-4xl mx-auto px-4 md:px-6 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold" data-testid="text-page-title">إتمام الطلب</h1>
          <Button
            variant="ghost"
            onClick={() => setLocation("/cart")}
            data-testid="button-back-cart"
          >
            <ArrowRight className="w-5 h-5 ml-2" />
            العودة
          </Button>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 md:px-6 py-8">
        <div className="grid gap-8 md:grid-cols-2">
          {/* Form Section */}
          <div>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <Card className="p-6 space-y-6">
                  <h2 className="text-xl font-bold">معلومات التوصيل</h2>

                  <FormField
                    control={form.control}
                    name="customerName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>الاسم الكامل</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="أدخل اسمك الكامل"
                            {...field}
                            data-testid="input-customer-name"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="customerPhone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>رقم الجوال</FormLabel>
                        <FormControl>
                          <Input
                            type="tel"
                            placeholder="05xxxxxxxx"
                            {...field}
                            data-testid="input-customer-phone"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="deliveryAddress"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>عنوان التوصيل</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="أدخل عنوانك المفصل"
                            className="resize-none"
                            rows={3}
                            {...field}
                            data-testid="input-delivery-address"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="specialInstructions"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>ملاحظات خاصة (اختياري)</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="مثال: بدون بصل، إضافة صوص..."
                            className="resize-none"
                            rows={2}
                            {...field}
                            data-testid="input-special-instructions"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </Card>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full"
                  disabled={createOrderMutation.isPending}
                  data-testid="button-place-order"
                >
                  {createOrderMutation.isPending ? "جاري الإرسال..." : "تأكيد الطلب"}
                </Button>
              </form>
            </Form>
          </div>

          {/* Order Summary */}
          <div>
            <Card className="p-6 space-y-4 sticky top-24">
              <h2 className="text-xl font-bold">ملخص الطلب</h2>

              <div className="space-y-3 max-h-64 overflow-y-auto">
                {cart.map((item) => (
                  <div key={item.id} className="flex gap-3" data-testid={`summary-item-${item.id}`}>
                    <img
                      src={item.image}
                      alt={item.nameAr}
                      className="w-16 h-16 object-cover rounded-md"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-sm">{item.nameAr}</p>
                      <p className="text-sm text-muted-foreground">
                        {item.quantity} × {parseFloat(item.price).toFixed(2)} ر.س
                      </p>
                    </div>
                    <p className="font-semibold text-sm">
                      {(parseFloat(item.price) * item.quantity).toFixed(2)} ر.س
                    </p>
                  </div>
                ))}
              </div>

              <Separator />

              <div className="space-y-2">
                <div className="flex justify-between text-muted-foreground">
                  <span>المجموع الفرعي</span>
                  <span data-testid="text-summary-subtotal">{subtotal.toFixed(2)} ر.س</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>رسوم التوصيل</span>
                  <span data-testid="text-summary-delivery">{deliveryFee.toFixed(2)} ر.س</span>
                </div>
              </div>

              <Separator />

              <div className="flex justify-between text-xl font-bold">
                <span>الإجمالي</span>
                <span className="text-primary" data-testid="text-summary-total">
                  {total.toFixed(2)} ر.س
                </span>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
