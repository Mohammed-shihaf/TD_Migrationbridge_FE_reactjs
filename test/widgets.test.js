import { expect } from "chai";
import { getFallbackWidgets, sortWidgetsByLabel } from "../src/lib/widgets.js";

describe("getFallbackWidgets", () => {
  it("returns a non-empty fallback array", () => {
    expect(getFallbackWidgets()).to.have.lengthOf(1);
  });
});

describe("sortWidgetsByLabel", () => {
  it("sorts without mutating input", () => {
    const input = [{ label: "Beta" }, { label: "Alpha" }];
    const sorted = sortWidgetsByLabel(input);
    expect(sorted.map((w) => w.label)).to.deep.equal(["Alpha", "Beta"]);
    expect(input[0].label).to.equal("Beta");
  });
});
