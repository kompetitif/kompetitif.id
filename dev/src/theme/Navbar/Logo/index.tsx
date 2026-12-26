import clsx from 'clsx';
import Link from '@docusaurus/Link';
import {useBaseUrlUtils} from '@docusaurus/useBaseUrl';
import {useThemeConfig} from '@docusaurus/theme-common';
import useCurrentProduct from '@site/src/hooks/useCurrentProduct';
import styles from './styles.module.css';

// Shows the logo and "Kompetitif CP Tools". In a product, the words are replaced
// with the logo, the name, and the tagline of the product.
export default function NavbarLogo() {
  const {title, logo} = useThemeConfig().navbar;
  const {withBaseUrl} = useBaseUrlUtils();
  const product = useCurrentProduct();
  return (
    <>
      <Link
        to="/"
        className={clsx('navbar__brand', styles.brand, product && styles.icon)}>
        <div className="navbar__logo">
          <img
            src={withBaseUrl(logo!.src)}
            alt={product ? `${title} CP Tools` : ''}
          />
        </div>
        {!product && (
          <b className="navbar__title">
            {title} <span className={styles.dev}>CP Tools</span>
          </b>
        )}
      </Link>
      {product && (
        <>
          <span className={styles.separator} aria-hidden="true">
            /
          </span>
          <Link
            to={`/${product.id}`}
            className={clsx('navbar__brand', styles.brand)}>
            <div className="navbar__logo">
              <img src={withBaseUrl(product.logo)} alt="" />
            </div>
            <div className={styles.product}>
              <b className="navbar__title">{product.name}</b>
              <span className={styles.tagline}>{product.tagline}</span>
            </div>
          </Link>
        </>
      )}
    </>
  );
}
