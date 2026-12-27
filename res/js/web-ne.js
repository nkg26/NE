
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
	let REPO_NE = 'https://nkg26.github.io/NE';
	let html_list = [
		{uid: 'follow', 			html_file: REPO_NE+'/res/html/connect.html', display_name:"Connect-QR"}, 
		{uid: 'connect', 			html_file: REPO_NE+'/res/html/connect.html', display_name:"Connect-QR"}, 
		{uid: 'connect-qr', 		html_file: REPO_NE+'/res/html/connect.html', display_name:"Connect-QR"}, 
		
		{uid: 'pay-qrs',			html_file: REPO_NE + "/resources/pvt-all-qr.html", display_name:"Payment QR"},
		{uid: 'map', 				html_file: REPO_NE + "/resources/location-ne.html", display_name:"Google Location"},
		{uid: 'contact-us', 		html_file: REPO_NE + "/resources/contact-us.html", display_name:"Contact Us"},

		{uid: 'customer-care', 		html_file: REPO_NE+'/res/html/customer-care.html', display_name:"Customer Care"}, 
		{uid: 'finance', 			html_file: REPO_NE+'/res/html/finance.html', display_name:"Finance"}, 
		{uid: 'home', 				html_file: REPO_NE, display_name:"Home"}, 
		{uid: 'home-page', 			html_file: REPO_NE+'/homePage/home-page.html', display_name:"Home"}, 
		{uid: 'welcome-page', 		html_file: REPO_NE+'/homePage/home-page.html', display_name:"Home"}, 
		{uid: 'header', 			html_file: REPO_NE+'/resources/header.html'}, 
		{uid: 'footer', 			html_file: REPO_NE+'/resources/footer.html'},
		 
		{uid: 'webp', 				html_file: 'https://nkg26.github.io/ifb/webp.html', display_name:"IFB - Planogram"}, 
		{uid: 'ifb-planogram', 		html_file: 'https://nkg26.github.io/ifb/webp.html', display_name:"IFB - Planogram"}, 
		{uid: 'planogram', 			html_file: 'https://nkg26.github.io/ifb/webp.html', display_name:"IFB - Planogram"}, 

		{uid: 'google-map', 		link: 'https://www.google.com/maps?q=Nitin+Enterprises+Dadri+Road+Badhra+127308'}, 
		
		{
			uid: 'google-map-2',
			name:"Google Location",
			description:"Find our business location",
			link:"https://www.google.com/maps/place/Nitin+Enterprises/@28.513619,75.9460312,21z/data=!4m6!3m5!1s0x3912f1f0e7ead553:0x595360ffe3a49837!8m2!3d28.5136666!4d75.9459368!16s%2Fg%2F11mzc4ccmh"
		},	
		
		{
			uid: 'instagram',
			name:"Instagram",
			description:"Follow us on Instagram",
			link:"https://www.instagram.com/nitin_enterprises_badhra"
		 },
		 {
			uid: 'youtube',
			name:"Youtube Channel",
			description:"Join our Youtube channel",
			link:"https://www.youtube.com/@nitinenterprises1"
		 },
		
		 {
			uid: 'facebook',
			name:"Facebook Page",
			description:"Join our Facebook Page",
			link:"https://www.facebook.com/61597893841085"
		 },
		
		 {
			uid: 'whatsapp-channel',
			name:"WhatsApp Channel",
			description:"Join our WhatsApp channel",
			link:"https://whatsapp.com/channel/0029VbCU0yOEAKWJbhKrAU0F"
		 },
	
		
		{uid: 'whatsapp', 			link: 'https://wa.me/917056715458?text=Hello%20Nitin%20Enterprises.'}, 
		{uid: 'whatsapp-enquire', 	link: 'https://wa.me/917056715458?text=Hello%20Nitin%20Enterprises,%20I%20would%20like%20to%20enquire%20about%20home%20appliances.'}, 
		{uid: 'whatsapp-offer', 	link: 'https://wa.me/917056715458?text=Hello%20Nitin%20Enterprises,%20I%20want%20to%20know%20store%20offers.'}, 
		{uid: 'email', 				link: 'mailto:testing@nitinenterprises.in'}, 


		{uid: 'git-ifb', 			html_file: 'https://nkg26.github.io/ifb', display_name:"Git-IFB"}, 
		{uid: 'git-ne', 			html_file: 'https://nkg26.github.io/NE',  display_name:"Git-NE"}, 
		 
		{uid: 'dealer-portal', 	link:"https://dealerportal.ifbsupport.com", display_name:"Dealer Portal IFB - 1044820"},
		{uid: 'ifb.com', 		link:"https://www.ifbappliances.com", display_name:"IFB.com"}, // IFB Official Website
		{uid: 'flipkart.com', 	link:"https://www.flipkart.com", display_name:"flipkart.com"},
		{uid: 'amazon.in', 		link:"https://www.amazon.in", display_name:"amazon.in"},
		 
		
		{uid: 'about-us'}, 
		{uid: 'categories'}, 
		{uid: 'show-wm', 		html_file: 'https://nkg26.github.io/ifb/res/html/webp_wm.html', display_name:""}, 
		{uid: 'show-ka',		html_file: 'https://nkg26.github.io/ifb/res/html/webp_ka.html', display_name:""}, 
		{uid: 'show-ref',		html_file: 'https://nkg26.github.io/ifb/res/html/webp_ref.html', display_name:""}, 
		{uid: 'show-ac',		html_file: 'https://nkg26.github.io/ifb/res/html/webp_ac.html', display_name:""}, 
	];


		 // master object me hum pura data copy krenge 
	let MASTER = default_master_links;
	 html_list.forEach(P=>{ // this is new p object...
		 if(P && P['uid']){
			 let existP = findP(MASTER, 'uid', P['uid']);
			 if(existP){
				 // update old data with new P data...
				 if(P['html_file']) 	existP['html_file']=P['html_file'];
				 if(P['link']) 			existP['link']=P['link'];
				 if(P['display_name']) 	existP['display_name']=P['display_name'];
				 
			 } else {
				 existP = {...P}; // copy
				 MASTER.push(existP);
			 }			 
		 }			 
	 });
		 
/*
	autoAddP_InList(MASTER, 'uid', 'follow', 			'html-file', REPO_NE+'/res/html/connect.html'); 
	autoAddP_InList(MASTER, 'uid', 'connect', 			'html-file', REPO_NE+'/res/html/connect.html'); 
	autoAddP_InList(MASTER, 'uid', 'connect-qr', 		'html-file', REPO_NE+'/res/html/connect.html'); 
	
	autoAddP_InList(MASTER, 'uid', 'customer-care', 	'html-file', REPO_NE+'/res/html/customer-care.html'); 
	autoAddP_InList(MASTER, 'uid', 'finance', 			'html-file', REPO_NE+'/res/html/finance.html'); 
	autoAddP_InList(MASTER, 'uid', 'home', 			'html-file', REPO_NE); 
	autoAddP_InList(MASTER, 'uid', 'home-page', 		'html-file', REPO_NE+'/homePage/home-page.html'); 
	autoAddP_InList(MASTER, 'uid', 'welcome-page', 	'html-file', REPO_NE+'/homePage/home-page.html'); 
	autoAddP_InList(MASTER, 'uid', 'webp', 			'html-file', 'https://nkg26.github.io/ifb/webp.html'); 
	
	autoAddP_InList(MASTER, 'uid', 'ifb-planogram', 	'html-file', 'https://nkg26.github.io/ifb/webp.html'); 
	autoAddP_InList(MASTER, 'uid', 'planogram', 		'html-file', 'https://nkg26.github.io/ifb/webp.html'); 
	autoAddP_InList(MASTER, 'uid', 'header', 			'html-file', REPO_NE+'/resources/header.html'); 
	autoAddP_InList(MASTER, 'uid', 'footer', 			'html-file', REPO_NE+'/resources/footer.html'); 
	
	autoAddP_InList(MASTER, 'uid', 'google-map', 		'link', 'https://www.google.com/maps?q=Nitin+Enterprises+Dadri+Road+Badhra+127308'); 
	autoAddP_InList(MASTER, 'uid', 'whatsapp', 		'link', 'https://wa.me/917056715458?text=Hello%20Nitin%20Enterprises.'); 
	autoAddP_InList(MASTER, 'uid', 'whatsapp-enquire', 'link', 'https://wa.me/917056715458?text=Hello%20Nitin%20Enterprises,%20I%20would%20like%20to%20enquire%20about%20home%20appliances.'); 
	autoAddP_InList(MASTER, 'uid', 'whatsapp-offer', 	'link', 'https://wa.me/917056715458?text=Hello%20Nitin%20Enterprises,%20I%20want%20to%20know%20store%20offers.'); 
	autoAddP_InList(MASTER, 'uid', 'email', 			'link', 'mailto:testing@nitinenterprises.in'); 
	
	autoAddP_InList(MASTER, 'uid', 'about-us', 	'', ''); 
	autoAddP_InList(MASTER, 'uid', 'categories', 	'', ''); 
	autoAddP_InList(MASTER, 'uid', 'show-wm', 		'', ''); 
	autoAddP_InList(MASTER, 'uid', 'show-ka', 		'', ''); 
	autoAddP_InList(MASTER, 'uid', 'show-ref', 	'', ''); 
	autoAddP_InList(MASTER, 'uid', 'show-ac', 		'', ''); 
*/		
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
// this used in homepage.html
function open_HashLinks_V2(event){
	openLink_V2(event, 'uid');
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
				else if(P['html_file']) finalLink = P['html_file'];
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
















function findJsonByUID(VAL){
	return findP(default_master_links, 'uid', VAL);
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


