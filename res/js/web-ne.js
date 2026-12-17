
/*
	if, P = {key:'abc', type:'sdf', lookupKey:'qwe'}
	//let copy = { ...P }; // single layer copy most comman [Sabse Aasan - Spread Operator]
	//let deepCopy = structuredClone(P); // all layeres copied..
	// let newObj = { ...P, key: 'new value...' }; // Copy Karke Ek Value Badal Ke Naya Banana

*/

/* thi should be main file for js*/

const default_master_links=[];

function _addX(LIST, NAME, LINK){ LIST.push({name:NAME, link:LINK});}

{
	let MASTER = default_master_links;

	let root = 'https://nkg26.github.io/NE';

	autoAddP_InList(MASTER, 'name', 'follow', 			'html-file', root+'/res/html/connect.html'); 
	autoAddP_InList(MASTER, 'name', 'connect', 			'html-file', root+'/res/html/connect.html'); 
	autoAddP_InList(MASTER, 'name', 'connect-qr', 		'html-file', root+'/res/html/connect.html'); 
	
	autoAddP_InList(MASTER, 'name', 'customer-care', 	'html-file', root+'/res/html/customer-care.html'); 
	autoAddP_InList(MASTER, 'name', 'finance', 			'html-file', root+'/res/html/finance.html'); 
	autoAddP_InList(MASTER, 'name', 'home', 			'html-file', root); 
	autoAddP_InList(MASTER, 'name', 'home-page', 		'html-file', root+'/homePage/home-page.html'); 
	autoAddP_InList(MASTER, 'name', 'welcome-page', 	'html-file', root+'/homePage/home-page.html'); 
	autoAddP_InList(MASTER, 'name', 'webp', 			'html-file', 'https://nkg26.github.io/ifb/webp.html'); 
	
	autoAddP_InList(MASTER, 'name', 'ifb-planogram', 	'html-file', 'https://nkg26.github.io/ifb/webp.html'); 
	autoAddP_InList(MASTER, 'name', 'planogram', 		'html-file', 'https://nkg26.github.io/ifb/webp.html'); 
	autoAddP_InList(MASTER, 'name', 'header', 			'html-file', root+'/resources/header.html'); 
	autoAddP_InList(MASTER, 'name', 'footer', 			'html-file', root+'/resources/footer.html'); 
	
	autoAddP_InList(MASTER, 'name', 'google-map', 		'link', 'https://www.google.com/maps?q=Nitin+Enterprises+Dadri+Road+Badhra+127308'); 
	autoAddP_InList(MASTER, 'name', 'whatsapp', 		'link', 'https://wa.me/917056715458?text=Hello%20Nitin%20Enterprises.'); 
	autoAddP_InList(MASTER, 'name', 'whatsapp-enquire', 'link', 'https://wa.me/917056715458?text=Hello%20Nitin%20Enterprises,%20I%20would%20like%20to%20enquire%20about%20home%20appliances.'); 
	autoAddP_InList(MASTER, 'name', 'whatsapp-offer', 	'link', 'https://wa.me/917056715458?text=Hello%20Nitin%20Enterprises,%20I%20want%20to%20know%20store%20offers.'); 
	autoAddP_InList(MASTER, 'name', 'email', 			'link', 'mailto:testing@nitinenterprises.in'); 
	
	autoAddP_InList(MASTER, 'name', 'about-us', 	'', ''); 
	autoAddP_InList(MASTER, 'name', 'categories', 	'', ''); 
	autoAddP_InList(MASTER, 'name', 'show-wm', 		'', ''); 
	autoAddP_InList(MASTER, 'name', 'show-ka', 		'', ''); 
	autoAddP_InList(MASTER, 'name', 'show-ref', 	'', ''); 
	autoAddP_InList(MASTER, 'name', 'show-ac', 		'', ''); 
		
	//console.log('MASTER = ', MASTER);
}


/*

	way-implement: document.addEventListener("click", function (event) {open_HashLinks_V2(event);});
*/
function open_HashLinks_V2_old(event){
	//console.log(' -- open_HashLinks_V2() called...');
	//console.log(' -- event', event);
	
	let link = null; // target found link
	
	default_master_links.forEach(P=>{
		if(link===null && P){
			let hashTag = `a[href="#${P.name}"]`;
		    let tagFound = event.target.closest(hashTag);
			if(tagFound){
				if(P['url']) link = P['url'];
				else if(P['link']) link = P['link'];
				else if(P['html-file']) link = P['html-file'];
				else console.log(' no any link found..', P); 
			}
		}
	});
	
	if(link) {openPage(link); return;}
	console.log('no action found for = ', event.srcElement);

    //alert(event.target);
    // यदि आप डिफ़ॉल्ट जंप रोककर खुद स्क्रिप्ट से हैंडल करना चाहते हैं:
    //event.preventDefault();
}

function open_HashLinks_V2(event){
	openLink_V2(event, 'name');
}

function openLink_V2(event, propKey='uid'){
	//console.log(' -- openLink_V2() called...');
	//console.log(' -- event = ', event);
	//console.log(' -- propKey = ', propKey);
	
	let finalLink = null; // target found link
	
	default_master_links.forEach(P=>{
		if(finalLink===null && P){
			let hashTag = `a[href="#${P[propKey]}"]`;
		    let tagFound = event.target.closest(hashTag);
			if(tagFound){
				if(P['url']) finalLink = P['url'];
				else if(P['link']) finalLink = P['link'];
				else if(P['html-file']) finalLink = P['html-file'];
				else console.log(' no any link found..', P); 
			}
		}
	});
	
	if(finalLink) {openPage(finalLink); return;}
	console.log('no action found for = ', event.srcElement);

    //alert(event.target);
    // यदि आप डिफ़ॉल्ट जंप रोककर खुद स्क्रिप्ट से हैंडल करना चाहते हैं:
    //event.preventDefault();
}


















function autoAddP_InList(PList, KEY1, VAL1, KEY2, VAL2){
	let P = findP(PList, KEY1, VAL1);
	if(!P){
		P = {}; // not exist.. create new..
		P[KEY1]=VAL1;
		PList.push(P);
	}
	P[KEY2] = VAL2;// inser new data..
	return P;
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


