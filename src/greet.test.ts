import { describe, expect, it } from "vitest";
import { greet } from "./greet";

describe("greet", () => {
  it("greets by name", () => {
    expect(greet("Ada")).toBe("Hello, Ada!");
  });

  it("greets the world", () => {
    expect(greet("World")).toBe("Hello, World!");
  });
});
