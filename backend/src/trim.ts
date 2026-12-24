import { Transform } from 'class-transformer';

/** Matn chetidagi bo'sh joyni kesadi. */
export const Trim = () =>
  Transform(({ value }: { value: unknown }) =>
    typeof value === 'string' ? value.trim() : value,
  );
