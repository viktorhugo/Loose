import { http, createConfig } from "wagmi"
import { celo, celoAlfajores } from "wagmi/chains"
import { injected, walletConnect } from "wagmi/connectors"

// Reown (WalletConnect) Project ID
// Users should replace this with their own project ID from https://cloud.reown.com
const projectId = process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID || "demo-project-id"

export const config = createConfig({
  chains: [celo, celoAlfajores],
  connectors: [
    injected(),
    walletConnect({
      projectId,
      metadata: {
        name: "LOOSE",
        description: "Decentralized peer-to-peer betting platform on CELO",
        url: typeof window !== "undefined" ? window.location.origin : "https://loose.bet",
        icons: ["https://loose.bet/icon.png"],
      },
      showQrModal: true,
    }),
  ],
  transports: {
    [celo.id]: http(),
    [celoAlfajores.id]: http(),
  },
})
