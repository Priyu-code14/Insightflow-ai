// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { AuthCard } from "@/components/forms/auth-card";
import { growthRate } from "@/lib/sample-data";

afterEach(cleanup);

describe("Phase 3", () => {
  it("calculates growth and handles zero", () => {
    expect(growthRate(110, 100)).toBeCloseTo(10);
    expect(growthRate(5, 0)).toBeNull();
  });

  it("keeps the unfinished auth button disabled", () => {
    render(<AuthCard title="Log in" fields={["email"]} action="Log in" />);
    expect(screen.getByRole("button", { name: "Log in" }).hasAttribute("disabled")).toBe(true);
  });
});
