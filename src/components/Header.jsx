
import { useEffect, useState, useContext, useRef } from "react";
import { useTranslation } from "react-i18next";
import { useLocation, useNavigate } from "react-router-dom";

import {
    ChevronDown,
    Heart,
    Menu,
    Search,
    ShoppingCart,
    X,
} from "lucide-react";

import NavbarLink from "./NavbarLink.jsx";
import ModalZvonok from "./ModalZvonok.jsx";

import {
    links,
    links2,
    links3,
    recommended_trucks,
    swiperCardTrck,
} from "../object.js";

import { languages } from "../i18n.js";

import { CartContext } from "./CartContext.jsx";
import { FavorContext } from "./FavorContext.jsx";

const Header = () => {
    const { cart } = useContext(CartContext);
    const { favor } = useContext(FavorContext);

    const { t, i18n } = useTranslation();

    const navigate = useNavigate();
    const location = useLocation();

    const language = i18n.language;

    const [isOpen, setIsOpen] = useState(false);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [activeMenu, setActiveMenu] = useState(null);
    const [isHidden, setIsHidden] = useState(false);

    const [isListOpen, setIsListOpen] = useState(false);
    const [isAboutOpen, setIsAboutOpen] = useState(false);
    const [isMediaOpen, setIsMediaOpen] = useState(false);

    const [searchQuery, setSearchQuery] = useState("");
    const [searchResults, setSearchResults] = useState([]);
    const [showResults, setShowResults] = useState(false);
    const [dropInput, setDropInput] = useState(false);
    const [isLangOpen, setIsLangOpen] = useState(false);

    const searchRef = useRef(null);
    const mobileSearchRef = useRef(null);
    const langRef = useRef(null);

    // QIDIRUV
    const handleSearch = (e) => {
        const value = e.target.value;

        setSearchQuery(value);

        if (!value.trim()) {
            setSearchResults([]);
            setShowResults(false);
            return;
        }

        const query = value.toLowerCase();

        const products = recommended_trucks
            .filter((item) => {
                const title =
                    item.title?.[language] ||
                    item.title?.ru ||
                    "";

                return title.toLowerCase().includes(query);
            })
            .slice(0, 5)
            .map((item) => ({
                title: item.title?.[language] || item.title?.ru,
                img: item.img,
                price: item.price,
                link: `/catalog/truck/${item.id}`,
            }));

        const categories = swiperCardTrck
            .filter((item) => {
                const title =
                    item.title?.[language] ||
                    item.title?.ru ||
                    "";

                return title.toLowerCase().includes(query);
            })
            .slice(0, 3)
            .map((item) => {
                const matchingLink = links.find(
                    (link) => link.content?.ru === item.title?.ru
                );

                return {
                    title: item.title?.[language] || item.title?.ru,
                    img: item.img,
                    price: null,
                    link: item.slug
                        ? `/catalog/${item.slug}`
                        : matchingLink?.linkVal || "/catalog",
                };
            });

        const allLinks = [...links, ...links2, ...links3];

        const pages = allLinks
            .filter((item) => {
                const title =
                    item.content?.[language] ||
                    item.content?.ru ||
                    "";

                return title.toLowerCase().includes(query);
            })
            .slice(0, 3)
            .map((item) => ({
                title: item.content?.[language] || item.content?.ru,
                img: null,
                price: null,
                link: item.linkVal,
            }));

        setSearchResults(
            [...products, ...categories, ...pages].slice(0, 8)
        );

        setShowResults(true);
    };

    // QIDIRUV NATIJASINI BOSISH
    const handleResultClick = (link) => {
        navigate(link);

        setSearchQuery("");
        setShowResults(false);
        setDropInput(false);
    };

    // MEGA MENU
    const toggleMegaMenu = (menu) => {
        if (activeMenu === menu && isMenuOpen) {
            setIsMenuOpen(false);
            setActiveMenu(null);
        } else {
            setIsMenuOpen(true);
            setActiveMenu(menu);
        }

        setIsListOpen(false);
        setIsAboutOpen(false);
        setIsMediaOpen(false);
    };

    // SAHIFA ALMASHGANDA MENYUNI YOPISH
    useEffect(() => {
        setIsMenuOpen(false);
        setActiveMenu(null);
        setIsOpen(false);
        setIsListOpen(false);
        setIsAboutOpen(false);
        setIsMediaOpen(false);
        setShowResults(false);
    }, [location.pathname]);

    // SCROLL
    useEffect(() => {
        const handleScroll = () => {
            setIsHidden(window.scrollY > 20);
        };

        window.addEventListener("scroll", handleScroll);

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    // TASHQARIGA BOSILGANDA OCHIQ ELEMENTLARNI YOPISH
    useEffect(() => {
        const handleClickOutside = (e) => {
            if (
                searchRef.current &&
                !searchRef.current.contains(e.target) &&
                mobileSearchRef.current &&
                !mobileSearchRef.current.contains(e.target)
            ) {
                setShowResults(false);
            }

            if (
                langRef.current &&
                !langRef.current.contains(e.target)
            ) {
                setIsLangOpen(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);

        return () => {
            document.removeEventListener(
                "mousedown",
                handleClickOutside
            );
        };
    }, []);

    // BODY SCROLL
    useEffect(() => {
        if (isMenuOpen) {
            const scrollY = window.scrollY;

            document.body.style.position = "fixed";
            document.body.style.top = `-${scrollY}px`;
            document.body.style.width = "100%";

            return () => {
                document.body.style.position = "";
                document.body.style.top = "";
                document.body.style.width = "";

                window.scrollTo(0, scrollY);
            };
        }
    }, [isMenuOpen]);

    // MOBIL MENYU
    const toggleMobileMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    // ISH VAQTI
    const toggleWorkingHours = () => {
        setIsOpen(!isOpen);
    };

    // UMUMIY NAVIGATSIYA LINKLARI
    const renderLinks = (items) => {
        return items.map((item) => (
            <NavbarLink
                key={item.id}
                liSelector="mb-4 hover:text-yellow transition duration-200"
                link={item.linkVal}
                text={
                    item.content?.[language] ||
                    item.content?.ru ||
                    item.content
                }
            />
        ));
    };

    // QIDIRUV NATIJALARI
    const renderSearchResults = () => (
        <>
            {showResults && searchResults.length > 0 && (
                <div className="absolute top-full left-0 mt-2 w-full bg-white shadow-xl rounded-lg border z-200 max-h-80 overflow-y-auto">
                    {searchResults.map((item, index) => (
                        <button
                            key={index}
                            onMouseDown={(e) => {
                                e.preventDefault();
                                handleResultClick(item.link);
                            }}
                            className="w-full flex items-center gap-3 px-4 py-3 hover:bg-yellow/10 text-left border-b"
                        >
                            {item.img && (
                                <img
                                    src={item.img}
                                    alt={item.title}
                                    className="w-12 h-10 object-cover rounded"
                                />
                            )}

                            <div>
                                <p className="text-sm font-medium">
                                    {item.title}
                                </p>

                                {item.price && (
                                    <p className="text-xs text-gray-400">
                                        {item.price}
                                    </p>
                                )}
                            </div>
                        </button>
                    ))}
                </div>
            )}

            {showResults &&
                searchQuery &&
                searchResults.length === 0 && (
                    <div className="absolute top-full left-0 mt-2 w-full bg-white shadow-xl rounded-lg p-3 text-sm text-gray-500 z-200">
                        {t("nichego_ne_nayti") || "Ничего не найдено"}
                    </div>
                )}
        </>
    );

    return (
        <>
            <ModalZvonok
                isModalOpen={isModalOpen}
                setIsModalOpen={setIsModalOpen}
            />

            <header className="fixed top-0 left-0 w-full z-100 bg-white">

                {/* TOP HEADER */}

                <div
                    className={`border-b-2 border-yellow/30 transition-all duration-200 ${
                        isHidden ? "absolute -top-30 w-full" : "relative"
                    }`}
                >
                    <div className="container">
                        <div className="flex justify-between pt-3.5 pb-1">

                            {/* LOGO */}

                            <div className="flex items-center text-sm">
                                <a href="/">
                                    <img
                                        src="/logo/logo.svg"
                                        alt="Rustrack logo"
                                    />
                                </a>

                                <p className="border-l-2 pl-5 ml-5 border-yellow hidden lg:block">
                                    {t("company")}
                                </p>
                            </div>

                            {/* RIGHT SIDE */}

                            <div className="flex items-center text-[15px]">

                                {/* WORKING HOURS */}

                                <div className="relative hidden md:block mr-10">
                                    <button
                                        onClick={toggleWorkingHours}
                                        className="flex items-center cursor-pointer"
                                    >
                                        {t("workingHours")}

                                        <ChevronDown
                                            className={`text-yellow transition ${
                                                isOpen ? "rotate-180" : ""
                                            }`}
                                        />
                                    </button>

                                    <p className="text-light-gray">
                                        {t("address")}
                                    </p>

                                    {isOpen && (
                                        <div className="absolute top-full right-0 bg-white p-4 shadow-lg rounded-md z-999 text-sm">
                                            <p className="mb-3">
                                                {t("pn_pt_s_8_00_do_18_00")}
                                            </p>

                                            <p>
                                                {t("sb_vs_vyhodnoy")}
                                            </p>
                                        </div>
                                    )}
                                </div>

                                {/* PHONE */}

                                <div className="hidden md:flex flex-col items-end text-light-gray mr-5">
                                    <p>
                                        {t("forRegions")}{" "}
                                        <a href="tel:88005110525">
                                            8 (800)-511-05-25
                                        </a>
                                    </p>

                                    <p>
                                        {t("city")}{" "}
                                        <a href="tel:88312250055">
                                            8 (831) 225-00-55
                                        </a>
                                    </p>
                                </div>

                                <button
                                    onClick={() => setIsModalOpen(true)}
                                    className="w-12 h-12 rounded-full bg-yellow flex items-center justify-center text-2xl cursor-pointer"
                                    aria-label="Qo'ng'iroq"
                                >
                                    <i className="fa-solid fa-phone"></i>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* NAVBAR */}

                <div className="container">
                    <div className="flex py-3 items-center justify-between">

                        {/* LEFT NAV */}

                        <div className="flex items-center">

                            <button
                                onClick={() => toggleMegaMenu("catalog")}
                                className="flex items-center px-4 py-2 gap-3 bg-yellow rounded-sm cursor-pointer text-lg"
                            >
                                {isMenuOpen && activeMenu === "catalog" ? (
                                    <X />
                                ) : (
                                    <Menu />
                                )}

                                <span className={isHidden ? "hidden" : "hidden md:block"}>
                                    {t("catalog")}
                                </span>
                            </button>

                            {/* DESKTOP LINKS */}

                            <nav className="ml-5 hidden xl:block">
                                <ul className="flex items-center gap-5">

                                    <li>
                                        <button
                                            onClick={() => toggleMegaMenu("about")}
                                            className="flex items-center cursor-pointer"
                                        >
                                            {t("about")}
                                            <ChevronDown className="text-yellow" />
                                        </button>
                                    </li>

                                    <li>
                                        <button
                                            onClick={() => toggleMegaMenu("media")}
                                            className="flex items-center cursor-pointer"
                                        >
                                            {t("media")}
                                            <ChevronDown className="text-yellow" />
                                        </button>
                                    </li>

                                    <li>
                                        <a href="/service">{t("service")}</a>
                                    </li>

                                    <li>
                                        <a href="/repair">{t("repair")}</a>
                                    </li>

                                    <li>
                                        <a href="/news">{t("news")}</a>
                                    </li>

                                    <li>
                                        <a href="/contacts">{t("contacts")}</a>
                                    </li>
                                </ul>
                            </nav>
                        </div>

                        {/* RIGHT NAV */}

                        <div className="flex items-center gap-4">

                            {/* DESKTOP SEARCH */}

                            <div
                                ref={searchRef}
                                className="relative hidden lg:flex items-center"
                            >
                                <input
                                    type="text"
                                    value={searchQuery}
                                    onChange={handleSearch}
                                    onFocus={() =>
                                        searchQuery && setShowResults(true)
                                    }
                                    placeholder={t("search")}
                                    className="py-1.5 w-full pl-4 pr-10 border border-yellow rounded-full outline-0"
                                />

                                <Search
                                    size={20}
                                    className="-ml-8 pointer-events-none"
                                />

                                {renderSearchResults()}
                            </div>

                            {/* MOBILE SEARCH */}

                            <div className="flex items-center">
                                <div
                                    ref={mobileSearchRef}
                                    className={`absolute left-0 bg-white w-full lg:hidden rounded-full p-3 shadow-md transition-all duration-300 ${
                                        dropInput ? "top-25" : "-top-100"
                                    }`}
                                >
                                    <div className="relative flex items-center">
                                        <input
                                            type="text"
                                            value={searchQuery}
                                            onChange={handleSearch}
                                            onFocus={() =>
                                                searchQuery &&
                                                setShowResults(true)
                                            }
                                            placeholder={t("search")}
                                            className="py-1.5 w-full pl-4 pr-10 border border-yellow rounded-full outline-0"
                                        />

                                        <Search
                                            size={20}
                                            className="-ml-8 pointer-events-none"
                                        />
                                    </div>

                                    {renderSearchResults()}
                                </div>

                                <button
                                    onClick={() => setDropInput(!dropInput)}
                                    className="lg:hidden cursor-pointer"
                                    aria-label="Search"
                                >
                                    <Search size={30} />
                                </button>
                            </div>

                            {/* CART */}

                            <a href="/cart" className="relative">
                                <ShoppingCart
                                    size={30}
                                    strokeWidth={1.2}
                                    className="ml-5"
                                />

                                {cart.length > 0 && (
                                    <span className="absolute bg-yellow bottom-0 right-0 w-5 text-[10px] text-center rounded-sm">
                                        {cart.length}
                                    </span>
                                )}
                            </a>

                            {/* FAVORITES */}

                            <a href="/favorites" className="relative">
                                <Heart
                                    size={30}
                                    strokeWidth={1.2}
                                    className="ml-5"
                                />

                                {favor.length > 0 && (
                                    <span className="absolute bg-yellow bottom-0 right-0 w-5 text-[10px] text-center rounded-sm">
                                        {favor.length}
                                    </span>
                                )}
                            </a>

                            {/* LANGUAGE */}

                            <div
                                ref={langRef}
                                className="relative text-sm font-medium"
                            >
                                <button
                                    onClick={() =>
                                        setIsLangOpen(!isLangOpen)
                                    }
                                    className="flex items-center gap-1 border border-yellow bg-white px-3 py-1.5 rounded-md"
                                >
                                    {languages.find(
                                        (item) => item.code === language
                                    )?.label || "RU"}

                                    <ChevronDown
                                        className={`w-4 h-4 transition ${
                                            isLangOpen ? "rotate-180" : ""
                                        }`}
                                    />
                                </button>

                                {isLangOpen && (
                                    <div className="absolute top-full right-0 mt-1 w-24 bg-white border rounded-md shadow-lg z-50">
                                        {languages.map((item) => (
                                            <button
                                                key={item.code}
                                                onClick={() => {
                                                    i18n.changeLanguage(item.code);
                                                    setIsLangOpen(false);
                                                }}
                                                className={`w-full text-left px-3 py-2 hover:bg-yellow/20 ${
                                                    language === item.code
                                                        ? "bg-yellow/10 font-bold"
                                                        : ""
                                                }`}
                                            >
                                                {item.label}
                                            </button>
                                        ))}
                                    </div>
                                )}
                            </div>

                            {/* SCROLL PHONE */}

                            {isHidden && (
                                <button
                                    onClick={() => setIsModalOpen(true)}
                                    className="hidden sm:flex w-12 h-12 rounded-full bg-yellow items-center justify-center ml-3"
                                >
                                    <i className="fa-solid fa-phone text-2xl"></i>
                                </button>
                            )}
                        </div>
                    </div>
                </div>

                {/* MEGA MENU */}

                <div
                    className={`absolute w-full bg-gray-50 z-100 h-screen overflow-y-auto ${
                        isMenuOpen ? "block" : "hidden"
                    }`}
                >
                    <div className="container">
                        <div className="grid grid-cols-1 md:grid-cols-3 py-4">

                            {/* CATALOG */}

                            <div>
                                <button
                                    onClick={() => setIsListOpen(!isListOpen)}
                                    className="flex items-center gap-2 text-2xl font-bold mb-4 md:hidden"
                                >
                                    {t("categories")}
                                    <ChevronDown
                                        className={`text-yellow ${
                                            isListOpen ? "rotate-180" : ""
                                        }`}
                                    />
                                </button>

                                <h2 className="hidden md:block text-2xl font-bold mb-4">
                                    {t("categories")}
                                </h2>

                                <ul
                                    className={`overflow-hidden transition-all duration-300 md:h-auto ${
                                        isListOpen ? "h-130" : "h-0"
                                    }`}
                                >
                                    {renderLinks(links)}
                                </ul>
                            </div>

                            {/* ABOUT */}

                            <div>
                                <button
                                    onClick={() => setIsAboutOpen(!isAboutOpen)}
                                    className="flex items-center gap-2 text-2xl font-bold mb-4 md:hidden"
                                >
                                    {t("about")}
                                    <ChevronDown
                                        className={`text-yellow ${
                                            isAboutOpen ? "rotate-180" : ""
                                        }`}
                                    />
                                </button>

                                <h2 className="hidden md:block text-2xl font-bold mb-4">
                                    {t("about")}
                                </h2>

                                <ul
                                    className={`overflow-hidden transition-all duration-300 md:h-auto ${
                                        isAboutOpen ? "h-95" : "h-0"
                                    }`}
                                >
                                    {renderLinks(links2)}
                                </ul>
                            </div>

                            {/* MEDIA AND OTHER LINKS */}

                            <div className="flex justify-between flex-wrap">

                                <div className="mb-4">
                                    <button
                                        onClick={() => setIsMediaOpen(!isMediaOpen)}
                                        className="flex items-center gap-2 text-2xl font-bold mb-4 md:hidden"
                                    >
                                        {t("media")}
                                        <ChevronDown
                                            className={`text-yellow ${
                                                isMediaOpen ? "rotate-180" : ""
                                            }`}
                                        />
                                    </button>

                                    <h2 className="hidden md:block text-2xl font-bold mb-4">
                                        {t("media")}
                                    </h2>

                                    <ul
                                        className={`overflow-hidden transition-all duration-300 md:h-auto ${
                                            isMediaOpen ? "h-80" : "h-0"
                                        }`}
                                    >
                                        {renderLinks(links3)}
                                    </ul>
                                </div>

                                <div className="pb-30 flex gap-5">
                                    <ul>
                                        <NavbarLink
                                            liSelector="mb-7"
                                            selector="text-2xl font-bold"
                                            link="/service"
                                            text={t("service")}
                                        />

                                        <NavbarLink
                                            liSelector="mb-7"
                                            selector="text-2xl font-bold"
                                            link="/repair"
                                            text={t("repair")}
                                        />
                                    </ul>

                                    <ul>
                                        <NavbarLink
                                            liSelector="mb-7"
                                            selector="text-2xl font-bold"
                                            link="/news"
                                            text={t("news")}
                                        />

                                        <NavbarLink
                                            liSelector="mb-7"
                                            selector="text-2xl font-bold"
                                            link="/contacts"
                                            text={t("contacts")}
                                        />
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </header>
        </>
    );
};

export default Header;
