[Compare changes](https://github.com/stacksjs/ts-md/compare/v0.1.4...v0.1.5)

## 💚 Continuous Integration

- **release**: enable OIDC trusted publishing with current Pantry action ([a014e6d](https://github.com/stacksjs/ts-md/commit/a014e6d)) _(by Chris Breuer)_

## Contributors

- _Chris Breuer_

[Compare changes](https://github.com/stacksjs/ts-md/compare/v0.1.3...v0.1.4)

## Contributors

- _Chris Breuer_

[Compare changes](https://github.com/stacksjs/ts-md/compare/v0.1.2...HEAD)

## 🐛 Bug Fixes

- **markdown**: restore indented editor lists ([24f7139](https://github.com/stacksjs/ts-md/commit/24f7139)) _(by Chris)_ ([stacksjs/postline#289](https://github.com/stacksjs/postline/issues/289))
- **markdown**: preserve formatting in browser editors ([39dbd35](https://github.com/stacksjs/ts-md/commit/39dbd35)) _(by Chris)_ ([stacksjs/postline#289](https://github.com/stacksjs/postline/issues/289))
- **markdown**: bound inline delimiter scanning ([cd1cc17](https://github.com/stacksjs/ts-md/commit/cd1cc17)) _(by Chris)_
- **markdown**: preserve escaped text and ship the npm CLI ([a1d8a1d](https://github.com/stacksjs/ts-md/commit/a1d8a1d)) _(by Chris)_
- **docs**: use the config keys bunpress actually has ([1b1d4f7](https://github.com/stacksjs/ts-md/commit/1b1d4f7)) _(by Chris)_

## 💚 Continuous Integration

- name the Pantry publish token PANTRY_TOKEN ([b4c079a](https://github.com/stacksjs/ts-md/commit/b4c079a)) _(by Chris)_

## 🔧 Chores

- run bun-git-hooks and @stacksjs/logsmith, not the unrelated npm 'git-hooks' and 'logsmith' ([6e1de16](https://github.com/stacksjs/ts-md/commit/6e1de16)) _(by Chris)_
- release through @stacksjs/bumpx, not the unrelated npm 'bumpx' ([efee6e0](https://github.com/stacksjs/ts-md/commit/efee6e0)) _(by Chris)_

## Contributors

- _Chris_

[Compare changes](https://github.com/stacksjs/ts-md/compare/v0.1.1...v0.1.2)

## 🐛 Bug Fixes

- **scripts**: stop double-generating CHANGELOG on release ([416c277](https://github.com/stacksjs/ts-md/commit/416c277)) _(by Glenn Michael Torregosa <gtorregosa@gmail.com>)_
- add setup-bun to publish-commit job ([f6bdb35](https://github.com/stacksjs/ts-md/commit/f6bdb35)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- correct corrupted actions/checkout version ([ac97575](https://github.com/stacksjs/ts-md/commit/ac97575)) _(by glennmichael123 <gtorregosa@gmail.com>)_

## ⚡ Performance Improvements

- **build**: stop shipping sourcemaps ([2bff3ce](https://github.com/stacksjs/ts-md/commit/2bff3ce)) _(by Chris <chrisbreuer93@gmail.com>)_

## 📚 Documentation

- link the community as stacksjs.com/discord ([d694f90](https://github.com/stacksjs/ts-md/commit/d694f90)) _(by Chris <chrisbreuer93@gmail.com>)_

## 🤖 Continuous Integration

- **buddy-bot**: add daily cleanup cron to workflow ([5756c37](https://github.com/stacksjs/ts-md/commit/5756c37)) _(by Glenn Michael Torregosa <gtorregosa@gmail.com>)_
- **buddy-bot**: regenerate workflow from current template ([71238b6](https://github.com/stacksjs/ts-md/commit/71238b6)) _(by Glenn Michael Torregosa <gtorregosa@gmail.com>)_
- drop redundant setup-bun (pantry installs bun via deps.yaml) ([cf96f2a](https://github.com/stacksjs/ts-md/commit/cf96f2a)) _(by glennmichael123 <gtorregosa@gmail.com>)_

## 🧹 Chores

- release v0.1.2 ([f7327b8](https://github.com/stacksjs/ts-md/commit/f7327b8)) _(by Chris <chrisbreuer93@gmail.com>)_
- upgrade to TypeScript 7 ([2e4833a](https://github.com/stacksjs/ts-md/commit/2e4833a)) _(by Chris <chrisbreuer93@gmail.com>)_
- **deps**: refresh bun.lock to pick up pickier 0.1.37 ([78b142d](https://github.com/stacksjs/ts-md/commit/78b142d)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- **deps**: refresh bun.lock to pick up pickier 0.1.35 ([35c0cd1](https://github.com/stacksjs/ts-md/commit/35c0cd1)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- **deps**: refresh bun.lock to pick up pickier 0.1.33 ([0597ad6](https://github.com/stacksjs/ts-md/commit/0597ad6)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- **deps**: refresh bun.lock to pick up @stacksjs/logsmith 0.2.3 ([52afdca](https://github.com/stacksjs/ts-md/commit/52afdca)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- **deps**: refresh bun.lock to pick up buddy-bot 0.9.20 ([aaa3510](https://github.com/stacksjs/ts-md/commit/aaa3510)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- **deps**: bump better-dx to ^0.2.15 ([be1876e](https://github.com/stacksjs/ts-md/commit/be1876e)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- ignore pantry directory ([258eb3e](https://github.com/stacksjs/ts-md/commit/258eb3e)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- refresh bun.lock to pick up bun-plugin-dtsx@0.9.18 ([f52fdbb](https://github.com/stacksjs/ts-md/commit/f52fdbb)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- refresh bun.lock and apply pickier --fix ([ca54a21](https://github.com/stacksjs/ts-md/commit/ca54a21)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- refresh bun.lock ([fd8ea16](https://github.com/stacksjs/ts-md/commit/fd8ea16)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- lint:fix ([62e4b83](https://github.com/stacksjs/ts-md/commit/62e4b83)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- refresh bun.lock to pick up latest pickier ([9f57d08](https://github.com/stacksjs/ts-md/commit/9f57d08)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- fresh install to pick up dtsx 0.9.14 and bunfig 0.15.9 ([9a1bd03](https://github.com/stacksjs/ts-md/commit/9a1bd03)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- fresh install to pick up pickier 0.1.21 ([bf0e665](https://github.com/stacksjs/ts-md/commit/bf0e665)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- fix lint errors ([6753970](https://github.com/stacksjs/ts-md/commit/6753970)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- **deps**: update github actions (rebased) (#97) ([a025e93](https://github.com/stacksjs/ts-md/commit/a025e93)) _(by Chris <chrisbreuer93@gmail.com>)_ ([#97](https://github.com/stacksjs/ts-md/issues/97), [#97](https://github.com/stacksjs/ts-md/issues/97))
- **deps**: update all non-major dependencies (rebased) (#98) ([bb71ca0](https://github.com/stacksjs/ts-md/commit/bb71ca0)) _(by Chris <chrisbreuer93@gmail.com>)_ ([#98](https://github.com/stacksjs/ts-md/issues/98), [#98](https://github.com/stacksjs/ts-md/issues/98))
- update vscode config ([dd329b9](https://github.com/stacksjs/ts-md/commit/dd329b9)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- update dependencies ([bc85d42](https://github.com/stacksjs/ts-md/commit/bc85d42)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- repo cleanup and modernization ([f92a24a](https://github.com/stacksjs/ts-md/commit/f92a24a)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- repo cleanup and modernization ([688af86](https://github.com/stacksjs/ts-md/commit/688af86)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- remove .zed and .cursor folders ([6f11043](https://github.com/stacksjs/ts-md/commit/6f11043)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- remove redundant docs/.vitepress ([f5528ef](https://github.com/stacksjs/ts-md/commit/f5528ef)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- use Pantry action for publish-commit and add job dependencies ([8d28cc9](https://github.com/stacksjs/ts-md/commit/8d28cc9)) _(by Chris <chrisbreuer93@gmail.com>)_
- **deps**: update github actions (rebased) (#94) ([38b0fbb](https://github.com/stacksjs/ts-md/commit/38b0fbb)) _(by Chris <chrisbreuer93@gmail.com>)_ ([#94](https://github.com/stacksjs/ts-md/issues/94), [#94](https://github.com/stacksjs/ts-md/issues/94))
- **deps**: update all non-major dependencies (rebased) (#95) ([f6a8540](https://github.com/stacksjs/ts-md/commit/f6a8540)) _(by Chris <chrisbreuer93@gmail.com>)_ ([#95](https://github.com/stacksjs/ts-md/issues/95), [#95](https://github.com/stacksjs/ts-md/issues/95))
- update better-dx to ^0.2.7 ([457e163](https://github.com/stacksjs/ts-md/commit/457e163)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- enrich CLAUDE.md with detailed project context from README ([dd52240](https://github.com/stacksjs/ts-md/commit/dd52240)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- update CLAUDE.md with project context and crosswind details ([64a1203](https://github.com/stacksjs/ts-md/commit/64a1203)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- add proper claude code guidelines ([b587f1d](https://github.com/stacksjs/ts-md/commit/b587f1d)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- use pantry monorepo action instead of pantry-setup ([c4f92d0](https://github.com/stacksjs/ts-md/commit/c4f92d0)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- **deps**: update github actions (rebased) (#93) ([5e655e5](https://github.com/stacksjs/ts-md/commit/5e655e5)) _(by Chris <chrisbreuer93@gmail.com>)_ ([#93](https://github.com/stacksjs/ts-md/issues/93), [#93](https://github.com/stacksjs/ts-md/issues/93))
- **deps**: update github actions (rebased) (#91) ([8c7e3dc](https://github.com/stacksjs/ts-md/commit/8c7e3dc)) _(by Chris <chrisbreuer93@gmail.com>)_ ([#91](https://github.com/stacksjs/ts-md/issues/91), [#91](https://github.com/stacksjs/ts-md/issues/91))
- **deps**: update all non-major dependencies (rebased) (#92) ([41b3fd8](https://github.com/stacksjs/ts-md/commit/41b3fd8)) _(by Chris <chrisbreuer93@gmail.com>)_ ([#92](https://github.com/stacksjs/ts-md/issues/92), [#92](https://github.com/stacksjs/ts-md/issues/92))
- wip ([b0645fc](https://github.com/stacksjs/ts-md/commit/b0645fc)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([dd70758](https://github.com/stacksjs/ts-md/commit/dd70758)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([c4594f2](https://github.com/stacksjs/ts-md/commit/c4594f2)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([2014e9f](https://github.com/stacksjs/ts-md/commit/2014e9f)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([9836959](https://github.com/stacksjs/ts-md/commit/9836959)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([969a17e](https://github.com/stacksjs/ts-md/commit/969a17e)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([cffad16](https://github.com/stacksjs/ts-md/commit/cffad16)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([a50aa3a](https://github.com/stacksjs/ts-md/commit/a50aa3a)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- **deps**: update all non-major dependencies (#65) ([ec6390d](https://github.com/stacksjs/ts-md/commit/ec6390d)) _(by Chris <chrisbreuer93@gmail.com>)_ ([#65](https://github.com/stacksjs/ts-md/issues/65), [#65](https://github.com/stacksjs/ts-md/issues/65))
- wip ([fafe180](https://github.com/stacksjs/ts-md/commit/fafe180)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([c12cdd1](https://github.com/stacksjs/ts-md/commit/c12cdd1)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([b063faf](https://github.com/stacksjs/ts-md/commit/b063faf)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([749ace0](https://github.com/stacksjs/ts-md/commit/749ace0)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([d9fc742](https://github.com/stacksjs/ts-md/commit/d9fc742)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([2d0e7dc](https://github.com/stacksjs/ts-md/commit/2d0e7dc)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([180df84](https://github.com/stacksjs/ts-md/commit/180df84)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([db94ef6](https://github.com/stacksjs/ts-md/commit/db94ef6)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([0f20940](https://github.com/stacksjs/ts-md/commit/0f20940)) _(by glennmichael123 <gtorregosa@gmail.com>)_
- wip ([19780b0](https://github.com/stacksjs/ts-md/commit/19780b0)) _(by glennmichael123 <gtorregosa@gmail.com>)_

## Contributors

- _Chris <chrisbreuer93@gmail.com>_
- _Glenn Michael Torregosa <gtorregosa@gmail.com>_
- _glennmichael123 <gtorregosa@gmail.com>_

## v0.3.1...main

[compare changes](https://github.com/stacksjs/ts-starter/compare/v0.3.1...main)

### 🚀 Enhancements

- Add `bun-plugin-dts-auto` ([c0c487b](https://github.com/stacksjs/ts-starter/commit/c0c487b))

### ❤️ Contributors

- Chris <chrisbreuer93@gmail.com>

## v0.3.0...main

[compare changes](https://github.com/stacksjs/ts-starter/compare/v0.3.0...main)

### 🏡 Chore

- Fix isolatedDeclarations setting ([b87b6b1](https://github.com/stacksjs/ts-starter/commit/b87b6b1))
- Adjust urls ([0a40b72](https://github.com/stacksjs/ts-starter/commit/0a40b72))

### ❤️ Contributors

- Chris <chrisbreuer93@gmail.com>

## v0.2.1...main

[compare changes](https://github.com/stacksjs/ts-starter/compare/v0.2.1...main)

### 🚀 Enhancements

- Add `noFallthroughCasesInSwitch` ([b9cfa30](https://github.com/stacksjs/ts-starter/commit/b9cfa30))
- Add `verbatimModuleSyntax` ([c495d17](https://github.com/stacksjs/ts-starter/commit/c495d17))
- Several updates ([f703179](https://github.com/stacksjs/ts-starter/commit/f703179))

### 🩹 Fixes

- Properly use bun types ([7144221](https://github.com/stacksjs/ts-starter/commit/7144221))

### 🏡 Chore

- Adjust badge links ([432aff7](https://github.com/stacksjs/ts-starter/commit/432aff7))
- Add `runs-on` options ([9a5b97f](https://github.com/stacksjs/ts-starter/commit/9a5b97f))
- Cache node_modules ([ba2f6ce](https://github.com/stacksjs/ts-starter/commit/ba2f6ce))
- Use `ubuntu-latest` for now ([1add684](https://github.com/stacksjs/ts-starter/commit/1add684))
- Minor updates ([1007cff](https://github.com/stacksjs/ts-starter/commit/1007cff))
- Lint ([d531bdc](https://github.com/stacksjs/ts-starter/commit/d531bdc))
- Remove bunx usage ([e1a5575](https://github.com/stacksjs/ts-starter/commit/e1a5575))
- Pass bun flag ([960976f](https://github.com/stacksjs/ts-starter/commit/960976f))
- Use defaults ([157455b](https://github.com/stacksjs/ts-starter/commit/157455b))
- Run typecheck using bun flag ([f22f3b1](https://github.com/stacksjs/ts-starter/commit/f22f3b1))
- Test ([0b3c3a1](https://github.com/stacksjs/ts-starter/commit/0b3c3a1))
- Use modern js for commitlint ([4bd6978](https://github.com/stacksjs/ts-starter/commit/4bd6978))
- Update worklows readme ([f54aae9](https://github.com/stacksjs/ts-starter/commit/f54aae9))
- Adjust readme ([92d7ff1](https://github.com/stacksjs/ts-starter/commit/92d7ff1))
- More updates ([0225587](https://github.com/stacksjs/ts-starter/commit/0225587))
- Add .zed settings for biome ([1688024](https://github.com/stacksjs/ts-starter/commit/1688024))
- Extend via alias ([b108d30](https://github.com/stacksjs/ts-starter/commit/b108d30))
- Lint ([d961b2a](https://github.com/stacksjs/ts-starter/commit/d961b2a))
- Minor updates ([e66d44a](https://github.com/stacksjs/ts-starter/commit/e66d44a))

### ❤️ Contributors

- Chris <chrisbreuer93@gmail.com>

## v0.2.0...main

[compare changes](https://github.com/stacksjs/ts-starter/compare/v0.2.0...main)

### 🏡 Chore

- Remove unused action ([066f85a](https://github.com/stacksjs/ts-starter/commit/066f85a))
- Housekeeping ([fc4e24d](https://github.com/stacksjs/ts-starter/commit/fc4e24d))

### ❤️ Contributors

- Chris <chrisbreuer93@gmail.com>

## v0.1.1...main

[compare changes](https://github.com/stacksjs/ts-starter/compare/v0.1.1...main)

### 🏡 Chore

- Adjust eslint config name ([53c2aa6](https://github.com/stacksjs/ts-starter/commit/53c2aa6))
- Set type module ([22dde14](https://github.com/stacksjs/ts-starter/commit/22dde14))

### ❤️ Contributors

- Chris <chrisbreuer93@gmail.com>

## v0.1.0...main

[compare changes](https://github.com/stacksjs/ts-starter/compare/v0.1.0...main)

### 🏡 Chore

- Use correct cover image ([75bd3ae](https://github.com/stacksjs/ts-starter/commit/75bd3ae))

### ❤️ Contributors

- Chris <chrisbreuer93@gmail.com>

## v0.0.5...main

[compare changes](https://github.com/stacksjs/ts-starter/compare/v0.0.5...main)

### 🚀 Enhancements

- Add pkgx deps ([319c066](https://github.com/stacksjs/ts-starter/commit/319c066))
- Use flat eslint config ([cdb0093](https://github.com/stacksjs/ts-starter/commit/cdb0093))

### 🏡 Chore

- Fix badge ([bc3b000](https://github.com/stacksjs/ts-starter/commit/bc3b000))
- Minor updates ([78dc522](https://github.com/stacksjs/ts-starter/commit/78dc522))
- Housekeeping ([e1cba3b](https://github.com/stacksjs/ts-starter/commit/e1cba3b))
- Additional housekeeping ([f5dc625](https://github.com/stacksjs/ts-starter/commit/f5dc625))
- Add `.gitattributes` ([7080f8c](https://github.com/stacksjs/ts-starter/commit/7080f8c))
- Adjust deps ([cc71b42](https://github.com/stacksjs/ts-starter/commit/cc71b42))
- Adjust wording ([3bc54b3](https://github.com/stacksjs/ts-starter/commit/3bc54b3))
- Adjust readme cover ([e6acbb2](https://github.com/stacksjs/ts-starter/commit/e6acbb2))

### ❤️ Contributors

- Chris <chrisbreuer93@gmail.com>

## v0.0.5...main

[compare changes](https://github.com/stacksjs/ts-starter/compare/v0.0.5...main)

### 🚀 Enhancements

- Add pkgx deps ([319c066](https://github.com/stacksjs/ts-starter/commit/319c066))
- Use flat eslint config ([cdb0093](https://github.com/stacksjs/ts-starter/commit/cdb0093))

### 🏡 Chore

- Fix badge ([bc3b000](https://github.com/stacksjs/ts-starter/commit/bc3b000))
- Minor updates ([78dc522](https://github.com/stacksjs/ts-starter/commit/78dc522))
- Housekeeping ([e1cba3b](https://github.com/stacksjs/ts-starter/commit/e1cba3b))
- Additional housekeeping ([f5dc625](https://github.com/stacksjs/ts-starter/commit/f5dc625))
- Add `.gitattributes` ([7080f8c](https://github.com/stacksjs/ts-starter/commit/7080f8c))
- Adjust deps ([cc71b42](https://github.com/stacksjs/ts-starter/commit/cc71b42))
- Adjust wording ([3bc54b3](https://github.com/stacksjs/ts-starter/commit/3bc54b3))
- Adjust readme cover ([e6acbb2](https://github.com/stacksjs/ts-starter/commit/e6acbb2))

### ❤️ Contributors

- Chris <chrisbreuer93@gmail.com>
