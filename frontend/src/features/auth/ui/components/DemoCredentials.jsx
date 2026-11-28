const demoAccounts = [
  {
    label: "Demo Admin",
    email: "admin@teamsync.local",
    password: "12345678",
  },
  {
    label: "Demo Employee",
    email: "demo.employee@teamsync.local",
    password: "12345678",
  },
];

export default function DemoCredentials() {
  return (
    <section
      aria-labelledby="demo-accounts-title"
      className="rounded-xl border border-[#6750a4]/40 bg-[#1e1c21]/95 p-5 text-left text-[#e6e0e9] shadow-lg shadow-black/20"
    >
      <div className="mb-4">
        <h2 id="demo-accounts-title" className="text-sm font-semibold text-[#e0d2ff]">
          Explore with a demo account
        </h2>
        <p className="mt-1 text-xs text-[#cbc4d2]">
          Sign in with either account to try the workspace.
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {demoAccounts.map((account) => (
          <div
            key={account.email}
            className="min-w-0 rounded-lg border border-[#2d2b31] bg-[#141218] p-3"
          >
            <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-[#cfbcff]">
              {account.label}
            </h3>
            <dl className="space-y-2 text-xs">
              <div>
                <dt className="text-[#8f8997]">Email</dt>
                <dd className="break-all font-medium text-[#e6e0e9]">{account.email}</dd>
              </div>
              <div>
                <dt className="text-[#8f8997]">Password</dt>
                <dd className="font-mono font-medium text-[#e6e0e9]">{account.password}</dd>
              </div>
            </dl>
          </div>
        ))}
      </div>
    </section>
  );
}
