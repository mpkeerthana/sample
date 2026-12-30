"use client";

import { useEffect, useState } from "react";
import { INITIAL_CART_ITEMS, formatPrice } from "@/data/menu";
import Navbar from "./Navbar";
import Hero from "./Hero";
import MenuSection from "./MenuSection";
import OrderAside from "./OrderAside";
import InfoSection from "./InfoSection";
import Footer from "./Footer";

export default function BrassTumblerApp() {
  const [cartItems, setCartItems] = useState(INITIAL_CART_ITEMS);
  const [customerName, setCustomerName] = useState("");
  const [service, setService] = useState("pickup");
  const [status, setStatus] = useState("");
  const [isLight, setIsLight] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("light", isLight);
  }, [isLight]);

  const total = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);

  function updateItem(name, step, price) {
    if (!Number.isFinite(price)) {
      return;
    }

    setCartItems((prev) => {
      const existing = prev.find((item) => item.name === name);
      if (!existing) {
        if (step <= 0) {
          return prev;
        }
        return [...prev, { name, price, qty: step }];
      }

      const nextQty = existing.qty + step;
      if (nextQty <= 0) {
        return prev.filter((item) => item.name !== name);
      }

      return prev.map((item) =>
        item.name === name ? { ...item, qty: nextQty } : item
      );
    });

    setStatus("");
  }

  function handlePlaceOrder() {
    if (cartItems.length === 0) {
      return;
    }

    const customer = customerName.trim() || "friend";
    setStatus(
      `Thanks, ${customer}! Your ${service} order of ${formatPrice(total)} is placed.`
    );
  }

  function handleToggleTheme() {
    setIsLight((prev) => !prev);
  }

  return (
    <>
      <Navbar isLight={isLight} onToggleTheme={handleToggleTheme} />
      <Hero />
      <main>
        <MenuSection onAddItem={(name, price) => updateItem(name, 1, price)} />
        <OrderAside
          cartItems={cartItems}
          total={total}
          customerName={customerName}
          service={service}
          status={status}
          onUpdateItem={updateItem}
          onCustomerNameChange={setCustomerName}
          onServiceChange={setService}
          onPlaceOrder={handlePlaceOrder}
        />
      </main>
      <InfoSection />
      <Footer />
    </>
  );
}
