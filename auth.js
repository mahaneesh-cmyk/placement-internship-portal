/* Shared login helpers.
   Demo only: accounts live in this browser's localStorage, so passwords are NOT secure.
   A real portal would check logins on a server. */
const USERS_KEY = "launchpad_users", SESSION_KEY = "launchpad_session";
const getUsers = () => JSON.parse(localStorage.getItem(USERS_KEY) || "{}");
const saveUsers = (users) => localStorage.setItem(USERS_KEY, JSON.stringify(users));
const currentEmail = () => localStorage.getItem(SESSION_KEY);
const currentUser = () => getUsers()[currentEmail()] || null;

// Call at the top of any page that needs a logged-in student. Sends visitors to the login page.
function requireLogin() {
  const user = currentUser();
  if (!user) location.replace("login.html");
  return user || { name: "", phone: "", branch: "", cgpa: "" };
}

function logout() {
  localStorage.removeItem(SESSION_KEY);
  location.replace("login.html");
}
