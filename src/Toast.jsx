import { CheckCircle } from "lucide-react";
import { useStore } from "./StoreContext";

export default function Toast() {
  const { toast } = useStore();

  if (!toast) return null;

  return (
    <div className="toast" role="status">
      <CheckCircle className="toast-icon" size={20} />
      <span>{toast}</span>
    </div>
  );
}