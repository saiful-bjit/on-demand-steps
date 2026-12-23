import { Icon } from "tavix";

export default function CheckBox({ checked = false, onChange, size = 32, className = "" }) {
  return (
    <Icon
      name={checked ? "checkbox-filled" : "checkbox-blank"}
      style={{ width: size, height: size }}
      className={`cursor-pointer ${checked ? "action-primary" : "text-secondary"} ${className}`}
      onClick={onChange}
    />
  );
}
