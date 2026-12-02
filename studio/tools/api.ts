import { useCallback, useEffect, useState } from "react";
import { useClient } from "sanity";

export const SITE_URL = (process.env.SANITY_STUDIO_SITE_URL || "https://charishaus.org").replace(/\/$/, "");

/** Fetch a protected website API with the logged-in editor's Sanity token. */
export function useSiteApi<T>(path: string) {
  const client = useClient({ apiVersion: "2025-01-01" });
  const token = client.config().token;
  const [data, setData] = useState<T | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(SITE_URL + path, { headers: token ? { Authorization: `Bearer ${token}` } : {} });
      if (res.status === 401) throw new Error("Not authorised. Make sure you are a member of this Sanity project (and logged in).");
      if (!res.ok) throw new Error(`The website returned ${res.status}.`);
      setData((await res.json()) as T);
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setLoading(false);
    }
  }, [path, token]);

  useEffect(() => {
    load();
  }, [load]);

  return { data, error, loading, reload: load };
}
