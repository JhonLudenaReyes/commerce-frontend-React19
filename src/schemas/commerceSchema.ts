import { z } from 'zod';

export const commerceSchema = z.object({
  pc_nomcomred: z.string().min(1, "El nombre del comercio es requerido"),
  pc_numdoc: z.string().regex(/^[0-9]+$/, "El número de documento debe contener solo números"),
  pc_processdate: z.string().regex(/^\d{8}$/, "La fecha debe tener el formato DDMMYYYY"),
});

export type Commerce = z.infer<typeof commerceSchema>;

export const quarantineSchema = commerceSchema.extend({
  id: z.number(),
  motivo: z.string(),
});

export type Quarantine = z.infer<typeof quarantineSchema>;
