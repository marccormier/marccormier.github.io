window.addEventListener("load", forceHardRefresh);
  function forceHardRefresh() {
    if (!sessionStorage.getItem('pageRefreshed')) {
      cleanupFunction();
      sessionStorage.setItem('pageRefreshed', 'true');
      const url = window.location.href;
      //window.location.reload(true);
      window.location.replace(url);
    }
  }