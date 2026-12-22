// UPPGIFT: visa <Card rubrik="Sidan finns inte"> med texten "Den här adressen leder ingenstans."
// och en <Link to="/">Gå till startsidan</Link> (import { Link } from "react-router").
import { Link } from "react-router";
import Card from "../components/Card";

export default function HittasInte() {
  return (
    <Card rubrik="Sidan finns inte">
      <Link to="/">Gå till startsidan</Link>
      Den här adressen leder ingenstans.
    </Card>
  );
}
