export async function getBlobFile<T = unknown>(
  path: string,
  dev = false
): Promise<T> {
  const base = dev
    ? process.env.STORAGE_BASE_URL
    : process.env.CACHED_STORAGE_BASE_URL;

  const res = await fetch(`${base}/${path}`);

  if (!res.ok)
    throw new Error(`Failed to fetch blob file: ${path} (${res.status})`);

  return res.json() as Promise<T>;
}
