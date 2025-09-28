'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Video,
  Image,
  Upload,
  Sparkles,
  Clock,
  CheckCircle,
  AlertCircle,
  Play,
  Pause,
  RotateCcw
} from 'lucide-react';

export default function CreatePage() {
  const [activeTab, setActiveTab] = useState('prompt');
  const [prompt, setPrompt] = useState('');
  const [projectName, setProjectName] = useState('');
  const [selectedTemplate, setSelectedTemplate] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [progress, setProgress] = useState(0);
  const [generatedVideo, setGeneratedVideo] = useState<string | null>(null);

  const templates = [
    { id: 'product-demo', name: 'Product Demo', description: 'Showcase your product features' },
    { id: 'social-media', name: 'Social Media', description: 'Engaging short-form content' },
    { id: 'educational', name: 'Educational', description: 'Tutorial and learning content' },
    { id: 'promotional', name: 'Promotional', description: 'Marketing and advertising' },
    { id: 'storytelling', name: 'Storytelling', description: 'Narrative-driven content' },
  ];

  const handleGenerate = async () => {
    if (!prompt.trim()) return;

    setIsGenerating(true);
    setProgress(0);

    // Simulate video generation progress
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsGenerating(false);
          setGeneratedVideo('/sample-video.mp4'); // Placeholder
          return 100;
        }
        return prev + 10;
      });
    }, 500);
  };

  const handleReset = () => {
    setPrompt('');
    setProjectName('');
    setSelectedTemplate('');
    setIsGenerating(false);
    setProgress(0);
    setGeneratedVideo(null);
  };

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
              <a href="/" className="text-text-secondary hover:text-primary transition-colors">
                Dashboard
              </a>
              <a href="/media" className="text-text-secondary hover:text-primary transition-colors">
                Media Library
              </a>
              <a href="/nfts" className="text-text-secondary hover:text-primary transition-colors">
                My NFTs
              </a>
              <Button className="bg-primary hover:bg-primary/90">
                Connect Wallet
              </Button>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-text-primary mb-2">Create AI-Powered Video</h2>
            <p className="text-text-secondary">
              Transform your ideas into engaging video content with AI assistance
            </p>
          </div>

          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-4 bg-surface border border-border">
              <TabsTrigger value="prompt" className="data-[state=active]:bg-primary data-[state=active]:text-white">
                1. Prompt
              </TabsTrigger>
              <TabsTrigger value="template" className="data-[state=active]:bg-primary data-[state=active]:text-white">
                2. Template
              </TabsTrigger>
              <TabsTrigger value="assets" className="data-[state=active]:bg-primary data-[state=active]:text-white">
                3. Assets
              </TabsTrigger>
              <TabsTrigger value="generate" className="data-[state=active]:bg-primary data-[state=active]:text-white">
                4. Generate
              </TabsTrigger>
            </TabsList>

            <TabsContent value="prompt" className="space-y-6">
              <Card className="bg-surface border-border">
                <CardHeader>
                  <CardTitle className="text-text-primary">Describe Your Video</CardTitle>
                  <CardDescription className="text-text-secondary">
                    Provide a detailed description of the video you want to create
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="project-name" className="text-text-primary">Project Name</Label>
                    <Input
                      id="project-name"
                      placeholder="Enter project name..."
                      value={projectName}
                      onChange={(e) => setProjectName(e.target.value)}
                      className="bg-bg border-border text-text-primary"
                    />
                  </div>

                  <div>
                    <Label htmlFor="video-prompt" className="text-text-primary">Video Prompt</Label>
                    <Textarea
                      id="video-prompt"
                      placeholder="Describe your video in detail. Include style, mood, key elements, and any specific requirements..."
                      value={prompt}
                      onChange={(e) => setPrompt(e.target.value)}
                      rows={6}
                      className="bg-bg border-border text-text-primary"
                    />
                    <p className="text-sm text-text-secondary mt-2">
                      Tip: Be specific about visual style, colors, mood, and key messages you want to convey.
                    </p>
                  </div>

                  <div className="flex justify-end">
                    <Button
                      onClick={() => setActiveTab('template')}
                      disabled={!prompt.trim() || !projectName.trim()}
                      className="bg-primary hover:bg-primary/90"
                    >
                      Next: Choose Template
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="template" className="space-y-6">
              <Card className="bg-surface border-border">
                <CardHeader>
                  <CardTitle className="text-text-primary">Choose a Template</CardTitle>
                  <CardDescription className="text-text-secondary">
                    Select a template that matches your video style and purpose
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {templates.map((template) => (
                      <div
                        key={template.id}
                        className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                          selectedTemplate === template.id
                            ? 'border-primary bg-primary/10'
                            : 'border-border hover:border-primary/50'
                        }`}
                        onClick={() => setSelectedTemplate(template.id)}
                      >
                        <div className="aspect-video bg-surface rounded mb-3 flex items-center justify-center">
                          <Video className="h-8 w-8 text-primary" />
                        </div>
                        <h3 className="font-semibold text-text-primary mb-1">{template.name}</h3>
                        <p className="text-sm text-text-secondary">{template.description}</p>
                      </div>
                    ))}
                  </div>

                  <div className="flex justify-between mt-6">
                    <Button
                      variant="outline"
                      onClick={() => setActiveTab('prompt')}
                      className="border-border text-text-primary"
                    >
                      Back
                    </Button>
                    <Button
                      onClick={() => setActiveTab('assets')}
                      disabled={!selectedTemplate}
                      className="bg-primary hover:bg-primary/90"
                    >
                      Next: Add Assets
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="assets" className="space-y-6">
              <Card className="bg-surface border-border">
                <CardHeader>
                  <CardTitle className="text-text-primary">Add Custom Assets</CardTitle>
                  <CardDescription className="text-text-secondary">
                    Upload your own images, logos, or media to personalize your video
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="border-2 border-dashed border-border rounded-lg p-8 text-center">
                    <Upload className="h-12 w-12 text-text-secondary mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-text-primary mb-2">Upload Assets</h3>
                    <p className="text-text-secondary mb-4">
                      Drag and drop your files here, or click to browse
                    </p>
                    <Button variant="outline" className="border-border text-text-primary">
                      Browse Files
                    </Button>
                    <p className="text-xs text-text-secondary mt-2">
                      Supported: JPG, PNG, GIF, MP4, MOV (Max 100MB each)
                    </p>
                  </div>

                  <div>
                    <h4 className="font-semibold text-text-primary mb-3">Royalty-Free Media Library</h4>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      {[1, 2, 3, 4].map((i) => (
                        <div key={i} className="aspect-square bg-surface rounded-lg flex items-center justify-center cursor-pointer hover:bg-primary/10 transition-colors">
                          <Image className="h-8 w-8 text-primary" />
                        </div>
                      ))}
                    </div>
                    <p className="text-sm text-text-secondary mt-2">
                      Browse our curated collection of stock videos, music, and graphics
                    </p>
                  </div>

                  <div className="flex justify-between">
                    <Button
                      variant="outline"
                      onClick={() => setActiveTab('template')}
                      className="border-border text-text-primary"
                    >
                      Back
                    </Button>
                    <Button
                      onClick={() => setActiveTab('generate')}
                      className="bg-primary hover:bg-primary/90"
                    >
                      Next: Generate Video
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="generate" className="space-y-6">
              <Card className="bg-surface border-border">
                <CardHeader>
                  <CardTitle className="text-text-primary">Generate Your Video</CardTitle>
                  <CardDescription className="text-text-secondary">
                    Review your settings and start the AI generation process
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Summary */}
                  <div className="bg-bg rounded-lg p-4">
                    <h4 className="font-semibold text-text-primary mb-3">Project Summary</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-text-secondary">Project Name:</span>
                        <span className="text-text-primary">{projectName || 'Untitled'}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-text-secondary">Template:</span>
                        <span className="text-text-primary">
                          {templates.find(t => t.id === selectedTemplate)?.name || 'None'}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-text-secondary">Estimated Duration:</span>
                        <span className="text-text-primary">30-60 seconds</span>
                      </div>
                    </div>
                  </div>

                  {/* Generation Status */}
                  {isGenerating && (
                    <div className="space-y-4">
                      <div className="flex items-center space-x-2">
                        <Sparkles className="h-5 w-5 text-primary animate-pulse" />
                        <span className="text-text-primary font-medium">Generating your video...</span>
                      </div>
                      <Progress value={progress} className="w-full" />
                      <div className="flex items-center space-x-2 text-sm text-text-secondary">
                        <Clock className="h-4 w-4" />
                        <span>Estimated time remaining: {Math.ceil((100 - progress) / 10)} seconds</span>
                      </div>
                    </div>
                  )}

                  {/* Generated Video */}
                  {generatedVideo && (
                    <div className="space-y-4">
                      <div className="flex items-center space-x-2">
                        <CheckCircle className="h-5 w-5 text-success" />
                        <span className="text-text-primary font-medium">Video generated successfully!</span>
                      </div>

                      <div className="aspect-video bg-surface rounded-lg flex items-center justify-center">
                        <div className="text-center">
                          <Video className="h-16 w-16 text-primary mx-auto mb-4" />
                          <p className="text-text-secondary">Video preview would be here</p>
                          <div className="flex justify-center space-x-2 mt-4">
                            <Button size="sm" variant="outline" className="border-border">
                              <Play className="h-4 w-4 mr-1" />
                              Preview
                            </Button>
                            <Button size="sm" className="bg-primary hover:bg-primary/90">
                              Download
                            </Button>
                          </div>
                        </div>
                      </div>

                      <div className="flex justify-center space-x-4">
                        <Button
                          onClick={() => setGeneratedVideo(null)}
                          variant="outline"
                          className="border-border text-text-primary"
                        >
                          <RotateCcw className="h-4 w-4 mr-1" />
                          Generate Again
                        </Button>
                        <Button className="bg-accent hover:bg-accent/90">
                          <Image className="h-4 w-4 mr-1" />
                          Mint as NFT
                        </Button>
                      </div>
                    </div>
                  )}

                  {/* Action Buttons */}
                  {!isGenerating && !generatedVideo && (
                    <div className="flex justify-between">
                      <Button
                        variant="outline"
                        onClick={() => setActiveTab('assets')}
                        className="border-border text-text-primary"
                      >
                        Back
                      </Button>
                      <Button
                        onClick={handleGenerate}
                        disabled={!prompt.trim()}
                        className="bg-primary hover:bg-primary/90"
                      >
                        <Sparkles className="h-4 w-4 mr-2" />
                        Generate Video
                      </Button>
                    </div>
                  )}

                  {generatedVideo && (
                    <div className="flex justify-center">
                      <Button onClick={handleReset} variant="outline" className="border-border text-text-primary">
                        <RotateCcw className="h-4 w-4 mr-1" />
                        Start New Project
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  );
}

