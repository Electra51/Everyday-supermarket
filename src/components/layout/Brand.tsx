import { Leaf } from "lucide-react";
import { Link } from "react-router-dom";

import { cn } from "@/utils/cn";

import styles from "./Brand.module.css";

interface BrandProps {
  className?: string;
  onClick?: () => void;
}

/** Typographic wordmark used in the header and mobile drawer. */
export function Brand({ className, onClick }: BrandProps) {
  return (
    <Link to="/" className={cn(styles.brand, className)} onClick={onClick}>
      <span className={styles.mark} aria-hidden="true">
        <Leaf size={19} strokeWidth={2.2} />
      </span>
      <span className={styles.text}>
        <span className={styles.name}>Everyday</span>
        <span className={styles.sub}>Supermarket</span>
      </span>
    </Link>
  );
}
