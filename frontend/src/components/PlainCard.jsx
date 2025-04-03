import { Card } from "react-bootstrap";

export default function PlainCard({ children, className = "", ...props }) {
  return (
    <Card
      className={`border-0 bg-transparent shadow-none ${className}`}
      {...props}
    >
      {children}
    </Card>
  );
}
