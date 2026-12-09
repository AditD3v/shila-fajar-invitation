export type OverlayPosition = {
    x: number;
    y: number;
    width: number;
};

export type Section = {
    id: string;
    label: string;
    type: "video" | "gallery" | "gift" | "rsvp";
    video?: string;
    background?: string;
    overlay?: "countdown" | "maps";
    overlayPosition?: OverlayPosition;
    mapsUrl?: string;
    mapsButtonText?: string;
};

export type BankAccount = {
    bank: string;
    number: string;
    name: string;
};

export type NavigationIcon =
    | "home"
    | "couple"
    | "event"
    | "location"
    | "gallery"
    | "gift"
    | "rsvp";

export type NavigationItem = {
    id: string;
    label: string;
    icon: NavigationIcon;
};


/* =====================================
   GOOGLE MAPS
===================================== */

const mapsUrl =
    "https://www.google.com/maps/search/?api=1&query=4.1337795%2C117.6526868";


/* =====================================
   WEDDING CONFIGURATION
===================================== */

export const wedding = {
    couple: "Shila & Fajar",

    date: "Senin, 21 Desember 2026",

    target: "2026-12-21T10:00:00+08:00",

    background: "/assets/images/background.jpeg",

    cover: "/assets/images/share-cover.jpeg",


    /* =====================================
       BRIDE & GROOM
    ===================================== */

    bride: {
        nickname: "Shila",

        name: "Nur Fazira",

        parents: "Bapak M. Basri & Ibu Hj. Nurjannah",

        description: "Putri kedua",
    },

    groom: {
        nickname: "Fajar",

        name: "Fajar",

        parents: "Bapak Haya & Ibu Erna",

        description: "Putra pertama",
    },


    /* =====================================
       THEME
    ===================================== */

    theme: {
        primary: "#922747",

        secondary: "#B54E70",

        background: "#F8E6A5",

        text: "#4A192C",

        accent: "#D98EA2",

        active: "#FFF5E9",

        border: "#BA826B",

        inputBackground: "#FFF9EF",

        inputText: "#4A192C",

        navigation: "#651C37",

        navigationText: "#FFF9EF",

        button: "#922747",

        buttonText: "#FFF9EF",

        maxWidth: "480px",
    },


    /* =====================================
       OPENING INVITATION
    ===================================== */

    opening: {
        enabled: true,

        video: "/assets/videos/IMG_01.mp4",

        guestPrefix:
            "Kepada Yth. Bapak/Ibu/Saudara/i",

        defaultGuest: "Tamu Undangan",

        buttonText: "Buka Undangan",

        position: {
            x: 50,
            y: 87,
            width: 90,
        },
    },


    /* =====================================
       MUSIC PLAYER
    ===================================== */

    music: {
        enabled: true,

        src: "/assets/audio/last-forever.mp3",

        title: "Last Forever - LANY",

        volume: 0.7,

        // 01:29 = 89 detik
        startAt: 89,

        loop: true,
    },


    /* =====================================
       WEDDING EVENTS
    ===================================== */

    event: {
        akad: {
            date: "Senin, 21 Desember 2026",

            time: "10.00 WITA",

            venue: "Gedung Akbar Ali",

            address:
                "Jl. Fatahillah, Nunukan Timur, Kecamatan Nunukan, Kabupaten Nunukan, Kalimantan Utara",

            mapsUrl,
        },

        reception: {
            date: "Senin, 21 Desember 2026",

            time: "11.00 WITA - Selesai",

            venue: "Gedung Akbar Ali",

            address:
                "Jl. Fatahillah, Nunukan Timur, Kecamatan Nunukan, Kabupaten Nunukan, Kalimantan Utara",

            mapsUrl,
        },

        secondReception: {
            date: "Selasa, 22 Desember 2026",

            time: "10.00 WITA",

            venue: "Kediaman Mempelai Pria",

            address:
                "Jl. Hasanuddin (Kampung Pukat Jembatan 3)",

            mapsUrl: "",
        },
    },


    /* =====================================
       INVITATION SECTIONS
    ===================================== */

    sections: [

        // SECTION 1 — HOME

        {
            id: "home",

            label: "Home",

            type: "video",

            video: "/assets/videos/IMG_02.mp4",
        },


        // SECTION 2 — BRIDE & GROOM

        {
            id: "couple",

            label: "Bride & Groom",

            type: "video",

            video: "/assets/videos/IMG_03.mp4",
        },


        // SECTION 3 — SAVE THE DATE

        {
            id: "event",

            label: "Save the Date",

            type: "video",

            video: "/assets/videos/IMG_04.mp4",

            overlay: "countdown",

            overlayPosition: {
                x: 50,
                y: 87,
                width: 58,
            },
        },


        // SECTION 4 — LOKASI AKAD & RESEPSI

        {
            id: "location",

            label: "Lokasi Akad & Resepsi",

            type: "video",

            video: "/assets/videos/IMG_05.mp4",

            overlay: "maps",

            mapsUrl,

            mapsButtonText: "Lokasi Acara",

            overlayPosition: {
                x: 50,
                y: 73,
                width: 48,
            },
        },


        // SECTION 5 — RESEPSI KEDUA

        {
            id: "second-reception",

            label: "Resepsi Kedua",

            type: "video",

            video: "/assets/videos/IMG_06.mp4",
        },


        // SECTION 6 — GALLERY

        {
            id: "gallery",

            label: "Our Moments",

            type: "gallery",
        },


        // SECTION 7 — LOVE STORY PART 1 (BARU)

        {
            id: "love-story",

            label: "Our Love",

            type: "video",

            video: "/assets/videos/IMG_07.mp4",
        },


        // SECTION 8 — LOVE STORY PART 2 (BARU)

        {
            id: "love-story-2",

            label: "Our Love Part 2",

            type: "video",

            video: "/assets/videos/IMG_08.mp4",
        },


        // SECTION 9 — WEDDING GIFT

        {
            id: "gift",

            label: "Wedding Gift",

            type: "gift",
        },


        // SECTION 10 — RSVP

        {
            id: "rsvp",

            label: "RSVP",

            type: "rsvp",
        },


        // SECTION 11 — CLOSING

        {
            id: "closing",

            label: "Closing",

            type: "video",

            video: "/assets/videos/IMG_09.mp4",
        },

    ] as Section[],


    /* =====================================
       GALLERY CONFIGURATION
    ===================================== */

    gallery: {
        enabled: true,

        title: "Our Moments",

        description: "",

        images: Array.from(
            { length: 12 },
            (_, index) =>
                `/assets/images/gallery/gallery-${String(
                    index + 1
                ).padStart(2, "0")}.jpeg`
        ),
    },


    /* =====================================
       BOTTOM NAVIGATION
    ===================================== */

    navigation: {
        enabled: true,

        items: [
            {
                id: "home",

                label: "Home",

                icon: "home",
            },

            {
                id: "couple",

                label: "Couple",

                icon: "couple",
            },

            {
                id: "event",

                label: "Event",

                icon: "event",
            },

            {
                id: "location",

                label: "Map",

                icon: "location",
            },

            {
                id: "gallery",

                label: "Gallery",

                icon: "gallery",
            },

            {
                id: "love-story",

                label: "Story",

                icon: "couple",
            },

            {
                id: "gift",

                label: "Gift",

                icon: "gift",
            },

            {
                id: "rsvp",

                label: "RSVP",

                icon: "rsvp",
            },

        ] as NavigationItem[],

        aliases: {
            "second-reception": "location",

            "love-story-2": "love-story",

            closing: "rsvp",

        } as Record<string, string>,
    },


    /* =====================================
       BANK ACCOUNTS
    ===================================== */

    accounts: [
        // REKENING 1
        {
            bank: "Mandiri",

            number: "1490014807160",

            name: "FAJAR",
        },


        // REKENING 2
        {
            bank: "Mandiri",

            number: "1490015255757",

            name: "NUR FAZIRA",
        },
    ] as BankAccount[],


    /* =====================================
       WEDDING GIFT CONFIGURATION
    ===================================== */

    gift: {
        title: "Wedding Gift",

        description:
            "Doa restu Anda merupakan hadiah terindah bagi kami. Bagi yang ingin berbagi tanda kasih, dapat melalui rekening berikut:",

        address: "",

        recipient: "",

        showAddress: false,

        defaultExpanded: false,
    },


    /* =====================================
       RSVP CONFIGURATION
    ===================================== */

    rsvp: {
        enabled: true,

        apiUrl: "https://script.google.com/macros/s/AKfycbznQmtsvp77qaYbbUlEBZk8YAxNlmUTWQhTIytlNlwykN5npNaDr9yVkTqCCcN0qc60/exec",

        title:
            "Konfirmasi Kehadiran dan Ucapan Doa",

        wishesTitle: "Ucapan Tamu",

        maxGuests: 5,

        submitText: "Kirim",
    },
};