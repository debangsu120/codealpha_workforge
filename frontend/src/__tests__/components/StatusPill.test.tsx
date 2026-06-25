import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { StatusPill } from "../../routes/app.dashboard";

describe("StatusPill", () => {
  it('renders "Done" with correct text', () => {
    render(<StatusPill s="Done" />);
    expect(screen.getByText("Done")).toBeInTheDocument();
  });

  it('renders "In Progress" with correct text', () => {
    render(<StatusPill s="In Progress" />);
    expect(screen.getByText("In Progress")).toBeInTheDocument();
  });

  it("renders unknown status with fallback styling", () => {
    render(<StatusPill s="Unknown" />);
    expect(screen.getByText("Unknown")).toBeInTheDocument();
  });
});
