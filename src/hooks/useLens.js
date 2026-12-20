import { useContext } from 'react';
import { LensContext } from '../lens-context';

export function useLens() {
  return useContext(LensContext);
}
