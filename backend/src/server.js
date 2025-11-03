import app from "./app.js";
import "./config/db.js";

const port = process.env.PORT || 5002;

app.listen(port, () => {
  console.log(`✅ Aby-PH API escuchando en http://localhost:${port}`);
});
