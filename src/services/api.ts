import axios from 'axios';
import type {
  UserRequest,
  UserResponse,
  TweetRequest,
  TweetResponse,
  FollowResponse,
  BlockResponse,
  LikeResponse,
} from '../types';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// User API
export const userApi = {
  getAllUsers: async (): Promise<UserResponse[]> => {
    const response = await api.get<UserResponse[]>('/api/users');
    return response.data;
  },

  getUserByUsername: async (username: string): Promise<UserResponse> => {
    const response = await api.get<UserResponse>(`/api/users/${username}`);
    return response.data;
  },

  createUser: async (user: UserRequest): Promise<UserResponse> => {
    const response = await api.post<UserResponse>('/api/users', user);
    return response.data;
  },

  updateUser: async (username: string, user: UserRequest): Promise<UserResponse> => {
    const response = await api.put<UserResponse>(`/api/users/${username}`, user);
    return response.data;
  },

  deleteUser: async (username: string): Promise<void> => {
    await api.delete(`/api/users/${username}`);
  },

  register: async (user: UserRequest): Promise<UserResponse> => {
    const response = await api.post<UserResponse>('/api/users/register', user);
    return response.data;
  },

  login: async (username: string, password: string): Promise<UserResponse> => {
    const response = await api.post<UserResponse>('/api/users/login', null, {
      params: { username, password },
    });
    return response.data;
  },

  resetPassword: async (username: string, newPassword: string): Promise<void> => {
    await api.post(`/api/users/${username}/reset-password`, null, {
      params: { newPassword },
    });
  },

  changePassword: async (
    username: string,
    oldPassword: string,
    newPassword: string
  ): Promise<void> => {
    await api.post(`/api/users/${username}/change-password`, null, {
      params: { oldPassword, newPassword },
    });
  },
};

// Tweet API
export const tweetApi = {
  getAllTweets: async (): Promise<TweetResponse[]> => {
    const response = await api.get<TweetResponse[]>('/api/tweets');
    return response.data;
  },

  createTweet: async (tweet: TweetRequest): Promise<TweetResponse> => {
    const response = await api.post<TweetResponse>('/api/tweets', tweet);
    return response.data;
  },

  deleteTweet: async (id: number): Promise<void> => {
    await api.delete(`/api/tweets/${id}`);
  },

  retweet: async (id: number, username: string): Promise<TweetResponse> => {
    const response = await api.post<TweetResponse>(`/api/tweets/${id}/retweet`, null, {
      params: { username },
    });
    return response.data;
  },

  search: async (keyword: string): Promise<TweetResponse[]> => {
    const response = await api.get<TweetResponse[]>('/api/tweets/search', {
      params: { keyword },
    });
    return response.data;
  },

  advancedSearch: async (keyword: string, username: string): Promise<TweetResponse[]> => {
    const response = await api.get<TweetResponse[]>('/api/tweets/search/advanced', {
      params: { keyword, username },
    });
    return response.data;
  },
};

// Social API
export const socialApi = {
  follow: async (followerUsername: string, followingUsername: string): Promise<FollowResponse> => {
    const response = await api.post<FollowResponse>(
      `/api/social/follow/${followingUsername}`,
      null,
      {
        params: { followerUsername },
      }
    );
    return response.data;
  },

  unfollow: async (followerUsername: string, followingUsername: string): Promise<void> => {
    await api.delete(`/api/social/unfollow/${followingUsername}`, {
      params: { followerUsername },
    });
  },

  block: async (blockerUsername: string, blockedUsername: string): Promise<BlockResponse> => {
    const response = await api.post<BlockResponse>(
      `/api/social/block/${blockedUsername}`,
      null,
      {
        params: { blockerUsername },
      }
    );
    return response.data;
  },

  unblock: async (blockerUsername: string, blockedUsername: string): Promise<void> => {
    await api.delete(`/api/social/unblock/${blockedUsername}`, {
      params: { blockerUsername },
    });
  },

  getFollowing: async (username: string): Promise<string[]> => {
    const response = await api.get<string[]>(`/api/social/${username}/following`);
    return response.data;
  },

  getFollowers: async (username: string): Promise<string[]> => {
    const response = await api.get<string[]>(`/api/social/${username}/followers`);
    return response.data;
  },

  getBlocks: async (username: string): Promise<string[]> => {
    const response = await api.get<string[]>(`/api/social/${username}/blocks`);
    return response.data;
  },
};

// Interaction API
export const interactionApi = {
  like: async (tweetId: number, username: string): Promise<LikeResponse> => {
    const response = await api.post<LikeResponse>(`/api/interactions/like/${tweetId}`, null, {
      params: { username },
    });
    return response.data;
  },

  unlike: async (tweetId: number, username: string): Promise<void> => {
    await api.delete(`/api/interactions/unlike/${tweetId}`, {
      params: { username },
    });
  },

  getLikeCount: async (tweetId: number): Promise<number> => {
    const response = await api.get<number>(`/api/interactions/like-count/${tweetId}`);
    return response.data;
  },
};

// Suggestion API
export const suggestionApi = {
  suggestUsersByRecentTweets: async (username: string): Promise<UserResponse[]> => {
    const response = await api.get<UserResponse[]>(
      `/api/suggestions/users/recent/${username}`
    );
    return response.data;
  },

  suggestTweetsByRecentTweets: async (username: string): Promise<TweetResponse[]> => {
    const response = await api.get<TweetResponse[]>(
      `/api/suggestions/tweets/recent/${username}`
    );
    return response.data;
  },

  suggestTweetsByFollowers: async (username: string): Promise<TweetResponse[]> => {
    const response = await api.get<TweetResponse[]>(
      `/api/suggestions/tweets/following/${username}`
    );
    return response.data;
  },
};
