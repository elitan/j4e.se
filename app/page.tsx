export default function Home() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Johan Eliasson</h1>

      <p>
        Developer. Builder. Maker.
      </p>

      <p>
        I build things on the internet.
      </p>

      <div className="pt-4">
        <h2 className="text-lg font-bold mb-2">Find me online</h2>
        <ul className="space-y-1">
          <li>
            <a
              href="https://x.com/your-handle"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
            >
              x.com/your-handle
            </a>
          </li>
          <li>
            <a
              href="https://linkedin.com/in/your-profile"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
            >
              linkedin.com/in/your-profile
            </a>
          </li>
        </ul>
      </div>
    </div>
  );
}
