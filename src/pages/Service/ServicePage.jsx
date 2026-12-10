import { useTranslation } from "react-i18next";
import Breadcrumb from "../../components/Breadcrumb";

function ServicePage() {
  const { t } = useTranslation();

  const steps = [
    <>
      <a href="#">{t("zapolnit_reklamacionnyy_akt")}</a>
      {t("s_vneseniem_podpisi_otvetstven")}
      <br />
      {t("organizacii_podrobno_opisat_ha")}
      <br />
      {t("passazhirskoy_dveri_shildy_vys")}
    </>,
    t("sfotografirovat_neispravnosti_"),
    <>
      {t("otpravit_zapolnennyy_akt_kopiy")}
      <a href="mailto:kb1@rtrf.ru">kb1@rtrf.ru</a>
    </>,
  ];

  return (
    <>
      <section className="pt-35">
        <div className="container"><Breadcrumb /></div>
      </section>
      <section>
        <div className="container">
          <div className="w-full lg:w-217.5">
            <h2 className="text-[32px] font-medium">{t("servis_po_garantiynomu_remontu")}</h2>
            <p className="py-5 text-lg">{t("posle_priobreteniya_produkcii_")}</p>
            <h3 className="text-[24px] mb-8 font-medium">{t("kak_poluchit_podderzhku")}</h3>
            <ol className="flex flex-col gap-8 pl-8 mb-18">
              {steps.map((step, index) => (
                <li className="flex gap-5 items-start text-lg" key={index}>
                  <b className="bg-yellow min-w-9.5 h-9.5 rounded-full text-[24px] flex items-center justify-center">{index + 1}</b>
                  <p>{step}</p>
                </li>
              ))}
            </ol>
            <p className="text-lg mb-8.75">{t("posle_etogo_specialisty_garant")}</p>
            <p className="text-lg mb-5">
              {t("lyubye_voprosy_otnositelno_gar")} <a href="tel:88312250055">{t("8_831_225_00_55_dob_610")}</a>
              {t("ili_po_elektronnoy_pochte")} <a href="mailto:kb1@rtrf.ru">kb1@rtrf.ru</a>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

export default ServicePage;
