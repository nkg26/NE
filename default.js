/* thi should be main file for js*/

const default_htmls=[];
function _addX(LIST, NAME, LINK){ LIST.push({name:NAME, link:LINK});}

{
	let root = 'https://nkg26.github.io/NE';
	let list = default_htmls;

	_addX(list, 'finance.html', root+'/res/html/finance.html'); 
	_addX(list, 'home-page', root+'/homePage/home-page.html'); 
	_addX(list, 'ifb-planogram.html', 'https://nkg26.github.io/ifb/webp.html'); 
	_addX(list, 'planogram.html', 'https://nkg26.github.io/ifb/webp.html'); 

	
	_addX(list, 'welcome-page', root+'/welcome.html'); 
	_addX(list, 'header.html', root+'/resources/header.html'); 
	_addX(list, 'footer.html', root+'/resources/footer.html'); 
	_addX(list, 'location.html', root+'/resources/location-ne.html'); 
	_addX(list, 'contact.html', root+'/resources/contact-us.html'); 
	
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




