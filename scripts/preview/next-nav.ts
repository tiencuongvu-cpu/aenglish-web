/* eslint-disable */
export const usePathname = () => (window as any).__route ?? "/";
export const useRouter = () => ({ push: (h: string) => (location.href = h), refresh() {} });
