'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Video,
  Image,
  Zap,
  Users,
  TrendingUp,
  Plus,
  Play,
  Star,
  Clock,
  DollarSign
} from 'lucide-react';

export default function HomePage() {
  const [activeTab, setActiveTab] = useState('dashboard');

  return (
    <div className="min-h-screen bg-bg text-text-primary">
      {/* Header */}
      <header className="border-b border-border bg-surface/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Video className="h-8 w-8 text-primary" />
              <h1 className="text-2xl font-bold text-primary">NFT Media Canvas</h1>
            </div>
            <nav className="flex items-center space-x-6">
              <Link href="/create" className="text-text-secondary hover:text-primary transition-colors">
                Create Video
              </Link>
              <Link href="/media" className="text-text-secondary hover:text-primary transition-colors">
                Media Library
              </Link>
              <Link href="/nfts" className="text-text-secondary hover:text-primary transition-colors">
                My NFTs
              </Link>
              <Link href="/collaborate" className="text-text-secondary hover:text-primary transition-colors">
                Collaborate
              </Link>
              <Button className="bg-primary hover:bg-primary/90">
                Connect Wallet
              </Button>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-4 bg-surface border border-border">
            <TabsTrigger value="dashboard" className="data-[state=active]:bg-primary data-[state=active]:text-white">
              Dashboard
            </TabsTrigger>
            <TabsTrigger value="projects" className="data-[state=active]:bg-primary data-[state=active]:text-white">
              My Projects
            </TabsTrigger>
            <TabsTrigger value="nfts" className="data-[state=active]:bg-primary data-[state=active]:text-white">
              NFTs
            </TabsTrigger>
            <TabsTrigger value="analytics" className="data-[state=active]:bg-primary data-[state=active]:text-white">
              Analytics
            </TabsTrigger>
          </TabsList>

          <TabsContent value="dashboard" className="space-y-6">
            {/* Hero Section */}
            <div className="text-center py-12">
              <h2 className="text-4xl font-bold mb-4">
                Generate, Monetize, and Engage with AI-Powered Videos and NFTs
              </h2>
              <p className="text-xl text-text-secondary mb-8 max-w-2xl mx-auto">
                Create professional video content instantly with AI, mint NFTs to gate exclusive access,
                and build communities around your creative work.
              </p>
              <div className="flex justify-center space-x-4">
                <Link href="/create">
                  <Button size="lg" className="bg-primary hover:bg-primary/90 text-white px-8 py-3">
                    <Plus className="mr-2 h-5 w-5" />
                    Create Your First Video
                  </Button>
                </Link>
                <Button variant="outline" size="lg" className="border-border text-text-primary hover:bg-surface">
                  <Play className="mr-2 h-5 w-5" />
                  Watch Demo
                </Button>
              </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <Card className="bg-surface border-border">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-text-secondary">Total Projects</CardTitle>
                  <Video className="h-4 w-4 text-primary" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-text-primary">12</div>
                  <p className="text-xs text-text-secondary">+2 from last month</p>
                </CardContent>
              </Card>

              <Card className="bg-surface border-border">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-text-secondary">NFTs Minted</CardTitle>
                  <Image className="h-4 w-4 text-accent" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-text-primary">8</div>
                  <p className="text-xs text-text-secondary">+3 from last month</p>
                </CardContent>
              </Card>

              <Card className="bg-surface border-border">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-text-secondary">Total Earnings</CardTitle>
                  <DollarSign className="h-4 w-4 text-success" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-text-primary">$2,450</div>
                  <p className="text-xs text-text-secondary">+15% from last month</p>
                </CardContent>
              </Card>

              <Card className="bg-surface border-border">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-text-secondary">Collaborators</CardTitle>
                  <Users className="h-4 w-4 text-info" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-text-primary">24</div>
                  <p className="text-xs text-text-secondary">+5 from last month</p>
                </CardContent>
              </Card>
            </div>

            {/* Recent Projects */}
            <Card className="bg-surface border-border">
              <CardHeader>
                <CardTitle className="text-text-primary">Recent Projects</CardTitle>
                <CardDescription className="text-text-secondary">
                  Your latest video creations and NFT projects
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="flex items-center space-x-4 p-4 border border-border rounded-lg">
                      <div className="w-16 h-16 bg-surface rounded-lg flex items-center justify-center">
                        <Video className="h-8 w-8 text-primary" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-text-primary">Product Demo Video {i}</h4>
                        <p className="text-sm text-text-secondary">Created 2 days ago</p>
                        <div className="flex items-center space-x-2 mt-1">
                          <Badge variant="secondary" className="bg-primary/20 text-primary">Completed</Badge>
                          <Badge variant="secondary" className="bg-accent/20 text-accent">NFT Minted</Badge>
                        </div>
                      </div>
                      <div className="flex space-x-2">
                        <Button size="sm" variant="outline" className="border-border">
                          <Play className="h-4 w-4 mr-1" />
                          Preview
                        </Button>
                        <Button size="sm" className="bg-primary hover:bg-primary/90">
                          View NFT
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="projects" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-text-primary">My Projects</h2>
              <Link href="/create">
                <Button className="bg-primary hover:bg-primary/90">
                  <Plus className="mr-2 h-4 w-4" />
                  New Project
                </Button>
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <Card key={i} className="bg-surface border-border hover:border-primary/50 transition-colors">
                  <CardContent className="p-6">
                    <div className="aspect-video bg-surface rounded-lg mb-4 flex items-center justify-center">
                      <Video className="h-12 w-12 text-primary" />
                    </div>
                    <h3 className="font-semibold text-text-primary mb-2">Project {i}</h3>
                    <p className="text-sm text-text-secondary mb-3">
                      AI-generated promotional video for tech startup
                    </p>
                    <div className="flex items-center justify-between">
                      <Badge variant="secondary" className="bg-success/20 text-success">Completed</Badge>
                      <Button size="sm" variant="outline" className="border-border">
                        Edit
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="nfts" className="space-y-6">
            <h2 className="text-2xl font-bold text-text-primary">My NFTs</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[1, 2, 3, 4].map((i) => (
                <Card key={i} className="bg-surface border-border hover:border-accent/50 transition-colors">
                  <CardContent className="p-4">
                    <div className="aspect-square bg-surface rounded-lg mb-3 flex items-center justify-center">
                      <Image className="h-16 w-16 text-accent" />
                    </div>
                    <h3 className="font-semibold text-text-primary mb-1">NFT Collection {i}</h3>
                    <p className="text-sm text-text-secondary mb-2">Exclusive video access</p>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-primary">0.5 ETH</span>
                      <Badge variant="secondary" className="bg-accent/20 text-accent">Listed</Badge>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <h2 className="text-2xl font-bold text-text-primary">Analytics</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="bg-surface border-border">
                <CardHeader>
                  <CardTitle className="text-text-primary flex items-center">
                    <TrendingUp className="mr-2 h-5 w-5 text-success" />
                    Revenue Trends
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-64 flex items-center justify-center text-text-secondary">
                    Chart placeholder - Revenue over time
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-surface border-border">
                <CardHeader>
                  <CardTitle className="text-text-primary flex items-center">
                    <Users className="mr-2 h-5 w-5 text-info" />
                    Audience Growth
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-64 flex items-center justify-center text-text-secondary">
                    Chart placeholder - Follower growth
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}

