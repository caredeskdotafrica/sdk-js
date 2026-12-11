export interface ClientOptions {
  /** Absolute https URL of the Caredesk API. http is allowed only for localhost. */
  baseUrl: string;
  /** Custom fetch implementation. Defaults to the global fetch. */
  fetch?: typeof globalThis.fetch;
}

export interface Client {
  /** The validated base URL, without a trailing slash. */
  readonly baseUrl: string;
  readonly fetch: typeof globalThis.fetch;
}

const LOCAL_HOSTNAMES = new Set(["localhost", "127.0.0.1", "[::1]"]);

/**
 * Creates a client for the Caredesk API.
 *
 * Pre-release: this only validates the base URL. The API methods will be
 * generated from the Caredesk OpenAPI contract in a later release.
 */
export function createClient(options: ClientOptions): Client {
  const { baseUrl, fetch } = options;

  if (typeof baseUrl !== "string") {
    throw new TypeError("baseUrl must be a string");
  }

  let url: URL;
  try {
    url = new URL(baseUrl);
  } catch {
    throw new TypeError("baseUrl must be an absolute URL");
  }

  if (url.protocol === "http:") {
    if (!LOCAL_HOSTNAMES.has(url.hostname)) {
      throw new TypeError(
        "baseUrl must use https (http is allowed only for localhost)",
      );
    }
  } else if (url.protocol !== "https:") {
    throw new TypeError(
      "baseUrl must use https (http is allowed only for localhost)",
    );
  }

  if (url.username !== "" || url.password !== "") {
    throw new TypeError("baseUrl must not contain credentials");
  }

  return {
    baseUrl: url.href.replace(/\/+$/, ""),
    fetch: fetch ?? globalThis.fetch.bind(globalThis),
  };
}
