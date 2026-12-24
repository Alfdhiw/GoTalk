// @vitest-environment jsdom
import { it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { App } from "./App.tsx";
it("reports unavailable server without starting audio", async () => {
  vi.stubGlobal("fetch", vi.fn().mockRejectedValue(Error()));
  try {
    render(<App />);
    fireEvent.click(screen.getByRole("button"));
    expect(await screen.findByText(/Koneksi gagal/)).toBeDefined();
  } finally {
    vi.unstubAllGlobals();
  }
});
