import { createContext } from 'react';

export const STORAGE_KEY = 'ons-lens';

export const LENS_VALUES = ['story', 'pictures'];

export const LensContext = createContext({ lens: 'story', setLens: () => {} });
