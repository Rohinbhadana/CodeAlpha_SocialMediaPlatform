import RootLayoutClient from "@/components/RootLayoutClient";
import { Providers } from "./Providers";
import "./globals.css";
import NextTopLoader from "nextjs-toploader";

export const metadata = {
  title: "MySocial",
  description:
    "MySocial is a modern social networking platform built with Next.js, Node.js, Express.js, and MongoDB. Connect with friends, share posts, explore content, and grow your network.",
  keywords: [
    "MySocial",
    "Social Media",
    "Social Network",
    "Next.js",
    "React",
    "Node.js",
    "Express",
    "MongoDB",
    "MERN",
  ],
  authors: [{ name: "Rohin Bhadana" }],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen m-0 bg-[#F5F6FA]">
        <NextTopLoader
          color="#8b5cf6"
          showSpinner={false}
        />
        <Providers>
          <RootLayoutClient>{children}</RootLayoutClient>
        </Providers>
      </body>
    </html>
  );
}