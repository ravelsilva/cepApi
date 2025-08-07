import { useContext } from 'react';
import { CepContext } from './CepContext';

export function useCep() {
  return useContext(CepContext);
}
