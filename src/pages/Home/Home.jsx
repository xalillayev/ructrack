import "../../index.css";
import { useTranslation } from "react-i18next";
import SwiperBanner from "../../components/swiper/SwiperBanner";
import SwiperCards from "../../components/swiper/SwiperCards";
import AboutCircleSection from "../../components/AboutCircleSection";
import RecommendedTrucks from "../../components/RecommendedTrucks";
import NewsSwiper from "../../components/swiper/NewsSwiper";

function Home() {
  const { t } = useTranslation();

  const statistics = [
    { number: t("stat1Num"), title: t("stat1Title"), text: t("stat1Desc") },
    { number: t("stat2Num"), title: t("stat2Title"), text: t("stat2Desc") },
    { number: t("stat3Num"), title: t("stat3Title"), text: t("stat3Desc") },
  ];

  return (
    <>
      <section className="swiperSection pt-38">
        <div className="container p-0! md:px-5!">
          <SwiperBanner />
        </div>
      </section>

      <section className="pt-19.75 mb-20">
        <div className="container">
          <SwiperCards />
        </div>
      </section>

      <section className="pt-19.75 mb-40">
        <div className="container">
          <div className="flex flex-col items-center w-full lg:flex-row">
            <div className="w-full lg:w-2/5">
              <h2 className="text-[40px] font-semibold mb-5.5">
                {t("aboutTitle")} <b className="text-yellow">{t("aboutCompany")}</b>
              </h2>
              <p className="mb-10 text-lg">
                {t("aboutP1")}
                <br /><br />
                {t("aboutP2")}
              </p>
              <a href="/about" className="p-2.5 bg-yellow hover:bg-yellow-hov w-40 hidden lg:flex items-center justify-center rounded-sm">
                {t("more")} <i className="fa-solid fa-arrow-right-long ml-2"></i>
              </a>
            </div>
            <div className="w-full lg:w-3/5">
              <img className="w-full" src="/images/about-truck32.png" alt="about company" />
            </div>
          </div>
        </div>
      </section>

      <section className="pt-10 pb-20 mb-40 bg-yellow">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {statistics.map((item, index) => (
              <div className="stat" key={index}>
                <h2 className="text-[80px] md:text-[100px] leading-none font-semibold">{item.number}</h2>
                <p className="text-[32px] mb-6">{item.title}</p>
                <p className="text-base md:text-lg">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <AboutCircleSection />
      </section>

      <section className="bg-light-gray/10 py-20">
        <div className="container">
          <RecommendedTrucks />
        </div>
      </section>

      <section className="py-30">
        <div className="container">
          <NewsSwiper />
        </div>
      </section>
    </>
  );
}

export default Home;
