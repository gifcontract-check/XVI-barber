import { cn } from "@/lib/utils";
import { SVGProps } from "react";

export function TikTokIcon(props: SVGProps<SVGSVGElement>) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            stroke="currentColor"
            strokeWidth="0"
            strokeLinecap="round"
            strokeLinejoin="round"
            {...props}
        >
            <path d="M16.6 5.82s.51.5 0 0A4.27 4.27 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.59A2.59 2.59 0 0 1 7.27 15.4a2.59 2.59 0 0 1 2.59-2.59h.4v-3.09h-.4a5.69 5.69 0 0 0-5.68 5.68A5.69 5.69 0 0 0 9.86 21a5.69 5.69 0 0 0 5.68-5.68V5.82z"></path>
            <path d="M16.6 5.82s.51.5 0 0A4.27 4.27 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.59A2.59 2.59 0 0 1 7.27 15.4a2.59 2.59 0 0 1 2.59-2.59h.4v-3.09h-.4a5.69 5.69 0 0 0-5.68 5.68A5.69 5.69 0 0 0 9.86 21a5.69 5.69 0 0 0 5.68-5.68V5.82z"></path>
        </svg>
    )
}

export function SnapchatIcon(props: SVGProps<SVGSVGElement>) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            {...props}
        >
            <path d="M23.951 8.232c-.156-3.328-1.77-6.108-4.832-7.584C16.233-.216 12.835 0 12.835 0s-3.398-.216-6.284.648C3.518 1.956 1.963 4.68 1.8 8.016c-.072 1.44-.048 3.024.12 4.68.216 2.112 1.056 4.152 2.784 5.688 1.584 1.392 3.48 2.16 5.568 2.16h.24c.312 0 .624-.024.912-.048.96-.096 1.848-.36 2.688-.744 1.056-.504 2.016-1.2 2.784-2.112 2.016-2.28 2.88-5.112 2.88-7.944a10.462 10.462 0 0 0-.816-4.128Z" />
        </svg>
    )
}
