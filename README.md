# MyWorld

A desktop workbench for video and world model research.

Researchers work in a local workspace folder and see everything a project has generated without
leaving the app. Planned features, in order:

- **Results board**: open a workspace folder, browse its videos and images in a grid and compare
  videos side by side.
- **Agent**: ask an embedded agent to change code and run experiments in the workspace, and see the
  outputs arrive on the results board.
- **Hosted model providers** (later): run a prompt against commercial video and world model APIs
  from inside the app, mainly to produce baselines for comparison.

## Status

Early development. The Electron app scaffold, tests and CI are in place; none of the features above
is usable yet.

## Local setup

Requires Node.js 22 (the version CI uses) and npm.

```bash
git clone https://github.com/zhexinlou/myworld.git
cd myworld/desktop
npm install
npm run dev
```

Before sending a change, run the same checks as CI:

```bash
npm run lint
npm run typecheck
npm test
```

See [desktop/README.md](desktop/README.md) for the code layout and build commands.

## License

Copyright 2026 zhexinlou.

Licensed under the [Apache License, Version 2.0](LICENSE).
