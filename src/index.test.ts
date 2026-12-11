import { describe, expect, it } from "vitest";
import { createClient } from "./index.js";

describe("createClient", () => {
  it("accepts an https base URL and strips trailing slashes", () => {
    expect(createClient({ baseUrl: "https://api.example.com/" }).baseUrl).toBe(
      "https://api.example.com",
    );
    expect(
      createClient({ baseUrl: "https://api.example.com/v1//" }).baseUrl,
    ).toBe("https://api.example.com/v1");
  });

  it("allows http only for localhost", () => {
    expect(createClient({ baseUrl: "http://localhost:8787" }).baseUrl).toBe(
      "http://localhost:8787",
    );
    expect(createClient({ baseUrl: "http://127.0.0.1:8787" }).baseUrl).toBe(
      "http://127.0.0.1:8787",
    );
    expect(createClient({ baseUrl: "http://[::1]:8787" }).baseUrl).toBe(
      "http://[::1]:8787",
    );
    expect(() => createClient({ baseUrl: "http://api.example.com" })).toThrow(
      TypeError,
    );
    expect(() =>
      createClient({ baseUrl: "http://localhost.example.com" }),
    ).toThrow(TypeError);
  });

  it("rejects relative, malformed and non-http(s) URLs", () => {
    expect(() => createClient({ baseUrl: "/v1" })).toThrow(TypeError);
    expect(() => createClient({ baseUrl: "not a url" })).toThrow(TypeError);
    expect(() => createClient({ baseUrl: "" })).toThrow(TypeError);
    expect(() => createClient({ baseUrl: "ftp://api.example.com" })).toThrow(
      TypeError,
    );
  });

  it("rejects URLs that contain credentials", () => {
    expect(() =>
      createClient({ baseUrl: "https://user:pass@api.example.com" }),
    ).toThrow(TypeError);
  });

  it("uses the supplied fetch, and the global fetch by default", () => {
    const custom = (() =>
      Promise.resolve(new Response())) as typeof globalThis.fetch;
    expect(
      createClient({ baseUrl: "https://api.example.com", fetch: custom }).fetch,
    ).toBe(custom);
    expect(
      typeof createClient({ baseUrl: "https://api.example.com" }).fetch,
    ).toBe("function");
  });
});
