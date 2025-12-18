/**
 * AppIcons - Centralized Icon System
 * 
 * Uses MaterialCommunityIcons for consistent, modern iconography
 */

import React from 'react';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { COLORS, ICON_SIZES } from '../theme';

// Icon name to MaterialCommunityIcons mapping
export const IconComponents = {
    chat: 'chat',
    send: 'send',
    camera: 'camera',
    gallery: 'image-multiple',
    plant: 'sprout',
    crop: 'leaf',
    weather: 'weather-cloudy',
    weatherSun: 'weather-partly-cloudy',
    weatherRain: 'weather-rainy',
    weatherSnow: 'weather-snowy',
    weatherThunder: 'weather-lightning',
    temperature: 'thermometer',
    humidity: 'water-percent',
    wind: 'weather-windy',
    pressure: 'gauge',
    location: 'map-marker',
    locationOff: 'map-marker-off',
    disease: 'bug',
    market: 'chart-line',
    trend: 'trending-up',
    back: 'arrow-left',
    menu: 'menu',
    close: 'close',
    sparkle: 'sparkles',
    search: 'magnify',
    tip: 'lightbulb-on',
    retry: 'refresh',
    warning: 'alert',
    user: 'account',
    robot: 'robot',
    logout: 'logout',
    delete: 'delete',
    chevronRight: 'chevron-right',
    chats: 'chat-processing',
    arrowRight: 'arrow-right',
    home: 'home',
    settings: 'cog',
    info: 'information',
    success: 'check-circle',
    error: 'close-circle',
    download: 'download',
    loading: 'loading',
} as const;

export type IconName = keyof typeof IconComponents;

interface AppIconProps {
    name: IconName;
    size?: keyof typeof ICON_SIZES | number;
    color?: string;
    style?: any;
}

/**
 * AppIcon - Unified icon component
 * 
 * @example
 * <AppIcon name="chat" size="md" color={COLORS.primary} />
 * <AppIcon name="send" size={24} />
 */
export const AppIcon: React.FC<AppIconProps> = ({
    name,
    size = 'md',
    color = COLORS.textPrimary,
    style,
}) => {
    const iconName = IconComponents[name];
    const iconSize = typeof size === 'number' ? size : ICON_SIZES[size];

    return (
        <Icon
            name={iconName}
            size={iconSize}
            color={color}
            style={style}
        />
    );
};

// Pre-styled icon variants for common use cases
export const HeaderIcon: React.FC<Omit<AppIconProps, 'color'>> = (props) => (
    <AppIcon {...props} color={COLORS.textWhite} />
);

export const PrimaryIcon: React.FC<Omit<AppIconProps, 'color'>> = (props) => (
    <AppIcon {...props} color={COLORS.primary} />
);

export const SecondaryIcon: React.FC<Omit<AppIconProps, 'color'>> = (props) => (
    <AppIcon {...props} color={COLORS.textSecondary} />
);

export const AccentIcon: React.FC<Omit<AppIconProps, 'color'>> = (props) => (
    <AppIcon {...props} color={COLORS.accent} />
);

export default AppIcon;
