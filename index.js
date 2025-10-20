const API_BASE = "https://fakestoreapi.com";

const args = process.argv.slice(2);
const [method, resource, ...params] = args;

switch (method?.toUpperCase()) {
  case "GET":
    await handleGet(resource);
    break;
  case "POST":
    await handlePost(resource, params);
    break;
  case "DELETE":
    await handleDelete(resource);
    break;
  default:
    console.log("⚠️ Unknown command. Try GET, POST or DELETE.");
}


console.log({ method, resource, params });

async function handleGet(resource) {
  try {
    const res = await fetch(`${API_BASE}/${resource}`);
    const data = await res.json();
    console.log(data);
  } catch (error) {
    console.error("Error fetching data:", error.message);
  }
}

async function handlePost(resource, [title, price, category]) {
  try {
    const res = await fetch(`${API_BASE}/${resource}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, price, category }),
    });
    const data = await res.json();
    console.log("Created:", data);
  } catch (error) {
    console.error("Error creating product:", error.message);
  }
}

async function handleDelete(resource) {
  try {
    const res = await fetch(`${API_BASE}/${resource}`, { method: "DELETE" });
    const data = await res.json();
    console.log("Deleted:", data);
  } catch (error) {
    console.error("Error deleting product:", error.message);
  }
}
