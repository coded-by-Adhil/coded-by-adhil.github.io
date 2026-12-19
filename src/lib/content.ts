import { site as raw } from '../data/site';
import { withoutUnfilled } from './fill-in';

/** The home-page text from `src/data/site.ts`, minus unfilled placeholders. */
export const site = withoutUnfilled(raw);
