import { render, screen } from "@testing-library/react";
import App from "./App";

test("renders the hero, every section and the résumé link", () => {
  render(<App />);
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(/I build fintech platforms/);
  ["What I'm building now", "Ten years of shipping", "Tools I reach for", "Earlier projects"].forEach(
    (title) => expect(screen.getByRole("heading", { name: title })).toBeInTheDocument()
  );
  expect(screen.getByRole("link", { name: /Résumé/ })).toHaveAttribute("href", expect.stringMatching(/Resume/));
});
