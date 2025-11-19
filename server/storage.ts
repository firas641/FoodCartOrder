import { type MenuItem, type InsertMenuItem, type Order, type InsertOrder } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Menu Items
  getAllMenuItems(): Promise<MenuItem[]>;
  getMenuItem(id: string): Promise<MenuItem | undefined>;
  createMenuItem(item: InsertMenuItem): Promise<MenuItem>;
  
  // Orders
  getAllOrders(): Promise<Order[]>;
  getOrder(id: string): Promise<Order | undefined>;
  createOrder(order: InsertOrder): Promise<Order>;
  updateOrderStatus(id: string, status: string): Promise<Order | undefined>;
}

export class MemStorage implements IStorage {
  private menuItems: Map<string, MenuItem>;
  private orders: Map<string, Order>;

  constructor() {
    this.menuItems = new Map();
    this.orders = new Map();
    this.seedMenuItems();
  }

  private seedMenuItems() {
    const items: InsertMenuItem[] = [
      {
        name: "Chicken Shawarma",
        nameAr: "شاورما دجاج",
        description: "Tender grilled chicken wrapped with fresh vegetables and tahini sauce",
        descriptionAr: "دجاج مشوي طري مع الخضار الطازجة وصوص الطحينة",
        price: "25.00",
        category: "Main Dishes",
        categoryAr: "الأطباق الرئيسية",
        image: "/attached_assets/generated_images/Chicken_shawarma_menu_item_4d254347.png",
      },
      {
        name: "Beef Kabab",
        nameAr: "كباب لحم",
        description: "Perfectly grilled beef skewers served with rice and grilled vegetables",
        descriptionAr: "أسياخ لحم بقري مشوية بإتقان تقدم مع الأرز والخضار المشوية",
        price: "45.00",
        category: "Main Dishes",
        categoryAr: "الأطباق الرئيسية",
        image: "/attached_assets/generated_images/Beef_kabab_menu_item_a3ba7ef4.png",
      },
      {
        name: "Falafel Platter",
        nameAr: "طبق فلافل",
        description: "Crispy golden falafel served with tahini sauce and fresh vegetables",
        descriptionAr: "فلافل ذهبية مقرمشة تقدم مع صوص الطحينة والخضار الطازجة",
        price: "20.00",
        category: "Main Dishes",
        categoryAr: "الأطباق الرئيسية",
        image: "/attached_assets/generated_images/Falafel_platter_menu_item_5ae74855.png",
      },
      {
        name: "Hummus",
        nameAr: "حمص",
        description: "Creamy hummus with olive oil and warm pita bread",
        descriptionAr: "حمص كريمي مع زيت الزيتون والخبز العربي الدافئ",
        price: "15.00",
        category: "Appetizers",
        categoryAr: "المقبلات",
        image: "/attached_assets/generated_images/Hummus_appetizer_menu_item_9d5daa3a.png",
      },
      {
        name: "Fattoush Salad",
        nameAr: "سلطة فتوش",
        description: "Fresh mixed vegetables with crispy pita chips and lemon dressing",
        descriptionAr: "خضار مشكلة طازجة مع رقائق الخبز المقرمش وصلصة الليمون",
        price: "18.00",
        category: "Salads",
        categoryAr: "السلطات",
        image: "/attached_assets/generated_images/Fattoush_salad_menu_item_2e6027a1.png",
      },
      {
        name: "Baklava",
        nameAr: "بقلاوة",
        description: "Golden flaky layers with honey glaze and crushed pistachios",
        descriptionAr: "طبقات ذهبية مقرمشة مع العسل والفستق المطحون",
        price: "12.00",
        category: "Desserts",
        categoryAr: "الحلويات",
        image: "/attached_assets/generated_images/Baklava_dessert_menu_item_9baba934.png",
      },
      {
        name: "Mint Lemonade",
        nameAr: "ليمونادة بالنعناع",
        description: "Refreshing lemonade with fresh mint leaves",
        descriptionAr: "ليمونادة منعشة مع أوراق النعناع الطازجة",
        price: "8.00",
        category: "Beverages",
        categoryAr: "المشروبات",
        image: "/attached_assets/generated_images/Mint_lemonade_beverage_5797e244.png",
      },
      {
        name: "Mixed Grill",
        nameAr: "مشاوي مشكلة",
        description: "Assorted grilled meats including lamb, beef, and chicken",
        descriptionAr: "مشاوي متنوعة تشمل لحم الخروف والبقر والدجاج",
        price: "55.00",
        category: "Main Dishes",
        categoryAr: "الأطباق الرئيسية",
        image: "/attached_assets/generated_images/Mixed_grill_platter_d27a1cad.png",
      },
    ];

    items.forEach((item) => {
      const id = randomUUID();
      const menuItem: MenuItem = { ...item, id };
      this.menuItems.set(id, menuItem);
    });
  }

  async getAllMenuItems(): Promise<MenuItem[]> {
    return Array.from(this.menuItems.values());
  }

  async getMenuItem(id: string): Promise<MenuItem | undefined> {
    return this.menuItems.get(id);
  }

  async createMenuItem(insertItem: InsertMenuItem): Promise<MenuItem> {
    const id = randomUUID();
    const item: MenuItem = { ...insertItem, id };
    this.menuItems.set(id, item);
    return item;
  }

  async getAllOrders(): Promise<Order[]> {
    return Array.from(this.orders.values());
  }

  async getOrder(id: string): Promise<Order | undefined> {
    return this.orders.get(id);
  }

  async createOrder(insertOrder: InsertOrder): Promise<Order> {
    const id = randomUUID();
    const order: Order = {
      id,
      customerName: insertOrder.customerName,
      customerPhone: insertOrder.customerPhone,
      deliveryAddress: insertOrder.deliveryAddress,
      items: JSON.stringify(insertOrder.items),
      total: insertOrder.total,
      status: "pending",
      createdAt: new Date(),
    };
    this.orders.set(id, order);
    return order;
  }

  async updateOrderStatus(id: string, status: string): Promise<Order | undefined> {
    const order = this.orders.get(id);
    if (order) {
      order.status = status;
      this.orders.set(id, order);
      return order;
    }
    return undefined;
  }
}

export const storage = new MemStorage();
