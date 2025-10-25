import React from 'react'

const Careers = () => {
  return (
    <section id="career" className="bg-gray-100 py-16 px-4 sm:px-6 lg:px-20">
    <div className="max-w-7xl mx-auto">
      <h2 className="text-4xl font-brand uppercase font-bold text-gray-800 mb-4">💼 Explore Career Opportunities at Verdict </h2>
      <p className="text-gray-700 font-ibm text-lg mb-12">
        We believe in nurturing young legal talent and building a dynamic team of dedicated professionals. 
        If you're passionate about the law, eager to learn, and committed to professional excellence, 
        we welcome you to explore opportunities with us.
      </p>

      <div className="grid md:grid-cols-2 gap-10">
        {/* Junior Associate Opportunities */}
        <div className="bg-white shadow-lg rounded-2xl p-8">
          <h3 className="text-2xl font-semibold font-heading text-gray-800 mb-3">✉️	 Junior Associate Opportunities</h3>
          <p className="text-gray-700 font-body mb-4">
            We are always on the lookout for dedicated and driven junior associates who share our passion 
            for delivering precise, ethical, and effective legal solutions. If you’re a qualified advocate 
            looking to embark on a dynamic career path and work alongside experienced professionals, we invite you to apply.
          </p>
          <p className="text-gray-700 font-medium">
            📧 Send your resume and brief cover letter to:
            <br />
            <a href="mailto:verdictventureandassociates@gmail.com" className="text-blue-600 hover:underline">
              verdictventureandassociates@gmail.com
            </a>
          </p>
        </div>

        {/* Internship Opportunities */}
        <div className="bg-white shadow-lg rounded-2xl p-8">
          <h3 className="text-2xl font-semibold font-heading text-gray-800 mb-3">✉️	 Internship Opportunities</h3>
          <p className="text-gray-700 font-body mb-4">
            Our internship program offers law students the opportunity to gain first-hand experience 
            of professional legal practice, research, and drafting under the guidance of experienced advocates. 
            Internships are available across various practice areas throughout the year.
          </p>
          <p className="text-gray-700 font-medium">
            📧 Send your CV, statement of purpose, and preferred dates to:
            <br />
            <a href="mailto:verdictventureandassociates@gmail.com" className="text-blue-600 hover:underline">
              verdictventureandassociates@gmail.com
            </a>
          </p>
        </div>
      </div>

      {/* General Note */}
      <div className="mt-12 bg-yellow-50 border-l-4 border-yellow-400 p-6 rounded-xl">
        <p className="text-yellow-800 font-medium">
          📌 General Note:
        </p>
        <p className="text-yellow-700 font-body  mt-1">
          Applications will be reviewed on a rolling basis, and shortlisted candidates will be contacted for further process.
        </p>
      </div>
    </div>
  </section>
  )
}

export default Careers