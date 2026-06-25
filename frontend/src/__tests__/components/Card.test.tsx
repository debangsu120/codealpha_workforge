import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Card } from "../../routes/app.dashboard";

describe("Card", () => {
  it("renders title and children", () => {
    render(<Card title="Test Card"><p>Child content</p></Card>);
    expect(screen.getByText("Test Card")).toBeInTheDocument();
    expect(screen.getByText("Child content")).toBeInTheDocument();
  });

  it("renders subtitle when provided", () => {
    render(<Card title="Title" subtitle="Subtitle text"><p>Content</p></Card>);
    expect(screen.getByText("Subtitle text")).toBeInTheDocument();
  });

  it("renders action button when provided", () => {
    render(<Card title="Title" action="View all"><p>Content</p></Card>);
    expect(screen.getByText("View all")).toBeInTheDocument();
  });

  it("renders without title or action", () => {
    render(<Card><p>Only children</p></Card>);
    expect(screen.getByText("Only children")).toBeInTheDocument();
  });
});
