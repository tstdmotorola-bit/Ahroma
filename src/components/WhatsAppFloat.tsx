import { useRouterState } from "@tanstack/react-router";

export function WhatsAppFloat() {
  const product = useRouterState({
    select: state => {
      const route = state.matches.find(m => m.routeId === "/produto/$slug");
      return (route?.loaderData as { product?: { brand: string; name: string; slug: string } } | undefined)?.product;
    },
  });
  const message = product
    ? `Olá! Vim pelo site da AH!ROMA e quero saber sobre ${product.brand} ${product.name}. https://ahroma.pages.dev/produto/${encodeURIComponent(product.slug)}`
    : "Olá! Vim pelo site da AH!ROMA e quero conhecer o catálogo.";
  const url = "https://wa.me/5511928224517?text=" + encodeURIComponent(message);
  return <a href={url} target="_blank" rel="noopener noreferrer" aria-label="Fale com a Ahroma pelo WhatsApp" title="Atendimento pelo WhatsApp" className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-105" style={{bottom:"max(1.25rem, env(safe-area-inset-bottom))"}}><svg viewBox="0 0 32 32" width="30" height="30" fill="currentColor" aria-hidden="true"><path d="M16 .8A15.2 15.2 0 0 0 3 24l-2 7 7.2-1.9A15.2 15.2 0 1 0 16 .8zm0 27.7a12.5 12.5 0 0 1-6.4-1.8l-.5-.3-4.3 1.1 1.1-4.2-.3-.5A12.5 12.5 0 1 1 16 28.5zm6.9-9.4c-.4-.2-2.2-1.1-2.5-1.2-.3-.1-.6-.2-.8.2-.2.3-1 1.2-1.2 1.4-.2.2-.4.3-.8.1-.4-.2-1.6-.6-3.1-2-1.1-1-1.9-2.2-2.1-2.6-.2-.4 0-.6.2-.8l.6-.7.4-.6c.1-.2 0-.5 0-.7l-1.2-2.8c-.3-.7-.6-.6-.8-.6h-.7c-.3 0-.7.1-1 .5-.4.4-1.3 1.3-1.3 3.1s1.3 3.5 1.5 3.7c.2.2 2.6 4 6.3 5.6.9.4 1.6.6 2.2.8.9.3 1.7.2 2.4.1.7-.1 2.2-.9 2.5-1.8.3-.9.3-1.7.2-1.8-.1-.2-.3-.3-.7-.5z"/></svg></a> }
