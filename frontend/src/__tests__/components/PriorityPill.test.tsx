import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { PriorityPill } from "../../routes/app.dashboard";

describe("PriorityPill", () => {
  it('renders "High" priority', () => {
    render(<PriorityPill p="High" />);
    expect(screen.getByText("High")).toBeInTheDocument();
  });

  it('renders "Medium" priority', () => {
    render(<PriorityPill p="Medium" />);
    expect(screen.getByText("Medium")).toBeInTheDocument();
  });

  it('renders "Low" priority', () => {
    render(<PriorityPill p="Low" />);
    expect(screen.getByText("Low")).toBeInTheDocument();
  });
});
