import React, { useState } from "react";
import { IoIosArrowUp } from "react-icons/io";
import { IoIosArrowDown } from "react-icons/io";

const Accordion = ({ items }) => {
  const [openIndex, setOpenIndex] = useState(null);
  const handleOpenAccordion = (index) => {
    setOpenIndex(openIndex == index ? null : index);
  };
  return !items || (items.length === 0)? "No items available": (
    <div className="accordion">
      {items.map((item, index) => {
        return (
          <div className="accordion-item">
            <button
              onClick={() => handleOpenAccordion(index)}
              className="accordion-title"
              key={index}
            >
              {item.title}
              {openIndex === index?<span className="right"><IoIosArrowDown /></span>:  <span className="right"><IoIosArrowUp /></span>}
 
            </button>
            {openIndex === index && (
              <div className="accordion-content">{item.content}</div>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default Accordion;
