const URL = "https://jsonplaceholder.typicode.com/users";

export async function getUsers() {
  const res = await fetch(URL);
  if (!res.ok) throw new Error("Erreur API");
  return res.json();
}
