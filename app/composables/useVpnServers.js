export function useVpnServers() {
    const { t } = useI18n()

    return computed(() => [
        { flag: 'nl', name: t('servers.nlVless'), city: 'VLESS | TCP | Reality', badge: 'Extra Fast', badgeType: 'fast' },
        { flag: 'nl', name: t('servers.nlHysteria'), city: 'Hysteria | hysteria | TLS', badge: 'Extra Fast', badgeType: 'fast' },
        { flag: 'cz', name: t('servers.czVless'), city: 'VLESS | TCP | Reality' },
        { flag: 'cz', name: t('servers.czHysteria'), city: 'Hysteria | hysteria | TLS' },
        { flag: 'fi', name: t('servers.fiVless'), city: 'VLESS | TCP | Reality' },
        { flag: 'fi', name: t('servers.fiHysteria'), city: 'Hysteria | hysteria | TLS' },
        { flag: 'ch', name: t('servers.ch'), city: 'VLESS | TCP | Reality' },
        { flag: 'gb', name: t('servers.gb'), city: 'VLESS | TCP | Reality' },
        { flag: 'ro', name: t('servers.ro'), city: 'VLESS | TCP | Reality' },
        { flag: 'us', name: t('servers.us'), city: 'VLESS | TCP | Reality' },
        { flag: 'ru', name: t('servers.ru'), city: 'VLESS | TCP | Reality' },
        { flag: 'globe', name: t('servers.youtube'), city: 'VLESS | xhttp | TLS', badge: 'No Ads', badgeType: 'noads' },
        { flag: 'ch', name: t('servers.cascadeCh'), city: t('servers.cascadeMeta'), badge: 'Cascade', badgeType: 'fast' },
        { flag: 'fi', name: t('servers.cascadeFi'), city: t('servers.cascadeMeta'), badge: 'Cascade', badgeType: 'fast' },
        { flag: 'gb', name: t('servers.cascadeGb'), city: t('servers.cascadeMeta'), badge: 'Cascade', badgeType: 'fast' },
        { flag: 'nl', name: t('servers.cascadeNl'), city: t('servers.cascadeMeta'), badge: 'Cascade', badgeType: 'fast' },
    ])
}
