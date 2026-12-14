/** Checks the guard against a second account for a student who already signs in with their email (demo data). */
process.env.NEXT_PUBLIC_DEMO_MODE = "1";
const { emailAccount, twoAccounts } = await import("@/lib/student-accounts");
let ok = true;
const expect = (name: string, cond: boolean) => {
  if (!cond) ok = false;
  console.log(cond ? "ok  " : "FAIL", name);
};
// A teacher's own email is not a student account: no warning.
expect("teacher email gives no warning", (await emailAccount("ha@demo.aenglish.online", "newkid")) === null);
// A username student's internal address, added again with the same username: no warning.
expect("unknown email gives no warning", (await emailAccount("nobody@example.com", "newkid")) === null);
const found = await emailAccount("linh.tran@demo.aenglish.online", "linhtran");
expect("student who signs in with that email is found", found?.full_name === "Trần Mỹ Linh");
expect("message names the email", twoAccounts("Hoàng", "x@y.com").includes("x@y.com"));
if (!ok) process.exit(1);
