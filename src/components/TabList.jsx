import React, { useState } from "react";

export default function TabList({ data }) {
  const [activeTab, setActiveTab] = useState(0);
  console.log(activeTab);

  return (
    <div className="tab">
      <div className="tab__buttons">
        {data.map((item, index) => (
          <button
            onClick={() => setActiveTab(index)}
            className={
              activeTab === index
                ? "tab__button tab__button-active"
                : "tab__button"
            }
          >
            {item.buttonText}
          </button>
        ))}
      </div>

      <div className="tab__content">
        <h1 className="tab__title">{data[activeTab].title}</h1>
        <p className="tab__text">{data[activeTab].text}</p>
      </div>
    </div>
  );
}
