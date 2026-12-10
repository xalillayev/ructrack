import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { news } from "../object";
import Breadcrumb from "../components/Breadcrumb";
import NewsSwiperImage from "../components/swiper/NewsSwiperImage";

function News() {
  const { t, i18n } = useTranslation();
  const language = i18n.language;

  return (
    <>
      <section className="pt-35">
        <div className="container"><Breadcrumb /></div>
        <div className="container">
          <h2 className="text-[32px] mb-8 font-semibold">{t("novosti_rustrak")}</h2>
          <div className="hidden mt-5 gap-6 md:flex">
            <NewsSwiperImage />
            <div className="flex flex-col justify-between">
              <div>
                <p className="text-lg mb-3">07.07.2026</p>
                <Link className="text-[24px] font-semibold" to="/news/1">
                  {t("pervyy_v_rossii_konteynerovoz_")}
                </Link>
              </div>
              <Link className="text-lg text-light-gray" to="/news/1">
                {t("podrobnee")} <i className="fa-solid fa-arrow-right-long ml-2"></i>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mt-10">
        <div className="container">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {news.map((item) => (
              <div className="flex flex-col bg-white" key={item.id}>
                <Link to={`/news/${item.id}`} className="h-65 w-full">
                  <img src={item.img} alt={`Truck news ${item.id}`} className="object-cover h-full rounded-t-md w-full" />
                </Link>
                <div className="p-3 border border-light-gray/30 rounded-b-lg">
                  <p>{item.date}</p>
                  <Link to={`/news/${item.id}`}>
                    <h3 className="text-lg font-semibold line-clamp-2 py-2">
                      {item.title?.[language] || item.title?.ru || item.title}
                    </h3>
                  </Link>
                  <p className="text-xl font-semibold mb-5">{item.price}</p>
                  <Link to={`/news/${item.id}`} className="text-light-gray hover:text-yellow">
                    {t("podrobnee")} <i className="fa-solid fa-arrow-right-long ml-2"></i>
                  </Link>
                </div>
              </div>
            ))}
          </div>
          <div className="flex justify-center w-full mt-5">
            <button className="px-6 py-2 bg-yellow rounded-sm hover:bg-yellow-hov mb-10">
              {t("pokazat_eshchyo")}
            </button>
          </div>
        </div>
      </section>
    </>
  );
}

export default News;
