/* ═══════════════════════════════════════════════════════════════
   DBBL Idea Portal — Reusable SBU Brand Configuration System
   Controls dynamic branding across the submission workspace
   and live pitch deck preview without altering parent DBBL shell.
   ═══════════════════════════════════════════════════════════════ */

window.BRAND_CONFIG = {
  dbbl: {
    id: 'dbbl',
    name: 'Dutch-Bangla Bank',
    shortName: 'DBBL',
    tagline: 'Your Trusted Partner',
    description: 'Ideas for improving banking services, operations, customer experiences, and organizational processes.',
    logo: 'assets/logos/dbbl-logo.svg',
    primaryColor: '#ea232a',
    secondaryColor: '#1e4296',
    accentColor: '#0c8945',
    deckSubtitle: '— An idea for DBBL —',
    deckNotice: null,
    badgeClass: 'dbbl',
    animationClass: 'sbu-enter-dbbl'
  },
  rocket: {
    id: 'rocket',
    name: 'Rocket',
    shortName: 'Rocket',
    tagline: 'ডাচ্-বাংলা ব্যাংক মোবাইল ব্যাংকিং',
    description: 'Ideas for improving digital financial services, mobile banking experiences, operations, and innovation.',
    logo: 'assets/logos/rocket-logo.jpg',
    badgeLogo: 'assets/logos/rocket-badge.jpg',
    primaryColor: '#89288f',
    secondaryColor: '#6a1b6f',
    accentColor: '#a83fb0',
    deckSubtitle: '— An idea for Rocket —',
    deckNotice: 'Branded using official Rocket assets (dedicated PPT template not yet supplied)',
    badgeClass: 'rocket',
    animationClass: 'sbu-enter-rocket'
  }
};
