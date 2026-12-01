import { permanentRedirect } from "next/navigation";

export default function ThoughtsRedirect() {
  permanentRedirect("/writings");
}
