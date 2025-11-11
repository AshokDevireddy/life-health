export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative bg-white px-6 py-20 lg:px-8 border-b border-gray-200">
        <div className="mx-auto max-w-7xl">
          {/* AgentSpace Logo/Brand */}
          <div className="mb-12">
            <h1 className="text-6xl font-black tracking-tight text-gray-900 lg:text-7xl">
              AgentSpace
            </h1>
          </div>

          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16 items-center">
            {/* Left side - Text */}
            <div className="space-y-8">
              <div className="inline-block rounded-full border border-gray-300 bg-white px-4 py-2 text-sm">
                Life & Health
              </div>
              <h2 className="text-5xl font-serif leading-tight tracking-tight text-gray-900 lg:text-6xl">
                Streamline L&H case processing
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                Structure APS packets, compare policy terms, & maintain compliance audit trails
                —accurately & efficiently.
              </p>
              <div>
                <a
                  href="https://cal.com/ashok-devireddy/30min"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-lg bg-gray-900 px-8 py-4 text-base font-medium text-white transition-all hover:bg-gray-800 hover:shadow-lg"
                >
                  <span className="mr-2">→</span>
                  Schedule a demo
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <span className="text-lg text-gray-600">Backed by</span>
                <div className="flex items-center space-x-2 rounded-md bg-orange-500 px-3 py-2">
                  <span className="text-xl font-bold text-white">Y</span>
                  <span className="text-lg font-semibold text-white">Combinator</span>
                </div>
              </div>
            </div>

            {/* Right side - Mock interface matching FurtherAI */}
            <div className="relative">
              <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-xl">
                {/* Header */}
                <div className="mb-4 flex items-center justify-between border-b border-gray-100 pb-3">
                  <h3 className="text-lg font-semibold text-gray-900">
                    Life & Health Processing
                  </h3>
                  <button className="flex items-center space-x-2 rounded-lg border border-blue-400 bg-white px-3 py-1.5 text-sm text-blue-500 hover:bg-blue-50">
                    <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                      <circle cx="10" cy="10" r="3" />
                    </svg>
                    <span>Life & Health Workflows</span>
                    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                </div>

                {/* Blue instruction box */}
                <div className="mb-4 rounded-xl bg-blue-500 p-4 text-white shadow-sm">
                  <p className="text-xs leading-relaxed">
                    List all applicants who are under the minimum eligible age per plan
                    rules, cite the plan rule, & flag any missing proof-of-age documents.
                  </p>
                </div>

                {/* Output section with icon */}
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <div className="flex h-6 w-6 items-center justify-center rounded-full bg-orange-500">
                      <svg className="h-3 w-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <circle cx="10" cy="10" r="2" />
                      </svg>
                    </div>
                    <span className="font-semibold text-gray-900">Table Output</span>
                  </div>

                  {/* Table */}
                  <div className="overflow-hidden rounded-lg border border-gray-200 bg-white">
                    <table className="w-full text-left text-xs">
                      <thead className="border-b border-gray-200 bg-gray-50">
                        <tr>
                          <th className="px-3 py-2 text-[0.65rem] font-semibold uppercase text-gray-600">Applicant Name</th>
                          <th className="px-3 py-2 text-[0.65rem] font-semibold uppercase text-gray-600">Age</th>
                          <th className="px-3 py-2 text-[0.65rem] font-semibold uppercase text-gray-600">Plan Rule Citation</th>
                          <th className="px-3 py-2 text-[0.65rem] font-semibold uppercase text-gray-600">Proof of Age Provided</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100">
                        <tr className="hover:bg-gray-50">
                          <td className="px-3 py-2 text-[0.7rem] text-gray-700">John Smith</td>
                          <td className="px-3 py-2 text-[0.7rem] text-gray-700">16</td>
                          <td className="px-3 py-2 text-[0.7rem] text-gray-700">Rule 2.1: Minimum age is 18</td>
                          <td className="px-3 py-2 text-[0.7rem] font-semibold text-red-600">Missing</td>
                        </tr>
                        <tr className="hover:bg-gray-50">
                          <td className="px-3 py-2 text-[0.7rem] text-gray-400">Emma Davis</td>
                          <td className="px-3 py-2 text-[0.7rem] text-gray-400">17</td>
                          <td className="px-3 py-2 text-[0.7rem] text-gray-400">Rule 2.1: Minimum age is 18</td>
                          <td className="px-3 py-2 text-[0.7rem] text-gray-400">Provided</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  {/* Bulleted List Output */}
                  <div className="text-xs text-gray-400">
                    Bulleted List Output
                  </div>

                  {/* Chat/Ask input */}
                  <div className="flex items-center space-x-2 rounded-lg border-2 border-orange-400 bg-white p-2">
                    <div className="flex h-7 w-7 items-center justify-center rounded-full bg-gray-200">
                      <svg className="h-4 w-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                    </div>
                    <input
                      type="text"
                      placeholder="Ask anything about your documents..."
                      className="flex-1 bg-transparent text-xs text-gray-600 placeholder-gray-400 outline-none"
                      disabled
                    />
                    <button className="flex items-center space-x-1 rounded-lg bg-orange-500 px-3 py-1.5 text-xs font-semibold text-white">
                      <span>Ask</span>
                      <svg className="h-3 w-3" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
                      </svg>
                    </button>
                  </div>

                  {/* Proof of age missing indicator */}
                  <div className="flex items-center space-x-2 text-[0.65rem] text-gray-400">
                    <div className="h-1 w-1 rounded-full bg-gray-300"></div>
                    <span>Proof of age: Missing</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Built to clear bottlenecks */}
      <section className="bg-gray-900 px-6 py-20 text-white lg:px-8 border-b border-gray-800">
        <div className="mx-auto max-w-7xl text-center">
          <h2 className="mb-6 text-4xl font-serif tracking-tight lg:text-5xl">
            Built to clear life & health bottlenecks
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-gray-400">
            Structure applications & censuses, compare riders, & verify eligibility without
            the back & forth.
          </p>
        </div>
      </section>

      {/* Application & Medical Record Processing */}
      <section className="bg-gray-900 px-6 py-20 lg:px-8 border-b border-gray-800">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16 items-center">
            {/* Left side - Text */}
            <div className="space-y-6 text-white">
              <h2 className="text-4xl font-serif tracking-tight">
                Application & Medical Record Processing
              </h2>
              <p className="text-lg text-gray-400 leading-relaxed">
                Turn applications, census files, & medical evidence into validated underwriting
                packets. Flag missing data & assemble complete case files.
              </p>
              <div className="mt-8 space-y-4">
                <div className="rounded-lg bg-gray-800 p-6">
                  <h3 className="mb-2 text-lg font-semibold">Outcome</h3>
                  <p className="text-gray-400">
                    Double-digit lift in first-pass completeness; fewer intake errors.
                  </p>
                </div>
              </div>
            </div>

            {/* Right side - Table with angled PDF */}
            <div className="relative mr-24">
              <div className="rounded-2xl border border-gray-700 bg-white p-5 shadow-2xl">
                {/* Header */}
                <div className="mb-3 text-[0.6rem] font-semibold text-gray-500">
                  MediSure_MedicalRecords_Proc_2025.pdf
                </div>

                {/* Table showing extracted data */}
                <div className="overflow-hidden rounded-lg border border-gray-200">
                  <table className="w-full text-left text-xs">
                    <thead className="border-b border-gray-200 bg-gray-50">
                      <tr>
                        <th className="px-2 py-1.5 text-[0.55rem] font-semibold uppercase text-gray-600">Applicant Name</th>
                        <th className="px-2 py-1.5 text-[0.55rem] font-semibold uppercase text-gray-600">DOB</th>
                        <th className="px-2 py-1.5 text-[0.55rem] font-semibold uppercase text-gray-600">Gender</th>
                        <th className="px-2 py-1.5 text-[0.55rem] font-semibold uppercase text-gray-600">Policy Type</th>
                        <th className="px-2 py-1.5 text-[0.55rem] font-semibold uppercase text-gray-600">Medical Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 text-gray-700">
                      <tr className="hover:bg-gray-50">
                        <td className="px-2 py-1.5 text-[0.65rem]">John Doe</td>
                        <td className="px-2 py-1.5 text-[0.65rem]">1985-06-09</td>
                        <td className="px-2 py-1.5 text-[0.65rem]">Male</td>
                        <td className="px-2 py-1.5 text-[0.65rem]">
                          <span className="rounded bg-red-100 px-1.5 py-0.5 text-[0.6rem] text-red-700">Life</span>
                        </td>
                        <td className="px-2 py-1.5 text-[0.65rem]">
                          <span className="rounded bg-green-100 px-1.5 py-0.5 text-[0.6rem] text-green-700">Approved</span>
                        </td>
                      </tr>
                      <tr className="hover:bg-gray-50">
                        <td className="px-2 py-1.5 text-[0.65rem]">Jane Smith</td>
                        <td className="px-2 py-1.5 text-[0.65rem]">1992-05-19</td>
                        <td className="px-2 py-1.5 text-[0.65rem]">Female</td>
                        <td className="px-2 py-1.5 text-[0.65rem]">Health</td>
                        <td className="px-2 py-1.5 text-[0.65rem]">
                          <span className="rounded bg-orange-100 px-1.5 py-0.5 text-[0.6rem] text-orange-700">Pending</span>
                        </td>
                      </tr>
                      <tr className="hover:bg-gray-50">
                        <td className="px-2 py-1.5 text-[0.65rem]">David Lee</td>
                        <td className="px-2 py-1.5 text-[0.65rem]">2005-09-01</td>
                        <td className="px-2 py-1.5 text-[0.65rem]">Male</td>
                        <td className="px-2 py-1.5 text-[0.65rem]">
                          <span className="rounded bg-red-100 px-1.5 py-0.5 text-[0.6rem] text-red-700">Life</span>
                        </td>
                        <td className="px-2 py-1.5 text-[0.65rem]">
                          <span className="rounded bg-red-100 px-1.5 py-0.5 text-[0.6rem] text-red-700">Declined</span>
                        </td>
                      </tr>
                      <tr className="hover:bg-gray-50">
                        <td className="px-2 py-1.5 text-[0.65rem]">Priya Kumar</td>
                        <td className="px-2 py-1.5 text-[0.65rem]">1978-09-23</td>
                        <td className="px-2 py-1.5 text-[0.65rem]">Female</td>
                        <td className="px-2 py-1.5 text-[0.65rem]">Health</td>
                        <td className="px-2 py-1.5 text-[0.65rem]">
                          <span className="rounded bg-green-100 px-1.5 py-0.5 text-[0.6rem] text-green-700">Approved</span>
                        </td>
                      </tr>
                      <tr className="hover:bg-gray-50">
                        <td className="px-2 py-1.5 text-[0.65rem]">Ahmed Hassan</td>
                        <td className="px-2 py-1.5 text-[0.65rem]">1995-12-30</td>
                        <td className="px-2 py-1.5 text-[0.65rem]">Male</td>
                        <td className="px-2 py-1.5 text-[0.65rem]">
                          <span className="rounded bg-red-100 px-1.5 py-0.5 text-[0.6rem] text-red-700">Life</span>
                        </td>
                        <td className="px-2 py-1.5 text-[0.65rem]">
                          <span className="rounded bg-orange-100 px-1.5 py-0.5 text-[0.6rem] text-orange-700">Pending</span>
                        </td>
                      </tr>
                      <tr className="hover:bg-gray-50">
                        <td className="px-2 py-1.5 text-[0.65rem]">Maria Chen</td>
                        <td className="px-2 py-1.5 text-[0.65rem]">
                          <span className="bg-red-100">1999-07-06</span>
                        </td>
                        <td className="px-2 py-1.5 text-[0.65rem]">Female</td>
                        <td className="px-2 py-1.5 text-[0.65rem]">Health</td>
                        <td className="px-2 py-1.5 text-[0.65rem]">
                          <span className="rounded bg-red-100 px-1.5 py-0.5 text-[0.6rem] text-red-700">Declined</span>
                        </td>
                      </tr>
                      <tr className="hover:bg-gray-50">
                        <td className="px-2 py-1.5 text-[0.65rem]">Samuel Green</td>
                        <td className="px-2 py-1.5 text-[0.65rem]">1976-03-27</td>
                        <td className="px-2 py-1.5 text-[0.65rem]">Male</td>
                        <td className="px-2 py-1.5 text-[0.65rem]">
                          <span className="rounded bg-red-100 px-1.5 py-0.5 text-[0.6rem] text-red-700">Life</span>
                        </td>
                        <td className="px-2 py-1.5 text-[0.65rem]">
                          <span className="rounded bg-green-100 px-1.5 py-0.5 text-[0.6rem] text-green-700">Approved</span>
                        </td>
                      </tr>
                      <tr className="hover:bg-gray-50">
                        <td className="px-2 py-1.5 text-[0.65rem]">Ellie John</td>
                        <td className="px-2 py-1.5 text-[0.65rem]">1977-01-14</td>
                        <td className="px-2 py-1.5 text-[0.65rem]">Female</td>
                        <td className="px-2 py-1.5 text-[0.65rem]">Health</td>
                        <td className="px-2 py-1.5 text-[0.65rem]">
                          <span className="rounded bg-red-100 px-1.5 py-0.5 text-[0.6rem] text-red-700">Declined</span>
                        </td>
                      </tr>
                      <tr className="hover:bg-gray-50">
                        <td className="px-2 py-1.5 text-[0.65rem]">Miguel Dimitri</td>
                        <td className="px-2 py-1.5 text-[0.65rem]">1984-08-11</td>
                        <td className="px-2 py-1.5 text-[0.65rem]">Male</td>
                        <td className="px-2 py-1.5 text-[0.65rem]">
                          <span className="rounded bg-red-100 px-1.5 py-0.5 text-[0.6rem] text-red-700">Life</span>
                        </td>
                        <td className="px-2 py-1.5 text-[0.65rem]">
                          <span className="rounded bg-orange-100 px-1.5 py-0.5 text-[0.6rem] text-orange-700">Pending</span>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                {/* Angled PDF to the side */}
                <div className="absolute -right-32 bottom-8 w-72 origin-bottom-right transform rotate-12">
                  <div className="rounded-lg bg-white p-4 shadow-2xl border border-gray-300">
                    <div className="mb-2 text-[0.5rem] italic text-gray-600">Loyal American Life Insurance Company</div>
                    <div className="space-y-1 text-[0.4rem] leading-tight text-gray-700">
                      <div className="font-semibold">FORM OF PAPERS</div>
                      <div className="bg-yellow-100 p-0.5">Application for Insurance - Medical examination...</div>
                      <div className="p-0.5">Policy Effective Date</div>
                      <div className="bg-yellow-100 p-0.5">Modified Benefit plan</div>
                      <div className="p-0.5">Age - At Nearest Birthday</div>
                      <div className="bg-yellow-100 p-0.5">Whole Life Policy</div>
                      <div className="p-0.5 opacity-60">Coverage and terms of the policy...</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Policy Check & Comparison */}
      <section className="bg-gray-900 px-6 py-20 lg:px-8 border-b border-gray-800">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16 items-center">
            {/* Left side - Text */}
            <div className="space-y-6 text-white">
              <h2 className="text-4xl font-serif tracking-tight">
                Policy Check & Comparison
              </h2>
              <p className="text-lg text-gray-400 leading-relaxed">
                Compare policy versions, riders, & exclusions side by side with precise
                redlining. Jump directly to changed wording.
              </p>
              <div className="mt-8">
                <div className="text-5xl font-serif mb-4">~95%</div>
                <p className="text-gray-400">Faster comparisons.</p>
                <button className="mt-6 inline-flex items-center text-blue-400 hover:text-blue-300">
                  Case Study →
                </button>
              </div>
            </div>

            {/* Right side - PDF Comparison */}
            <div className="relative">
              <div className="rounded-2xl border border-gray-700 bg-white p-8 shadow-2xl">
                {/* Toggle buttons */}
                <div className="mb-6 flex justify-end space-x-2">
                  <button className="rounded-lg bg-blue-500 px-4 py-2 text-sm font-medium text-white">
                    Match
                  </button>
                  <button className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm text-gray-900">
                    Mismatch
                  </button>
                </div>

                {/* Comparison view */}
                <div className="grid grid-cols-2 gap-4">
                  {/* Match document */}
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <div className="flex h-6 w-6 items-center justify-center rounded-full bg-green-500">
                        <svg className="h-4 w-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <span className="text-sm font-medium text-gray-900">Match</span>
                    </div>
                    <div className="rounded-lg border border-gray-200 bg-white p-3 shadow-sm">
                      <div className="mb-2 flex items-center space-x-2 border-b border-gray-100 pb-2">
                        <div className="text-xs text-gray-500">📄 Quote 2 - Chubb</div>
                      </div>
                      <div className="space-y-2 text-xs text-gray-600">
                        <div className="rounded bg-gray-50 p-2 blur-sm">Lorem ipsum content</div>
                        <div className="rounded bg-gray-50 p-2 blur-sm">Policy details...</div>
                        <div className="rounded border-2 border-blue-400 bg-white p-2">
                          <div className="font-medium">Applicant Name:</div>
                          <div className="text-gray-900">TOWN OF DANVILLE</div>
                          <div className="font-medium mt-1">Applicant Address:</div>
                          <div className="text-gray-900">60 N Wagner St</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Mismatch document */}
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <div className="flex h-6 w-6 items-center justify-center rounded-full bg-red-500">
                        <svg className="h-4 w-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </div>
                      <span className="text-sm font-medium text-gray-900">Mismatch</span>
                    </div>
                    <div className="rounded-lg border border-gray-200 bg-white p-3 shadow-sm">
                      <div className="mb-2 flex items-center space-x-2 border-b border-gray-100 pb-2">
                        <div className="text-xs text-gray-500">📄 Policy Forms 2 - Chubb</div>
                      </div>
                      <div className="space-y-2 text-xs text-gray-600">
                        <div className="rounded bg-gray-50 p-2 blur-sm">Different content</div>
                        <div className="rounded border-2 border-gray-300 bg-yellow-50 p-2">
                          <div className="font-medium">Facts for Disclosure</div>
                          <div className="text-xs">
                            <span className="font-medium">Named Insured:</span> H French St
                          </div>
                          <div className="text-xs">
                            <span className="font-medium">Policy Period:</span> December 31, 2014
                          </div>
                        </div>
                        <div className="rounded border-2 border-red-400 bg-white p-2">
                          <div className="font-medium">Removal of Disclosure</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Eligibility & Plan Compliance */}
      <section className="bg-gray-900 px-6 py-20 lg:px-8 border-b border-gray-800">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16 items-center">
            {/* Left side - Text */}
            <div className="space-y-6 text-white">
              <h2 className="text-4xl font-serif tracking-tight">
                Eligibility & Plan Compliance
              </h2>
              <p className="text-lg text-gray-400 leading-relaxed">
                Verify eligibility & participation against product rules automatically. Surface
                discrepancies to prevent late corrections & audit findings.
              </p>
              <div className="mt-8 space-y-4">
                <div className="rounded-lg bg-gray-800 p-6">
                  <h3 className="mb-2 text-lg font-semibold">Outcome</h3>
                  <p className="text-gray-400">
                    Fewer late corrections; faster binds (double-digit reduction reported).
                  </p>
                </div>
              </div>
            </div>

            {/* Right side - Discrepancy Report */}
            <div className="relative mr-24">
              <div className="rounded-2xl border border-gray-700 bg-white p-5 shadow-2xl">
                {/* Workflow indicator on left */}
                <div className="absolute left-2 top-8 flex flex-col items-center space-y-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-orange-500">
                    <svg className="h-5 w-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <circle cx="10" cy="10" r="2" />
                    </svg>
                  </div>
                  <div className="h-12 w-0.5 bg-orange-200"></div>
                  <div className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-gray-300 bg-white">
                    <svg className="h-4 w-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div className="h-12 w-0.5 bg-gray-200"></div>
                  <div className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-gray-300 bg-white">
                    <svg className="h-4 w-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div className="h-12 w-0.5 bg-gray-200"></div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-500">
                    <svg className="h-5 w-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M11 3a1 1 0 10-2 0v1a1 1 0 102 0V3zM15.657 5.757a1 1 0 00-1.414-1.414l-.707.707a1 1 0 001.414 1.414l.707-.707zM18 10a1 1 0 01-1 1h-1a1 1 0 110-2h1a1 1 0 011 1zM5.05 6.464A1 1 0 106.464 5.05l-.707-.707a1 1 0 00-1.414 1.414l.707.707zM5 10a1 1 0 01-1 1H3a1 1 0 110-2h1a1 1 0 011 1zM8 16v-1h4v1a2 2 0 11-4 0zM12 14c.015-.34.208-.646.477-.859a4 4 0 10-4.954 0c.27.213.462.519.476.859h4.002z" />
                    </svg>
                  </div>
                </div>

                {/* Main content */}
                <div className="ml-16">
                  <h3 className="mb-3 text-base font-semibold text-gray-900">Discrepancy Report</h3>

                  {/* Table */}
                  <div className="overflow-hidden rounded-lg border border-gray-200">
                    <table className="w-full text-left text-xs">
                      <thead className="border-b border-gray-200 bg-gray-50">
                        <tr>
                          <th className="px-2 py-1.5 text-[0.55rem] font-semibold uppercase text-gray-600">Applicant Name</th>
                          <th className="px-2 py-1.5 text-[0.55rem] font-semibold uppercase text-gray-600">Rule Violated</th>
                          <th className="px-2 py-1.5 text-[0.55rem] font-semibold uppercase text-gray-600">Details/Notes</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100">
                        <tr className="hover:bg-gray-50">
                          <td className="px-2 py-1.5 text-[0.65rem] text-gray-700">John Doe</td>
                          <td className="px-2 py-1.5 text-[0.65rem] text-gray-700">Ineligible Dependent Age</td>
                          <td className="px-2 py-1.5 text-[0.65rem] text-gray-600">Listed child is 27(max allowed: 26)</td>
                        </tr>
                        <tr className="hover:bg-gray-50">
                          <td className="px-2 py-1.5 text-[0.65rem] text-gray-700">Jane Smith</td>
                          <td className="px-2 py-1.5 text-[0.65rem] text-gray-700">Insufficient Work Hours</td>
                          <td className="px-2 py-1.5 text-[0.65rem] text-gray-600">Only 18hrs/week (plan requires 20+</td>
                        </tr>
                        <tr className="hover:bg-gray-50">
                          <td className="px-2 py-1.5 text-[0.65rem] text-gray-700">David Lee</td>
                          <td className="px-2 py-1.5 text-[0.65rem] text-gray-700">Missing Proof of Relationship</td>
                          <td className="px-2 py-1.5 text-[0.65rem] text-gray-600">Spouse not verified</td>
                        </tr>
                        <tr className="hover:bg-gray-50">
                          <td className="px-2 py-1.5 text-[0.65rem] text-gray-700">Ahmed Hassan</td>
                          <td className="px-2 py-1.5 text-[0.65rem] text-gray-700">Duplicate SSN</td>
                          <td className="px-2 py-1.5 text-[0.65rem] text-gray-600">SSN matches another active participant</td>
                        </tr>
                        <tr className="hover:bg-gray-50">
                          <td className="px-2 py-1.5 text-[0.65rem] text-gray-700">Priya Kumar</td>
                          <td className="px-2 py-1.5 text-[0.65rem]">
                            <span className="bg-red-100 px-1.5 py-0.5 text-[0.6rem] text-gray-700">Waiting Period of Relationship</span>
                          </td>
                          <td className="px-2 py-1.5 text-[0.65rem] text-gray-600">The waiting period of relationship...</td>
                        </tr>
                        <tr className="hover:bg-gray-50">
                          <td className="px-2 py-1.5 text-[0.65rem] text-gray-700">Samuel Green</td>
                          <td className="px-2 py-1.5 text-[0.65rem] text-gray-700">Missing Proof of Relationship</td>
                          <td className="px-2 py-1.5 text-[0.65rem] text-gray-600"></td>
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  {/* Popup card */}
                  <div className="mt-3 rounded-lg border border-orange-400 bg-white p-3 shadow-lg">
                    <div className="mb-1.5 text-xs font-semibold text-red-600">Rule Violated!</div>
                    <p className="mb-2 text-[0.65rem] text-gray-700">
                      The waiting period of relationship of Priya Kumar is too long.
                    </p>
                    <div className="flex items-center justify-between text-[0.6rem]">
                      <div className="flex items-center space-x-2 text-gray-500">
                        <span>From</span>
                        <span className="text-red-600">📄</span>
                        <span>Creekbend loss-run.pdf</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="rounded bg-orange-100 px-1.5 py-0.5 text-orange-700">p24</span>
                        <span className="rounded bg-blue-100 px-1.5 py-0.5 text-blue-700">🔗 1</span>
                        <button className="flex items-center space-x-1 rounded bg-blue-500 px-2 py-0.5 text-white">
                          <span>Open</span>
                          <svg className="h-2.5 w-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Angled PDF to the side */}
                <div className="absolute -right-32 bottom-8 w-72 origin-bottom-right transform rotate-12">
                  <div className="rounded-lg bg-white p-4 shadow-2xl border border-gray-300">
                    <div className="mb-2 text-[0.5rem] font-semibold text-gray-600">Creekbend loss-run.pdf</div>
                    <div className="space-y-1 text-[0.35rem] leading-tight text-gray-700">
                      <div className="font-semibold">FORM OF PAPERS</div>
                      <div className="p-0.5">Authorized signatory about new or current policy...</div>
                      <div className="bg-yellow-100 p-0.5">Short Communicatable - If possible note...</div>
                      <div className="p-0.5">Additional clauses and provisions...</div>
                      <div className="bg-yellow-100 p-0.5">27 Years old Max Benefit Plan</div>
                      <div className="p-0.5 opacity-60">Policy coverage and implementation...</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Claims Document Intelligence */}
      <section className="bg-gray-900 px-6 py-20 lg:px-8 border-b border-gray-800">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16 items-center">
            {/* Left side - Text */}
            <div className="space-y-6 text-white">
              <h2 className="text-4xl font-serif tracking-tight">
                Claims Document Intelligence (EOBs)
              </h2>
              <p className="text-lg text-gray-400 leading-relaxed">
                Structure EOBs, provider notes, & correspondence into searchable case records.
                Extract key facts for adjudication.
              </p>
              <div className="mt-8 space-y-4">
                <div className="rounded-lg bg-gray-800 p-6">
                  <h3 className="mb-2 text-lg font-semibold">Outcome</h3>
                  <p className="text-gray-400">
                    Fewer late corrections; faster binds (double-digit reduction reported).
                  </p>
                </div>
              </div>
            </div>

            {/* Right side - Claims extraction */}
            <div className="relative">
              <div className="rounded-2xl border border-gray-700 bg-white p-8 shadow-2xl">
                <div className="relative h-80">
                  {/* Source EOB PDF - angled */}
                  <div className="absolute left-0 top-4 w-48 origin-top-left transform -rotate-6 rounded-lg border border-gray-300 bg-white p-3 shadow-2xl">
                    <div className="mb-2 text-[0.55rem] font-semibold text-gray-500">EOB_PremierCare_2024.pdf</div>
                    <div className="space-y-1 text-[0.5rem] leading-tight text-gray-700">
                      <div className="border-b border-gray-200 pb-1">
                        <div className="font-semibold">EXPLANATION OF BENEFITS</div>
                      </div>
                      <div className="bg-yellow-100 p-1">
                        Policy #: CP-12651
                      </div>
                      <div className="bg-yellow-100 p-1">
                        Member: Joanne Brighton
                      </div>
                      <div className="p-1 text-[0.45rem]">
                        Service Date: 03/15/2024
                      </div>
                      <div className="bg-yellow-100 p-1">
                        Policy Year: 2018
                      </div>
                      <div className="p-1">
                        Claim Amount: $2,450.00
                      </div>
                      <div className="bg-yellow-100 p-1">
                        Insurance: Automobile
                      </div>
                      <div className="p-1 text-[0.4rem] opacity-50">
                        Additional claim details and
                        processing information follows...
                      </div>
                    </div>
                  </div>

                  {/* Extraction indicator */}
                  <div className="absolute left-1/2 top-32 -translate-x-1/2">
                    <svg className="h-16 w-16 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </div>

                  {/* Structured claims data */}
                  <div className="absolute right-0 top-0 w-56 rounded-lg border border-gray-200 bg-white p-5 shadow-2xl">
                    <h3 className="mb-4 text-base font-semibold text-gray-900">PremierCare Claims Statement</h3>
                    <div className="mb-3 text-xs font-medium text-gray-600">Details</div>

                    <div className="space-y-3 text-sm">
                      <div className="flex border-b border-gray-200 pb-2">
                        <div className="w-2/5 text-gray-600">Policy #</div>
                        <div className="w-3/5 font-medium text-gray-900">CP-12651</div>
                      </div>
                      <div className="flex border-b border-gray-200 pb-2">
                        <div className="w-2/5 text-gray-600">Name</div>
                        <div className="w-3/5 font-medium text-gray-900">Joanne Brighton</div>
                      </div>
                      <div className="flex border-b border-gray-200 pb-2">
                        <div className="w-2/5 text-gray-600">Policy Year</div>
                        <div className="w-3/5 font-medium text-gray-900">2018</div>
                      </div>
                      <div className="flex pb-2">
                        <div className="w-2/5 text-gray-600">Life of Insurance</div>
                        <div className="w-3/5 font-medium text-gray-900">Automobile</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Security & Compliance */}
      <section className="bg-gradient-to-b from-blue-800 to-blue-900 px-6 py-20 text-white lg:px-8 border-b border-blue-700">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <h2 className="mb-6 text-3xl font-serif tracking-tight lg:text-4xl">
              Know that your data & models are secure
            </h2>
            <p className="mx-auto mb-12 max-w-2xl text-lg text-gray-300">
              Workspace that adheres to industry best practices & compliance standards
            </p>

            {/* Compliance badges */}
            <div className="flex flex-wrap justify-center gap-8 lg:gap-12">
              <div className="flex flex-col items-center space-y-3">
                <div className="flex h-24 w-24 items-center justify-center rounded-full bg-white/10 backdrop-blur">
                  <div className="text-center">
                    <div className="text-2xl font-bold">SOC 2</div>
                  </div>
                </div>
                <div className="text-sm">SOC 2 Type 2 Compliant</div>
              </div>

              <div className="flex flex-col items-center space-y-3">
                <div className="flex h-24 w-24 items-center justify-center rounded-full bg-white/10 backdrop-blur">
                  <div className="text-center">
                    <div className="text-xl font-bold">ISO</div>
                    <div className="text-lg font-bold">27001</div>
                  </div>
                </div>
                <div className="text-sm">ISO27001 Certified</div>
              </div>

              <div className="flex flex-col items-center space-y-3">
                <div className="flex h-24 w-24 items-center justify-center rounded-full bg-white/10 backdrop-blur">
                  <div className="text-center">
                    <div className="text-2xl font-bold">GDPR</div>
                  </div>
                </div>
                <div className="text-sm">GDPR Compliant</div>
              </div>

              <div className="flex flex-col items-center space-y-3">
                <div className="flex h-24 w-24 items-center justify-center rounded-full bg-white/10 backdrop-blur">
                  <div className="text-center">
                    <div className="text-3xl">⚕</div>
                  </div>
                </div>
                <div className="text-sm">HIPAA Compliant</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-950 px-6 py-16 text-gray-400 lg:px-8">
        <div className="mx-auto max-w-7xl">
          {/* Bottom footer */}
          <div className="flex flex-col items-center justify-between lg:flex-row">
            <div className="mb-4 text-sm lg:mb-0">
              All rights reserved by AgentSpace Inc.
            </div>
            <div className="flex space-x-6 text-sm">
              <a href="#" className="hover:text-white transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-white transition-colors">
                Data Protection
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
