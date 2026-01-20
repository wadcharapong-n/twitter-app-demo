import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { tweetApi } from '../services/api';
import type { TweetResponse } from '../types';

interface CreateTweetProps {
  onTweetCreated?: (tweet: TweetResponse) => void;
}

export default function CreateTweet({ onTweetCreated }: CreateTweetProps) {
  const { user } = useAuth();
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    if (content.trim().length === 0) {
      setError('Tweet content cannot be empty');
      return;
    }

    if (content.length > 280) {
      setError('Tweet cannot exceed 280 characters');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const tweet = await tweetApi.createTweet({
        content: content.trim(),
        username: user.username,
      });
      setContent('');
      onTweetCreated?.(tweet);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to create tweet');
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    return null;
  }

  return (
    <div className="bg-white p-6 border-b border-gray-200">
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <textarea
            value={content}
            onChange={(e) => {
              setContent(e.target.value);
              setError('');
            }}
            placeholder="What's happening?"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
            rows={4}
            maxLength={280}
          />
          <div className="flex justify-between items-center mt-2">
            <span className={`text-sm ${content.length > 280 ? 'text-red-500' : 'text-gray-500'}`}>
              {content.length}/280
            </span>
            {error && <span className="text-sm text-red-500">{error}</span>}
          </div>
        </div>
        <button
          type="submit"
          disabled={loading || content.trim().length === 0 || content.length > 280}
          className="w-full bg-blue-500 text-white py-2 px-4 rounded-lg font-semibold hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? 'Posting...' : 'Tweet'}
        </button>
      </form>
    </div>
  );
}
