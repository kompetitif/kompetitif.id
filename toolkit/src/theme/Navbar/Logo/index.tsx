import clsx from 'clsx';
import Link from '@docusaurus/Link';
import {useLocation} from '@docusaurus/router';
import {useBaseUrlUtils} from '@docusaurus/useBaseUrl';
import {useThemeConfig} from '@docusaurus/theme-common';
import products from '@site/src/data/products';
import styles from './styles.module.css';

// Shows the logo and "Kompetitif Toolkit". In a product, the words are replaced
// with the logo and the name of the product.
export default function NavbarLogo() {
  const {title, logo} = useThemeConfig().navbar;
  const {withBaseUrl} = useBaseUrlUtils();
  const {pathname} = useLocation();
  const product = products.find(({id}) => pathname.split('/')[1] === id);
  return (
    <>
      <Link
        to="/"
        className={clsx('navbar__brand', styles.brand, product && styles.icon)}>
        <div className="navbar__logo">
          <img
            src={withBaseUrl(logo!.src)}
            alt={product ? `${title} Toolkit` : ''}
          />
        </div>
        {!product && (
          <b className="navbar__title">
            {title} <span className={styles.toolkit}>Toolkit</span>
          </b>
        )}
      </Link>
      {product && (
        <Link
          to={`/${product.id}`}
          className={clsx('navbar__brand', styles.brand)}>
          <div className={clsx('navbar__logo', styles.productLogo)}>
            <img src={withBaseUrl(product.logo)} alt="" />
          </div>
          <b className="navbar__title">{product.name}</b>
        </Link>
      )}
    </>
  );
}
