import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

const getInitialAuth = () => {
  try {
    const stored = localStorage.getItem('phongdai_auth');
    return stored ? JSON.parse(stored) : { isLoggedIn: false, user: null };
  } catch {
    return { isLoggedIn: false, user: null };
  }
};

export function AuthProvider({ children }) {
  const [auth, setAuth] = useState(getInitialAuth);

  useEffect(() => {
    localStorage.setItem('phongdai_auth', JSON.stringify(auth));
  }, [auth]);

  const login = (username, password) => {
    const storedAccount = localStorage.getItem('account');
    if (storedAccount) {
      const account = JSON.parse(storedAccount);
      if (username === account.username && password === account.password) {
        setAuth({ isLoggedIn: true, user: account });
        return { success: true };
      }
      return { success: false, message: 'Tên đăng nhập hoặc mật khẩu không đúng.' };
    }
    return { success: false, message: 'Không tìm thấy tài khoản. Vui lòng đăng ký.' };
  };

  const register = (accountData) => {
    localStorage.setItem('account', JSON.stringify(accountData));
    setAuth({ isLoggedIn: true, user: accountData });
    return { success: true };
  };

  const logout = () => {
    setAuth({ isLoggedIn: false, user: null });
  };

  return (
    <AuthContext.Provider value={{ ...auth, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
