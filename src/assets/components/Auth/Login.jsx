import { useState } from "react";

const Login = ({ handleLogin }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const submitHandler = (e) => {
    e.preventDefault();
    handleLogin(email, password);
    setEmail("");
    setPassword("");
  };

  return (
    <div className="flex h-screen w-screen items-center justify-center bg-[var(--text-black-100)]">
      <div className="w-full max-w-md p-8 sm:p-12 bg-white rounded-2xl shadow-lg">
        {/* Github Repo Button */}
        {/* <div className="text-center mb-4">
          <a
            href="https://github.com/uttam002600/Employee-Management-System"
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 bg-blue-500 text-white font-semibold rounded-lg hover:bg-blue-600 transition duration-300 shadow-md"
          >
            Github Repo
          </a>
        </div> */}

        <h1 className="text-2xl sm:text-3xl font-semibold text-center text-emerald-700 mb-4">
          Log In
        </h1>

        {/* Sample Credentials Info */}
        <p className="text-center text-gray-600 text-sm mb-4">
          For sample employee email: <b className="text-black">e1@e.com</b>,
          admin email: <b className="text-black">admin@me.com</b>
          <br /> Password for all: <b className="text-black">123</b> (Read{" "}
          <b className="text-black">README.md</b> file for more)
        </p>

        <form onSubmit={submitHandler} className="flex flex-col">
          <input
            className="w-full mb-4 p-3 border-2 border-emerald-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-transparent placeholder-gray-400 text-white"
            type="email"
            required
            placeholder="Enter your Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            className="w-full mb-6 p-3 border-2 border-emerald-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-transparent placeholder-gray-400 text-white"
            type="password"
            required
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button
            className="w-full py-3 bg-emerald-500 text-white font-semibold rounded-lg hover:bg-emerald-600 transition duration-300 shadow-lg"
            type="submit"
          >
            Log In
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
