// NFT Media Canvas - Type Definitions

export type SubscriptionTier = 'starter' | 'pro' | 'agency';

export type ProjectStatus = 'draft' | 'generating' | 'completed' | 'failed';

export type NFTStatus = 'draft' | 'minting' | 'minted' | 'failed';

export type CollaborationStatus = 'pending' | 'accepted' | 'declined' | 'completed';

export type MediaType = 'image' | 'video' | 'audio';

export interface User {
  userId: string;
  walletAddress: string;
  username?: string;
  email?: string;
  subscriptionTier: SubscriptionTier;
  createdAt: Date;
  updatedAt: Date;
  avatar?: string;
  bio?: string;
  socialLinks?: {
    twitter?: string;
    farcaster?: string;
    website?: string;
  };
}

export interface Project {
  projectId: string;
  userId: string;
  projectName: string;
  prompt: string;
  templateId?: string;
  assets: MediaAsset[];
  status: ProjectStatus;
  videoUrl?: string;
  thumbnailUrl?: string;
  duration?: number;
  createdAt: Date;
  updatedAt: Date;
  tags?: string[];
  description?: string;
}

export interface NFT {
  nftId: string;
  projectId: string;
  creatorUserId: string;
  collectionName: string;
  tokenUri: string;
  contractAddress: string;
  tokenId: string;
  price: number;
  supply: number;
  mintedSupply: number;
  status: NFTStatus;
  metadata: NFTMetadata;
  createdAt: Date;
  royalties?: {
    creator: number; // percentage (e.g., 70)
    platform: number; // percentage (e.g., 30)
  };
}

export interface NFTMetadata {
  name: string;
  description: string;
  image: string;
  animation_url?: string;
  attributes: NFTAttribute[];
  external_url?: string;
}

export interface NFTAttribute {
  trait_type: string;
  value: string | number;
  display_type?: string;
}

export interface MediaAsset {
  assetId: string;
  type: MediaType;
  url: string;
  thumbnailUrl?: string;
  tags: string[];
  license: 'royalty-free' | 'creative-commons' | 'public-domain';
  metadata: {
    width?: number;
    height?: number;
    duration?: number;
    format: string;
    size: number;
  };
  uploadedBy: string;
  createdAt: Date;
}

export interface Collaboration {
  collaborationId: string;
  offeringUserId: string;
  seekingUserId: string;
  description: string;
  status: CollaborationStatus;
  collaborationType: 'shoutout' | 'joint-content' | 'cross-promotion' | 'guest-appearance';
  terms?: {
    compensation?: string;
    deliverables?: string[];
    timeline?: string;
  };
  createdAt: Date;
  updatedAt: Date;
  messages?: CollaborationMessage[];
}

export interface CollaborationMessage {
  messageId: string;
  senderId: string;
  content: string;
  timestamp: Date;
  attachments?: MediaAsset[];
}

// API Request/Response Types
export interface VideoGenerationRequest {
  prompt: string;
  templateId?: string;
  assets?: string[]; // asset IDs
  duration?: number;
  style?: string;
}

export interface VideoGenerationResponse {
  projectId: string;
  status: ProjectStatus;
  estimatedDuration: number;
}

export interface NFTMintRequest {
  projectId: string;
  collectionName: string;
  name: string;
  description: string;
  price: number;
  supply: number;
  attributes: NFTAttribute[];
}

export interface NFTMintResponse {
  nftId: string;
  contractAddress: string;
  transactionHash: string;
  status: NFTStatus;
}

// UI Component Props Types
export interface VideoPlayerProps {
  src: string;
  poster?: string;
  controls?: boolean;
  autoplay?: boolean;
  loop?: boolean;
  muted?: boolean;
  onTimeUpdate?: (currentTime: number) => void;
  onEnded?: () => void;
}

export interface NFTCardProps {
  nft: NFT;
  variant?: 'preview' | 'full';
  onPurchase?: (nftId: string) => void;
  onView?: (nftId: string) => void;
}

export interface PromptInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  suggestions?: string[];
  onSuggestionSelect?: (suggestion: string) => void;
}

// Hook Types
export interface UseWalletReturn {
  address: string | null;
  isConnected: boolean;
  connect: () => Promise<void>;
  disconnect: () => void;
  switchNetwork: (chainId: number) => Promise<void>;
  signMessage: (message: string) => Promise<string>;
}

export interface UseVideoGenerationReturn {
  generateVideo: (request: VideoGenerationRequest) => Promise<VideoGenerationResponse>;
  isGenerating: boolean;
  progress: number;
  error: string | null;
}

// Form Types
export interface ProjectFormData {
  projectName: string;
  prompt: string;
  templateId?: string;
  assets: string[];
}

export interface NFTFormData {
  collectionName: string;
  name: string;
  description: string;
  price: number;
  supply: number;
  attributes: NFTAttribute[];
}

// Error Types
export interface APIError {
  code: string;
  message: string;
  details?: any;
}

// Analytics Types
export interface CreatorStats {
  totalProjects: number;
  totalNFTs: number;
  totalEarnings: number;
  views: number;
  engagement: number;
  collaborators: number;
}

export interface PlatformStats {
  totalUsers: number;
  totalProjects: number;
  totalNFTs: number;
  totalVolume: number;
}

