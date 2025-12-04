import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import passwordRoutes from "./routes/passwordRoutes.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(express.static(path.join(__dirname, "..", "public")));

app.get("/login", (req, res) => {
  res.sendFile(path.join(__dirname, "..", "public", "views", "index.html"));
});

app.get("/", (req, res) => {
  res.redirect("/login");
});

app.use("/api/password", passwordRoutes);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
