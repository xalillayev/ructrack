import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ReactCompareSlider, ReactCompareSliderImage } from "react-compare-slider";
import Breadcrumb from "../components/Breadcrumb";
import ModalZvonok from "../components/ModalZvonok";

function Repair() {
  const { t } = useTranslation();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const advantages = [
    t("bolshaya_proizvodstvennaya_baz"),
    t("vmestitelnye_ceha_obespechivay"),
    t("professionalnye_mastera_specia"),
    t("polnyy_cikl_proizvodstva_vse_r"),
    t("opyt_17_let_dolgiy_srok_raboty"),
    t("garantiya_na_remont_obespechiv"),
  ];

  function openModal() {
    setIsModalOpen(true);
  }

  return (
    <>
      <ModalZvonok
        isModalOpen={isModalOpen}
        setIsModalOpen={setIsModalOpen}
        title={t("rasschitat_stoimost_remonta")}
        buttonLabel={t("rasschitat_stoimost")}
        description={t("modal_cost_calculation_text")}
      />

      <section className="pt-35">
        <div className="container"><Breadcrumb /></div>
        <div className="container">
          <div className="mb-30">
            <h2 className="text-[32px] font-medium mb-8">{t("remont_shtornyh_polupricepov_o")}</h2>
            <p className="text-lg mb-5">{t("logisticheskaya_sfera_opiraets")}</p>

            <div className="flex items-center gap-5 justify-center flex-col md:flex-row">
              <img className="w-full md:w-1/3 rounded-sm" src="/images/compare/first_car_2.jpg" alt="Truck before repair" />
              <img className="w-full md:w-1/3 rounded-sm" src="/images/compare/first_car_1.jpg" alt="Truck after repair" />
            </div>

            <div className="flex justify-center">
              <button onClick={openModal} className="mt-6 py-2 px-6 bg-yellow rounded-sm hover:bg-yellow-hov">
                {t("rasschitat_stoimost_remonta")}
              </button>
            </div>

            <h3 className="mt-5 mb-3 text-[22px] font-semibold">{t("nashi_uslugi")}</h3>
            <p className="text-lg">{t("kompaniya_rustrak_vypolnyaet_p")}</p>
            <p className="text-lg"><b>{t("vazhno")}</b>{t("remont_hodovoy_dvigatelya_zame")}</p>

            <div className="flex flex-col md:flex-row justify-center gap-5 w-full my-5 items-center">
              <div className="w-full md:w-150">
                <ReactCompareSlider
                  itemOne={<ReactCompareSliderImage src="/images/compare/slider/first.jfif" alt="Before repair" />}
                  itemTwo={<ReactCompareSliderImage src="/images/compare/slider/second.jfif" alt="After repair" />}
                />
              </div>
              <div className="w-2/3 md:w-75">
                <ReactCompareSlider
                  itemOne={<ReactCompareSliderImage src="/images/compare/slider/second-first.jfif" alt="Before repair" />}
                  itemTwo={<ReactCompareSliderImage src="/images/compare/slider/second-second.jfif" alt="After repair" />}
                />
              </div>
            </div>

            <h3 className="mt-5 mb-3 text-[22px] font-semibold">{t("preimushchestva_kompanii_rustr")}</h3>
            <ul className="flex flex-col">
              {advantages.map((item, index) => (
                <li className="pb-2.5 text-lg flex items-center gap-2" key={index}>
                  <span className="romb inline-block pr-2"></span>{item}
                </li>
              ))}
            </ul>

            <div className="flex flex-col gap-5">
              <img src="/images/proizvodstvo_3.jpg" alt="Production workshop" />
              <div className="flex">
                <img className="w-1/3" src="/images/proizvodstvo_1.png" alt="Production" />
                <img className="w-1/3" src="/images/proizvodstvo_4.jpg" alt="Production" />
                <img className="w-1/3" src="/images/proizvodstvo_2.png" alt="Production" />
              </div>
              <div className="flex justify-center">
                <button onClick={openModal} className="mt-6 py-2 px-6 bg-yellow rounded-sm hover:bg-yellow-hov">
                  {t("rasschitat_stoimost_remonta")}
                </button>
              </div>
            </div>

            <h3 className="mt-5 mb-3 text-[22px] font-semibold">{t("kachestvennyy_servis_dlya_polu")}</h3>
            <p className="text-lg">{t("remont_shtornyh_polupricepov_p")}</p>
          </div>
        </div>
      </section>
    </>
  );
}

export default Repair;
