import type { AnchorHTMLAttributes, ReactNode } from "react";
import { DISCORD_URL } from "../config/site";

type Props = Omit<
  AnchorHTMLAttributes<HTMLAnchorElement>,
  "href" | "target" | "rel"
> & { children: ReactNode };

/** The only way contact links are rendered, so the URL lives in one place. */
export default function DiscordLink({ children, ...rest }: Props) {
  return (
    <a {...rest} href={DISCORD_URL} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}
