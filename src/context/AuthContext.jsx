import { useState, useEffect } from 'react';
import { api, extractApiError, isBackendOfflineError } from '../api/client';
import { AuthContext } from './authContextDef';
import { TEST_ACCOUNTS } from './testAccounts';
import { ROLES, normalizeRole } from '../constants/roles';

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(() => localStorage.getItem('perkmitra_token'));
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('perkmitra_active_user');
    if (!saved) return null;
    const parsed = JSON.parse(saved);
    return parsed ? { ...parsed, role: normalizeRole(parsed.role) } : null;
  });

  const role = normalizeRole(user?.role) ?? null;
  const isAuthenticated = Boolean(user && token);

  useEffect(() => {
    if (user) {
      localStorage.setItem('perkmitra_active_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('perkmitra_active_user');
    }
  }, [user]);

  const login = async (email, password) => {
    const cleanEmail = email.trim().toLowerCase();
    const matchedTest = TEST_ACCOUNTS.find((acc) => acc.email.toLowerCase() === cleanEmail);

    try {
      const res = await api.auth.login({ email: cleanEmail, password });
      const normalizedUser = res.user
        ? { ...res.user, role: normalizeRole(res.user.role) }
        : res.user;
      setToken(res.accessToken);
      localStorage.setItem('perkmitra_token', res.accessToken);
      setUser(normalizedUser);
      return normalizedUser;
    } catch (err) {
      if (isBackendOfflineError(err) && matchedTest && matchedTest.password === password) {
        const u = { ...matchedTest.user };
        setUser(u);
        setToken('demo-jwt-token');
        localStorage.setItem('perkmitra_token', 'demo-jwt-token');
        return u;
      }
      if (!isBackendOfflineError(err)) {
        throw new Error(extractApiError(err, 'Invalid email or password.'), { cause: err });
      }
      throw new Error('Invalid email or password.', { cause: err });
    }
  };

  const requestCustomerOtp = async (mobileNumber) => {
    const digits = mobileNumber.replace(/\D/g, '');
    if (digits.length < 10) {
      throw new Error('Please enter a valid 10-digit mobile number.');
    }
    try {
      return await api.auth.requestOtp({ mobileNumber: digits });
    } catch (err) {
      if (isBackendOfflineError(err)) {
        return { sent: true, demoOtp: '123456' };
      }
      throw new Error(extractApiError(err, 'Could not send OTP.'), { cause: err });
    }
  };

  const verifyCustomerOtp = async (mobileNumber, otp) => {
    const digits = mobileNumber.replace(/\D/g, '');
    try {
      const res = await api.auth.verifyOtp({ mobileNumber: digits, otp: otp.trim() });
      const normalizedUser = res.user
        ? { ...res.user, role: normalizeRole(res.user.role) || ROLES.CUSTOMER }
        : {
            id: 'u-otp-' + digits,
            fullName: 'VIP Guest',
            mobileNumber: digits,
            role: ROLES.CUSTOMER,
          };
      setToken(res.accessToken);
      localStorage.setItem('perkmitra_token', res.accessToken);
      setUser(normalizedUser);
      return normalizedUser;
    } catch (err) {
      if (isBackendOfflineError(err)) {
        if (otp.trim() !== '123456') {
          throw new Error('Invalid OTP. For local testing, use 123456.', { cause: err });
        }
        const customerUser = {
          id: 'u-3',
          fullName: digits === '9876543210' ? 'Rahul Sharma' : 'VIP Guest',
          mobileNumber: digits,
          platformRole: 'USER',
          role: ROLES.CUSTOMER,
        };
        setUser(customerUser);
        setToken('demo-jwt-token');
        localStorage.setItem('perkmitra_token', 'demo-jwt-token');
        return customerUser;
      }
      throw new Error(extractApiError(err, 'Invalid or expired OTP.'), { cause: err });
    }
  };

  const registerLocalFallback = (fullName, email) => {
    const newOwner = {
      id: 'u-' + Date.now(),
      fullName: fullName || 'Cafe Owner',
      email: email.trim().toLowerCase(),
      platformRole: 'USER',
      businessId: 'b-001',
      role: ROLES.OWNER,
    };
    setUser(newOwner);
    setToken('demo-jwt-token');
    localStorage.setItem('perkmitra_token', 'demo-jwt-token');
    return newOwner;
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('perkmitra_token');
    localStorage.removeItem('perkmitra_active_user');
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        role,
        isAuthenticated,
        login,
        requestCustomerOtp,
        verifyCustomerOtp,
        registerLocalFallback,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
