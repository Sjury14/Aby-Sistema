import { useState } from 'react';

export default function useUser() {
  const [user, setUser] = useState({
    email: 'admin@phtracker.com',
    role: 'admin',
    name: 'Administrador',
  });

  const updateUser = (newUser) => {
    setUser((prevUser) => ({ ...prevUser, ...newUser }));
  };

  return { user, updateUser };
}