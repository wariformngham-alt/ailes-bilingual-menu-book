import { describe, expect, it } from "vitest";
import { dishes, filterDishes, whatsappUrl } from "@/lib/menu";

describe("Restaurant menu", () => {
  it("shows the three supplied wings and formula choices", () => {
    expect(filterDishes("wings", "").map(d => [d.id,d.price])).toEqual([["brochettes",300],["box-ailes",550],["formule",450]]);
  });
  it("finds dishes in both menu languages and ignores accents", () => {
    expect(filterDishes("all", "حريرة").map(d => d.id)).toEqual(["harira"]);
    expect(filterDishes("all", "macedoine").map(d => d.id)).toEqual(["salade-macedoine"]);
  });
  it("combines the selected category with the search", () => {
    expect(filterDishes("salads", "poulet")).toEqual([]);
  });
  it("preserves the supplied drinks and extras prices", () => {
    expect(dishes.filter(d => d.category === "drinks").map(d => d.price)).toEqual([150,100,150,40,60,70]);
    expect(dishes.filter(d => d.category === "extras").map(d => d.price)).toEqual([200,350,100,100,100]);
  });
  it("opens the owner's WhatsApp number with the chosen message", () => {
    const url = new URL(whatsappUrl("استفسار عن طبق"));
    expect(url.pathname).toBe("/213798969185");
    expect(url.searchParams.get("text")).toBe("استفسار عن طبق");
  });
});
