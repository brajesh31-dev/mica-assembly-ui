# Installation and distribution

## Direct, account-free release archives

The repository builds one archive per named component and one umbrella archive. After v0.1.0 is published, install its tarball directly:

```sh
npm install https://github.com/brajesh31-dev/mica-assembly-ui/releases/download/v0.1.0/brajesh31-dev-mica-tool-bay-0.1.0.tgz
# Entire kit
npm install https://github.com/brajesh31-dev/mica-assembly-ui/releases/download/v0.1.0/brajesh31-dev-mica-assembly-ui-0.1.0.tgz
```

Use the component table in the README to choose its name. The SHA256SUMS file contains the exact hashes of all archives; it can be checked with `sha256sum -c SHA256SUMS` after downloading them.

## Local packages

Run `npm run pack:release` from the checkout. The release command builds and independently installs all 56 archives offline, then compares code and artwork against source.

## GitHub Packages

Registry publication is scoped to `https://npm.pkg.github.com`. GitHub requires authentication even for public npm-registry packages. Follow [GitHub's npm-registry authentication documentation](https://docs.github.com/en/packages/working-with-a-github-packages-registry/working-with-the-npm-registry), then install using `npm install @brajesh31-dev/mica-tool-bay --registry=https://npm.pkg.github.com` or `npm install @brajesh31-dev/mica-assembly-ui --registry=https://npm.pkg.github.com`. Registry distribution is separate from release archives and is only available after publication succeeds. Never place tokens in source or documentation. npmjs.com is not the release target.
