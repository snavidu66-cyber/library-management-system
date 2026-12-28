const TOKEN_KEY = "libraryAuthToken";

export function login(username: string, password: string): boolean {
    if (!username.trim() || !password.trim()) {
        return false;
    }

    const token = "library-demo-token";

    localStorage.setItem(TOKEN_KEY, token);

    return true;
}

export function logout(): void {
    localStorage.removeItem(TOKEN_KEY);
}

export function isAuthenticated(): boolean {
    return localStorage.getItem(TOKEN_KEY) !== null;
}