
import { X } from "lucide-react";
import { useState, useRef } from "react";
import { useTranslation } from "react-i18next";

const ModalZvonok = ({
    isModalOpen,
    setIsModalOpen,
    title,
    buttonLabel,
    description,
}) => {
    const { t } = useTranslation();

    const [phone, setPhone] = useState("");
    const phoneRef = useRef(null);

    // Telefon raqamini formatlash
    const formatPhone = (value) => {
        if (!value) return "";

        let formatted = "+7";

        if (value.length > 1) {
            formatted += " (" + value.slice(1, 4);
        }

        if (value.length >= 4) {
            formatted += ") " + value.slice(4, 7);
        }

        if (value.length >= 7) {
            formatted += "-" + value.slice(7, 9);
        }

        if (value.length >= 9) {
            formatted += "-" + value.slice(9, 11);
        }

        return formatted;
    };

    // Telefon raqam kiritish
    const handlePhoneChange = (e) => {
        let value = e.target.value.replace(/\D/g, "");

        if (!value) {
            setPhone("");
            return;
        }

        if (value.startsWith("8")) {
            value = "7" + value.slice(1);
        }

        if (!value.startsWith("7")) {
            value = "7" + value;
        }

        value = value.slice(0, 11);

        setPhone(formatPhone(value));
    };

    // Backspace orqali raqam o'chirish
    const handlePhoneKeyDown = (e) => {
        if (e.key !== "Backspace") return;

        const input = e.target;

        const start = input.selectionStart;
        const end = input.selectionEnd;

        e.preventDefault();

        let digits = phone.replace(/\D/g, "");

        // Kursor oldidagi raqamlar soni
        const digitsBefore = phone
            .slice(0, start)
            .replace(/\D/g, "").length;

        const digitsAfter = phone
            .slice(0, end)
            .replace(/\D/g, "").length;

        // Tanlangan raqamlarni o'chirish
        if (start !== end) {
            if (digitsAfter <= 1) return;

            const first = Math.max(1, digitsBefore);
            const last = digitsAfter;

            digits =
                digits.slice(0, first) +
                digits.slice(last);
        } else {
            // +7 kodini saqlash
            if (digitsBefore <= 1) return;

            // Oldingi raqamni o'chirish
            digits =
                digits.slice(0, digitsBefore - 1) +
                digits.slice(digitsBefore);
        }

        const newPhone = digits.length
            ? formatPhone(digits)
            : "";

        setPhone(newPhone);

        // Kursor pozitsiyasini hisoblash
        const targetDigits = Math.max(
            1,
            digitsBefore - (start === end ? 1 : 0)
        );

        let newCaret = 0;
        let count = 0;

        for (let i = 0; i < newPhone.length; i++) {
            if (/\d/.test(newPhone[i])) {
                count++;
            }

            if (count === targetDigits) {
                newCaret = i + 1;
                break;
            }
        }

        requestAnimationFrame(() => {
            phoneRef.current?.setSelectionRange(
                newCaret,
                newCaret
            );
        });
    };

    // Modalni yopish
    const handleClose = () => {
        setIsModalOpen(false);
        setPhone("");
    };

    // Formani yuborish
    const handleSubmit = (e) => {
        e.preventDefault();

        const digits = phone.replace(/\D/g, "");

        if (digits.length !== 11) {
            alert("Telefon raqamini to'liq kiriting!");
            return;
        }

        console.log("Telefon:", phone);

        setPhone("");
        setIsModalOpen(false);
    };

    return (
        <>
            {isModalOpen && (
                <div
                    onClick={handleClose}
                    className="fixed inset-0 z-101 cursor-pointer bg-black/60 w-full h-screen flex items-center justify-center"
                >
                    <div
                        onClick={(e) => e.stopPropagation()}
                        className="bg-white relative cursor-auto py-10 px-10 rounded-lg z-102"
                    >
                        {/* Close button */}
                        <button
                            type="button"
                            className="absolute top-3 right-3 cursor-pointer"
                            onClick={handleClose}
                        >
                            <X size={40} />
                        </button>

                        {/* Title */}
                        <div className="mb-10 text-center">
                            <h2 className="text-[32px] font-medium">
                                {title || t("zakazat_zvonok_title")}
                            </h2>

                            <p>
                                {description || t("modal_manager_text")}
                            </p>
                        </div>

                        {/* Form */}
                        <form onSubmit={handleSubmit}>
                            <div className="flex flex-col mb-3">

                                {/* Name */}
                                <label
                                    className="flex flex-col mb-3"
                                    htmlFor="name"
                                >
                                    {t("vashe_imya_star")}

                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        className="py-2.5 pl-3 pr-5 border-2 rounded-sm border-light-gray/50"
                                        placeholder="Ivan"
                                        required
                                    />
                                </label>

                                {/* Phone */}
                                <label
                                    className="flex flex-col mb-3"
                                    htmlFor="phone"
                                >
                                    {t("telefon_star")}

                                    <input
                                        ref={phoneRef}
                                        type="tel"
                                        id="phone"
                                        name="phone"
                                        value={phone}
                                        onChange={handlePhoneChange}
                                        onKeyDown={handlePhoneKeyDown}
                                        maxLength={18}
                                        className="py-2.5 pl-3 pr-5 border-2 rounded-sm border-light-gray/50"
                                        placeholder="+7 (999) 123-45-67"
                                        required
                                    />
                                </label>
                            </div>

                            {/* Personal data checkbox */}
                            <div className="flex items-center gap-3">
                                <input
                                    className="accent-black w-7 h-7"
                                    type="checkbox"
                                    name="personal_data_analysis"
                                    id="personal_data_analysis"
                                    required
                                />

                                <label
                                    htmlFor="personal_data_analysis"
                                    className="text-sm"
                                >
                                    {t("ya_soglasen")}{" "}

                                    <a
                                        href="#"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-blue-700"
                                    >
                                        {t("na_obrabotku_pers_dannyh")}
                                    </a>
                                </label>
                            </div>

                            {/* Submit button */}
                            <button
                                type="submit"
                                className="cursor-pointer w-full px-10 py-3.25 bg-yellow mt-10 rounded-sm"
                            >
                                {buttonLabel || t("ostavit_zayavku")}
                            </button>
                        </form>

                        {/* Contact numbers */}
                        <div className="text-[12px] text-center mt-5">
                            <p>
                                {t("dlya_regionov_phone")}{" "}
                                <a href="tel:88005110525">
                                    8 (800) 511-05-25
                                </a>
                            </p>

                            <p>
                                {t("nizhniy_novgorod_phone")}{" "}
                                <a href="tel:88312352616">
                                    8 (831) 235-26-16
                                </a>
                            </p>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default ModalZvonok;
