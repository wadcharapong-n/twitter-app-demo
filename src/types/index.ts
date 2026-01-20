// User types
export interface UserRequest {
  username: string;
  displayName: string;
  bio?: string;
  password?: string;
}

export interface UserResponse {
  id: number;
  username: string;
  displayName: string;
  bio?: string;
}

// Tweet types
export interface TweetRequest {
  content: string;
  username: string;
}

export interface TweetResponse {
  id: number;
  content: string;
  username: string;
  createdAt: string;
  originalTweetId?: number;
  originalUsername?: string;
}

// Social types
export interface FollowResponse {
  id: number;
  followerUsername: string;
  followingUsername: string;
  createdAt: string;
}

export interface BlockResponse {
  id: number;
  blockerUsername: string;
  blockedUsername: string;
  createdAt: string;
}

// Interaction types
export interface LikeResponse {
  id: number;
  tweetId: number;
  username: string;
  createdAt: string;
}
