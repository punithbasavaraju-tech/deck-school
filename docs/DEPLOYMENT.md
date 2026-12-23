# Putting DECK SCHOOL online

GitHub Pages hosts the app for free. `.github/workflows/deploy.yml` does the work: every push to `main` runs all checks, and only a build that passes goes online. Pull requests run the same checks without deploying.

## Set it up once

1. Create a repository on GitHub. With a free account it must be **public** for Pages to work. The code is then public, but the learner's progress and songs never leave their own device.
2. Open **Settings**, then **Pages**. Under **Build and deployment**, set **Source** to **GitHub Actions**.
3. Push the code:

   ```bash
   git remote add origin https://github.com/<you>/<repository>.git
   git push -u origin main
   ```

4. Open the **Actions** tab and wait for **Check and deploy** to turn green. The address is `https://<you>.github.io/<repository>/`.

If the first run failed because Pages was not switched on yet, do step 2 and choose **Re-run all jobs**.

No address needs changing in the code. The build uses relative paths and `#` routes, so it works under any repository name, at a custom domain or on another static host. For another host, run `npm run build` and upload `dist/`.

## Check it after a release

- Open a lesson, reload it, and see that the same lesson returns.
- Open **Settings**, save the music, switch the internet off and open the app again.
- On a phone, use the browser menu to install it or add it to the home screen.

## How updates reach learners

`sw.js` keeps a copy of the app on the device, so it opens without internet. After a new release, learners see "A new version of DECK SCHOOL is ready" the next time they open the app, and it changes when they choose **Update now**. Progress and songs are stored separately and stay.

Offline use needs `https` or `localhost`. It is off in `npm run dev` and in the review copy; use `npm run build` and `npm run preview` to try it.
