
import type { ReactNode } from "react";
import "./Card.css";

interface CardProps {
  title?: string;
  subtitle?: string;
  children: ReactNode;
  className?: string;
  hoverable?: boolean;
  padding?: "small" | "medium" | "large";
}

function Card({
  title,
  subtitle,
  children,
  className = "",
  hoverable = true,
  padding = "medium",
}: CardProps) {
  return (
    <div
      className={`custom-card ${className} ${hoverable ? "hoverable" : ""} padding-${padding}`}
    >
      {(title || subtitle) && (
        <div className="card-header">
          {title && <h3 className="card-title">{title}</h3>}
          {subtitle && <p className="card-subtitle">{subtitle}</p>}
        </div>
      )}

      <div className="card-content">
        {children}
      </div>
    </div>
  );
}

export default Card;
