import {  useEffect, useState } from "react";
import { useNavigate, createFileRoute } from "@tanstack/react-router";
import { authService } from "../service/authService";
import { AuthToken } from "../service/TokenStore";

type User = {
  name?: string;
  username?: string;
  email: string;
  AccessToken: string;
};

function Profile() {
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const data = await authService.getProfile();
        setUser(data);
      } catch (error) {
        AuthToken.clear();
        navigate({ to: "/login" });
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  const handleLogout = async () => {
    try {
      await authService.logout();
    } finally {
      navigate({ to: "/login" });
    }
  };

  if (loading) return <p>Loading profile...</p>;

  if (!user) return <p>Profile not found.</p>;

  return (
    <div>
      <h1>My Profile</h1>

      <p>Name: {user.name || user.username}</p>
      <p>
        Email: {user.email} || {user.AccessToken}
      </p>

      <button onClick={handleLogout}>Logout</button>
    </div>
  );
}

export default Profile;

export const Route = createFileRoute("/profile")({ component: Profile });
