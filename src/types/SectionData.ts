export type SectionData<T> = {
  id: string;
  title?: string;
  description?: string;
} & T;
