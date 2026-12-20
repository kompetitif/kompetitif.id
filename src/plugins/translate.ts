import path from 'path';
import type {Plugin} from '@docusaurus/types';

// Makes the interface text follow the language of the page.
export default function translatePlugin(): Plugin {
  return {
    name: 'translate',
    configureWebpack() {
      return {
        resolve: {
          alias: {
            '@docusaurus/Translate': path.resolve(
              __dirname,
              '../client/Translate.tsx',
            ),
          },
        },
      };
    },
  };
}
