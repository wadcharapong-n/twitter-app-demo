import UserListPage from '../components/UserListPage';

export default function UserFollowingPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="max-w-2xl mx-auto">
        <UserListPage kind="following" />
      </div>
    </div>
  );
}

