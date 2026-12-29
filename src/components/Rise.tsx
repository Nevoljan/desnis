import { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Entrance for content that is on screen when the page opens. Its children slide
 * up like in Reveal, but in CSS and without fading: hidden text has to wait for
 * JavaScript, which kept the homepage title off phones for about six seconds.
 */
export function Rise({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("rise", className)}>{children}</div>;
}
