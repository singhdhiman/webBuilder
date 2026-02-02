import { type SectionConfig } from "../../types/section";

export const heroDefaultConfig = (): SectionConfig => ({
  id: "",
  type: "hero",
  props: {
    title: "Welcome to my store",
    subtitle: "Best deals everyday",
    buttonText: "Shop Now",
  },
 style: {
  base: {
    backgroundColor: "#111827",
    textColor: "#fff",
    padding: "80px",
    textAlign: "center",
  },
},
  meta: {
    name: "Hero Section",
  },
});


export const heroSchema = {
  label: "Hero",
  props: [
    { key: "title", type: "text" },
    { key: "subtitle", type: "textarea" },
    { key: "buttonText", type: "text" }
  ]
};
