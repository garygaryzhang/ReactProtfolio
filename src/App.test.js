import { render, screen } from "@testing-library/react";
import App from "./App";

test("renders the hero, every section and the LinkedIn link", async () => {
  render(<App />);
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(/I build fintech platforms/);
  ["What I'm building now", "Ten years of shipping", "Tools I reach for", "Earlier projects"].forEach(
    (title) => expect(screen.getByRole("heading", { name: title })).toBeInTheDocument()
  );
  expect(screen.getByRole("link", { name: /View LinkedIn/ })).toHaveAttribute(
    "href",
    expect.stringMatching(/linkedin\.com/)
  );
  // Commit history falls back to a GitHub link when contribution data can't load.
  expect(await screen.findByText(/Commit history couldn't load/)).toBeInTheDocument();
  // No internal AllianceBernstein tool names on the public site.
  expect(document.body.textContent).not.toMatch(/\b(MAP|CAP|CME|ABAI|Sanford|H-Labs|PBF2)\b/);
});
