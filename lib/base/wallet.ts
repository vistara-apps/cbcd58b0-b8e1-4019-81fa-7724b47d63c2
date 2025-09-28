import { ethers } from 'ethers'
import { createWalletClient, custom } from 'viem'
import { baseSepolia } from 'viem/chains'

declare global {
  interface Window {
    ethereum?: any
  }
}

export class BaseWallet {
  private provider: ethers.BrowserProvider | null = null
  private signer: ethers.JsonRpcSigner | null = null
  private walletClient: any = null

  async connect(): Promise<{ address: string; chainId: number } | null> {
    try {
      if (!window.ethereum) {
        throw new Error('MetaMask or compatible wallet not found')
      }

      // Request account access
      await window.ethereum.request({ method: 'eth_requestAccounts' })

      // Create ethers provider
      this.provider = new ethers.BrowserProvider(window.ethereum)
      this.signer = await this.provider.getSigner()

      // Create viem wallet client for Base interactions
      this.walletClient = createWalletClient({
        chain: baseSepolia,
        transport: custom(window.ethereum)
      })

      const address = await this.signer.getAddress()
      const network = await this.provider.getNetwork()

      return {
        address,
        chainId: Number(network.chainId)
      }
    } catch (error) {
      console.error('Failed to connect wallet:', error)
      return null
    }
  }

  async disconnect(): Promise<void> {
    this.provider = null
    this.signer = null
    this.walletClient = null
  }

  async getBalance(address: string): Promise<string> {
    if (!this.provider) throw new Error('Wallet not connected')

    const balance = await this.provider.getBalance(address)
    return ethers.formatEther(balance)
  }

  async switchToBaseNetwork(): Promise<void> {
    if (!window.ethereum) throw new Error('Wallet not available')

    try {
      await window.ethereum.request({
        method: 'wallet_switchEthereumChain',
        params: [{ chainId: '0x14a34' }], // Base Sepolia testnet
      })
    } catch (switchError: any) {
      // This error code indicates that the chain has not been added to MetaMask
      if (switchError.code === 4902) {
        await window.ethereum.request({
          method: 'wallet_addEthereumChain',
          params: [{
            chainId: '0x14a34',
            chainName: 'Base Sepolia',
            nativeCurrency: {
              name: 'ETH',
              symbol: 'ETH',
              decimals: 18,
            },
            rpcUrls: ['https://sepolia.base.org'],
            blockExplorerUrls: ['https://sepolia.basescan.org'],
          }],
        })
      } else {
        throw switchError
      }
    }
  }

  getSigner(): ethers.JsonRpcSigner | null {
    return this.signer
  }

  getProvider(): ethers.BrowserProvider | null {
    return this.provider
  }

  getWalletClient(): any {
    return this.walletClient
  }

  isConnected(): boolean {
    return this.provider !== null && this.signer !== null
  }
}

export const baseWallet = new BaseWallet()

