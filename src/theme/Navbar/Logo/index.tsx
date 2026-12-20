import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import NavbarLogo from '@theme-original/Navbar/Logo';
import useProduct from '@site/src/hooks/useProduct';
import styles from './styles.module.css';

// On the product pages, adds a link to the site before the logo of the product.
export default function NavbarLogoWrapper() {
  const product = useProduct();
  const logo = useBaseUrl('/img/logo.svg');
  return (
    <>
      {product && (
        <>
          <Link className={styles.site} to="/" title="kompetitif.id">
            <img src={logo} alt="kompetitif.id" />
          </Link>
          <span className={styles.separator} aria-hidden="true">
            /
          </span>
        </>
      )}
      <NavbarLogo />
    </>
  );
}
