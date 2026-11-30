(function(){var u=new URL('app.html',location.href);new URLSearchParams(location.search).forEach(function(v,k){u.searchParams.set(k,v);});location.replace(u.href);})();
