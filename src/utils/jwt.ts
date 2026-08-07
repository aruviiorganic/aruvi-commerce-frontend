import { jwtDecode } from "jwt-decode";

export interface JwtUser {

    userId: number;

    name: string;

    email: string;

    role: string;

    exp: number;

    iat: number;

}

export const getCurrentUser = () => {

    const token = localStorage.getItem("token");

    if (!token) return null;

    return jwtDecode<JwtUser>(token);

};