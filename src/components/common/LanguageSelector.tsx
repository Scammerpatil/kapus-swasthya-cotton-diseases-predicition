import React, { useState } from "react";

const LanguageSelector = () => {
  // Indian languages list (you can modify this list as per your requirement)
  const indianLanguages = [
    { value: "hi", label: "Hindi" },
    { value: "ta", label: "Tamil" },
    { value: "bn", label: "Bengali" },
    { value: "te", label: "Telugu" },
    { value: "mr", label: "Marathi" },
    { value: "gu", label: "Gujarati" },
    { value: "kn", label: "Kannada" },
    { value: "ml", label: "Malayalam" },
    { value: "pa", label: "Punjabi" },
    { value: "or", label: "Odia (Oriya)" },
    { value: "ne", label: "Nepali" },
    { value: "as", label: "Assamese" },
    { value: "sd", label: "Sindhi" },
    { value: "si", label: "Sinhala" },
    { value: "mr", label: "Marathi" },
    { value: "ur", label: "Urdu" },
  ];

  const [isOpen, setIsOpen] = useState(false);

  // Toggle the dropdown visibility
  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  // Handle language change (you can handle translation logic here)
  const handleLanguageChange = (e) => {
    const selectedLanguage = e.target.value;
    console.log(`Selected Language: ${selectedLanguage}`);
    // Add logic to trigger Google Translate or any other API here
  };

  return (
    <div
      id="google_translate_element"
      className="select"
      onClick={toggleDropdown}
    >
      <div
        className="skiptranslate goog-te-gadget"
        dir="ltr"
        style={{ position: "relative" }}
      >
        {/* Dropdown to select language */}
        {isOpen && (
          <select
            className="goog-te-combo"
            aria-label="Language Translate Widget"
            onChange={handleLanguageChange}
            defaultValue=""
          >
            <option value="">Select Language</option>
            {indianLanguages.map((lang) => (
              <option key={lang.value} value={lang.value}>
                {lang.label}
              </option>
            ))}
          </select>
        )}
        <span>
          Powered by
          <a
            className="VIpgJd-ZVi9od-l4eHX-hSRGPd"
            href="https://translate.google.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              src="https://www.gstatic.com/images/branding/googlelogo/1x/googlelogo_color_42x16dp.png"
              width="37px"
              height="14px"
              alt="Google Translate"
              style={{ paddingRight: "3px" }}
            />
            Translate
          </a>
        </span>
      </div>
    </div>
  );
};

export default LanguageSelector;
