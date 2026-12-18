# Rachel’s portfolio

Edit the React app in `src/` and static files in `public/` here. The published site is https://codingmonkey17.github.io/.

## Develop locally

Use Node.js 24 and run `npm ci --ignore-scripts`, then `npm start`.
The project uses legacy peer dependency resolution for React 16.

## Publish a change

1. Create a branch from the latest `master` and commit your changes.
2. Push the branch and open a pull request against `master`.
3. Wait for **Test and build** to pass. Review the change and merge.

GitHub Actions tests the merged commit and publishes its freshly built `build/` directory to Pages. Keep build output out of Git. Check the Portfolio workflow under Actions for deployment results. To retry, run the workflow on `master`. To roll back, revert the change through a pull request.

To run the checks locally, use `CI=true npm test -- --watchAll=false --runInBand` and `CI=false npm run build`.

## Migration

Use **Create a merge commit** for the initial migration PR to retain both repositories’ histories. Pages must use GitHub Actions as its publishing source.
