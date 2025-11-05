import { ReactNode } from "react";

export default function MerchantLayout({ children }: { children: ReactNode }) {
    // Here you can add a persistent layout for the merchant section,
    // like a sidebar navigation.
    // For now, it will just render the children.
    return (
        <div>
            {children}
        </div>
    );
}
