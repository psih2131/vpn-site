<template>
    <footer class="footer">
        <div class="container footer__inner">
            <div class="footer__brand">
                <div class="footer__logo">
                    <img class="footer__logo-icon" :src="logoMark" alt="">
                    <span class="footer__logo-text">Dark Nova</span>
                </div>
                <p class="footer__copyright">{{ $t('footer.copyright') }}</p>
            </div>

            <div class="footer__col">
                <h4 class="footer__col-title">{{ $t('footer.directions') }}</h4>
                <nav class="footer__links footer__links--compact">
                    <NuxtLink :to="$localePath('/regions')" class="footer__link">{{ $t('footer.regionsShort') }}</NuxtLink>
                    <NuxtLink :to="$localePath('/directions/china')" class="footer__link">{{ $t('footer.china') }}</NuxtLink>
                    <NuxtLink :to="$localePath('/directions/uae')" class="footer__link">{{ $t('footer.uae') }}</NuxtLink>
                    <NuxtLink :to="$localePath('/directions/turkey')" class="footer__link">{{ $t('footer.turkey') }}</NuxtLink>
                    <NuxtLink :to="$localePath('/directions/egypt')" class="footer__link">{{ $t('footer.egypt') }}</NuxtLink>
                    <NuxtLink :to="$localePath('/directions/iran')" class="footer__link">{{ $t('footer.iran') }}</NuxtLink>
                    <NuxtLink :to="$localePath('/directions/turkmenistan')" class="footer__link">{{ $t('footer.turkmenistan') }}</NuxtLink>
                    <NuxtLink :to="$localePath('/directions/thailand')" class="footer__link">{{ $t('footer.thailand') }}</NuxtLink>
                    <NuxtLink :to="$localePath('/directions/indonesia')" class="footer__link">{{ $t('footer.indonesia') }}</NuxtLink>
                    <NuxtLink :to="$localePath('/directions/vietnam')" class="footer__link">{{ $t('footer.vietnam') }}</NuxtLink>
                    <NuxtLink :to="$localePath('/directions/qatar')" class="footer__link">{{ $t('footer.qatar') }}</NuxtLink>
                    <NuxtLink :to="$localePath('/directions/saudi-arabia')" class="footer__link">{{ $t('footer.saudiArabia') }}</NuxtLink>
                    <NuxtLink :to="$localePath('/directions/oman')" class="footer__link">{{ $t('footer.oman') }}</NuxtLink>
                    <NuxtLink :to="$localePath('/directions/cuba')" class="footer__link">{{ $t('footer.cuba') }}</NuxtLink>
                    <NuxtLink :to="$localePath('/directions/venezuela')" class="footer__link">{{ $t('footer.venezuela') }}</NuxtLink>
                    <NuxtLink :to="$localePath('/directions/pakistan')" class="footer__link">{{ $t('footer.pakistan') }}</NuxtLink>
                    <NuxtLink :to="$localePath('/directions/myanmar')" class="footer__link">{{ $t('footer.myanmar') }}</NuxtLink>
                    <NuxtLink :to="$localePath('/directions/russia')" class="footer__link">{{ $t('footer.russia') }}</NuxtLink>
                    <NuxtLink :to="$localePath('/directions/belarus')" class="footer__link">{{ $t('footer.belarus') }}</NuxtLink>
                    <NuxtLink :to="$localePath('/directions/india')" class="footer__link">{{ $t('footer.india') }}</NuxtLink>
                    <NuxtLink v-if="isRu" :to="$localePath('/blog')" class="footer__link">{{ $t('footer.blog') }}</NuxtLink>
                </nav>
            </div>

            <div class="footer__col">
                <h4 class="footer__col-title">{{ $t('footer.cities') }}</h4>
                <nav class="footer__links">
                    <NuxtLink :to="$localePath('/cities/moscow')" class="footer__link">{{ $t('footer.moscow') }}</NuxtLink>
                    <NuxtLink :to="$localePath('/cities/saint-petersburg')" class="footer__link">{{ $t('footer.saintPetersburg') }}</NuxtLink>
                </nav>
            </div>

            <div class="footer__col">
                <h4 class="footer__col-title">{{ $t('footer.services') }}</h4>
                <nav class="footer__links">
                    <NuxtLink :to="$localePath('/directions/youtube')" class="footer__link">{{ $t('footer.youtubeVpn') }}</NuxtLink>
                    <NuxtLink :to="$localePath('/directions/discord')" class="footer__link">{{ $t('footer.discord') }}</NuxtLink>
                    <NuxtLink :to="$localePath('/directions/instagram')" class="footer__link">{{ $t('footer.instagram') }}</NuxtLink>
                    <NuxtLink :to="$localePath('/directions/smart-tv')" class="footer__link">{{ $t('footer.smartTv') }}</NuxtLink>
                    <NuxtLink :to="$localePath('/directions/steam-deck')" class="footer__link">{{ $t('footer.steamDeck') }}</NuxtLink>
                    <NuxtLink :to="$localePath('/baza-znaniy')" class="footer__link">{{ $t('footer.knowledge') }}</NuxtLink>
                </nav>
            </div>

            <div class="footer__col">
                <h4 class="footer__col-title">{{ $t('footer.contacts') }}</h4>
                <nav class="footer__links">
                    <NuxtLink :to="$localePath('/docs/refund')" class="footer__link">{{ $t('footer.refund') }}</NuxtLink>
                    <NuxtLink :to="$localePath('/docs/no-logs')" class="footer__link">{{ $t('footer.noLogs') }}</NuxtLink>
                    <a :href="telegramBotLink" target="_blank" rel="noopener noreferrer" class="footer__link">{{ $t('footer.telegramBot') }}</a>
                    <a href="https://t.me/darkNovaVpn_support" target="_blank" rel="noopener noreferrer" class="footer__link">{{ $t('footer.support') }}</a>
                    <a href="https://t.me/darkNovaVpn_support" target="_blank" rel="noopener noreferrer" class="footer__link">{{ $t('footer.partnership') }}</a>
                </nav>
            </div>
        </div>
    </footer>
</template>

<script setup>
import logoMark from '~/assets/images/logo.png'

const { locale } = useI18n()
const isRu = computed(() => locale.value === 'ru')
const telegramBotLink = 'https://t.me/dark_nova_vpn_bot'
</script>
