import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { suggestionApi } from '../services/api';
import type { UserResponse, TweetResponse } from '../types';
import TweetCard from './TweetCard';

export default function Suggestions() {
  const { user } = useAuth();
  const [suggestedUsers, setSuggestedUsers] = useState<UserResponse[]>([]);
  const [suggestedTweets, setSuggestedTweets] = useState<TweetResponse[]>([]);
  const [suggestedTweetsByFollowing, setSuggestedTweetsByFollowing] = useState<TweetResponse[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      loadSuggestions();
    }
  }, [user]);

  const loadSuggestions = async () => {
    if (!user) return;

    try {
      setLoading(true);
      const [users, tweets, tweetsByFollowing] = await Promise.all([
        suggestionApi.suggestUsersByRecentTweets(user.username),
        suggestionApi.suggestTweetsByRecentTweets(user.username),
        suggestionApi.suggestTweetsByFollowers(user.username),
      ]);
      setSuggestedUsers(users);
      setSuggestedTweets(tweets);
      setSuggestedTweetsByFollowing(tweetsByFollowing);
    } catch (err) {
      console.error('Failed to load suggestions:', err);
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    return null;
  }

  return (
    <div className="space-y-6">
      {suggestedUsers.length > 0 && (
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <h3 className="font-semibold text-lg mb-4">Suggested Users</h3>
          <div className="space-y-3">
            {suggestedUsers.map((suggestedUser) => (
              <Link
                key={suggestedUser.id}
                to={`/users/${suggestedUser.username}`}
                className="flex items-center space-x-3 hover:bg-gray-50 p-2 rounded"
              >
                <div className="flex-1">
                  <p className="font-semibold">{suggestedUser.displayName}</p>
                  <p className="text-sm text-gray-500">@{suggestedUser.username}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      {suggestedTweets.length > 0 && (
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <h3 className="font-semibold text-lg mb-4">Suggested Tweets (Recent)</h3>
          <div className="space-y-2">
            {suggestedTweets.slice(0, 3).map((tweet) => (
              <TweetCard key={tweet.id} tweet={tweet} />
            ))}
          </div>
        </div>
      )}

      {suggestedTweetsByFollowing.length > 0 && (
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <h3 className="font-semibold text-lg mb-4">Tweets from People You Follow</h3>
          <div className="space-y-2">
            {suggestedTweetsByFollowing.slice(0, 3).map((tweet) => (
              <TweetCard key={tweet.id} tweet={tweet} />
            ))}
          </div>
        </div>
      )}

      {loading && (
        <div className="text-center text-gray-500 py-4">Loading suggestions...</div>
      )}
    </div>
  );
}
