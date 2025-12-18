import { useDispatch, useSelector } from "react-redux";
import { fetchGithubUser } from "./githubSlice";
import SearchBar from "./SearchBar";
import ProfileCard from "./ProfileCard";
import Skeleton from "./Skeleton";

export default function App() {
  const dispatch = useDispatch();
  const { users, loading, error } = useSelector((state) => state.github);

  const handleSearch = (username) => {
    dispatch(fetchGithubUser(username));
  };

  return (
    <div className="app">
      <SearchBar onSearch={handleSearch} />

      {loading && <Skeleton />}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {users.map((user) => (
        <ProfileCard key={user.id} user={user} />
      ))}
    </div>
  );
}
