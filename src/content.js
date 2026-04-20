(() => {
  const injectScript = (src) =>
    new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = src;
      script.async = true;
      script.addEventListener("load", resolve);
      script.addEventListener("error", reject);
      document.body.appendChild(script);
    });

  // window.addEventListener("load", async () => {
  injectScript(chrome.runtime.getURL("src/wppconnect-wa.js"));
  // });
})();
