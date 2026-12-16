// Loads Google Tag Manager for Refinance-Calculator-Embed.html only when it is
// opened as its own page. Inside an iframe (homepage, Tools) the parent page
// already runs GTM, so loading it again would count every page view twice.
if (window.self === window.top) {
  (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','GTM-TC5X3F47');
}
