import {useLocation} from '@docusaurus/router';
import products, {type Product} from '@site/src/data/products';

// The product that the current page belongs to, if any.
export default function useCurrentProduct(): Product | undefined {
  const {pathname} = useLocation();
  return products.find(({id}) => pathname.split('/')[1] === id);
}
