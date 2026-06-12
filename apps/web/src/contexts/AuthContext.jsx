import React, { createContext, useContext, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import pb from '@/lib/pocketbaseClient';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [initialLoading, setInitialLoading] = useState(true);
  const [otpId, setOtpId] = useState(null);
  const navigate = useNavigate();
  
  useEffect(() => {
    if (pb.authStore.isValid) {
      setCurrentUser(pb.authStore.model);
    }
    setInitialLoading(false);
  }, []);
  
  const login = async (email, password) => {
    const authData = await pb.collection('users').authWithPassword(email, password, { $autoCancel: false });
    setCurrentUser(authData.record);
    return authData;
  };
  
  const signup = async (email, password, passwordConfirm, name) => {
    const record = await pb.collection('users').create({
      email,
      password,
      passwordConfirm,
      name,
      role: 'user',
      subscriptionStatus: 'free',
      language: 'en'
    }, { $autoCancel: false });
    
    const authData = await pb.collection('users').authWithPassword(email, password, { $autoCancel: false });
    setCurrentUser(authData.record);
    return authData;
  };
  
  const loginWithGoogle = () => {
    pb.collection('users').authWithOAuth2({ provider: 'google' })
      .then((authData) => {
        setCurrentUser(authData.record);
        navigate('/dashboard');
      })
      .catch((err) => {
        throw err;
      });
  };
  
  const requestOTP = async (email) => {
    try {
      const tempPassword = crypto.randomUUID();
      await pb.collection('users').create({
        email: email,
        password: tempPassword,
        passwordConfirm: tempPassword,
        name: email.split('@')[0],
        role: 'user',
        subscriptionStatus: 'free',
        language: 'en'
      }, { $autoCancel: false });
    } catch (e) {
      // User already exists - continue
    }
    
    const result = await pb.collection('users').requestOTP(email, { $autoCancel: false });
    setOtpId(result.otpId);
    return result;
  };
  
  const authWithOTP = async (otpIdParam, code) => {
    const authData = await pb.collection('users').authWithOTP(otpIdParam, code, { $autoCancel: false });
    setCurrentUser(authData.record);
    return authData;
  };
  
  const requestPasswordReset = async (email) => {
    await pb.collection('users').requestPasswordReset(email, { $autoCancel: false });
  };
  
  const logout = () => {
    pb.authStore.clear();
    setCurrentUser(null);
    navigate('/');
  };
  
  const updateProfile = async (data) => {
    const updated = await pb.collection('users').update(currentUser.id, data, { $autoCancel: false });
    setCurrentUser(updated);
    return updated;
  };
  
  const isAuthenticated = pb.authStore.isValid;
  const isAdmin = currentUser?.role === 'admin';
  
  return (
    <AuthContext.Provider value={{
      currentUser,
      initialLoading,
      isAuthenticated,
      isAdmin,
      login,
      signup,
      loginWithGoogle,
      requestOTP,
      authWithOTP,
      otpId,
      requestPasswordReset,
      logout,
      updateProfile
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};