import { useAuth } from './context/AuthContext.jsx';
import AuthPage from './pages/AuthPage.jsx';
import Feed from './pages/Feed.jsx';
import Navbar from './components/Navbar.jsx';

export default function App() {
  const { token } = useAuth();

  if (!token) return <AuthPage />;

  return (
    <>
      <Navbar />
      <Feed />
    </>
  );
}
