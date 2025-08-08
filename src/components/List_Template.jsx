// import TemplateCard from "../components/CardTemplate";
import { useCart } from "../context/contextcart";

export default function TemplateList() {
  const { templates } = useCart();
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 p-4">
      {templates.map((t) => (
        <TemplateCard key={t.id} template={t} />
      ))}
    </div>
  );
}
