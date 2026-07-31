const CACHE_NAME = "GlowUpOS-v1";


const files = [

"Index.html",

"Style.css",

"Script.js",

"Manifest.json"

];



self.addEventListener(
"install",
event=>{


event.waitUntil(

caches.open(CACHE_NAME)
.then(cache=>{

return cache.addAll(files);

})

);


});





self.addEventListener(
"fetch",
event=>{


event.respondWith(

caches.match(event.request)
.then(response=>{


return response || fetch(event.request);


})

);


});