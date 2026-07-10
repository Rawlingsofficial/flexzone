import RideApprovedClient from "@/components/RideApprovedClient";

export default function Home(): JSX.Element {
  return (
    <main className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <header className="mb-12 text-center">
          <h1 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
            Driving Test Result Generator
          </h1>
          <p className="mt-4 text-lg text-gray-600">
            Fill in the candidate's details to preview and send their official
            DVSA test result email.
          </p>
        </header>

        <RideApprovedClient />
      </div>
    </main>
  );
}
