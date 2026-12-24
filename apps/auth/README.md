# auth.uptonm.dev

The one page where every site on uptonm.dev signs in. It only signs people in
and out: there is no password, and no way to sign up.

## How a site uses it

Send people to `https://auth.uptonm.dev/?redirect_url=<the page they wanted>`.
Clerk's middleware does that by itself when its `signInUrl` is
`https://auth.uptonm.dev/`. Afterwards they get back to that page. Somebody who
is signed in already doesn't notice the detour.

Clerk's scripts in the browser, such as `clerk.redirectToSignIn()`, write the
address behind a `#` instead: `/#/?redirect_url=…`. That works too, and the same
list below counts for it. The page only has to load once more.

**Add a new site to `src/lib/sites.ts` first.** This page only leads back to an
`https` address on a host in that list. Everything else leads to uptonm.dev.

A site that sends somebody straight back here, because it doesn't accept their
session, gets them only once: the page then stops and says so. The usual reason
is that the site refuses sessions without `azp`, as Clerk's `authorizedParties`
does. Clerk may send people back with such a session
([clerk/javascript#9249](https://github.com/clerk/javascript/issues/9249)). Leave
that option out and check `azp` in the site itself.

## Letting an agent in

Clerk sends people to `/oauth-consent` when an agent wants to act for them. The
question there is Clerk's own `<OAuthConsent />`, only styled. The agent's name,
what it gets, the address it leads back to and "Don't allow" must all stay easy
to see: anybody can register an agent, under any name.

In Clerk's dashboard, the address of the consent page has to be
`https://auth.uptonm.dev/oauth-consent`. Without that, Clerk shows its own.

## Settings

| Name                                | What                                               |
| ----------------------------------- | -------------------------------------------------- |
| `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` | The shared Clerk app. Public, and the only setting |

**It has no secret key, and must not get one.** Whoever holds that key can sign
in as anybody, on every site.

In Clerk's dashboard, the app needs Google and "Email verification code" for
signing in, and sign-ups by invitation only.

## Work on it

```bash
bun install
cd apps/auth
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_… bun run dev   # http://localhost:3001
bun run test
```

Use the key of Clerk's development instance. The live key only works on
uptonm.dev. Icons in `public/sites` are 144 pixels wide, or an SVG.
