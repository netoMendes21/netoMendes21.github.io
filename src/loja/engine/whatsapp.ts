export function whatsappMessage(url: string, message: string): string {
  const link = new URL(url);
  link.searchParams.set("text", message);
  return link.href;
}
