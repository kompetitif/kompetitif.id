# kompetitif.id

This repository has two sites:

- the main site, https://kompetitif.id, in Indonesian. Run it with `npm start`.
- the dev site, https://dev.kompetitif.id, in English, in the `dev` directory. Run it with `npm run start:dev`.

## Product docs

The docs of [Judgels](https://github.com/ia-toki/judgels) and [TCFrame](https://github.com/ia-toki/tcframe) live in the `web` directory of their own repositories. The dev site reads them from `products/judgels` and `products/tcframe`, which are not committed.

To run the dev site locally, point it to your checkouts of those repositories:

```sh
export JUDGELS_DIR=/path/to/judgels
export TCFRAME_DIR=/path/to/tcframe
npm run start:dev
```
