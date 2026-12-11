
import { useEffect, useState, useRef, useContext } from "react";
import NavbarLink from "./NavbarLink.jsx";

import {
    links,
    links2,
    links3,
    recommended_trucks,
    swiperCardTrck,
} from "../object.js";

import { useTranslation } from "react-i18next";
import { languages } from "../i18n.js";
import { motion } from "motion/react";
import { useLocation, useNavigate } from "react-router-dom";

import {
    fadeUp,
    slideLeft,
    slideRight,
    slideTop,
    shortFadeUp,
} from "../utils/animation.js";

import {
    ChevronDown,
    Heart,
    Menu,
    Search,
    ShoppingCart,
    X,
} from "lucide-react";

import { CartContext } from "./CartContext.jsx";
import { FavorContext } from "./FavorContext.jsx";
import ModalZvonok from "./ModalZvonok.jsx";

const Header = () => {
    const { cart } = useContext(CartContext);
    const { favor } = useContext(FavorContext);

    const { t, i18n } = useTranslation();
    const language = i18n.language;

    const [isOpen, setIsOpen] = useState(false);
    const [isHidden, setIsHidden] = useState(false);
    const [isModalOpen, setIsModalOpen] = useState(false);

    // Mega menu holatlari
    const [isNavOpen, setIsNavOpen] = useState(false);
    const [activeMegaMenu, setActiveMegaMenu] = useState(null);

    // Mobile accordion
    const [isListOpen, setIsListOpen] = useState(false);
    const [isAboutOpen, setIsAboutOpen] = useState(false);
    const [isMediaOpen, setIsMediaOpen] = useState(false);

    const location = useLocation();
    const navigate = useNavigate();

    const searchRef = useRef(null);
    const mobileSearchRef = useRef(null);
    const langRef = useRef(null);

    const [searchQuery, setSearchQuery] = useState("");
    const [searchResults, setSearchResults] = useState([]);
    const [showResults, setShowResults] = useState(false);
    const [dropInput, setDropInput] = useState(false);
    const [isLangOpen, setIsLangOpen] = useState(false);

    // ================= SEARCH =================

    const handleSearchChange = (e) => {
        const q = e.target.value;

        setSearchQuery(q);

        if (!q.trim()) {
            setSearchResults([]);
            setShowResults(false);
            return;
        }

        const lower = q.toLowerCase();

        const productResults = recommended_trucks
            .filter((item) => {
                const title =
                    item.title?.[language] ||
                    item.title?.ru ||
                    "";

                return title.toLowerCase().includes(lower);
            })
            .slice(0, 5)
            .map((item) => ({
                title:
                    item.title?.[language] ||
                    item.title?.ru,
                img: item.img,
                price: item.price,
                link: `/catalog/truck/${item.id}`,
            }));

        const catResults = swiperCardTrck
            .filter((item) => {
                const title =
                    item.title?.[language] ||
                    item.title?.ru ||
                    "";

                return title.toLowerCase().includes(lower);
            })
            .slice(0, 3)
            .map((item) => {
                const matchingLink = links.find(
                    (l) => l.content?.ru === item.title?.ru
                );

                return {
                    title:
                        item.title?.[language] ||
                        item.title?.ru,
                    img: item.img,
                    price: null,
                    link: item.slug
                        ? `/catalog/${item.slug}`
                        : matchingLink
                          ? matchingLink.linkVal
                          : "/catalog",
                };
            });

        const allLinks = [...links, ...links2, ...links3];

        const pageResults = allLinks
            .filter((item) => {
                const title =
                    item.content?.[language] ||
                    item.content?.ru ||
                    "";

                return title.toLowerCase().includes(lower);
            })
            .slice(0, 3)
            .map((item) => ({
                title:
                    item.content?.[language] ||
                    item.content?.ru,
                img: null,
                price: null,
                link: item.linkVal,
            }));

        const combined = [
            ...productResults,
            ...catResults,
            ...pageResults,
        ].slice(0, 8);

        setSearchResults(combined);
        setShowResults(true);
    };

    const handleResultClick = (link) => {
        navigate(link);
        setSearchQuery("");
        setShowResults(false);
    };

    const toggleDropSearch = () => {
        setDropInput(!dropInput);
    };

    // ================= OUTSIDE CLICK =================

    useEffect(() => {
        const handleClickOutside = (e) => {
            if (
                !(searchRef.current && searchRef.current.contains(e.target)) &&
                !(mobileSearchRef.current && mobileSearchRef.current.contains(e.target))
            ) {
                setShowResults(false);
            }

            if (langRef.current && !langRef.current.contains(e.target)) {
                setIsLangOpen(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    // ================= ROUTE CHANGE =================

    useEffect(() => {
        setIsNavOpen(false);
        setActiveMegaMenu(null);
        setIsOpen(false);
        setIsListOpen(false);
        setIsAboutOpen(false);
        setIsMediaOpen(false);
    }, [location.pathname]);

    // ================= SCROLL =================

    useEffect(() => {
        const handleScroll = () => {
            setIsHidden(window.scrollY > 20);
        };

        window.addEventListener("scroll", handleScroll);

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    // ================= BODY SCROLL =================

    useEffect(() => {
        if (isNavOpen) {
            const scrollY = window.scrollY;

            document.body.style.position = "fixed";
            document.body.style.top = `-${scrollY}px`;
            document.body.style.width = "100%";
        } else {
            const scrollY = document.body.style.top;

            document.body.style.position = "";
            document.body.style.top = "";
            document.body.style.width = "";

            window.scrollTo(0, parseInt(scrollY || "0") * -1);
        }

        return () => {
            document.body.style.overflow = "unset";
        };
    }, [isNavOpen]);

    // ================= WORK TIME =================

    const toggleMenu = () => {
        setIsOpen(!isOpen);
    };

    // ================= MEGA MENU =================

    const toggleMegaMenu = (menu) => {
        if (activeMegaMenu === menu && isNavOpen) {
            setIsNavOpen(false);
            setActiveMegaMenu(null);
        } else {
            setIsNavOpen(true);
            setActiveMegaMenu(menu);
        }

        setIsListOpen(false);
        setIsAboutOpen(false);
        setIsMediaOpen(false);
    };

    // Каталог tugmasi
    const toggleNavList = () => {
        toggleMegaMenu("catalog");
    };

    // О нас tugmasi
    const handleOpenAbout = () => {
        toggleMegaMenu("about");
    };

    // Медиа tugmasi
    const handleOpenMedia = () => {
        toggleMegaMenu("media");
    };

    // Mobile accordion
    const handleCloseList = () => {
        setIsListOpen(!isListOpen);
    };

    const handleMobileAbout = () => {
        setIsAboutOpen(!isAboutOpen);
    };

    const handleMobileMedia = () => {
        setIsMediaOpen(!isMediaOpen);
    };

    // ================= RENDER =================

    return (
        <>
            <ModalZvonok
                isModalOpen={isModalOpen}
                setIsModalOpen={setIsModalOpen}
            />

            <header className="fixed w-full top-0 left-0 z-100 bg-white">

                {/* ================= TOP HEADER ================= */}

                <div
                    className={
                        isHidden
                            ? "absolute -top-30 w-full justify-between flex flex-col border-b-2 border-yellow/30 transition-all ease duration-200"
                            : "top-0 justify-between flex flex-col border-b-2 border-yellow/30"
                    }
                >
                    <div className="container">
                        <div className="flex justify-between pt-3.5 pb-1">

                            {/* LOGO */}
                            <div className="flex items-center leading-3.5 text-sm">
                                <motion.a
                                    href="/"
                                    variants={slideLeft}
                                    initial={slideLeft.hidden}
                                    whileInView={slideLeft.visible}
                                    transition={{
                                        delay: 0.2,
                                    }}
                                >
                                    <img
                                        src="/logo/logo.svg"
                                        alt="rustrack brand logo"
                                    />
                                </motion.a>

                                <motion.p
                                    variants={slideRight}
                                    initial={slideRight.hidden}
                                    whileInView={slideRight.visible}
                                    transition={{
                                        delay: 0.2,
                                    }}
                                    className="border-l-2! pl-5! ml-5! border-yellow hidden lg:block"
                                >
                                    {t("company")}
                                </motion.p>
                            </div>

                            {/* TOP RIGHT */}
                            <div className="flex text-[15px] items-center">

                                {/* WORKING HOURS */}
                                <div className="relative">
                                    <div className="text-left flex-col items-end mr-15! leading-[110%] justify-center hidden md:flex">
                                        <motion.button
                                            initial={shortFadeUp.hidden}
                                            whileInView={shortFadeUp.visible}
                                            onClick={toggleMenu}
                                            className="flex flex-end text-[16px] items-center cursor-pointer"
                                            aria-label="Working hours"
                                        >
                                            {t("workingHours")}

                                            <ChevronDown
                                                className={
                                                    isOpen
                                                        ? "text-amber-400 h-5 rotate-180 transition-all duration-200 ease"
                                                        : "text-amber-400 h-5 transition-all duration-200 ease"
                                                }
                                            />
                                        </motion.button>

                                        <motion.p
                                            initial={shortFadeUp.hidden}
                                            whileInView={shortFadeUp.visible}
                                            className="text-light-gray"
                                            transition={{
                                                ease: "easeIn",
                                                duration: 0.3,
                                                delay: 0.1,
                                            }}
                                        >
                                            {t("address")}
                                        </motion.p>
                                    </div>

                                    {isOpen && (
                                        <div className="absolute top-5 right-10 bg-white p-3.5! z-999 shadow-lg rounded-md shadow-black/10 text-sm">
                                            <p className="mb-3!">
                                                {t("pn_pt_s_8_00_do_18_00")}
                                            </p>

                                            <p>
                                                {t("sb_vs_vyhodnoy")}
                                            </p>
                                        </div>
                                    )}
                                </div>

                                {/* PHONE NUMBERS */}
                                <div className="flex items-center">
                                    <div className="text-dark-200 hidden md:flex flex-col items-end text-light-gray mr-5! leading-[110%]">
                                        <motion.p
                                            initial={shortFadeUp.hidden}
                                            whileInView={shortFadeUp.visible}
                                        >
                                            {t("forRegions")}{" "}
                                            <a href="tel:88005110525">
                                                8 (800)-511-05-25
                                            </a>
                                        </motion.p>

                                        <motion.p
                                            initial={shortFadeUp.hidden}
                                            whileInView={shortFadeUp.visible}
                                            transition={{
                                                ease: "easeIn",
                                                duration: 0.3,
                                                delay: 0.1,
                                            }}
                                        >
                                            {t("city")}{" "}
                                            <a href="tel:88312250055">
                                                8 (831) 225-00-55
                                            </a>
                                        </motion.p>
                                    </div>

                                    <motion.button
                                        variants={slideTop}
                                        initial={slideTop.hidden}
                                        whileInView={slideTop.visible}
                                        transition={{
                                            delay: 0.2,
                                        }}
                                        onClick={() => setIsModalOpen(true)}
                                        className="cursor-pointer"
                                        aria-label="Qo'ng'iroq"
                                    >
                                        <i className="fa-solid fa-phone w-12! h-12 flex! items-center text-2xl justify-center rounded-full bg-yellow"></i>
                                    </motion.button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* ================= NAVBAR ================= */}

                <div className="flex justify-between">
                    <div className="container">
                        <div className="flex py-3 items-center justify-between relative">

                            {/* LEFT NAVIGATION */}
                            <div className="flex items-center">

                                {/* CATALOG BUTTON + TEXT */}
                                <motion.button
                                    initial={fadeUp.hidden}
                                    whileInView={fadeUp.visible}
                                    onClick={toggleNavList}
                                    className="cursor-pointer flex items-center px-4 text-lg py-2 gap-3 bg-yellow rounded-sm"
                                    aria-label="Open catalog menu"
                                    aria-expanded={isNavOpen && activeMegaMenu === "catalog"}
                                >
                                    {isNavOpen && activeMegaMenu === "catalog" ? (
                                        <X />
                                    ) : (
                                        <Menu />
                                    )}

                                    <span className={`hidden md:block ${isHidden ? "md:hidden" : ""}`}>
                                        {t("catalog")}
                                    </span>
                                </motion.button>

                                {/* DESKTOP NAV */}
                                <nav className="ml-5 hidden lg:block">
                                    <div className="flex items-center">

                                        <div className="hidden xl:flex">
                                            <ul className={isHidden ? "hidden" : "flex"}>

                                                {/* ABOUT */}
                                                <motion.li
                                                    initial={shortFadeUp.hidden}
                                                    whileInView={shortFadeUp.visible}
                                                    transition={{
                                                        ease: "easeIn",
                                                        duration: 0.3,
                                                        delay: 0.1,
                                                    }}
                                                >
                                                    <button
                                                        onClick={handleOpenAbout}
                                                        className="flex items-center cursor-pointer"
                                                        aria-label="Открыть О нас"
                                                        aria-expanded={isNavOpen && activeMegaMenu === "about"}
                                                    >
                                                        {t("about")}

                                                        <ChevronDown
                                                            className={
                                                                isNavOpen && activeMegaMenu === "about"
                                                                    ? "rotate-180 text-yellow transition-transform duration-200"
                                                                    : "text-yellow transition-transform duration-200"
                                                            }
                                                        />
                                                    </button>
                                                </motion.li>

                                                {/* MEDIA */}
                                                <motion.li
                                                    initial={shortFadeUp.hidden}
                                                    whileInView={shortFadeUp.visible}
                                                    transition={{
                                                        ease: "easeIn",
                                                        duration: 0.3,
                                                        delay: 0.2,
                                                    }}
                                                    className="ml-4 mr-4"
                                                >
                                                    <button
                                                        onClick={handleOpenMedia}
                                                        className="flex items-center cursor-pointer"
                                                        aria-label="Открыть Медиа"
                                                        aria-expanded={isNavOpen && activeMegaMenu === "media"}
                                                    >
                                                        {t("media")}

                                                        <ChevronDown
                                                            className={
                                                                isNavOpen && activeMegaMenu === "media"
                                                                    ? "rotate-180 text-yellow transition-transform duration-200"
                                                                    : "text-yellow transition-transform duration-200"
                                                            }
                                                        />
                                                    </button>
                                                </motion.li>
                                            </ul>
                                        </div>

                                        {/* QUICK LINKS */}
                                        <ul className="flex">
                                            <motion.li
                                                initial={shortFadeUp.hidden}
                                                whileInView={shortFadeUp.visible}
                                                transition={{
                                                    ease: "easeIn",
                                                    duration: 0.3,
                                                    delay: 0.3,
                                                }}
                                                className="mr-8"
                                            >
                                                <a href="/service">
                                                    {t("service")}
                                                </a>
                                            </motion.li>

                                            <motion.li
                                                initial={shortFadeUp.hidden}
                                                whileInView={shortFadeUp.visible}
                                                transition={{
                                                    ease: "easeIn",
                                                    duration: 0.3,
                                                    delay: 0.4,
                                                }}
                                                className="mr-8"
                                            >
                                                <a href="/repair">
                                                    {t("repair")}
                                                </a>
                                            </motion.li>

                                            <motion.li
                                                initial={shortFadeUp.hidden}
                                                whileInView={shortFadeUp.visible}
                                                transition={{
                                                    ease: "easeIn",
                                                    duration: 0.3,
                                                    delay: 0.5,
                                                }}
                                                className="mr-8"
                                            >
                                                <a href="/news">
                                                    {t("news")}
                                                </a>
                                            </motion.li>

                                            <motion.li
                                                initial={shortFadeUp.hidden}
                                                whileInView={shortFadeUp.visible}
                                                transition={{
                                                    ease: "easeIn",
                                                    duration: 0.3,
                                                    delay: 0.6,
                                                }}
                                                className="mr-8"
                                            >
                                                <a href="/contacts">
                                                    {t("contacts")}
                                                </a>
                                            </motion.li>
                                        </ul>
                                    </div>
                                </nav>
                            </div>

                            {/* RIGHT NAVIGATION */}
                            <div className="flex items-center gap-4">

                                {/* DESKTOP SEARCH */}
                                <div
                                    className="items-center hidden lg:flex relative"
                                    ref={searchRef}
                                >
                                    <input
                                        type="text"
                                        value={searchQuery}
                                        onChange={handleSearchChange}
                                        onFocus={() => searchQuery && setShowResults(true)}
                                        placeholder={t("search")}
                                        className="py-1.5 w-full pl-4 pr-10 border border-yellow rounded-full outline-0 focus:shadow-[0_0_10px_#fec80b66]"
                                    />

                                    <Search
                                        size={20}
                                        strokeWidth={1.5}
                                        className="-ml-8 pointer-events-none"
                                    />

                                    {showResults && searchResults.length > 0 && (
                                        <div className="absolute top-full left-0 mt-2 w-96 bg-white shadow-xl rounded-lg border border-gray-100 z-200 max-h-80 overflow-y-auto">
                                            {searchResults.map((res, i) => (
                                                <button
                                                    key={i}
                                                    onMouseDown={(e) => {
                                                        e.preventDefault();
                                                        handleResultClick(res.link);
                                                    }}
                                                    className="w-full flex items-center gap-3 px-4 py-3 hover:bg-yellow/10 cursor-pointer text-left border-b border-gray-50 last:border-0 transition"
                                                >
                                                    {res.img && (
                                                        <img
                                                            src={res.img}
                                                            alt={res.title}
                                                            className="w-12 h-10 object-cover rounded shrink-0"
                                                        />
                                                    )}

                                                    <div>
                                                        <p className="text-sm font-medium text-gray-800 line-clamp-2">
                                                            {res.title}
                                                        </p>

                                                        {res.price && (
                                                            <p className="text-xs text-gray-400 mt-0.5">
                                                                {res.price}
                                                            </p>
                                                        )}
                                                    </div>
                                                </button>
                                            ))}
                                        </div>
                                    )}

                                    {showResults && searchQuery && searchResults.length === 0 && (
                                        <div className="absolute top-full left-0 mt-2 w-80 bg-white shadow-xl rounded-lg border border-gray-100 z-200 px-4 py-3 text-sm text-gray-500">
                                            {t("nichego_ne_nayti") || "Ничего не найдено"}
                                        </div>
                                    )}
                                </div>

                                {/* MOBILE SEARCH */}
                                <div className="flex items-center">
                                    <div
                                        className={`flex items-center absolute left-0 bg-white w-full lg:hidden rounded-full p-3 transition-all ease-in-out duration-300 shadow-md shadow-black/10 ${
                                            dropInput ? "top-25" : "-top-100"
                                        }`}
                                        ref={mobileSearchRef}
                                    >
                                        <input
                                            type="text"
                                            value={searchQuery}
                                            onChange={handleSearchChange}
                                            onFocus={() => searchQuery && setShowResults(true)}
                                            placeholder={t("search")}
                                            className="py-1.5 w-full pl-4 pr-10 border border-yellow rounded-full outline-0 focus:shadow-[0_0_10px_#fec80b66]"
                                        />

                                        <Search
                                            size={20}
                                            strokeWidth={1.5}
                                            className="-ml-8 pointer-events-none"
                                        />

                                        {showResults && searchResults.length > 0 && (
                                            <div className="absolute top-full w-full left-0 mt-2 bg-white shadow-xl rounded-lg border border-gray-100 z-200 max-h-110 overflow-y-auto">
                                                {searchResults.map((res, i) => (
                                                    <button
                                                        key={i}
                                                        onMouseDown={(e) => {
                                                            e.preventDefault();
                                                            handleResultClick(res.link);
                                                        }}
                                                        className="w-full flex items-center gap-3 px-4 py-3 hover:bg-yellow/10 cursor-pointer text-left border-b border-gray-50 last:border-0 transition"
                                                    >
                                                        {res.img && (
                                                            <img
                                                                src={res.img}
                                                                alt={res.title}
                                                                className="w-12 h-10 object-cover rounded shrink-0"
                                                            />
                                                        )}

                                                        <div>
                                                            <p className="text-sm font-medium text-gray-800 line-clamp-2">
                                                                {res.title}
                                                            </p>

                                                            {res.price && (
                                                                <p className="text-xs text-gray-400 mt-0.5">
                                                                    {res.price}
                                                                </p>
                                                            )}
                                                        </div>
                                                    </button>
                                                ))}
                                            </div>
                                        )}

                                        {showResults && searchQuery && searchResults.length === 0 && (
                                            <div className="absolute top-full left-0 mt-2 w-80 bg-white shadow-xl rounded-lg border border-gray-100 z-200 px-4 py-3 text-sm text-gray-500">
                                                {t("nichego_ne_nayti") || "Ничего не найдено"}
                                            </div>
                                        )}
                                    </div>

                                    <motion.button
                                        variants={shortFadeUp}
                                        initial={shortFadeUp.hidden}
                                        whileInView={shortFadeUp.visible}
                                        onClick={toggleDropSearch}
                                        className={`lg:hidden cursor-pointer p-1 rounded-full ${
                                            dropInput ? "text-yellow" : "text-black"
                                        }`}
                                        aria-label="Search button"
                                    >
                                        <Search
                                            size={dropInput ? 35 : 30}
                                            strokeWidth={dropInput ? 2.5 : 1.2}
                                            className="w-full transition-all ease-out duration-200"
                                        />
                                    </motion.button>

                                    {/* CART */}
                                    <motion.a
                                        variants={shortFadeUp}
                                        initial={shortFadeUp.hidden}
                                        whileInView={shortFadeUp.visible}
                                        href="/cart"
                                        aria-label="Shopping cart"
                                        className="relative"
                                    >
                                        <ShoppingCart
                                            size={30}
                                            strokeWidth={1.2}
                                            className="ml-5"
                                        />

                                        {cart.length > 0 && (
                                            <div className="absolute bg-yellow bottom-0 right-0 w-5 h-3 text-[10px] font-bold text-center px-1 py-px rounded-sm">
                                                {cart.length}
                                            </div>
                                        )}
                                    </motion.a>

                                    {/* FAVORITES */}
                                    <motion.a
                                        variants={shortFadeUp}
                                        initial={shortFadeUp.hidden}
                                        whileInView={shortFadeUp.visible}
                                        href="/favorites"
                                        className="relative"
                                    >
                                        <Heart
                                            size={30}
                                            strokeWidth={1.2}
                                            className="ml-5"
                                        />

                                        {favor.length > 0 && (
                                            <div className="absolute bg-yellow bottom-0 right-0 w-5 h-3 text-[10px] font-bold text-center px-1 py-px rounded-sm">
                                                {favor.length}
                                            </div>
                                        )}
                                    </motion.a>
                                </div>

                                {/* LANGUAGE */}
                                <motion.div
                                    variants={shortFadeUp}
                                    initial={shortFadeUp.hidden}
                                    whileInView={shortFadeUp.visible}
                                    transition={{
                                        delay: 0.2,
                                    }}
                                    className="relative flex items-center text-sm font-medium text-gray-700"
                                    ref={langRef}
                                >
                                    <button
                                        onClick={() => setIsLangOpen(!isLangOpen)}
                                        className="flex items-center gap-1 rounded-md border border-yellow cursor-pointer bg-white px-3 py-1.5 outline-none hover:bg-gray-50 transition-colors"
                                    >
                                        {languages.find((l) => l.code === language)?.label || "RU"}

                                        <ChevronDown
                                            className={`w-4 h-4 transition-transform duration-200 ${
                                                isLangOpen ? "rotate-180" : ""
                                            }`}
                                        />
                                    </button>

                                    {isLangOpen && (
                                        <div className="absolute top-full right-0 mt-1 w-24 bg-white border border-gray-100 rounded-md shadow-lg overflow-hidden z-50">
                                            {languages.map((item) => (
                                                <button
                                                    key={item.code}
                                                    onClick={() => {
                                                        i18n.changeLanguage(item.code);
                                                        setIsLangOpen(false);
                                                    }}
                                                    className={`w-full text-left px-3 py-2 text-sm cursor-pointer hover:bg-yellow/20 transition-colors ${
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
                                </motion.div>

                                {/* SCROLL PHONE BUTTON */}
                                <motion.button
                                    variants={slideTop}
                                    initial={slideTop.hidden}
                                    whileInView={slideTop.visible}
                                    onClick={() => setIsModalOpen(true)}
                                    transition={{
                                        delay: 0.2,
                                    }}
                                    className="hidden sm:flex cursor-pointer"
                                >
                                    <i
                                        className={
                                            isHidden
                                                ? "fa-solid fa-phone flex! w-12! h-12 items-center ml-4 text-2xl justify-center rounded-full bg-yellow"
                                                : "fa-solid fa-phone hidden! w-12! h-12 items-center ml-4 text-2xl justify-center rounded-full bg-yellow"
                                        }
                                    ></i>
                                </motion.button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* ================= MEGA MENU ================= */}

                <div
                    className={
                        !isNavOpen
                            ? "hidden bg-light-gray/10 absolute w-full"
                            : "open-nav bg-gray-50 absolute w-full z-100 h-screen overflow-y-auto"
                    }
                >
                    <div className="container">
                        <div className="grid auto-rows-auto grid-cols-1 md:grid-cols-3 py-4">

                            {/* CATEGORIES */}
                            <div>
                                <h2 className="hidden md:block text-2xl font-bold mb-4">
                                    {t("categories")}
                                </h2>

                                <button
                                    onClick={handleCloseList}
                                    className="flex items-center gap-2 md:hidden cursor-pointer text-2xl font-bold mb-4"
                                >
                                    {t("categories")}

                                    <ChevronDown
                                        className={`text-yellow transition-transform ${
                                            isListOpen ? "rotate-180" : ""
                                        }`}
                                    />
                                </button>

                                <ul
                                    className={`overflow-hidden transition-all ease-in duration-300 md:h-auto ${
                                        isListOpen ? "h-130" : "h-0"
                                    }`}
                                >
                                    {links.map((link) => (
                                        <NavbarLink
                                            liSelector="mb-4 hover:text-yellow transition ease duration-200"
                                            key={link.id}
                                            link={link.linkVal}
                                            text={
                                                link.content?.[language] ||
                                                link.content?.ru ||
                                                link.content
                                            }
                                        />
                                    ))}
                                </ul>
                            </div>

                            {/* ABOUT */}
                            <div>
                                <h2 className="hidden md:block text-2xl font-bold mb-4">
                                    {t("about")}
                                </h2>

                                <button
                                    onClick={handleMobileAbout}
                                    className="flex items-center gap-2 cursor-pointer text-2xl md:hidden font-bold mb-4"
                                >
                                    {t("about")}

                                    <ChevronDown
                                        className={`text-yellow transition-transform ${
                                            isAboutOpen ? "rotate-180" : ""
                                        }`}
                                    />
                                </button>

                                <ul
                                    className={`overflow-hidden transition-all ease-in duration-300 md:h-auto ${
                                        isAboutOpen ? "h-95" : "h-0"
                                    }`}
                                >
                                    {links2.map((link) => (
                                        <NavbarLink
                                            liSelector="mb-4 hover:text-yellow transition ease duration-200"
                                            key={link.id}
                                            link={link.linkVal}
                                            text={
                                                link.content?.[language] ||
                                                link.content?.ru ||
                                                link.content
                                            }
                                        />
                                    ))}
                                </ul>
                            </div>

                            {/* MEDIA + QUICK LINKS */}
                            <div className="flex justify-between flex-wrap">

                                {/* MEDIA */}
                                <div className="mb-4">
                                    <h2 className="hidden md:block text-2xl font-bold mb-4">
                                        {t("media")}
                                    </h2>

                                    <button
                                        onClick={handleMobileMedia}
                                        className="flex items-center gap-2 md:hidden cursor-pointer text-2xl font-bold mb-4"
                                    >
                                        {t("media")}

                                        <ChevronDown
                                            className={`text-yellow transition-transform ${
                                                isMediaOpen ? "rotate-180" : ""
                                            }`}
                                        />
                                    </button>

                                    <ul
                                        className={`overflow-hidden transition-all ease-in duration-300 md:h-auto ${
                                            isMediaOpen ? "h-80" : "h-0"
                                        }`}
                                    >
                                        {links3.map((link) => (
                                            <NavbarLink
                                                liSelector="mb-4 hover:text-yellow transition ease duration-200"
                                                key={link.id}
                                                link={link.linkVal}
                                                text={
                                                    link.content?.[language] ||
                                                    link.content?.ru ||
                                                    link.content
                                                }
                                            />
                                        ))}
                                    </ul>
                                </div>

                                {/* SERVICE / REPAIR / NEWS / CONTACTS */}
                                <div className="pb-30">
                                    <div className="flex gap-5 sm:block">
                                        <ul>
                                            <NavbarLink
                                                liSelector="mb-7"
                                                selector="text-2xl font-bold mb-[34px]"
                                                link="/service"
                                                text={t("service")}
                                            />

                                            <NavbarLink
                                                liSelector="mb-7"
                                                selector="text-2xl font-bold mb-[34px]"
                                                link="/repair"
                                                text={t("repair")}
                                            />
                                        </ul>

                                        <ul>
                                            <NavbarLink
                                                liSelector="mb-7"
                                                selector="text-2xl font-bold mb-[34px]"
                                                link="/news"
                                                text={t("news")}
                                            />

                                            <NavbarLink
                                                liSelector="mb-7"
                                                selector="text-2xl font-bold mb-[34px]"
                                                link="/contacts"
                                                text={t("contacts")}
                                            />
                                        </ul>
                                    </div>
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
