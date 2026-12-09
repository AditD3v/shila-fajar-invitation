import { wedding } from "../config";

export type Attendance =
    | "Hadir"
    | "Tidak Hadir"
    | "Masih Ragu";

export type RsvpPayload = {
    name: string;
    attendance: Attendance;
    count: number;
    message: string;
};

export type WeddingWish = {
    id: string;
    name: string;
    attendance: Attendance;
    message: string;
    createdAt: string;
};

type ApiResponse<T> = {
    success: boolean;
    message?: string;
    data?: T;
};

function getApiUrl() {
    const url = wedding.rsvp.apiUrl.trim();

    if (!url) {
        throw new Error("API RSVP belum dikonfigurasi.");
    }

    return url;
}

async function request<T>(
    options: RequestInit,
    timeout: number
): Promise<ApiResponse<T>> {
    const controller = new AbortController();

    const timer = window.setTimeout(() => {
        controller.abort();
    }, timeout);

    try {
        const response = await fetch(getApiUrl(), {
            ...options,
            redirect: "follow",
            signal: controller.signal,
        });

        if (!response.ok) {
            throw new Error(
                `Request gagal: ${response.status}`
            );
        }

        const result: ApiResponse<T> =
            await response.json();

        if (!result.success) {
            throw new Error(
                result.message || "Request gagal."
            );
        }

        return result;
    } finally {
        window.clearTimeout(timer);
    }
}

export async function getWeddingWishes():
    Promise<WeddingWish[]> {
    const result = await request<WeddingWish[]>(
        {
            method: "GET",
            cache: "no-store",
        },
        20000
    );

    return Array.isArray(result.data)
        ? result.data
        : [];
}

export async function submitRsvp(
    payload: RsvpPayload
): Promise<ApiResponse<null>> {
    return request<null>(
        {
            method: "POST",

            headers: {
                "Content-Type": "text/plain;charset=UTF-8",
            },

            body: JSON.stringify(payload),
        },
        30000
    );
}