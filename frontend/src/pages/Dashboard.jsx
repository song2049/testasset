import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { getDashboardData } from "../api/auth";

const Dashboard = () => {
  const { logout } = useContext(AuthContext);
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await getDashboardData();
        setData(res);
      } catch (err) {
        setError(err.response?.data?.message || "데이터를 가져오지 못했습니다.");
        logout(); // 인증 실패 시 로그아웃
      }
    };
    fetchData();
  }, [logout]);

  if (error) return <p>{error}</p>;
  if (!data) return <p>Loading...</p>;

  return (
    <div style={{ maxWidth: "600px", margin: "50px auto" }}>
      <h2>Dashboard</h2>
      <p>Username: {data.username}</p>
      <p>Email: {data.email}</p>
      <p>Role: {data.role}</p>
      <button onClick={logout}>Logout</button>
    </div>
  );
};

export default Dashboard;
