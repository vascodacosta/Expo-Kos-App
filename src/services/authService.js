import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase/config";

export const login = async (email, password) => {
  const res = await signInWithEmailAndPassword(auth, email, password);
  return res.user;
};
