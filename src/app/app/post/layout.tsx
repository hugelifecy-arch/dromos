// The address says which form is open (?tab=leg). The build does not know it and would prepare the page with the
// loading picture only, so the server makes it for every request. A link with `prefetch` still opens it at once.
export const dynamic = 'force-dynamic';

export default function PostLayout({ children }: { children: React.ReactNode }) {
  return children;
}
