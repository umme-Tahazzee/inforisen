import { Fredoka, Poppins } from "next/font/google";

// Display font for the logo and headline. Swap it if Figma uses a different one
// (check the text layer's font in Figma's right-hand panel).
export const display = Fredoka({
  subsets: ["latin"],
  weight: ["600", "700"],
  display: "swap",
});

// Body font for nav links, paragraphs and buttons.
export const body = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});