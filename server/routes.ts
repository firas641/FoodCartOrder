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
      
      // Verify prices and calculate total using server-side menu data
      let calculatedSubtotal = 0;
      for (const orderItem of validatedData.items) {
        const menuItem = await storage.getMenuItem(orderItem.id);
        if (!menuItem) {
          return res.status(400).json({ 
            error: `Menu item ${orderItem.id} not found`
          });
        }
        
        // Verify client-provided price matches server menu price
        const serverPrice = parseFloat(menuItem.price);
        const clientPrice = parseFloat(orderItem.price);
        if (Math.abs(serverPrice - clientPrice) > 0.01) {
          return res.status(400).json({ 
            error: "Price mismatch detected. Please refresh and try again."
          });
        }
        
        // Verify quantity is valid
        if (orderItem.quantity < 1) {
          return res.status(400).json({ 
            error: "Invalid quantity"
          });
        }
        
        calculatedSubtotal += serverPrice * orderItem.quantity;
      }
      
      const deliveryFee = 15;
      const calculatedTotal = calculatedSubtotal + deliveryFee;
      const providedTotal = parseFloat(validatedData.total);
      
      if (Math.abs(calculatedTotal - providedTotal) > 0.01) {
        return res.status(400).json({ 
          error: "Total amount does not match. Please refresh and try again."
        });
      }
      
      const order = await storage.createOrder(validatedData);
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
