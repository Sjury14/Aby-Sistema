import React, { useState } from "react";
import UserForm from "../components/forms/UserForm";

export default function Users() {
  const [users, setUsers] = useState([]);
  const [isEditing, setIsEditing] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);

  const handleAddUser = (user) => {
    setUsers([...users, user]);
  };

  const handleEditUser = (user) => {
    setIsEditing(true);
    setCurrentUser(user);
  };

  const handleUpdateUser = (updatedUser) => {
    setUsers(users.map((user) => (user.id === updatedUser.id ? updatedUser : user)));
    setIsEditing(false);
    setCurrentUser(null);
  };

  return (
    <div className="bg-white rounded-2xl p-6 shadow-lg border border-pink-100">
      <h1 className="text-2xl font-bold text-pink-600 mb-2">👥 Gestión de Usuarios</h1>
      <p className="text-purple-700 text-sm font-semibold mb-6">
        Administra los usuarios del sistema (Solo Administradores)
      </p>
      <UserForm 
        onAddUser={handleAddUser} 
        onUpdateUser={handleUpdateUser} 
        isEditing={isEditing} 
        currentUser={currentUser} 
      />
      <div className="mt-6">
        <h2 className="text-lg font-bold text-purple-700 mb-4">Lista de Usuarios</h2>
        <ul>
          {users.map((user) => (
            <li key={user.id} className="flex justify-between items-center mb-2">
              <span className="text-purple-600">{user.name} - {user.email}</span>
              <button 
                onClick={() => handleEditUser(user)} 
                className="text-pink-600 hover:underline"
              >
                Editar
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}