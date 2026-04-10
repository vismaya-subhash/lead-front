export const authHeader = () => {
  const token = localStorage.getItem("token");
  console.log("AUTH HEADER TOKEN =>", token);
  return token ? { Authorization: `Bearer ${token}` } : {};
};