import { useEffect, useState } from "react";

function App() {
  const [password, setPassword] = useState("");
  const [length, setLength] = useState(16);

  const [uppercase, setUppercase] = useState(true);
  const [lowercase, setLowercase] = useState(true);
  const [numbers, setNumbers] = useState(true);
  const [symbols, setSymbols] = useState(true);
  const [copied, setCopied] = useState(false);

  const generatePassword = () => {
    let characterPool = "";

    const upperChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const lowerChars = "abcdefghijklmnopqrstuvwxyz";
    const numberChars = "0123456789";
    const symbolChars = "!@#$%^&*()_+-=[]{}|;:,.<>?";

    if (uppercase) characterPool += upperChars;
    if (lowercase) characterPool += lowerChars;
    if (numbers) characterPool += numberChars;
    if (symbols) characterPool += symbolChars;

    if (!characterPool) {
      setPassword("");
      alert("Please select at least one option");
      return;
    }

    let generatedPassword = "";

    for (let i = 0; i < length; i++) {
      const randomIndex = Math.floor(Math.random() * characterPool.length);

      generatedPassword += characterPool[randomIndex];
    }

    setPassword(generatedPassword);
  };

  const copyPassword = async () => {
    if (!password) return;

    await navigator.clipboard.writeText(password);

    setCopied(true);

    setTimeout(() => {
      setCopied(false);
    }, 2000);
  };

  const getStrength = () => {
    let score = 0;

    if (length >= 8) score++;
    if (length >= 12) score++;

    if (uppercase) score++;
    if (lowercase) score++;
    if (numbers) score++;
    if (symbols) score++;

    if (score <= 2) {
      return {
        text: "Weak",
        width: "25%",
        color: "bg-red-500",
      };
    }

    if (score <= 4) {
      return {
        text: "Medium",
        width: "60%",
        color: "bg-yellow-500",
      };
    }

    return {
      text: "Strong",
      width: "100%",
      color: "bg-green-500",
    };
  };

  const strength = getStrength();

  return (
    <div className="min-h-screen bg-[#121620] flex items-center justify-center p-4">
      <div className="w-full max-w-lg rounded-2xl bg-[#1a1f2e] p-6 shadow-xl">
        <h1 className="text-2xl sm:text-3xl font-bold text-white">
          SecurePass Generator
        </h1>

        <p className="mt-2 text-sm sm:text-base text-gray-400">
          Generate strong and secure passwords instantly.
        </p>

        {/* Password Display */}
        <div className="mt-6 flex flex-col sm:flex-row gap-2">
          <input
            type="text"
            value={password}
            readOnly
            className="flex-1 rounded-lg bg-[#121620] px-4 py-3 text-white outline-none font-mono"
          />

          <button
            onClick={copyPassword}
            className="rounded-lg bg-blue-600 px-4 py-3 font-medium text-white hover:bg-blue-700"
          >
            {copied ? "Copied!" : "Copy"}
          </button>
        </div>

        {/* Length */}
        <div className="mt-6">
          <div className="flex justify-between text-white">
            <span>Password Length</span>
            <span>{length}</span>
          </div>

          <input
            type="range"
            min="4"
            max="50"
            value={length}
            onChange={(e) => setLength(Number(e.target.value))}
            className="mt-3 w-full"
          />
        </div>

        {/* Options */}
        <div className="mt-6 grid grid-cols-2 gap-4 text-white">
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={uppercase}
              onChange={() => setUppercase(!uppercase)}
            />
            Uppercase
          </label>

          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={lowercase}
              onChange={() => setLowercase(!lowercase)}
            />
            Lowercase
          </label>

          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={numbers}
              onChange={() => setNumbers(!numbers)}
            />
            Numbers
          </label>

          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={symbols}
              onChange={() => setSymbols(!symbols)}
            />
            Symbols
          </label>
        </div>

        {/* Strength */}
        <div className="mt-6">
          <div className="flex justify-between text-white">
            <span>Strength</span>
            <span
              className={`font-semibold ${
                strength.text === "Weak"
                  ? "text-red-400"
                  : strength.text === "Medium"
                    ? "text-yellow-400"
                    : "text-green-400"
              }`}
            >
              {strength.text}
            </span>
          </div>

          <div className="mt-2 h-2 rounded-full bg-[#121620]">
            <div
              className={`h-2 rounded-full ${strength.color}`}
              style={{ width: strength.width }}
            />
          </div>
        </div>

        {/* Generate Button */}
        <button
          onClick={generatePassword}
          className="mt-6 w-full rounded-lg bg-blue-600 py-3 font-semibold text-white hover:bg-blue-700"
        >
          Generate Password
        </button>

        {/* Footer */}
        <div className="mt-8 border-t border-gray-700 pt-6 text-center">
          <p className="text-white font-medium">MD Yasin Ali</p>

          <p className="text-gray-400">yashinkhan9823@gmail.com</p>

          <a
            href="https://digitalheroesco.com"
            target="_blank"
            rel="noreferrer"
            className="mt-4 inline-block rounded-lg bg-white px-4 py-2 font-medium text-black hover:bg-gray-200"
          >
            Built for Digital Heroes
          </a>
        </div>
      </div>
    </div>
  );
}

export default App;
