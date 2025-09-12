import { cn } from "@/lib/utils";
import React from "react";

function Card({ className, ...props }: React.ComponentProps<"div"> ) {
  return (
    <div
      className={cn("border p-6 rounded-xl shadow-sm", className)}
      {...props}
      />
  );
}

function CardHeader({ className, ...props }: React.ComponentProps<"div"> ) {
  return (
    <div
      className={cn("mb-4 text-lg font-semibold", className)}
      {...props}
    />
  );
}

export { Card, CardHeader };
