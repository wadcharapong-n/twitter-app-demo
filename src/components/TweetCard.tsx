import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import type { TweetResponse } from '../types';
import { interactionApi, tweetApi } from '../services/api';
import { useAuth } from '../context/AuthContext';

interface TweetCardProps {
  tweet: TweetResponse;
  onDelete?: () => void;
  onRetweet?: () => void;
}

export default function TweetCard({ tweet, onDelete, onRetweet }: TweetCardProps) {
  const { user } = useAuth();
  const [likeCount, setLikeCount] = useState(0);
  const [isLiked, setIsLiked] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadLikeCount();
  }, [tweet.id]);

  const loadLikeCount = async () => {
    try {
      const count = await interactionApi.getLikeCount(tweet.id);
      setLikeCount(count);
    } catch (err) {
      console.error('Failed to load like count:', err);
    }
  };

  const handleLike = async () => {
    if (!user) return;
    setLoading(true);
    try {
      if (isLiked) {
        await interactionApi.unlike(tweet.id, user.username);
        setIsLiked(false);
        setLikeCount((prev) => Math.max(0, prev - 1));
      } else {
        await interactionApi.like(tweet.id, user.username);
        setIsLiked(true);
        setLikeCount((prev) => prev + 1);
      }
    } catch (err) {
      console.error('Failed to toggle like:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleRetweet = async () => {
    if (!user) return;
    setLoading(true);
    try {
      await tweetApi.retweet(tweet.id, user.username);
      onRetweet?.();
    } catch (err) {
      console.error('Failed to retweet:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!user || user.username !== tweet.username) return;
    if (!confirm('Are you sure you want to delete this tweet?')) return;
    
    setLoading(true);
    try {
      await tweetApi.deleteTweet(tweet.id);
      onDelete?.();
    } catch (err) {
      console.error('Failed to delete tweet:', err);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString() + ' ' + date.toLocaleTimeString();
  };

  return (
    <div className="bg-white p-6 border-b border-gray-200 hover:bg-gray-50">
      {tweet.originalTweetId && (
        <div className="text-sm text-gray-500 mb-2">
          🔁 Retweeted by {tweet.username}
        </div>
      )}
      <div className="flex items-start">
        <div className="flex-1">
          <div className="flex items-center space-x-2 mb-2">
            <Link
              to={`/users/${tweet.originalUsername || tweet.username}`}
              className="font-bold text-gray-900 hover:underline"
            >
              {tweet.originalUsername || tweet.username}
            </Link>
            <span className="text-gray-500 text-sm">{formatDate(tweet.createdAt)}</span>
          </div>
          <p className="text-gray-900 mb-4 whitespace-pre-wrap">{tweet.content}</p>
          <div className="flex items-center space-x-6">
            <button
              onClick={handleLike}
              disabled={loading || !user}
              className={`flex items-center space-x-1 text-sm ${
                isLiked ? 'text-red-500' : 'text-gray-500 hover:text-red-500'
              } disabled:opacity-50`}
            >
              <span>❤️</span>
              <span>{likeCount}</span>
            </button>
            <button
              onClick={handleRetweet}
              disabled={loading || !user}
              className="flex items-center space-x-1 text-sm text-gray-500 hover:text-green-500 disabled:opacity-50"
            >
              <span>🔁</span>
              <span>Retweet</span>
            </button>
            {user && user.username === tweet.username && (
              <button
                onClick={handleDelete}
                disabled={loading}
                className="text-sm text-red-500 hover:text-red-700 disabled:opacity-50"
              >
                Delete
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
