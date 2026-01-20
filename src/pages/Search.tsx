import SearchTweets from '../components/SearchTweets';

export default function Search() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-2xl font-bold mb-6">Search Tweets</h1>
        <SearchTweets />
      </div>
    </div>
  );
}
