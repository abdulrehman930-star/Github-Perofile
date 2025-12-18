export default function ProfileCard({ user }) {
  return (
    <div className="profile-card">
      <img src={user.avatar_url} alt={user.name} />
      <h2>{user.name}</h2>
      <span>@{user.login}</span>
      <p>{user.bio}</p>

      <div className="stats">
        <div><b>{user.followers}</b><span>Followers</span></div>
        <div><b>{user.following}</b><span>Following</span></div>
        <div><b>{user.public_repos}</b><span>Repos</span></div>
      </div>
    </div>
  );
}
