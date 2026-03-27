import type { Bundle, Resource } from '@medplum/fhirtypes';

const BASE_URL = '/fhir';

async function fhirFetch<T>(path: string, attempt = 0): Promise<T> {
  const res = await fetch(`${BASE_URL}/${path}`, {
    headers: { Accept: 'application/fhir+json' },
  });
  if (res.status === 429 && attempt < 3) {
    await new Promise((r) => setTimeout(r, 1000 * (attempt + 1)));
    return fhirFetch<T>(path, attempt + 1);
  }
  if (!res.ok) throw new Error(`FHIR ${res.status}: ${res.statusText}`);
  return res.json() as Promise<T>;
}

export function searchResources(
  resourceType: string,
  params: Record<string, string>
): Promise<Bundle> {
  const query = new URLSearchParams(params).toString();
  return fhirFetch<Bundle>(`${resourceType}?${query}`);
}

export function searchCompartment(
  patientId: string,
  resourceType: string,
  params: Record<string, string> = {}
): Promise<Bundle> {
  const query = new URLSearchParams({ _count: '100', ...params }).toString();
  return fhirFetch<Bundle>(`Patient/${patientId}/${resourceType}?${query}`);
}

export function getResource<T extends Resource>(
  resourceType: string,
  id: string
): Promise<T> {
  return fhirFetch<T>(`${resourceType}/${id}`);
}

// Follow a FHIR pagination link (next/previous) from a bundle's link array.
// The URL comes from HAPI as an absolute URL; we rewrite it through the proxy.
export function fetchBundleUrl(url: string): Promise<Bundle> {
  const path = url.replace('https://hapi.fhir.org/baseR4/', '');
  return fhirFetch<Bundle>(path);
}

export function bundleLink(bundle: Bundle, relation: 'next' | 'previous'): string | undefined {
  return bundle.link?.find((l) => l.relation === relation)?.url;
}

export function bundleEntries<T extends Resource>(bundle: Bundle): T[] {
  return (bundle.entry ?? [])
    .map((e) => e.resource as T)
    .filter(Boolean);
}
