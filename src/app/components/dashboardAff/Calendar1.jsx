import { Calendar } from "@nextui-org/react";
import "@/app/(pages)/(student)/myCart/myCart.css";

export default function Calendar1() {
  return (
      <Calendar className="bg-white"   aria-label="Date (Visible Month)" visibleMonths={2} />
  );
}
