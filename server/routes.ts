import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertOrderSchema } from "@shared/schema";
import { z } from "zod";
import { fromZodError } from "zod-validation-error";

export async function registerRoutes(app: Express): Promise<Server> {
  // Get all menu items
  app.get("/api/menu", async (req, res) => {
    try {
      const items = await storage.getAllMenuItems();
      res.json(items);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch menu items" });
    }
  });

  // Get single menu item
  app.get("/api/menu/:id", async (req, res) => {
    try {
      const item = await storage.getMenuItem(req.params.id);
      if (!item) {
        return res.status(404).json({ error: "Menu item not found" });
      }
      res.json(item);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch menu item" });
    }
  });

  // Create new order
  app.post("/api/orders", async (req, res) => {
    try {
      const validatedData = insertOrderSchema.parse(req.body);
      
      // Verify prices and build sanitized items using server-side menu data
      let calculatedSubtotal = 0;
      const sanitizedItems = [];
      
      for (const orderItem of validatedData.items) {
        const menuItem = await storage.getMenuItem(orderItem.id);
        if (!menuItem) {
          return res.status(400).json({ 
            error: `Menu item ${orderItem.id} not found`
          });
        }
        
        // Verify quantity is valid
        if (orderItem.quantity < 1) {
          return res.status(400).json({ 
            error: "Invalid quantity"
          });
        }
        
        // Use server-side price (ignore client-provided price)
        const serverPrice = parseFloat(menuItem.price);
        calculatedSubtotal += serverPrice * orderItem.quantity;
        
        // Build sanitized item with server data
        sanitizedItems.push({
          id: menuItem.id,
          name: menuItem.name,
          nameAr: menuItem.nameAr,
          price: menuItem.price,
          quantity: orderItem.quantity,
        });
      }
      
      const deliveryFee = 15;
      const calculatedTotal = calculatedSubtotal + deliveryFee;
      
      // Create sanitized order with server-derived data
      const sanitizedOrder = {
        customerName: validatedData.customerName,
        customerPhone: validatedData.customerPhone,
        deliveryAddress: validatedData.deliveryAddress,
        items: sanitizedItems,
        total: calculatedTotal.toFixed(2),
      };
      
      const order = await storage.createOrder(sanitizedOrder);
      res.status(201).json(order);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ 
          error: fromZodError(error).toString()
        });
      }
      res.status(500).json({ error: "Failed to create order" });
    }
  });

  // Get single order
  app.get("/api/orders/:id", async (req, res) => {
    try {
      const order = await storage.getOrder(req.params.id);
      if (!order) {
        return res.status(404).json({ error: "Order not found" });
      }
      res.json(order);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch order" });
    }
  });

  // Get all orders
  app.get("/api/orders", async (req, res) => {
    try {
      const orders = await storage.getAllOrders();
      res.json(orders);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch orders" });
    }
  });

  // Update order status
  app.patch("/api/orders/:id/status", async (req, res) => {
    try {
      const { status } = req.body;
      if (!status) {
        return res.status(400).json({ error: "Status is required" });
      }
      const order = await storage.updateOrderStatus(req.params.id, status);
      if (!order) {
        return res.status(404).json({ error: "Order not found" });
      }
      res.json(order);
    } catch (error) {
      res.status(500).json({ error: "Failed to update order status" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
