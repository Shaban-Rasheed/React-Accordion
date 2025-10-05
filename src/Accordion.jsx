import faq from "../src/APi/faq.json";
import { useEffect, useState } from "react";
import { Faq } from "../src/Faq.jsx";
export const Accordion = () => {
  const [data, setData] = useState([]);
  const [activeid, setActiveid] = useState(false);
  useEffect(() => {
    setData(faq);
    console.log(data);
  }, []);
  console.log(data);
  const handleButtn = (id) => {
    setActiveid((prev) => (prev === id ? false : id));
  };
  return (
    <>
      <h1>The Accordion</h1>
      <ul className="section-accordion">
        {data.map((curElem) => {
          return (
            <Faq
              key={curElem.id}
              curData={curElem}
              isActive={activeid === curElem.id}
              onToggle={() => handleButtn(curElem.id)}
            />
          );
        })}
      </ul>
    </>
  );
};
