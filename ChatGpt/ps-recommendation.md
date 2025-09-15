You’re running into a **PowerShell execution policy** restriction.

The key part of the error:

```
yarn : File d:\Program Files\nodejs\yarn.ps1 cannot be loaded because running scripts is disabled on this system.
```

PowerShell is blocking the execution of `yarn.ps1` because the system policy does not allow running scripts by default.

---

### ✅ Fix Options

#### 1. Run with `npx` instead of `yarn`

If you just want to run Hardhat tests without dealing with PowerShell policies:

```powershell
npx hardhat test
```

This works because `npx` directly invokes the package without calling the Yarn PowerShell script.

---

#### 2. Use `yarn` via `cmd.exe` instead of PowerShell

Run:

```powershell
cmd /c "yarn hardhat test"
```

This bypasses PowerShell’s script restriction.

---

#### 3. Change PowerShell execution policy (if you want to keep using `yarn`)

Open PowerShell **as Administrator** and run:

```powershell
Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned
```

Then confirm with `Y`.
This allows locally created scripts (like Yarn’s `.ps1` shim) to run, while still protecting against unsigned remote scripts.

You can check the current policy with:

```powershell
Get-ExecutionPolicy -List
```

---

⚠️ **Note**: Changing execution policy lowers restrictions. The safest route (especially if you don’t want to touch system policies) is to just use `npx hardhat test`.

---

👉 Do you want me to walk you through the **execution policy change** (permanent fix), or would you prefer the **quick workaround** (`npx`/`cmd`) so you don’t have to change PowerShell settings?
