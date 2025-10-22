import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import ContextReownAppKitProvider from "@/context/ReownAppKit"
import { NotifyProvider } from "@/context/NotifyContext"
import QueryProviders from "../components/providers/query-provider"
import { headers } from "next/headers"
import './globals.css';

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "LOOSE - Decentralized Betting on CELO",
  description:
    "Peer-to-peer betting platform with 2% fees. Bet on sports, predictions, and custom events using stablecoins.",
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {

  const headersObj = await headers();
  const cookies = headersObj.get('cookie')

  return (
    <html lang="en">
      <body className={`font-sans antialiased`}>
        <ContextReownAppKitProvider cookies={cookies}>
          <NotifyProvider>
            {/* <Toaster closeButton /> */}
            <QueryProviders>
                {children}
            </QueryProviders>
          </NotifyProvider>
        </ContextReownAppKitProvider>
        {/* <Analytics /> */}
      </body>
    </html>
  )
}
