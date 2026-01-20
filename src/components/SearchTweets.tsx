import { useState } from 'react';
import type { TweetResponse } from '../types';
import { tweetApi } from '../services/api';
import { useAuth } from '../context/AuthContext';
import TweetCard from './TweetCard';

export default function SearchTweets() {
  const { user } = useAuth();
  const [keyword, setKeyword] = useState('');
  const [tweets, setTweets] = useState<TweetResponse[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [searchType, setSearchType] = useState<'basic' | 'advanced'>('basic');

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!keyword.trim()) return;

    setLoading(true);
    setError('');

    try {
      let data: TweetResponse[];
      if (searchType === 'advanced' && user) {
        data = await tweetApi.advancedSearch(keyword, user.username);
      } else {
        data = await tweetApi.search(keyword);
      }
      setTweets(data);
    } catch (err: any) {
      setError('Failed to search tweets');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white p-6 border-b border-gray-200">
      <form onSubmit={handleSearch} className="mb-4">
        <div className="flex space-x-2 mb-4">
          <input
            type="text"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            placeholder="Search tweets..."
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            type="submit"
            disabled={loading || !keyword.trim()}
            className="bg-blue-500 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50"
          >
            {loading ? 'Searching...' : 'Search'}
          </button>
        </div>
        <div className="flex items-center space-x-4">
          <label className="flex items-center">
            <input
              type="radio"
              value="basic"
              checked={searchType === 'basic'}
              onChange={() => setSearchType('basic')}
              className="mr-2"
            />
            Basic Search
          </label>
          {user && (
            <label className="flex items-center">
              <input
                type="radio"
                value="advanced"
                checked={searchType === 'advanced'}
                onChange={() => setSearchType('advanced')}
                className="mr-2"
              />
              Advanced Search
            </label>
          )}
        </div>
      </form>

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4">
          <p className="text-red-800">{error}</p>
        </div>
      )}

      {tweets.length > 0 && (
        <div className="mt-4">
          <h3 className="text-lg font-semibold mb-4">Search Results ({tweets.length})</h3>
          {tweets.map((tweet) => (
            <TweetCard key={tweet.id} tweet={tweet} />
          ))}
        </div>
      )}
    </div>
  );
}
