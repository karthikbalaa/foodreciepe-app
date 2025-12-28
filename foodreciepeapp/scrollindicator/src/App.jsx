import React, { useEffect, useState } from "react";

function App() {
  // 1️⃣ Store scroll percentage
  const [scrollPercent, setScrollPercent] = useState(0);

  // 2️⃣ Scroll handler
  const handleScroll = () => {
    const scrollTop = window.scrollY;
    const windowHeight = document.documentElement.scrollHeight;
    const clientHeight = document.documentElement.clientHeight;

    const totalScrollableHeight = windowHeight - clientHeight;

    const scrolled = (scrollTop / totalScrollableHeight) * 100;

    setScrollPercent(scrolled);
  };

  // 3️⃣ Add scroll event listener
  useEffect(() => {
    window.addEventListener("scroll", handleScroll);

    // Cleanup
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <>
      {/* Progress Bar */}
      <div className="progress-container">
        <div
          className="progress-bar"
          style={{ width: `${scrollPercent}%` }}
        />
      </div>

      {/* Page Content */}
      <div className="content">
        <h1>Scroll Indicator using React</h1>

        {[...Array(40)].map((_, index) => (
          <p key={index}>
            This is sample content line {index + 1}. Scroll down to see the
            progress bar update in real time.
          </p>
        ))}
      </div>
    </>
  );
}

export default App;
