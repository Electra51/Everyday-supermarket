import { Suspense } from "react";
import { Outlet, ScrollRestoration } from "react-router-dom";

// import { CartHydrator } from '@/components/cart/CartHydrator';
import { PageLoading } from "@/components/common/PageLoading";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";

import styles from "./RootLayout.module.css";

export function RootLayout() {
  return (
    <div className={styles.shell}>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <Header />
      <main id="main-content" tabIndex={-1} className={styles.main}>
        <Suspense fallback={<PageLoading />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
      <ScrollRestoration />
      {/* <CartHydrator /> */}
    </div>
  );
}
