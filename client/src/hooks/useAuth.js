import { useSelector } from 'react-redux';

const useAuth = () => {
  const { user, token, loading, error } = useSelector((state) => state.auth);
  return {
    user,
    token,
    loading,
    error,
    isAuthenticated: Boolean(user && token),
    isAdmin: user?.role === 'admin',
  };
};

export default useAuth;
