"use strict";
import { sayHello } from "../src/hello";

describe("Hello Test", () => {
  it("should return true", function () {
    const hello: string = sayHello();
    expect(hello).toBe("Hello Muhammad Bintang");
  });
});
