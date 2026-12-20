import { describe, expect, it } from "vitest";

import { apiResponse } from "../src/component/lib/validators.js";

// Minimal evaluator over a Convex validator's JSON description, enough for the
// record/union/array/primitive shapes that `apiResponse` is built from.
function matches(description: any, value: unknown): boolean {
  switch (description.type) {
    case "any":
      return true;
    case "null":
      return value === null;
    case "boolean":
      return typeof value === "boolean";
    case "number":
      return typeof value === "number";
    case "string":
      return typeof value === "string";
    case "union":
      return description.value.some((member: any) => matches(member, value));
    case "array":
      return Array.isArray(value) && value.every((item) => matches(description.value, item));
    case "record":
      return (
        typeof value === "object" &&
        value !== null &&
        !Array.isArray(value) &&
        Object.values(value).every((item) => matches(description.values.fieldType, item))
      );
    default:
      throw new Error(`unhandled validator type ${description.type}`);
  }
}

function nest(depth: number): unknown {
  // depth 1 is a plain value; each extra level wraps it in an object or array.
  let value: unknown = "leaf";
  for (let level = 1; level < depth; level += 1) {
    value = level % 2 === 0 ? [value] : { child: value };
  }
  return value;
}

describe("apiResponse", () => {
  const description = (apiResponse as any).json;

  it("accepts a shallow response", () => {
    expect(matches(description, { markdown: "# Example", status: 200 })).toBe(true);
  });

  it("accepts a Yoast-style jsonLd response nested 9 levels deep", () => {
    const jsonLd = [
      {
        "@graph": [
          {
            "@type": "WebSite",
            potentialAction: [{ "@type": "SearchAction", target: { urlTemplate: "https://example.com/?s={q}" } }],
          },
        ],
      },
    ];
    expect(matches(description, { markdown: "x", metadata: { jsonLd } })).toBe(true);
  });

  it("accepts a response nested 12 levels deep", () => {
    expect(matches(description, { metadata: { jsonLd: nest(12) } })).toBe(true);
  });

  it("still requires an object at the top level", () => {
    expect(matches(description, ["not", "an", "object"])).toBe(false);
    expect(matches(description, "text")).toBe(false);
  });
});
