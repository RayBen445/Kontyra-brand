import React from 'react';

interface KontyraLogoProps {
    className?: string;
    idPrefix?: string;
    size?: number | string;
}
/**
 * Authentic Kontyra Brand Mark Vector
 * Uses official viewBox="0 0 866 491" and clean monochrome styling.
 */
declare const KontyraLogo: React.FC<KontyraLogoProps>;

interface KontyraLoaderProps {
    variant?: 'neural-pulse' | 'laser-trace' | 'chromatic-sweep' | 'micro';
    size?: 'sm' | 'md' | 'lg' | 'xl';
    label?: string;
    className?: string;
    customLogoNode?: React.ReactNode;
}
declare const KontyraLoader: React.FC<KontyraLoaderProps>;

interface EcosystemApp {
    id: string;
    name: string;
    tagline: string;
    url: string;
    badge: string;
    color: string;
    icon: React.ComponentType<{
        className?: string;
    }>;
}
declare const KONTYRA_ECOSYSTEM_APPS: EcosystemApp[];
interface NavItem {
    id: string;
    label: string;
    href?: string;
    icon?: React.ComponentType<{
        className?: string;
    }>;
    badge?: string | number;
    external?: boolean;
    onClick?: () => void;
    isActive?: boolean;
}
interface NavGroup {
    title: string;
    items: NavItem[];
}
interface MobileNavbarProps {
    appName: string;
    appBadge?: string;
    logoUrl?: string;
    customLogoNode?: React.ReactNode;
    accentColor?: string;
    navGroups: NavGroup[];
    actionsSlot?: React.ReactNode;
    user?: {
        name?: string;
        email?: string;
        avatarUrl?: string;
        tier?: string;
    } | null;
    onSignIn?: () => void;
    onSignOut?: () => void;
    onNavigate?: (href: string) => void;
}
declare const MobileNavbar: React.FC<MobileNavbarProps>;

export { type EcosystemApp, KONTYRA_ECOSYSTEM_APPS, KontyraLoader, type KontyraLoaderProps, KontyraLogo, type KontyraLogoProps, MobileNavbar, type MobileNavbarProps, type NavGroup, type NavItem };
