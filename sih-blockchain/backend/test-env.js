import "dotenv/config";

const uri = process.env.MONGODB_URI;

console.log("MONGODB_URI exists:", !!uri);
console.log(
  "MONGODB_URI starts with:",
  uri ? uri.split("://")[0] : "missing"
);
console.log(
  "Database:",
  process.env.MONGODB_DB_NAME || "missing"
);
