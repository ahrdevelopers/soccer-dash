const runtimeData = (function () {

    return {

        // Basic information.
        companyName: "MirraGames",
        productName: "Soccer Dash",
        productVersion: "1.0.1",
        sdkVersion: "3.17.19",
        productDescription: "",

        // File references.
        buildURL: "bin",
        loaderURL: "bin/soccer-dash_Web_CrazyGames.loader.js",
        dataURL: "bin/soccer-dash_Web_CrazyGames.data.br",
        frameworkURL: "bin/soccer-dash_Web_CrazyGames.framework.js.br",
        workerURL: "",
        codeURL: "bin/soccer-dash_Web_CrazyGames.wasm.br",
        symbolsURL: "",
        streamingURL: "streaming",

        // Visual information.
        logoType: "None",
        iconTextureName: "logo-512x512.jpg",
        backgroundTextureName: "background_1280x720.png",

        // Aspect ratio.
        desktopAspectRatio: -1,
        mobileAspectRatio: -1,

        // Debug mode.
        debugMode: false,

        // Prefs.
        prefsContainerTags: [ "json-data" ],

        // Platform specific scripts.
        wrapperScript: "crazyGamesWrapper.js",

        // YandexGames.
        yandexGamesSDK: "/sdk.js",

        // Yandex Ads Network.
        yandexGameId: "",
        yandexBannerId: "",
        yandexInterstitialDesktopId: "",
        yandexInterstitialMobileId: "",
        yandexRewardedDesktopId: "",
        yandexRewardedMobileId: "",

        // GameDistribution.
        gameDistributionId: "8ade1ff894e044d3923bbc75b3460a16",
        gameDistributionPrefix: "mirragames_",

    }

})();