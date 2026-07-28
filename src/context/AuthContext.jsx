import { createContext, useEffect, useState } from "react";
import { loginApi } from "../api/authApi";

export const AuthContext = createContext();

const AuthProvider = ({ children }) => {

  const [user, setUser] = useState(null);

  const [loading, setLoading] = useState(true);

  useEffect(() => {

    const token = localStorage.getItem("token");

    const storedUser = localStorage.getItem("user");

    if (token && storedUser) {

      setUser(JSON.parse(storedUser));

    }

    setLoading(false);

  }, []);

  const login = async (email, password) => {

    const response = await loginApi({

      email,

      password

    });

    localStorage.setItem(

      "token",

      response.token

    );

    const loggedInUser = {

      id:response.id,

      name: response.name,

      email: response.email,

      role: response.role

    };

    localStorage.setItem(

      "user",

      JSON.stringify(loggedInUser)

    );

    setUser(loggedInUser);

    return loggedInUser;

  };

  const logout = () => {

    localStorage.removeItem("token");

    localStorage.removeItem("user");

    setUser(null);

  };

  return (

    <AuthContext.Provider

      value={{

        user,

        login,

        logout,

        loading

      }}

    >

      {children}

    </AuthContext.Provider>

  );

};

export default AuthProvider;