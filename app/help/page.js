export default function HelpPage() {
  return (
    <div className="max-w-3xl mx-auto py-10 px-5">
      <h1 className="text-3xl font-bold mb-6">Help & Support</h1>

      <p className="text-lg leading-7 mb-4">
        Welcome to the Help page for Link-Shortner. Here you’ll find answers to common
        questions and guidance on how to use the tool effectively.
      </p>

      <h2 className="text-2xl font-semibold mt-6 mb-3">How to Use Link-Shortner</h2>
      <ul className="list-disc ml-6 text-lg leading-7 mb-4">
        <li>Paste your long URL into the input box on the home page.</li>
        <li>Click the <strong>Shorten</strong> button to generate a short URL.</li>
        <li>Copy the generated short link and share it anywhere.</li>
      </ul>

      <h2 className="text-2xl font-semibold mt-6 mb-3">Common Issues</h2>
      <ul className="list-disc ml-6 text-lg leading-7 mb-4">
        <li>
          <strong>“Invalid URL” Error:</strong> Make sure the URL starts with
          <code className="px-1 bg-gray-200 rounded">http://</code> or
          <code className="px-1 bg-gray-200 rounded">https://</code>.
        </li>
        <li>
          <strong>Short link not working:</strong> It may have expired or been removed.
        </li>
        <li>
          <strong>Slow response:</strong> Check your internet connection or try again later.
        </li>
      </ul>

      <h2 className="text-2xl font-semibold mt-6 mb-3">Frequently Asked Questions</h2>
      <ul className="list-disc ml-6 text-lg leading-7 mb-4">
        <li><strong>Is it free?</strong> Yes, Link-Shortner is completely free to use.</li>
        <li><strong>Do links expire?</strong> That depends on your backend logic; typically they don't unless configured.</li>
        <li><strong>Can I track clicks?</strong> Tracking is not included by default but can be added easily.</li>
      </ul>

      <h2 className="text-2xl font-semibold mt-6 mb-3">Need More Help?</h2>
      <p className="text-lg leading-7">
        If you still face issues, feel free to reach out to support or open a ticket through
        your project's repository.
      </p>
    </div>
  );
}
