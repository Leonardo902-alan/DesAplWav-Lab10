import { redirect } from "next/navigation";

/** Redirige la raíz al listado de personajes */
export default function HomePage() {
  redirect("/characters");
}
