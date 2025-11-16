import { Link } from "react-router-dom";

const navItems = [
  { label: "Dashboard", icon: "📊", id: "dashboard", path: "/" },
  { label: "Pacientes", icon: "👤", id: "pacientes", path: "/pacientes" },
  { label: "Historial", icon: "📋", id: "historial", path: "/historial" },
  { label: "Productos", icon: "🛒", id: "productos", path: "/productos" },
  {
    label: "Recomendaciones",
    icon: "💡",
    id: "recomendaciones",
    path: "/recomendaciones",
  },
  { label: "Mediciones", icon: "📊", id: "mediciones", path: "/mediciones" },
];

// Si usas React Router, usa <Link>:
{
  navItems.map((item) => (
    <Link key={item.id} to={item.path} className="your-styles">
      {item.icon} {item.label}
    </Link>
  ));
}
