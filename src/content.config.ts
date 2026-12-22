// Collections de contenu modifiables depuis le CMS (Pages CMS, voir .pages.yml).
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const texte = z.string().nullish().transform((v) => (v && v.trim()) || '[À COMPLÉTER]');

const produits = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/produits' }),
  schema: z.object({
    nom: z.string(),
    categorie: z.enum(['accessoires', 'linge']),
    description: texte,
    photo: z.string().nullish(),
    dimensions: texte,
    matiere: texte,
    coloris: z.array(z.string()).nullish().transform((v) => (v && v.length ? v : ['[À COMPLÉTER]'])),
    conditionnement: texte,
    minimum: texte,
    disponibilite: z.string().nullish().transform((v) => (v && v.trim()) || 'En stock à Cotonou'),
    entretien: texte,
    ordre: z.number().nullish().transform((v) => v ?? 100),
    visible: z.boolean().nullish().transform((v) => v !== false),
  }),
});

const saisons = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/collections' }),
  schema: z.object({
    nom: z.string(),
    occasion: texte,
    statut: z.enum(['nouvelle', 'bientot']).nullish().transform((v) => v ?? 'bientot'),
    nombre_coloris: z.union([z.string(), z.number()]).nullish().transform((v) => (v === null || v === undefined || String(v).trim() === '' ? '[X]' : String(v))),
    date: z.string().nullish().transform((v) => (v && v.trim()) || '[DATE]'),
    photo: z.string().nullish(),
    coloris: z.array(z.string()).nullish().transform((v) => v ?? []),
    ordre: z.number().nullish().transform((v) => v ?? 100),
    visible: z.boolean().nullish().transform((v) => v !== false),
  }),
});

export const collections = { produits, collections: saisons };
