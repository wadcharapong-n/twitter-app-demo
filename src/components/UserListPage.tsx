import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { socialApi } from '../services/api';

type ListKind = 'followers' | 'following';

interface UserListPageProps {
  kind: ListKind;
}

export default function UserListPage({ kind }: UserListPageProps) {
  const { username } = useParams<{ username: string }>();
  const [items, setItems] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const title = useMemo(() => {
    if (!username) return kind === 'followers' ? 'Followers' : 'Following';
    return kind === 'followers' ? `@${username}'s Followers` : `@${username} is Following`;
  }, [kind, username]);

  useEffect(() => {
    const load = async () => {
      if (!username) return;
      try {
        setLoading(true);
        setError('');
        const data =
          kind === 'followers'
            ? await socialApi.getFollowers(username)
            : await socialApi.getFollowing(username);
        setItems(data);
      } catch (e) {
        setError('Failed to load list');
      } finally {
        setLoading(false);
      }
    };
    void load();
  }, [kind, username]);

  if (loading) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="text-gray-500">Loading...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-4">
        <p className="text-red-800">{error}</p>
      </div>
    );
  }

  return (
    <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
      <div className="p-6 border-b border-gray-200">
        <h1 className="text-2xl font-bold text-gray-900">{title}</h1>
      </div>

      {items.length === 0 ? (
        <div className="p-6 text-gray-500">No users to show.</div>
      ) : (
        <ul className="divide-y divide-gray-200">
          {items.map((u) => (
            <li key={u} className="p-4 hover:bg-gray-50">
              <Link to={`/users/${u}`} className="font-medium text-blue-600 hover:underline">
                @{u}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

