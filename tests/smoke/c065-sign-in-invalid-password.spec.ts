// C65 – User is not able to sign in with a registered email and an invalid password
// Area: Sign In. Source: TestRail project Conduit, case export of 21/10/2026 (priority High).
// TestRail has the title only (checklist case, no steps). The title is the expected result.
//
// Behavior checked on the real site (24/12/2026):
//   - POST /api/users/login answers 422 with { errors: { "email or password": "is invalid" } }.
//   - The page stays on /user/login and shows "email or password: is invalid" in .error-messages.
//   - No token is saved and the header still shows "Sign in" and "Sign up".
//   Note: C67 expects a different message ("Entered Invalid password! ..."); the real site does not
//   show it. That belongs to C67, not to this test.

import { smokeCase } from '../../support/smoke-case';
import { expect } from '../../support/fixtures';
import { Header } from '../../pages/header';
import { SignInPage } from '../../pages/sign-in-page';
import { invalidPasswordAccepted, invalidPasswordWithoutMessage } from '../../mutants/sign-in';

smokeCase(
  'C65',
  'User is not able to sign in with a registered email and an invalid password',
  // [Paulo] keep at least one of the two candidate mutants.
  { mutants: [invalidPasswordAccepted, invalidPasswordWithoutMessage] },
  async ({ page, user }) => {
    const header = new Header(page);
    const signIn = new SignInPage(page);
    await signIn.open();
    await signIn.signIn(user.email, 'Wrong-password-1');
    await expect(signIn.errors).toContainText('email or password');
    await expect(signIn.errors).toContainText('is invalid');
    await expect(page).toHaveURL(/\/login\/?$/);
    await expect(header.userLink(user.username)).not.toBeVisible();
  },
);
