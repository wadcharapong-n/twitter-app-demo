import CreateTweet from '../components/CreateTweet';
import TweetFeed from '../components/TweetFeed';
import Suggestions from '../components/Suggestions';
import { useAuth } from '../context/AuthContext';

export default function Home() {
  const { isAuthenticated } = useAuth();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          {isAuthenticated && <CreateTweet />}
          <TweetFeed />
        </div>
        <div className="lg:col-span-1">
          {isAuthenticated && <Suggestions />}
        </div>
      </div>
    </div>
  );
}
