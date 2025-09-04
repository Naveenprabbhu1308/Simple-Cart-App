import React, { createContext, useContext, useState } from 'react'

// createContext() - creates a box to hold the data
const AuthContext = createContext()

// AuthProvider = Person who fills the box and lets others use it
export function AuthProvider({ children }) {
    const [user, setUser] = useState(null) // when nobody logged in -> null

    // login(name) puts the user's name inside the box
    const login = (name) => setUser(name)

    // logout clears the user's name from the box
    const logout = () => setUser(null)

    return (
        <AuthContext.Provider value={{ user, login, logout }}>
            {children}
        </AuthContext.Provider>
    )
}

export function useAuth() {
    return useContext(AuthContext)
}