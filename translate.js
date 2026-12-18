function googleTranslateElementInit() {
    new google.translate.TranslateElement({
        pageLanguage: 'en',
        autoDisplay: false,
        layout: google.translate.TranslateElement.InlineLayout.VERTICAL
    }, 'google_translate_element');
}

(function () {
    const script = document.createElement('script');

    script.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';

    script.async = true;

    script.onerror = function () {
        const element = document.getElementById('google_translate_element');

        if (element) {
            element.textContent =
                'Translation temporarily unavailable. Please use your browser translation feature.';
        }
    };

    document.head.appendChild(script);
})();
