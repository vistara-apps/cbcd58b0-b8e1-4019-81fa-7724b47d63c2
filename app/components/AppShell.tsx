'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  Video,
  Home,
  Plus,
  User,
  Settings,
  Menu,
  X,
  Wallet,
  Sparkles
} from 'lucide-react'
import { baseWallet } from '@/lib/base/wallet'
import { toast } from 'react-hot-toast'

interface AppShellProps {
  children: React.ReactNode
}

export default function AppShell({ children }: AppShellProps) {
  const [isConnected, setIsConnected] = useState(false)
  const [address, setAddress] = useState('')
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const pathname = usePathname()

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
        }
      } catch (error) {
        console.error('Failed to get address:', error)
      }
    }
  }

  const connectWallet = async () => {
    try {
      const result = await baseWallet.connect()
      if (result) {
        setIsConnected(true)
        setAddress(result.address)
        toast.success('Wallet connected successfully!')
      }
    } catch (error) {
      console.error('Failed to connect wallet:', error)
      toast.error('Failed to connect wallet')
    }
  }

  const disconnectWallet = async () => {
    await baseWallet.disconnect()
    setIsConnected(false)
    setAddress('')
    toast.success('Wallet disconnected')
  }

  const navigation = [
    { name: 'Dashboard', href: '/dashboard', icon: Home },
    { name: 'Create', href: '/create', icon: Plus },
    { name: 'My Videos', href: '/videos', icon: Video },
    { name: 'NFTs', href: '/nfts', icon: Sparkles },
    { name: 'Profile', href: '/profile', icon: User },
    { name: 'Settings', href: '/settings', icon: Settings },
  ]

  return (
    <div className="min-h-screen bg-bg">
      {/* Mobile menu overlay */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="fixed inset-0 bg-black/50" onClick={() => setIsMenuOpen(false)} />
          <div className="fixed left-0 top-0 bottom-0 w-64 bg-surface border-r border-primary/20">
            <div className="flex items-center justify-between p-4 border-b border-primary/20">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 rounded-lg gradient-bg flex items-center justify-center">
                  <Video className="w-5 h-5 text-white" />
                </div>
                <span className="font-bold text-text-primary">NFT Media Canvas</span>
              </div>
              <button
                onClick={() => setIsMenuOpen(false)}
                className="p-2 hover:bg-primary/10 rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-text-primary" />
              </button>
            </div>

            <nav className="p-4 space-y-2">
              {navigation.map((item) => {
                const isActive = pathname === item.href
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={`flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors ${
                      isActive
                        ? 'bg-primary/10 text-primary'
                        : 'text-text-secondary hover:bg-primary/5 hover:text-text-primary'
                    }`}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <item.icon className="w-5 h-5" />
                    <span>{item.name}</span>
                  </Link>
                )
              })}
            </nav>
          </div>
        </div>
      )}

      {/* Desktop sidebar */}
      <div className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:w-64 lg:block">
        <div className="flex flex-col h-full bg-surface border-r border-primary/20">
          <div className="flex items-center space-x-2 p-6 border-b border-primary/20">
            <div className="w-10 h-10 rounded-lg gradient-bg flex items-center justify-center">
              <Video className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="font-bold text-text-primary">NFT Media Canvas</h1>
              <p className="text-xs text-text-secondary">AI-Powered Creation</p>
            </div>
          </div>

          <nav className="flex-1 p-4 space-y-2">
            {navigation.map((item) => {
              const isActive = pathname === item.href
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`flex items-center space-x-3 px-3 py-3 rounded-lg transition-colors ${
                    isActive
                      ? 'bg-primary/10 text-primary border-r-2 border-primary'
                      : 'text-text-secondary hover:bg-primary/5 hover:text-text-primary'
                  }`}
                >
                  <item.icon className="w-5 h-5" />
                  <span className="font-medium">{item.name}</span>
                </Link>
              )
            })}
          </nav>

          {/* Wallet section */}
          <div className="p-4 border-t border-primary/20">
            {isConnected ? (
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                    <Wallet className="w-4 h-4 text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-text-primary truncate">
                      {address.slice(0, 6)}...{address.slice(-4)}
                    </p>
                    <p className="text-xs text-text-secondary">Base Network</p>
                  </div>
                </div>
                <button
                  onClick={disconnectWallet}
                  className="w-full btn-secondary text-sm"
                >
                  Disconnect
                </button>
              </div>
            ) : (
              <button
                onClick={connectWallet}
                className="w-full btn-primary flex items-center justify-center space-x-2"
              >
                <Wallet className="w-4 h-4" />
                <span>Connect Wallet</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="lg:pl-64">
        {/* Mobile header */}
        <div className="lg:hidden flex items-center justify-between p-4 border-b border-primary/20 bg-surface/50 backdrop-blur-sm">
          <button
            onClick={() => setIsMenuOpen(true)}
            className="p-2 hover:bg-primary/10 rounded-lg transition-colors"
          >
            <Menu className="w-5 h-5 text-text-primary" />
          </button>

          <div className="flex items-center space-x-2">
            <div className="w-6 h-6 rounded-lg gradient-bg flex items-center justify-center">
              <Video className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-text-primary">NFT Media Canvas</span>
          </div>

          {isConnected ? (
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
              <Wallet className="w-4 h-4 text-white" />
            </div>
          ) : (
            <button
              onClick={connectWallet}
              className="btn-primary text-sm px-3 py-1"
            >
              Connect
            </button>
          )}
        </div>

        {/* Page content */}
        <main className="min-h-screen">
          {children}
        </main>
      </div>
    </div>
  )
}

