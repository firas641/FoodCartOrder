import { useEffect } from "react";
import { useParams, useLocation } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { CheckCircle, Home } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import type { Order } from "@shared/schema";

export default function OrderConfirmation() {
  const { id } = useParams();
  const [, setLocation] = useLocation();

  const { data: order, isLoading } = useQuery<Order>({
    queryKey: ["/api/orders", id],
    enabled: !!id,
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <Card className="max-w-2xl w-full p-8">
          <Skeleton className="w-20 h-20 rounded-full mx-auto mb-6" />
          <Skeleton className="h-8 w-3/4 mx-auto mb-4" />
          <Skeleton className="h-4 w-full mb-8" />
          <Skeleton className="h-40 w-full" />
        </Card>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <Card className="max-w-2xl w-full p-8 text-center">
          <p className="text-xl text-muted-foreground mb-6">الطلب غير موجود</p>
          <Button onClick={() => setLocation("/")} data-testid="button-home">
            <Home className="w-5 h-5 ml-2" />
            العودة للرئيسية
          </Button>
        </Card>
      </div>
    );
  }

  const items = JSON.parse(order.items);

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <Card className="max-w-2xl w-full p-8">
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-12 h-12 text-primary" data-testid="icon-success" />
          </div>
          <h1 className="text-3xl font-bold mb-2" data-testid="text-confirmation-title">
            تم استلام طلبك بنجاح!
          </h1>
          <p className="text-muted-foreground">
            رقم الطلب: <span className="font-mono font-semibold" data-testid="text-order-id">{order.id}</span>
          </p>
        </div>

        <Card className="p-6 space-y-4 mb-8">
          <h2 className="text-xl font-bold">تفاصيل الطلب</h2>

          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-muted-foreground">الاسم:</span>
              <span className="font-semibold" data-testid="text-customer-name">{order.customerName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">الجوال:</span>
              <span className="font-semibold" data-testid="text-customer-phone">{order.customerPhone}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">العنوان:</span>
              <span className="font-semibold text-left" data-testid="text-delivery-address">
                {order.deliveryAddress}
              </span>
            </div>
          </div>

          <Separator />

          <div className="space-y-3">
            <h3 className="font-semibold">الأصناف المطلوبة:</h3>
            {items.map((item: any, index: number) => (
              <div key={index} className="flex justify-between text-sm" data-testid={`order-item-${index}`}>
                <span>
                  {item.nameAr} × {item.quantity}
                </span>
                <span className="font-semibold">
                  {(parseFloat(item.price) * item.quantity).toFixed(2)} ر.س
                </span>
              </div>
            ))}
          </div>

          <Separator />

          <div className="flex justify-between text-xl font-bold">
            <span>المجموع الكلي:</span>
            <span className="text-primary" data-testid="text-order-total">
              {parseFloat(order.total).toFixed(2)} ر.س
            </span>
          </div>
        </Card>

        <div className="bg-muted/50 p-6 rounded-lg mb-6">
          <p className="text-center text-muted-foreground">
            سنقوم بالتواصل معك خلال دقائق لتأكيد الطلب. شكراً لك!
          </p>
        </div>

        <Button
          size="lg"
          className="w-full"
          onClick={() => setLocation("/")}
          data-testid="button-continue-shopping"
        >
          <Home className="w-5 h-5 ml-2" />
          العودة للرئيسية
        </Button>
      </Card>
    </div>
  );
}
