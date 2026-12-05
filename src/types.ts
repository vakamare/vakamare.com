export type PageMeta = {
  description?: string;
  title?: string;
};

export type PageModule<P = Record<string, never>> = {
  default: (props: P) => string | Promise<string>;
  getPaths?: () => PathEntry<P>[] | Promise<PathEntry<P>[]>;
};

export type PathEntry<P> = { params: Record<string, string>; props: P };
