import Link from 'next/link'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Header */}
        <header className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-4">
            Financial Decision Copilot
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            AI-powered financial decision and compliance copilot for startups
            and small businesses. Make the right financial decision at the right
            time.
          </p>
        </header>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
            <div className="text-4xl mb-4">📊</div>
            <h2 className="text-xl font-semibold mb-2">Cash Flow Analysis</h2>
            <p className="text-gray-600">
              Real-time analysis of your cash flow health, burn rate, and
              runway with predictive insights.
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
            <div className="text-4xl mb-4">⚠️</div>
            <h2 className="text-xl font-semibold mb-2">Risk Prediction</h2>
            <p className="text-gray-600">
              Identify financial and compliance risks before they occur with
              30/60/90-day forecasts.
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
            <div className="text-4xl mb-4">🎯</div>
            <h2 className="text-xl font-semibold mb-2">Actionable Insights</h2>
            <p className="text-gray-600">
              Get clear, founder-friendly recommendations on what to do next,
              prioritized for survival.
            </p>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <Link
            href="/auth"
            className="inline-block bg-blue-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-700 transition-colors shadow-lg"
          >
            Get Started
          </Link>
        </div>

        {/* How It Works */}
        <div className="mt-24 bg-white rounded-lg shadow-lg p-8 border border-gray-200">
          <h2 className="text-3xl font-bold text-center mb-8">
            How It Works
          </h2>
          <div className="grid md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600 mb-2">1</div>
              <h3 className="font-semibold mb-2">Connect Your Data</h3>
              <p className="text-sm text-gray-600">
                Import income, expenses, invoices, and compliance deadlines
              </p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600 mb-2">2</div>
              <h3 className="font-semibold mb-2">AI Analysis</h3>
              <p className="text-sm text-gray-600">
                Our AI analyzes your financial health and predicts risks
              </p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600 mb-2">3</div>
              <h3 className="font-semibold mb-2">Get Recommendations</h3>
              <p className="text-sm text-gray-600">
                Receive prioritized actions with clear explanations
              </p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600 mb-2">4</div>
              <h3 className="font-semibold mb-2">Take Action</h3>
              <p className="text-sm text-gray-600">
                Make informed decisions and track outcomes
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
