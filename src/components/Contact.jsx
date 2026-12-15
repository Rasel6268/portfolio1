import React, { useState } from "react";
import api from "../api/api";
import { FiCopy, FiCheck } from "react-icons/fi";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);
  const [copiedField, setCopiedField] = useState('');

  const formAction = `https://formsubmit.co/ajax/bmrasel626825@gmail.com`;

  const copyToClipboard = (text, fieldName) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text);
      setCopiedField(fieldName);
      setTimeout(() => setCopiedField(''), 2000);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      const response = await fetch(formAction, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
      body: JSON.stringify({
        ...formData,
        createdAt: new Date().toISOString(),
        _subject: `New contact from ${formData.name}`,
        _template: "table"
      })
    });

    const data = await response.json();

    if (response.ok) {
      setSubmitStatus({ success: true, message: 'Message sent successfully! Thank you for reaching out.' });
      setFormData({ name: '', email: '', message: '' });
    } else {
      throw new Error(data.message || 'Failed to send message');
    }
  } catch (error) {
    setSubmitStatus({
      success: false,
      message: error.message || 'Failed to send message. Please email me directly at bmrasel626825@gmail.com'
    });
  } finally {
    setIsSubmitting(false);
  }

    // Try optional sync to local backend if available, ignoring failures in production
    try {
      api.post("/contact", {
        ...formData,
        createdAt: new Date().toISOString()
      }).catch(() => { });
    } catch {
      // Ignore background sync errors
    }
};

return (
  <section id="contact" className="my-12 lg:my-16 relative z-20 mt-24 text-white scroll-mt-24" aria-label="Contact Section">
    <div className="hidden lg:flex flex-col items-center absolute top-24 -right-8 pointer-events-none" aria-hidden="true">
      <span className="bg-[#1a1443] w-fit text-white rotate-90 p-2 px-5 text-xl rounded-md border border-[#2a1a6e]">
        CONTACT
      </span>
      <span className="h-36 w-[2px] bg-[#1a1443]"></span>
    </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-start">
        <div>
          <h2 className="font-medium mb-5 text-[#16f2b3] text-xl uppercase tracking-wider">
            Contact with me
          </h2>

              <div className="max-w-3xl text-white rounded-lg border border-[#464c6a] p-4 lg:p-6 bg-[#0e1329]/50 shadow-xl">
                <p className="text-sm text-[#d3d8e8] leading-relaxed">
                  If you have any questions or concerns, please don't hesitate to
                  contact me. I am open to any work opportunities that align with my
                  skills and interests.
                </p>

            {submitStatus && (
                    <div
                      role="status"
                      aria-live="polite"
                      className={`mt-4 p-3 rounded text-sm ${submitStatus.success ? 'bg-green-900/80 text-green-100 border border-green-700' : 'bg-red-900/80 text-red-100 border border-red-700'
                        }`}
                    >
                      {submitStatus.message}
                    </div>
                  )}

                    <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
                      <div className="flex flex-col gap-2">
                        <label htmlFor="contact-name" className="text-sm font-medium text-gray-200">
                          Your Name: <span className="text-pink-500">*</span>
                        </label>
                        <input
                          id="contact-name"
                          className="bg-[#10172d] w-full border rounded-md border-[#353a52] focus:border-[#16f2b3] focus:ring-1 focus:ring-[#16f2b3] ring-0 outline-0 transition-[border-color,box-shadow] duration-200 px-3 py-2 text-white"
                          type="text"
                          name="name"
                          maxLength="100"
                          required
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="Your full name"
                        />
                      </div>

                      <div className="flex flex-col gap-2">
                        <label htmlFor="contact-email" className="text-sm font-medium text-gray-200">
                          Your Email: <span className="text-pink-500">*</span>
                        </label>
                        <input
                          id="contact-email"
                          className="bg-[#10172d] w-full border rounded-md border-[#353a52] focus:border-[#16f2b3] focus:ring-1 focus:ring-[#16f2b3] ring-0 outline-0 transition-[border-color,box-shadow] duration-200 px-3 py-2 text-white"
                          type="email"
                          name="email"
                          maxLength="100"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="your.email@example.com"
                        />
                      </div>

                      <div className="flex flex-col gap-2">
                        <label htmlFor="contact-message" className="text-sm font-medium text-gray-200">
                          Your Message: <span className="text-pink-500">*</span>
                        </label>
                        <textarea
                          id="contact-message"
                          className="bg-[#10172d] w-full border rounded-md border-[#353a52] focus:border-[#16f2b3] focus:ring-1 focus:ring-[#16f2b3] ring-0 outline-0 transition-[border-color,box-shadow] duration-200 px-3 py-2 text-white"
                          name="message"
                          maxLength="500"
                          required
                          rows="4"
                          value={formData.message}
                          onChange={handleChange}
                          placeholder="Write your message here..."
                        ></textarea>
                      </div>

                <div className="flex flex-col items-center gap-3 pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex items-center gap-2 hover:gap-3 rounded-full bg-gradient-to-r from-pink-500 to-violet-600 px-6 md:px-10 py-3 text-center text-xs md:text-sm font-semibold uppercase tracking-wider text-white transition-all duration-200 ease-out hover:shadow-lg hover:shadow-pink-500/25 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
                  >
                    <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
                    {!isSubmitting && (
                      <svg
                        stroke="currentColor"
                        fill="none"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        height="18"
                        width="18"
                        xmlns="http://www.w3.org/2000/svg"
                        aria-hidden="true"
                      >
                        <path stroke="none" d="M0 0h24v24H0z" fill="none"></path>
                        <path d="M12 18h-7a2 2 0 0 1 -2 -2v-10a2 2 0 0 1 2 -2h14a2 2 0 0 1 2 2v7.5"></path>
                        <path d="M3 6l9 6l9 -6"></path>
                        <path d="M15 18h6"></path>
                        <path d="M18 15l3 3l-3 3"></path>
                      </svg>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>

              {/* Contact info and social links */}
              <div className="lg:w-3/4 pt-6 lg:pt-12">
                <div className="flex flex-col gap-6 lg:gap-8">
                  {/* Email with Copy button */}
                  <div className="flex items-center justify-between group bg-[#10172d]/40 p-2.5 rounded-xl border border-[#252a48]">
                    <a
                      href="mailto:bmrasel626825@gmail.com"
                      className="text-sm md:text-base flex items-center gap-3 hover:text-[#16f2b3] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#16f2b3] rounded"
                    >
                      <svg
                        stroke="currentColor"
                        fill="currentColor"
                        strokeWidth="0"
                        viewBox="0 0 24 24"
                        className="bg-[#8b98a5] p-2 rounded-full text-gray-900 shrink-0"
                        height="36"
                        width="36"
                        xmlns="http://www.w3.org/2000/svg"
                        aria-hidden="true"
                      >
                        <path fill="none" d="M0 0h24v24H0z"></path>
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10h5v-2h-5c-4.34 0-8-3.66-8-8s3.66-8 8-8 8 3.66 8 8v1.43c0 .79-.71 1.57-1.5 1.57s-1.5-.78-1.5-1.57V12c0-2.76-2.24-5-5-5s-5 2.24-5 5 2.24 5 5 5c1.38 0 2.64-.56 3.54-1.47.65.89 1.77 1.47 2.96 1.47 1.97 0 3.5-1.6 3.5-3.57V12c0-5.52-4.48-10-10-10zm0 13c-1.66 0-3-1.34-3-3s1.34-3 3-3 3 1.34 3 3-1.34 3-3 3z"></path>
                      </svg>
                      <span className="truncate">bmrasel626825@gmail.com</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => copyToClipboard('bmrasel626825@gmail.com', 'email')}
                      className="p-2 text-gray-400 hover:text-[#16f2b3] rounded-lg transition-colors cursor-pointer"
                      aria-label="Copy email address"
                      title="Copy email to clipboard"
                    >
                      {copiedField === 'email' ? <FiCheck className="text-green-400" size={18} /> : <FiCopy size={18} />}
                    </button>
                  </div>

                  {/* Phone with Copy button */}
                  <div className="flex items-center justify-between group bg-[#10172d]/40 p-2.5 rounded-xl border border-[#252a48]">
                    <a
                      href="tel:+8801822999001"
                      className="text-sm md:text-base flex items-center gap-3 hover:text-[#16f2b3] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#16f2b3] rounded"
                    >
                      <svg
                        stroke="currentColor"
                        fill="currentColor"
                        strokeWidth="0"
                        viewBox="0 0 512 512"
                        className="bg-[#8b98a5] p-2 rounded-full text-gray-900 shrink-0"
                        height="36"
                        width="36"
                        xmlns="http://www.w3.org/2000/svg"
                        aria-hidden="true"
                      >
                        <path d="M426.666 330.667a250.385 250.385 0 0 1-75.729-11.729c-7.469-2.136-16-1.073-21.332 5.333l-46.939 46.928c-60.802-30.928-109.864-80-140.802-140.803l46.939-46.927c5.332-5.333 7.462-13.864 5.332-21.333-8.537-24.531-12.802-50.136-12.802-76.803C181.333 73.604 171.734 64 160 64H85.333C73.599 64 64 73.604 64 85.333 64 285.864 226.136 448 426.666 448c11.73 0 21.334-9.604 21.334-21.333V352c0-11.729-9.604-21.333-21.334-21.333z"></path>
                      </svg>
                      <span>+8801822999001</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => copyToClipboard('+8801822999001', 'phone')}
                      className="p-2 text-gray-400 hover:text-[#16f2b3] rounded-lg transition-colors cursor-pointer"
                      aria-label="Copy phone number"
                      title="Copy phone to clipboard"
                    >
                      {copiedField === 'phone' ? <FiCheck className="text-green-400" size={18} /> : <FiCopy size={18} />}
                    </button>
                  </div>

                {/* Address */}
                <div className="text-sm md:text-base flex items-start gap-3 bg-[#10172d]/40 p-2.5 rounded-xl border border-[#252a48]">
                  <svg
                    stroke="currentColor"
                    fill="currentColor"
                    strokeWidth="0"
                    viewBox="0 0 24 24"
                    className="bg-[#8b98a5] p-2 rounded-full text-gray-900 shrink-0 mt-0.5"
                    height="36"
                    width="36"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                  >
                    <g id="Location_On">
                      <g>
                        <path d="M12,21.933a1.715,1.715,0,0,1-1.384-.691L5.555,14.5a7.894,7.894,0,1,1,12.885-.009L13.385,21.24A1.717,1.717,0,0,1,12,21.933ZM11.992,3.066A6.81,6.81,0,0,0,7.414,4.815a6.891,6.891,0,0,0-1.05,9.1l5.051,6.727a.725.725,0,0,0,.584.292h0a.732.732,0,0,0,.586-.292l5.044-6.734A6.874,6.874,0,0,0,12.81,3.113A7.277,7.277,0,0,0,11.992,3.066Z"></path>
                        <path d="M12,12.5A2.5,2.5,0,1,1,14.5,10,2.5,2.5,0,0,1,12,12.5Zm0-4A1.5,1.5,0,1,0,13.5,10,1.5,1.5,0,0,0,12,8.5Z"></path>
                      </g>
                    </g>
                  </svg>
                  <span className="text-gray-300">Paltan China Town (West Tower), Naya Paltan, Dhaka - 1000, Bangladesh</span>
                </div>
              </div>

                <div className="mt-8 lg:mt-12 flex items-center gap-5">
                  <a
                    target="_blank"
                    href="https://github.com/Rasel6268"
                    rel="noreferrer"
                    aria-label="GitHub Profile"
                    className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#16f2b3] rounded-full"
                  >
                    <svg
                      stroke="currentColor"
                      fill="currentColor"
                      strokeWidth="0"
                      viewBox="0 0 512 512"
                      className="bg-[#8b98a5] p-3 rounded-full hover:bg-[#16f2b3] hover:scale-110 transition-all duration-300 text-gray-900 cursor-pointer"
                      height="46"
                      width="46"
                      xmlns="http://www.w3.org/2000/svg"
                      aria-hidden="true"
                    >
                      <path d="M256 32C132.3 32 32 134.9 32 261.7c0 101.5 64.2 187.5 153.2 217.9 1.4.3 2.6.4 3.8.4 8.3 0 11.5-6.1 11.5-11.4 0-5.5-.2-19.9-.3-39.1-8.4 1.9-15.9 2.7-22.6 2.7-43.1 0-52.9-33.5-52.9-33.5-10.2-26.5-24.9-33.6-24.9-33.6-19.5-13.7-.1-14.1 1.4-14.1h.1c22.5 2 34.3 23.8 34.3 23.8 11.2 19.6 26.2 25.1 39.6 25.1 10.5 0 20-3.4 25.6-6 2-14.8 7.8-24.9 14.2-30.7-49.7-5.8-102-25.5-102-113.5 0-25.1 8.7-45.6 23-61.6-2.3-5.8-10-29.2 2.2-60.8 0 0 1.6-.5 5-.5 8.1 0 26.4 3.1 56.6 24.1 17.9-5.1 37-7.6 56.1-7.7 19 .1 38.2 2.6 56.1 7.7 30.2-21 48.5-24.1 56.6-24.1 3.4 0 5 .5 5 .5 12.2 31.6 4.5 55 2.2 60.8 14.3 16.1 23 36.6 23 61.6 0 88.2-52.4 107.6-102.3 113.3 8 7.1 15.2 21.1 15.2 42.5 0 30.7-.3 55.5-.3 63 0 5.4 3.1 11.5 11.4 11.5 1.2 0 2.6-.1 4-.4C415.9 449.2 480 363.1 480 261.7 480 134.9 379.7 32 256 32z"></path>
                    </svg>
                  </a>

                  <a
                    target="_blank"
                    href="https://www.linkedin.com/in/webdebwithrasel"
                    rel="noreferrer"
                    aria-label="LinkedIn Profile"
                    className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#16f2b3] rounded-full"
                  >
                    <svg
                      stroke="currentColor"
                      fill="currentColor"
                      strokeWidth="0"
                      viewBox="0 0 24 24"
                      className="bg-[#8b98a5] p-3 rounded-full hover:bg-[#16f2b3] hover:scale-110 transition-all duration-300 text-gray-900 cursor-pointer"
                      height="46"
                      width="46"
                      xmlns="http://www.w3.org/2000/svg"
                      aria-hidden="true"
                    >
                      <circle cx="4.983" cy="5.009" r="2.188"></circle>
                      <path d="M9.237 8.855v12.139h3.769v-6.003c0-1.584.298-3.118 2.262-3.118 1.937 0 1.961 1.811 1.961 3.218v5.904H21v-6.657c0-3.27-.704-5.783-4.526-5.783-1.835 0-3.065 1.007-3.568 1.96h-.051v-1.66H9.237zm-6.142 0H6.87v12.139H3.095z"></path>
                    </svg>
                  </a>

                  <a
                    target="_blank"
                    href="https://x.com/BMRasel88309067"
                    rel="noreferrer"
                    aria-label="Twitter Profile"
                    className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#16f2b3] rounded-full"
                  >
                    <svg
                      stroke="currentColor"
                      fill="currentColor"
                      strokeWidth="0"
                      viewBox="0 0 512 512"
                      className="bg-[#8b98a5] p-3 rounded-full hover:bg-[#16f2b3] hover:scale-110 transition-all duration-300 text-gray-900 cursor-pointer"
                      height="46"
                      width="46"
                      xmlns="http://www.w3.org/2000/svg"
                      aria-hidden="true"
                    >
                      <path d="M389.2 48h70.6L305.6 224.2 487 464H345L233.7 318.6 106.5 464H35.8L200.7 275.5 26.8 48H172.4L272.9 180.9 389.2 48zM364.4 421.8h39.1L151.1 88h-42L364.4 421.8z"></path>
                    </svg>
                  </a>

          <a
            target="_blank"
            href="https://www.facebook.com/webDeveloperMrAmeli"
            rel="noreferrer"
            aria-label="Facebook Profile"
            className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#16f2b3] rounded-full"
          >
            <svg
              stroke="currentColor"
              fill="currentColor"
              strokeWidth="0"
              viewBox="0 0 512 512"
              className="bg-[#8b98a5] p-3 rounded-full hover:bg-[#16f2b3] hover:scale-110 transition-all duration-300 text-gray-900 cursor-pointer"
              height="46"
              width="46"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path d="M504 256C504 119 393 8 256 8S8 119 8 256c0 123.78 90.69 226.38 209.25 245V327.69h-63V256h63v-54.64c0-62.15 37-96.48 93.67-96.48 27.14 0 55.52 4.84 55.52 4.84v61h-31.28c-30.8 0-40.41 19.12-40.41 38.73V256h68.78l-11 71.69h-57.78V501C413.31 482.38 504 379.78 504 256z"></path>
            </svg>
          </a>
        </div>
      </div>
    </div>
  </section>
);
};

export default Contact;
