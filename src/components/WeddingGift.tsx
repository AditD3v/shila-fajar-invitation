import {
    useEffect,
    useRef,
    useState,
} from "react";

import {
    Gift,
    Copy,
    Check,
    MapPin,
    ChevronDown,
    ChevronUp,
} from "lucide-react";

import { wedding } from "../config";

type WeddingGiftProps = {
    id?: string;
    background?: string;
};

export default function WeddingGift({
    id = "gift",
    background,
}: WeddingGiftProps) {
    const [expanded, setExpanded] = useState(
        wedding.gift.defaultExpanded
    );

    const [copied, setCopied] = useState("");

    const timerRef = useRef<number | null>(null);

    const imageBackground =
        background || wedding.background;

    useEffect(() => {
        return () => {
            if (timerRef.current !== null) {
                window.clearTimeout(timerRef.current);
            }
        };
    }, []);

    async function copyText(
        value: string,
        identifier: string
    ) {
        try {
            await navigator.clipboard.writeText(value);

            setCopied(identifier);

            if (timerRef.current !== null) {
                window.clearTimeout(timerRef.current);
            }

            timerRef.current = window.setTimeout(() => {
                setCopied("");
            }, 2000);
        } catch {
            window.prompt(
                "Silakan salin informasi berikut:",
                value
            );
        }
    }

    return (
        <section
            id={id}
            className="native-section wedding-gift-section"
            style={{
                backgroundImage: imageBackground
                    ? `url("${imageBackground}")`
                    : undefined,
            }}
        >
            <div className="wedding-gift-content reveal-content">
                <div className="section-ornament">
                    ✦ ───── ✦ ───── ✦
                </div>

                <h2 className="section-title">
                    {wedding.gift.title}
                </h2>

                <p className="wedding-gift-description">
                    {wedding.gift.description}
                </p>

                <button
                    type="button"
                    className="gift-toggle-button"
                    aria-expanded={expanded}
                    aria-controls={`${id}-details`}
                    onClick={() =>
                        setExpanded((previous) => !previous)
                    }
                >
                    <Gift size={17} />

                    {expanded ? "Tutup Detail" : "Lihat Detail"}

                    {expanded ? (
                        <ChevronUp size={15} />
                    ) : (
                        <ChevronDown size={15} />
                    )}
                </button>

                <div
                    id={`${id}-details`}
                    className="wedding-gift-details"
                    hidden={!expanded}
                >
                    {wedding.accounts.map((account, index) => {
                        const identifier =
                            `${account.bank}-${index}`;

                        return (
                            <div
                                className="bank-account-group"
                                key={identifier}
                            >
                                <h3 className="bank-heading">
                                    {account.bank}
                                </h3>

                                <article className="bank-account-card">
                                    <div className="bank-card-header">
                                        <strong>
                                            {account.bank}
                                        </strong>

                                        <div
                                            className="bank-card-chip"
                                            aria-hidden="true"
                                        >
                                            <span />
                                            <span />
                                            <span />
                                        </div>
                                    </div>

                                    <div className="bank-account-information">
                                        <p className="bank-label">
                                            Nomor Rekening
                                        </p>

                                        <p className="bank-number">
                                            {account.number}
                                        </p>
                                    </div>

                                    <div className="bank-account-bottom">
                                        <div className="bank-account-owner">
                                            <p className="bank-label">
                                                Atas Nama
                                            </p>

                                            <p className="bank-owner-name">
                                                {account.name}
                                            </p>
                                        </div>

                                        <button
                                            type="button"
                                            className="bank-copy-button"
                                            onClick={() =>
                                                void copyText(
                                                    account.number,
                                                    identifier
                                                )
                                            }
                                        >
                                            {copied === identifier ? (
                                                <Check size={14} />
                                            ) : (
                                                <Copy size={14} />
                                            )}

                                            {copied === identifier
                                                ? "Disalin"
                                                : "Salin"}
                                        </button>
                                    </div>
                                </article>
                            </div>
                        );
                    })}

                    {wedding.gift.showAddress &&
                        wedding.gift.address && (
                            <article className="gift-address-card">
                                <MapPin size={25} />

                                <h3>
                                    Alamat Pengiriman Hadiah
                                </h3>

                                <strong>
                                    {wedding.gift.recipient}
                                </strong>

                                <p>
                                    {wedding.gift.address}
                                </p>

                                <button
                                    type="button"
                                    className="bank-copy-button"
                                    onClick={() =>
                                        void copyText(
                                            `${wedding.gift.recipient}\n${wedding.gift.address}`,
                                            "address"
                                        )
                                    }
                                >
                                    {copied === "address" ? (
                                        <Check size={14} />
                                    ) : (
                                        <Copy size={14} />
                                    )}

                                    {copied === "address"
                                        ? "Disalin"
                                        : "Salin Alamat"}
                                </button>
                            </article>
                        )}

                    {copied && (
                        <p
                            className="gift-copy-notice"
                            role="status"
                        >
                            Informasi berhasil disalin.
                        </p>
                    )}
                </div>

                <p className="gift-thank-you">
                    Thank you for your love and kindness.
                </p>

                <div className="section-ornament">
                    ✦ ───── ✦ ───── ✦
                </div>
            </div>
        </section>
    );
}