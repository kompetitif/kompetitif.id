import Link from '@docusaurus/Link';
import {useNavbarSecondaryMenu} from '@docusaurus/theme-common/internal';
import IconExternalLink from '@theme/Icon/ExternalLink';
import SecondaryMenu from '@theme-original/Navbar/MobileSidebar/SecondaryMenu';
import useProduct from '@site/src/hooks/useProduct';

// The main menu of a product only has a link to GitHub. Shows it below the docs
// sidebar, instead of a button that goes back to the main menu.
export default function SecondaryMenuWrapper() {
  const product = useProduct();
  const {content} = useNavbarSecondaryMenu();
  if (!product) {
    return <SecondaryMenu />;
  }
  return (
    <>
      {content}
      <ul className="menu__list margin-top--xs">
        <li className="menu__list-item">
          <Link className="menu__link" to={product.github}>
            <span>
              GitHub
              <IconExternalLink />
            </span>
          </Link>
        </li>
      </ul>
    </>
  );
}
