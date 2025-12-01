import axios from "axios";
import {
  GET_USER_FAILURE,
  GET_USER_REQUEST,
  GET_USER_SUCCESS,
  LOGIN_FAILURE,
  LOGIN_REQUEST,
  LOGIN_SUCCESS,
  LOGOUT,
} from "./Actions";
import { BASE_API_URL } from "../src/utilities/api";

export function Login(userData, callback) {
  return async function (dispatch) {
    dispatch({ type: LOGIN_REQUEST });
    try {
      const { data } = await axios.post(`${BASE_API_URL}/auth/login`, userData);
      dispatch({ type: LOGIN_SUCCESS, payload: data });

      localStorage.setItem("jwt", data.token);
      localStorage.setItem("role", data.role);
      localStorage.setItem("isLogin", "true");

      console.log("Login successful:", data);

      if (callback) callback();
    } catch (error) {
      // ✅ Extract error message properly
      const errorMessage =
        error.response?.data?.message ||
        error.response?.data ||
        error.message ||
        "Login failed. Please try again.";

      dispatch({ type: LOGIN_FAILURE, error: errorMessage }); // ✅ Pass string, not object
      console.error("Login failed:", errorMessage);
    }
  };
}

export function getUser() {
  return async function (dispatch) {
    dispatch({ type: GET_USER_REQUEST });
    try {
      const { data } = await axios.get(`${BASE_API_URL}/auth/me`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("jwt")}`,
        },
      });
      dispatch({ type: GET_USER_SUCCESS, payload: data });
      console.log("User data:", data);
    } catch (error) {
      // ✅ Extract error message properly
      const errorMessage =
        error.response?.data?.message ||
        error.response?.data ||
        error.message ||
        "Failed to fetch user data.";

      dispatch({ type: GET_USER_FAILURE, error: errorMessage }); // ✅ Pass string, not object
      console.error("Get user failed:", errorMessage);
    }
  };
}

export function Logout() {
  return async function (dispatch) {
    dispatch({ type: LOGOUT });
    localStorage.clear();
  };
}
