import Link from '@docusaurus/Link';
import {translate} from '@docusaurus/Translate';
import {useThemeConfig} from '@docusaurus/theme-common';
import IconHome from '@theme/Icon/Home';
import styles from './styles.module.css';

// Links to the home page of the product, like the navbar logo, instead of the site.
export default function HomeBreadcrumbItem() {
  const {logo} = useThemeConfig().navbar;
  return (
    <li className="breadcrumbs__item">
      <Link
        aria-label={translate({
          id: 'theme.docs.breadcrumbs.home',
          message: 'Home page',
          description: 'The ARIA label for the home page in the breadcrumbs',
        })}
        className="breadcrumbs__link"
        to={logo?.href ?? '/'}>
        <IconHome className={styles.breadcrumbHomeIcon} />
      </Link>
    </li>
  );
}
