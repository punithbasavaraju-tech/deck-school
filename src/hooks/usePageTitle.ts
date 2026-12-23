import { useEffect } from 'react';
import { PRODUCT } from '../config/product';

export function usePageTitle(title: string) {
  useEffect(() => {
    document.title = `${title} · ${PRODUCT.name}`;
  }, [title]);
}
