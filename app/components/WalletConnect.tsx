'use client'

import { useState, useEffect } from 'react'
import { Wallet, ExternalLink, Copy, Check } from 'lucide-react'
import { baseWallet } from '@/lib/base/wallet'
import { Button } from './ui/Button'
import { toast } from 'react-hot-toast'

interface WalletConnectProps {
  onConnect?: (address: string) => void
  onDisconnect?: () => void
}

export default function WalletConnect({ onConnect, onDisconnect }: WalletConnectProps) {
  const [isConnected, setIsConnected] = useState(false)
  const [address, setAddress] = useState('')
  const [balance, setBalance] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    checkWalletConnection()
  }, [])

  const checkWalletConnection = async () => {
    const connected = baseWallet.isConnected()
    setIsConnected(connected)

    if (connected) {
      try {
        const signer = baseWallet.getSigner()
        if (signer) {
          const addr = await signer.getAddress()
          setAddress(addr)
          await updateBalance(addr)
        }
      } catch (error) {
        console.error('Failed to get wallet info:', error)
      }
    }
  }

  const updateBalance = async (addr: string) => {
    try {
      const bal = await baseWallet.getBalance(addr)
      setBalance(parseFloat(bal).toFixed(4))
    } catch (error) {
      console.error('Failed to get balance:', error)
    }
  }

  const connectWallet = async () => {
    setIsLoading(true)
    try {
      // Switch to Base network first
      await baseWallet.switchToBaseNetwork()

      // Then connect wallet
      const result = await baseWallet.connect()
      if (result) {
        setIsConnected(true)
        setAddress(result.address)
        await updateBalance(result.address)
        toast.success('Wallet connected to Base!')
        onConnect?.(result.address)
      }
    } catch (error) {
      console.error('Failed to connect wallet:', error)
      toast.error('Failed to connect wallet. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  const disconnectWallet = async () => {
    await baseWallet.disconnect()
    setIsConnected(false)
    setAddress('')
    setBalance('')
    toast.success('Wallet disconnected')
    onDisconnect?.()
  }

  const copyAddress = async () => {
    try {
      await navigator.clipboard.writeText(address)
      setCopied(true)
      toast.success('Address copied!')
      setTimeout(() => setCopied(false), 2000)
    } catch (error) {
      toast.error('Failed to copy address')
    }
  }

  const formatAddress = (addr: string) => {
    return `${addr.slice(0, 6)}...${addr.slice(-4)}`
  }

  if (!isConnected) {
    return (
      <Button
        onClick={connectWallet}
        disabled={isLoading}
        className="btn-primary flex items-center space-x-2"
      >
        <Wallet className="w-4 h-4" />
        <span>{isLoading ? 'Connecting...' : 'Connect Wallet'}</span>
      </Button>
    )
  }

  return (
    <div className="flex items-center space-x-4">
      {/* Balance display */}
      <div className="hidden sm:flex items-center space-x-2 px-3 py-2 bg-surface rounded-lg border border-primary/20">
        <div className="w-2 h-2 rounded-full bg-green-500"></div>
        <span className="text-sm font-medium text-text-primary">
          {balance} ETH
        </span>
      </div>

      {/* Address and actions */}
      <div className="flex items-center space-x-2">
        <div className="flex items-center space-x-2 px-3 py-2 bg-surface rounded-lg border border-primary/20">
          <div className="w-2 h-2 rounded-full bg-green-500"></div>
          <span className="text-sm font-medium text-text-primary">
            {formatAddress(address)}
          </span>
        </div>

        <button
          onClick={copyAddress}
          className="p-2 hover:bg-primary/10 rounded-lg transition-colors"
          title="Copy address"
        >
          {copied ? (
            <Check className="w-4 h-4 text-green-500" />
          ) : (
            <Copy className="w-4 h-4 text-text-secondary" />
          )}
        </button>

        <a
          href={`https://sepolia.basescan.org/address/${address}`}
          target="_blank"
          rel="noopener noreferrer"
          className="p-2 hover:bg-primary/10 rounded-lg transition-colors"
          title="View on BaseScan"
        >
          <ExternalLink className="w-4 h-4 text-text-secondary" />
        </a>

        <Button
          onClick={disconnectWallet}
          variant="outline"
          size="sm"
          className="text-xs"
        >
          Disconnect
        </Button>
      </div>
    </div>
  )
}

