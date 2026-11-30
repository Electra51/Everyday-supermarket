import { ShoppingBag } from "lucide-react";
import { useState } from "react";

import { CartLineItem } from "@/components/cart/CartLineItem";
import { CheckoutDrawer } from "@/components/cart/CheckoutDrawer";
import { OrderSummary } from "@/components/cart/OrderSummary";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { EmptyState } from "@/components/common/EmptyState";
import { LinkButton } from "@/components/common/LinkButton";
import { useCartSummary } from "@/hooks/useCartSummary";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";
import { useCartStore } from "@/store/cart.store";
import { AntdTheme } from "@/theme/AntdTheme";

import styles from "./CartPage.module.css";

export function CartPage() {
  useDocumentTitle("Your cart");

  const items = useCartStore((state) => state.items);
  const setQuantity = useCartStore((state) => state.setQuantity);
  const removeItem = useCartStore((state) => state.removeItem);
  const clearCart = useCartStore((state) => state.clear);
  const totals = useCartSummary();
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  const isEmpty = items.length === 0;

  return (
    <AntdTheme>
      <section className={styles.page}>
        <div className="container">
          <Breadcrumbs
            items={[{ label: "Home", to: "/" }, { label: "Your cart" }]}
          />

          <div className={styles.head}>
            <div>
              <h1 className={styles.title}>Your cart</h1>
              <p className={styles.subtitle}>
                {isEmpty
                  ? "Nothing here yet — the shelves are waiting."
                  : `${totals.itemCount} ${
                      totals.itemCount === 1 ? "item" : "items"
                    } across ${totals.lineCount} ${
                      totals.lineCount === 1 ? "product" : "products"
                    }.`}
              </p>
            </div>
          </div>

          {isEmpty ? (
            <EmptyState
              icon={<ShoppingBag size={24} aria-hidden="true" />}
              title="Your cart is empty"
              description="Browse the products and add something you love. Your cart stays saved in this browser."
              action={
                <LinkButton to="/products" type="primary">
                  Start shopping
                </LinkButton>
              }
            />
          ) : (
            <div className={styles.layout}>
              <div className={styles.items}>
                <div className={styles.notice}>
                  <span className={styles.noticeDot} aria-hidden="true" />
                  <p>
                    <strong>Demo cart.</strong> DummyJSON simulates cart
                    changes, so your items are saved in this browser instead of
                    on a server.
                  </p>
                </div>

                <ul className={styles.list}>
                  {items.map((item) => (
                    <li key={item.id}>
                      <CartLineItem
                        item={item}
                        onQuantityChange={setQuantity}
                        onRemove={removeItem}
                      />
                    </li>
                  ))}
                </ul>
              </div>

              <OrderSummary
                totals={totals}
                onCheckout={() => setCheckoutOpen(true)}
                onClear={clearCart}
              />
            </div>
          )}
        </div>

        <CheckoutDrawer
          open={checkoutOpen}
          onClose={() => setCheckoutOpen(false)}
          onOrderPlaced={clearCart}
        />
      </section>
    </AntdTheme>
  );
}
