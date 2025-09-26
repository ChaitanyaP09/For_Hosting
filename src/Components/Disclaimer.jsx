import React, { useState, useEffect } from 'react';

export default function DisclaimerModal() {
  const [agreed, setAgreed] = useState(false);

  useEffect(() => {
    const userAgreed = localStorage.getItem('disclaimerAccepted');
    if (userAgreed) {
      setAgreed(true);
    }
  }, []);

  const handleAgree = () => {
    localStorage.setItem('disclaimerAccepted', 'true');
    setAgreed(true);
  };

  if (agreed) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-lg border-2 border-gray-300 w-full max-w-3xl max-h-screen overflow-y-auto mx-4 p-8">
        <h2 className="text-2xl font-bold mb-6 text-center">Disclaimer</h2>

        <p className="text-gray-700 text-base mb-4">
          As per the Bar Council of India Rules, advocates and law firms are prohibited from advertising or soliciting work. By accessing this website, you acknowledge and confirm that:
        </p>

        <ul className="list-disc pl-6 text-gray-700 text-base mb-6 space-y-2">
          <li>
            There has been no advertisement, solicitation, personal communication, invitation, or inducement of any kind from the Firm or its members to solicit work or advertise through this website.
          </li>
          <li>
            You are accessing this website voluntarily to obtain information about the Firm, its areas of practice, and team members, for your personal or professional use.
          </li>
          <li>
            The information provided herein is for informational purposes only and should not be interpreted as legal advice.
          </li>
          <li>
            No lawyer-client relationship is created by accessing this website or using any information provided herein.
          </li>
          <li>
            The Firm shall not be liable for any consequences of any action taken by relying on the material or information available on this website. You are advised to seek independent legal advice for any legal concerns.
          </li>
          <li>
            All content on this website is the intellectual property of the Firm.
          </li>
        </ul>

        <p className="text-gray-700 text-base mb-6">
          By clicking "I Agree" or proceeding further, you confirm your acceptance of this disclaimer.
        </p>

        <div className="text-center">
          <button
            onClick={handleAgree}
            className="bg-black text-white px-8 py-3 rounded hover:bg-gray-800 transition"
          >
            I Agree
          </button>
        </div>
      </div>
    </div>
  );
}
