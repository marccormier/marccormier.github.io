/* cookieHandler.js */
//
// encodeURIComponent()
	console.log(document.cookie);
	console.log(cookieStore);



//	HttpOnly cookie (fetch)
/* 
	fetch('/api/user-data', {
  method: 'GET',
  credentials: 'include' // Ensures HttpOnly cookies are sent with the request
})
.then(response => response.json())
.then(data => console.log(data));
*/


      document.cookie = "theme=dark; max-age=86400;";

/* cookie */
let x={
"cookie":{

"Attribute":{
"maxAge":{"Purpose":"Lifespan in seconds", "JS Readable":"no", "JS Settable":"Yes"},
"expires":{"Purpose":"UTC expiration date", "JS Readable":"no", "JS Settable":"Yes"},
"path":{"Purpose":"URL path scope", "JS Readable":"no", "JS Settable":"Yes"},
"domain":{"Purpose":"Host/subdomain scope", "JS Readable":"no", "JS Settable":"Yes"},
"Secure":{"Purpose":"HTTPS-only transmission", "JS Readable":"no", "JS Settable":"Yes"},
"SameSite":{"Purpose":"Cross-site request behavior (Strict, Lax, None)", "JS Readable":"no", "JS Settable":"Yes"},
"HttpOnly":{"Purpose":"Blocks JS access (document.cookie)", "JS Readable":"no", "JS Settable":"No (Server-only)"}
},
// attribute
"function":{
	 delete: async function deleteCookie(name) {await cookieStore.delete(name); console.log("Cookie deleted");},
	 // delete
	 get: async function getCookie(name) {
  if ('cookieStore' in window) {
    const cookie = await cookieStore.get(name);
    return cookie ? cookie.value : null;
  }
  const match = document.cookie
    .split('; ')
    .find((row) => row.startsWith(`${name}=`));
  return match ? decodeURIComponent(match.split('=')[1]) : null;
}, // get
	 getAll: async function getAllCookies() {
  const cookies = await cookieStore.getAll();
  cookies.forEach(c => console.log(c.name, c.value));
}, // getAll
	 set: async function setCookie() {
  try {
    await cookieStore.set({
      name: "theme",
      value: "dark",
      expires: Date.now() + 24 * 60 * 60 * 1000, // 24 hours from now
      path: "/",
      sameSite: "strict"
    });
    console.log("Cookie saved");
  } catch (error) {
    console.error("Failed to set cookie:", error);
  }
} // set

} // function
} // cookie
}; // x
console.log(x);

cookieStore.addEventListener("change", (event) => {
  for (const cookie of event.changed) {
    console.log(`Updated/Added: ${cookie.name} = ${cookie.value}`);
  }
  for (const cookie of event.deleted) {
    console.log(`Deleted: ${cookie.name}`);
  }
});