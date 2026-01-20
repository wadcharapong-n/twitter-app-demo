import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { userApi, socialApi } from '../services/api';
import type { UserResponse } from '../types';

export default function UserProfile() {
  const { username } = useParams<{ username: string }>();
  const { user: currentUser } = useAuth();
  const navigate = useNavigate();
  const [user, setUser] = useState<UserResponse | null>(null);
  const [following, setFollowing] = useState<string[]>([]);
  const [followers, setFollowers] = useState<string[]>([]);
  const [blocks, setBlocks] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isFollowing, setIsFollowing] = useState(false);
  const [isBlocked, setIsBlocked] = useState(false);
  const [actionLoading, setActionLoading] = useState(false);

  useEffect(() => {
    if (username) {
      loadUserData();
    }
  }, [username]);

  useEffect(() => {
    if (user && currentUser) {
      setIsFollowing(following.includes(user.username));
      setIsBlocked(blocks.includes(user.username));
    }
  }, [user, currentUser, following, blocks]);

  const loadUserData = async () => {
    if (!username) return;

    try {
      setLoading(true);
      const [userData, followingData, followersData, blocksData] = await Promise.all([
        userApi.getUserByUsername(username),
        socialApi.getFollowing(username),
        socialApi.getFollowers(username),
        socialApi.getBlocks(username),
      ]);
      setUser(userData);
      setFollowing(followingData);
      setFollowers(followersData);
      setBlocks(blocksData);
      setError('');
    } catch (err: any) {
      setError('Failed to load user profile');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleFollow = async () => {
    if (!currentUser || !user) return;
    setActionLoading(true);
    try {
      if (isFollowing) {
        await socialApi.unfollow(currentUser.username, user.username);
        setIsFollowing(false);
        setFollowers((prev) => prev.filter((u) => u !== currentUser.username));
      } else {
        await socialApi.follow(currentUser.username, user.username);
        setIsFollowing(true);
        setFollowers((prev) => [...prev, currentUser.username]);
      }
      await loadUserData();
    } catch (err) {
      console.error('Failed to toggle follow:', err);
    } finally {
      setActionLoading(false);
    }
  };

  const handleBlock = async () => {
    if (!currentUser || !user) return;
    setActionLoading(true);
    try {
      if (isBlocked) {
        await socialApi.unblock(currentUser.username, user.username);
        setIsBlocked(false);
      } else {
        await socialApi.block(currentUser.username, user.username);
        setIsBlocked(true);
      }
      await loadUserData();
    } catch (err) {
      console.error('Failed to toggle block:', err);
    } finally {
      setActionLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="text-gray-500">Loading profile...</div>
      </div>
    );
  }

  if (error || !user) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-4 m-4">
        <p className="text-red-800">{error || 'User not found'}</p>
      </div>
    );
  }

  const isOwnProfile = currentUser?.username === user.username;

  return (
    <div className="bg-white border-b border-gray-200">
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{user.displayName}</h1>
            <p className="text-gray-500">@{user.username}</p>
            {user.bio && <p className="mt-2 text-gray-700">{user.bio}</p>}
          </div>
          {currentUser && !isOwnProfile && (
            <div className="flex space-x-2">
              <button
                onClick={handleFollow}
                disabled={actionLoading}
                className={`px-4 py-2 rounded-lg font-semibold ${
                  isFollowing
                    ? 'bg-gray-200 text-gray-800 hover:bg-gray-300'
                    : 'bg-blue-500 text-white hover:bg-blue-600'
                } disabled:opacity-50`}
              >
                {isFollowing ? 'Unfollow' : 'Follow'}
              </button>
              <button
                onClick={handleBlock}
                disabled={actionLoading}
                className={`px-4 py-2 rounded-lg font-semibold ${
                  isBlocked
                    ? 'bg-red-200 text-red-800 hover:bg-red-300'
                    : 'bg-red-500 text-white hover:bg-red-600'
                } disabled:opacity-50`}
              >
                {isBlocked ? 'Unblock' : 'Block'}
              </button>
            </div>
          )}
        </div>

        <div className="flex space-x-6 text-sm">
          <div>
            <span className="font-semibold">{following.length}</span>{' '}
            <Link
              to={`/users/${user.username}/following`}
              className="text-gray-500 hover:underline"
            >
              Following
            </Link>
          </div>
          <div>
            <span className="font-semibold">{followers.length}</span>{' '}
            <Link
              to={`/users/${user.username}/followers`}
              className="text-gray-500 hover:underline"
            >
              Followers
            </Link>
          </div>
          {isOwnProfile && (
            <div>
              <span className="font-semibold">{blocks.length}</span>{' '}
              <Link
                to={`/users/${user.username}/blocks`}
                className="text-gray-500 hover:underline"
              >
                Blocked
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
