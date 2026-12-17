/*
	if, P = {key:'abc', type:'sdf', lookupKey:'qwe'}
	//let copy = { ...P }; // single layer copy most comman [Sabse Aasan - Spread Operator]
	//let deepCopy = structuredClone(P); // all layeres copied..
	// let newObj = { ...P, key: 'new value...' }; // Copy Karke Ek Value Badal Ke Naya Banana

*/

/* thi should be main file for js*/

const default_htmls=[];
const default_links=[];
const default_HashTagBindings=[];
const default_HashP=[];

function _addX(LIST, NAME, LINK){ LIST.push({name:NAME, link:LINK});}

{
	let root = 'https://nkg26.github.io/NE';
	let list = default_htmls;

	_addX(list, 'follow.html', root+'/connect.html'); 
	_addX(list, 'finance.html', root+'/res/html/finance.html'); 
	_addX(list, 'home-page', root+'/homePage/home-page.html'); 
	_addX(list, 'finance.html', root + 'res/html/finance.html');
	_addX(list, 'connect.html', root + 'connect.html');
    _addX(list, 'webp.html','https://nkg26.github.io/ifb/webp.html'); 
	_addX(list, 'ifb-planogram.html', 'https://nkg26.github.io/ifb/webp.html'); 
	_addX(list, 'planogram.html', 'https://nkg26.github.io/ifb/webp.html'); 
	_addX(list, 'welcome-page', root+'/welcome.html'); 
	_addX(list, 'header.html', root+'/resources/header.html'); 
	_addX(list, 'footer.html', root+'/resources/footer.html'); 

	_addX(default_links, 'google-map', 'https://www.google.com/maps?q=Nitin+Enterprises+Dadri+Road+Badhra+127308'); 
	_addX(default_links, 'whatsapp', 'https://wa.me/917056715458?text=Hello%20Nitin%20Enterprises.'); 
	_addX(default_links, 'whatsapp-enquire', 'https://wa.me/917056715458?text=Hello%20Nitin%20Enterprises,%20I%20would%20like%20to%20enquire%20about%20home%20appliances.'); 
	_addX(default_links, 'whatsapp-offer', 'https://wa.me/917056715458?text=Hello%20Nitin%20Enterprises,%20I%20want%20to%20know%20store%20offers.'); 
	_addX(default_links, 'email', 'mailto:testing@nitinenterprises.in'); 

	let HTB = default_HashTagBindings; // h=html, L=link
	
    HTB.push({key:'a[href="#whatsapp"]', 			type:'L', 	lookupKey:''}); 
    HTB.push({key:'a[href="#whatsapp-offer"]', 		type:'L', 	lookupKey:''}); 
    HTB.push({key:'a[href="#whatsapp-enquire"]', 	type:'L', 	lookupKey:''}); 
    HTB.push({key:'a[href="#google-map"]', 			type:'L', 	lookupKey:''}); 

	HTB.push({key:'a[href="#show-wm"]', 		type:'', 	lookupKey:'wm.html'}); 
    HTB.push({key:'a[href="#show-ka"]', 		type:'', 	lookupKey:'ka.html'}); 
    HTB.push({key:'a[href="#show-ref"]', 		type:'', 	lookupKey:'ref.html'});
    HTB.push({key:'a[href="#show-ac"]', 		type:'', 	lookupKey:'ac.html'}); 
    HTB.push({key:'a[href="#show-finance"]',	type:'H', 	lookupKey:'finance.html'}); 
    HTB.push({key:'a[href="#webp"]', 			type:'H', 	lookupKey:'webp.html'}); 
    HTB.push({key:'a[href="#planogram"]', 		type:'H', 	lookupKey:'webp.html'}); 
    HTB.push({key:'a[href="#about-us"]',		type:'', 	lookupKey:''}); 
    HTB.push({key:'a[href="#contact-us"]', 		type:'', 	lookupKey:''}); 
    HTB.push({key:'a[href="#categories"]', 		type:'H', 	lookupKey:''}); 
    HTB.push({key:'a[href="#visit-store"]', 	type:'H', 	lookupKey:''}); 
    HTB.push({key:'a[href="#connect-qr"]', 		type:'H', 	lookupKey:'connect.html'}); 
    HTB.push({key:'a[href="#follow"]', 			type:'H', 	lookupKey:'follow.html'}); 

	HTB.forEach(P=>{
		if(P){
			try{
				let KEY = P.key;
				KEY = KEY.replace('a[href=','');
				KEY = KEY.substring(1,KEY.length-2);
				let newObj = { ...P, key: KEY}; // Copy Karke Ek Value Badal Ke Naya Banana
				default_HashP.push(newObj);
			} catch(e){console.error(e);}
		}
	});

	console.log('default_HashP = ', default_HashP);
}


/*

	way-implement: document.addEventListener("click", function (event) {open_HashLinks_V2(event);});
*/
function open_HashLinks_V2(event){
	console.log(' -- open_HashLinks_V2() called...');
	console.log(' -- event', event);
	
	let link = null; // target found link
	default_HashTagBindings.forEach(P=>{
		if(link===null && P){
			 if (link = event.target.closest(P.key)){
				 if(P.type === 'H'){
					link = findInPList(default_htmls, 'name', P.key, 'link');
				 }else if(P.type === 'L'){
					link = findInPList(default_links, 'name', P.key, 'link');
				 }
			 }
		}
	});
	
  if(link) {openPage(link); return;}
	console.log('no action found for = ', event.srcElement);

    //alert(event.target);
    // यदि आप डिफ़ॉल्ट जंप रोककर खुद स्क्रिप्ट से हैंडल करना चाहते हैं:
    //event.preventDefault();
}




function findP(PList, KEY, VALUE){
	let OUT;
	PList.forEach(P=>{ if(P && !OUT && VALUE===P[KEY]) OUT = P;});
	return OUT;
}

function findInPList(PList, KEY, VALUE, RET_KEY){
  let P = findP(PList, KEY, VALUE);
	return P?P[RET_KEY]:null;
}

function getHtmlFilePath(name){
  let P = findP(default_htmls,'name',name);
	return P?P['link']:null;
}

function openPage(link){
//		window.location.href = "https://example.com"; // open in same tab...
//		window.open("https://example.com", "_blank"); // open in new tab
    window.location.href = link;
}

function open_HashLinks(event){
  // चेक करें कि क्लिक किया गया एलिमेंट या उसका पैरेंट '#vegetablestore' लिंक है या नहीं
  let link = event.target.closest('a[href="#visit-store"]'); 
  if (link) {openPage(''); return; }
    
    const A = 'https://nkg26.github.io/NE/';
    
    if (link = event.target.closest('a[href="#show-wm"]'))      openPage(A + 'wm.html'); 
    if (link = event.target.closest('a[href="#show-ka"]'))      openPage(A + 'ka.html'); 
    if (link = event.target.closest('a[href="#show-ref"]'))     openPage(A + 'ref.html');
    if (link = event.target.closest('a[href="#show-ac"]'))      openPage(A + 'ac.html'); 
    if (link = event.target.closest('a[href="#show-finance"]')) openPage(A + 'res/html/finance.html'); 
    if (link = event.target.closest('a[href="#webp"]'))         openPage('https://nkg26.github.io/ifb/webp.html'); 
    if (link = event.target.closest('a[href="#about-us"]'))     openPage('#'); 
    if (link = event.target.closest('a[href="#contact-us"]'))   openPage('#'); 
    if (link = event.target.closest('a[href="#planogram"]'))    openPage('#'); 
    if (link = event.target.closest('a[href="#categories"]'))   openPage('#'); 
    if (link = event.target.closest('a[href="#visit-store"]'))  openPage('#'); 


    if (link = event.target.closest('a[href="#whatsapp"]'))          openPage('https://wa.me/917056715458?text=Hello%20Nitin%20Enterprises.'); 
    if (link = event.target.closest('a[href="#whatsapp-offer"]'))    openPage('https://wa.me/917056715458?text=Hello%20Nitin%20Enterprises,%20I%20want%20to%20know%20store%20offers.'); 
    if (link = event.target.closest('a[href="#google-map"]'))        openPage('https://www.google.com/maps?q=Nitin+Enterprises+Dadri+Road+Badhra+127308'); 
    

    if(!link) return;
  
    //alert(event.target);
    // यदि आप डिफ़ॉल्ट जंप रोककर खुद स्क्रिप्ट से हैंडल करना चाहते हैं:
    //event.preventDefault();
}


