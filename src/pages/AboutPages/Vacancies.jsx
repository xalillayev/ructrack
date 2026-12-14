
import { useTranslation } from "react-i18next";
import Breadcrumb from "../../components/Breadcrumb";
import { useState } from "react";
import { FiChevronDown, FiChevronUp } from "react-icons/fi";

const Vacancies = () => {
  const { t } = useTranslation();
  const [open, setOpen] = useState(0);

  const vacancyList = [
    {
      title: t("avtoelektrik"),
      content: t("avtoelektrik_content"),
    },
  ];

  return (
    <section className="pt-35 mb-20">
      <div className="container">
        <Breadcrumb />

        <h1 className="text-3xl font-semibold mb-10">
          {t("vakansii")}
        </h1>

        <div className="flex flex-col gap-4">
          {vacancyList.map((v, i) => (
            <div
              key={i}
              className="border border-gray-300 rounded-xl overflow-hidden"
            >
              {/* Accordion header */}
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className={`w-full flex items-center justify-between px-5 py-6 text-left text-2xl font-semibold transition duration-200 cursor-pointer ${
                  open === i
                    ? "bg-yellow-400 text-black"
                    : "bg-white text-gray-800 hover:bg-yellow-50"
                }`}
              >
                <span>{v.title}</span>

                {open === i ? (
                  <FiChevronUp size={24} />
                ) : (
                  <FiChevronDown size={24} />
                )}
              </button>

              {/* Accordion content */}
              {open === i && (
                <div className="px-5 py-8 text-gray-900 text-lg leading-8 whitespace-pre-line border-t border-gray-200">
                  {v.content}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Vacancies;
