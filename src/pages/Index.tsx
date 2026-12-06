
import { useRef, useState } from "react";
import { LockKeyhole, ShieldCheck, Code2 } from "lucide-react";
import { useNavigate } from "react-router-dom";

const ACCESS_PIN = "135791";

function Login() {
  const navigate = useNavigate();

  const [pin, setPin] = useState(["", "", "", "", "", ""]);
  const [error, setError] = useState("");

  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const handleChange = (value: string, index: number) => {
    const digit = value.replace(/\D/g, "").slice(-1);

    const updatedPin = [...pin];
    updatedPin[index] = digit;

    setPin(updatedPin);
    setError("");

    if (digit && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLInputElement>,
    index: number
  ) => {
    if (e.key === "Backspace" && !pin[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }

    if (e.key === "ArrowLeft" && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }

    if (e.key === "ArrowRight" && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();

    const pasted = e.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, 6);

    if (!pasted) return;

    const updatedPin = Array.from(
      { length: 6 },
      (_, i) => pasted[i] || ""
    );

    setPin(updatedPin);
    setError("");

    inputRefs.current[Math.min(pasted.length, 5)]?.focus();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const enteredPin = pin.join("");

    if (enteredPin.length !== 6) {
      setError("Please enter your complete 6-digit access PIN.");
      return;
    }

    if (!ACCESS_PIN) {
      setError("Developer access PIN has not been configured.");
      return;
    }

    if (enteredPin !== ACCESS_PIN) {
      setError("Invalid access PIN. Please try again.");
      setPin(["", "", "", "", "", ""]);
      inputRefs.current[0]?.focus();
      return;
    }
    
    navigate("/docs");
  };


  return (
    <div className="min-h-screen flex items-center justify-center bg-[#06152F] px-4">
      <div className="w-full max-w-md">

        {/* Logo / Branding */}
        <div className="text-center mb-10">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-blue-400/20 bg-[#102D55]">
            <Code2 className="h-8 w-8 text-[#2585F5]" />
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-white">
            BNWPay
            <span className="text-[#2585F5]"> Docs</span>
          </h1>

          <p className="mt-2 text-sm text-slate-400">
            Developer Documentation Portal
          </p>
        </div>

        {/* Access Card */}
        <div className="rounded-2xl border border-blue-400/20 bg-[#0B2143] p-7 shadow-2xl sm:p-9">

          <div className="mb-7 text-center">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#163A68]">
              <LockKeyhole className="h-6 w-6 text-[#2585F5]" />
            </div>

            <h2 className="text-xl font-semibold text-white">
              Developer Access
            </h2>

            <p className="mt-2 text-sm leading-6 text-slate-400">
              Enter your 6-digit security PIN to access the
              BNWPay developer documentation.
            </p>
          </div>

          <form onSubmit={handleSubmit}>
            <label className="mb-3 block text-sm font-medium text-slate-300">
              Access PIN
            </label>

            <div className="flex justify-between gap-2">
              {pin.map((digit, index) => (
                <input
                  key={index}
                  ref={(el) => {
                    inputRefs.current[index] = el;
                  }}
                  type="password"
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleChange(e.target.value, index)}
                  onKeyDown={(e) => handleKeyDown(e, index)}
                  onPaste={handlePaste}
                  className="h-14 w-full rounded-xl border border-blue-900 bg-[#06152F] text-center text-xl font-bold text-white outline-none transition focus:border-[#2585F5] focus:ring-2 focus:ring-blue-500/20"
                />
              ))}
            </div>

            {error && (
              <p className="mt-3 text-sm text-red-400">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-[#1769D2] py-3.5 font-semibold text-white transition hover:bg-[#2585F5] active:scale-[0.99]"
            >
              <ShieldCheck size={18} />
              Access Documentation
            </button>
          </form>

          <div className="mt-7 border-t border-blue-400/20 pt-5">
            <p className="text-center text-xs text-slate-400">
              Restricted access · Authorized developers only
            </p>
          </div>
        </div>

        <p className="mt-7 text-center text-xs text-slate-500">
          © {new Date().getFullYear()} BNWPay. Developer Portal.
        </p>
      </div>
    </div>
  );
}

export default Login;
