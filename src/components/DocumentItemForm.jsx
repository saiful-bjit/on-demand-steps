import { useState } from "react";
import { Button, Input } from "tavix";
import useChecklist from "../hooks/useChecklist";
import Card from "./Card";

const initialForm = {
  items: "",
  documents: "",
};

export default function DocumentItemForm() {
  const [formData, setFormData] = useState(initialForm);
  const { generate } = useChecklist();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (generate(formData.items, formData.documents)) setFormData(initialForm);
  };
  return (
    <Card>
      <h1 className="h1 text-center border-b-dashed pb-2 text-brand-container">On-Demand Migration to Team Center</h1>
      <form className="flex gap-3" onSubmit={handleSubmit}>
        <Input
          label="Material Names"
          placeholder="B123466, X123456, B23884"
          value={formData.items}
          name="items"
          onChange={handleChange}
        />
        <Input
          label="Document Names"
          placeholder="SP123456, 123450, 012345"
          value={formData.documents}
          name="documents"
          onChange={handleChange}
        />
        <Button className="btn-primary self-end rounded-sm" type="submit">
          Generate Checklist
        </Button>
      </form>
    </Card>
  );
}
