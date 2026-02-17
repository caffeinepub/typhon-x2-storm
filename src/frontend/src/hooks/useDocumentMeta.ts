import { useEffect } from 'react';
import { PRODUCT } from '../constants/product';

export function useDocumentMeta() {
  useEffect(() => {
    document.title = `${PRODUCT.name} | Premium Mini Excavator`;
  }, []);
}
