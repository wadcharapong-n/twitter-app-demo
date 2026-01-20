import { useState, useEffect } from 'react';
import type { TweetResponse } from '../types';
import { tweetApi } from '../services/api';
import TweetCard from './TweetCard';

export default function TweetFeed() {
  const [tweets, setTweets] = useState<TweetResponse[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadTweets();
  }, []);

  const loadTweets = async () => {
    try {
      setLoading(true);
      const data = await tweetApi.getAllTweets();
      // Sort by createdAt descending
      data.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
      setTweets(data);
      setError('');
    } catch (err: any) {
      setError('Failed to load tweets');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleTweetCreated = (newTweet: TweetResponse) => {
    setTweets([newTweet, ...tweets]);
  };

  const handleTweetDeleted = () => {
    loadTweets();
  };

  const handleRetweet = () => {
    loadTweets();
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="text-gray-500">Loading tweets...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-4 m-4">
        <p className="text-red-800">{error}</p>
        <button
          onClick={loadTweets}
          className="mt-2 text-sm text-red-600 hover:text-red-800 underline"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div>
      {tweets.length === 0 ? (
        <div className="text-center py-12 text-gray-500">
          No tweets yet. Be the first to tweet!
        </div>
      ) : (
        tweets.map((tweet) => (
          <TweetCard
            key={tweet.id}
            tweet={tweet}
            onDelete={handleTweetDeleted}
            onRetweet={handleRetweet}
          />
        ))
      )}
    </div>
  );
}
