window.addEventListener("load", forceHardRefreshOnce);
  function forceHardRefreshOnce() {
    if (!sessionStorage.getItem('pageRefreshed')) {
      sessionStorage.setItem('pageRefreshed', 'true');
      const url = new URL(window.location.href);
      url.searchParams.set('v', Date.now());
      window.location.replace(url.toString());
    }
  }