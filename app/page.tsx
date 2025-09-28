'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Video, Zap, Users, Sparkles, Play, ArrowRight, Wallet } from 'lucide-react'

export default function HomePage() {
  const [isWalletConnected, setIsWalletConnected] = useState(false)

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="border-b border-primary/20 bg-surface/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-lg gradient-bg flex items-center justify-center">
                <Video className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-text-primary">NFT Media Canvas</span>
            </div>

            <nav className="hidden md:flex items-center space-x-8">
              <Link href="#features" className="text-text-secondary hover:text-primary transition-colors">
                Features
              </Link>
              <Link href="#how-it-works" className="text-text-secondary hover:text-primary transition-colors">
                How It Works
              </Link>
              <Link href="#pricing" className="text-text-secondary hover:text-primary transition-colors">
                Pricing
              </Link>
            </nav>

            <div className="flex items-center space-x-4">
              {!isWalletConnected ? (
                <button
                  onClick={() => setIsWalletConnected(true)}
                  className="btn-primary flex items-center space-x-2"
                >
                  <Wallet className="w-4 h-4" />
                  <span>Connect Wallet</span>
                </button>
              ) : (
                <div className="flex items-center space-x-4">
                  <Link href="/dashboard" className="btn-secondary">
                    Dashboard
                  </Link>
                  <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                    <span className="text-xs font-medium text-white">JD</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-20 px-4">
        <div className="container mx-auto text-center">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-display font-bold text-text-primary mb-6">
              Generate, Monetize, and Engage with{' '}
              <span className="gradient-bg bg-clip-text text-transparent">
                AI-Powered Videos and NFTs
              </span>
            </h1>

            <p className="text-body text-text-secondary mb-8 max-w-2xl mx-auto">
              Transform your creative vision into stunning videos and exclusive NFT experiences.
              Connect with your audience through innovative blockchain-powered content creation.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Link href="/create" className="btn-primary flex items-center justify-center space-x-2">
                <Sparkles className="w-5 h-5" />
                <span>Start Creating</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <button className="btn-secondary flex items-center justify-center space-x-2">
                <Play className="w-5 h-5" />
                <span>Watch Demo</span>
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-2xl mx-auto">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary mb-2">10K+</div>
                <div className="text-caption text-text-secondary">Videos Created</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary mb-2">5K+</div>
                <div className="text-caption text-text-secondary">Active Creators</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary mb-2">$2M+</div>
                <div className="text-caption text-text-secondary">NFT Sales</div>
              </div>
            </div>
          </div>
        </div>

        {/* Background decoration */}
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl"></div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 bg-surface/30">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-h1 font-semibold text-text-primary mb-4">
              Powerful Features for Creators
            </h2>
            <p className="text-body text-text-secondary max-w-2xl mx-auto">
              Everything you need to create, monetize, and engage with your audience through innovative AI and blockchain technology.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="card text-center">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Zap className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-h2 font-semibold text-text-primary mb-2">
                AI Video Generation
              </h3>
              <p className="text-caption text-text-secondary">
                Create professional videos from text prompts with our advanced AI technology.
              </p>
            </div>

            <div className="card text-center">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Video className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-h2 font-semibold text-text-primary mb-2">
                Media Library
              </h3>
              <p className="text-caption text-text-secondary">
                Access thousands of royalty-free assets to enhance your video creations.
              </p>
            </div>

            <div className="card text-center">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Sparkles className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-h2 font-semibold text-text-primary mb-2">
                NFT Gating
              </h3>
              <p className="text-caption text-text-secondary">
                Monetize exclusive content with blockchain-verified NFT access control.
              </p>
            </div>

            <div className="card text-center">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Users className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-h2 font-semibold text-text-primary mb-2">
                Creator Network
              </h3>
              <p className="text-caption text-text-secondary">
                Connect and collaborate with other creators in our growing community.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-h1 font-semibold text-text-primary mb-4">
              Ready to Create Something Amazing?
            </h2>
            <p className="text-body text-text-secondary mb-8">
              Join thousands of creators who are already using NFT Media Canvas to bring their visions to life.
            </p>

            <Link href="/create" className="btn-primary inline-flex items-center space-x-2">
              <span>Get Started Free</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-primary/20 bg-surface/30 py-12 px-4">
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <div className="w-6 h-6 rounded-lg gradient-bg flex items-center justify-center">
                <Video className="w-4 h-4 text-white" />
              </div>
              <span className="text-lg font-semibold text-text-primary">NFT Media Canvas</span>
            </div>

            <div className="flex space-x-6 text-caption text-text-secondary">
              <Link href="/privacy" className="hover:text-primary transition-colors">
                Privacy
              </Link>
              <Link href="/terms" className="hover:text-primary transition-colors">
                Terms
              </Link>
              <Link href="/support" className="hover:text-primary transition-colors">
                Support
              </Link>
            </div>
          </div>

          <div className="mt-8 pt-8 border-t border-primary/20 text-center">
            <p className="text-caption text-text-secondary">
              © 2024 NFT Media Canvas. Built on Base.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}

