//	window.location.href = "https://example.com"; // open in same tab...
//	window.open("https://example.com", "_blank"); // open in new tab
//	document.getElementById("reload").href = window.location.href;

  
// start point....
function start123(){
	
	  // daily use
	  let temp_TAB1 = [
		{url:"https://dealerportal.ifbsupport.com", name:"Dealer Portal IFB - 1044820", target:"_this"},
	  ];

	// nitin ent  
	  let temp_TAB2 = [
		{url:"https://nkg26.github.io/NE", name:"Home"},
		{url:"https://nkg26.github.io/NE/resources/pvt-all-qr.html", name:"Payment QR"},
		{url:"https://nkg26.github.io/NE/connect.html", name:"Social Connect"},
		{url:"https://nkg26.github.io/NE/resources/bajaj-finanace.html", name:"Bajaj Finance"},
		
		{url:"https://nkg26.github.io/NE/resources/location-ne.html", name:"Google Location"},
		{url:"https://nkg26.github.io/NE/resources/contact-us.html", name:"Contact Us"},
		{url:"https://nkg26.github.io/libs/html/qr-gen2.html", name:"QR Gen - 2", target:"_iframe"},
	//	{url:"https://www.the-qrcode-generator.com", name:"QR Code Generator", target:"_iframe"},
	  ];

	// online links
	  let temp_TAB3 = [
		{url:"https://www.ifbappliances.com", name:"IFB.com"},
		{url:"https://www.flipkart.com", name:"flipkart.com"},
		{url:"https://www.amazon.in", name:"amazon.in"},
	  ]
	  
	// ifb-ne
	  let temp_TAB4 = [
		{url:"https://nkg26.github.io/ifb", name:"NE-IFB - Home"},
		{url:"https://nkg26.github.io/ifb/webp.html", name:"IFB-Planogram(webp)", target:"_this"},
	//	{url:"https://nkg26.github.io/ifb/see.html", name:"See 1 - delete", target:"_this"},
	//	{url:"https://nkg26.github.io/ifb/see2.html", name:"IFB-Dyn See 2", target:"_this"},
		{url:"https://nkg26.github.io/ifb/see3.html", name:"Table View (Sheets)", target:"_this"},
	//	{url:"https://nkg26.github.io/ifb/res/sapcodes/tmp_ifb_table.html", name:"AI IFB Table"},
		{url:"https://nkg26.github.io/ifb/res/sapcodes/sap.html", name:"AI SAP - 261111"},
	  ];
	  
	// google form/drive
	  let temp_TAB5 = [
		{url:"https://forms.gle/6dQ2ZrhGcTyeewcSA", name:"Daily G-Form 2611"},
		{url:"https://docs.google.com/spreadsheets/d/12eDPew8w6gOywSvrUd6RPuxP_vg7c-wRLrKHVPX5u78", name:"Google-IMG Pruchase", target:"_this"},
		{url:"https://sites.google.com/view/nkgarg", name:"G-Website - nkgarg"},
		{url:"https://sites.google.com/view/nitin-enterprises", name:"G-Website- NE"},
	  ];
	  
	// oth
	  let temp_TAB99 = [
		{url:"https://nkg26.github.io/NE", name:"Customer Webpage", target:"_this"},
	//	{url:"https://nkg26.github.io/NE/testing/txtreader.html", name:"Dynamic File"},
	//	{url:"https://nkg26.github.io/NE/2K6/all-products-table.html", name:"AllProduct - Table"},
		{url:"https://nkg26.github.io/libs/html/qr-gen.html", name:"QR Code Generator - OLD", target:"_iframe"},
		{url:"https://nkg26.github.io/NE/tmp/naveen.html", name:"CSR Naveen Page", target:"_this"},
	  ];
	  
	  let temp_abc = [
		{name:'Daily Use', list:temp_TAB1},
		{name:'Website - Nitin Enterprises', list:temp_TAB2},
		{name:'NE-IFB', list:temp_TAB4},
		{name:'Online', list:temp_TAB3},
		{name:'Google', list:temp_TAB5},
		{name:'OTH', list:temp_TAB99},
		{name:' ', list:[]},
	  ];

	
	
	let TAB = getMasterPList();
	/// automation start...
	// merge all data..
	for(let i=0; i<temp_abc.length; i++){if(temp_abc[i]) TAB.push(...(temp_abc[i].list));}

	//console.log(TAB);  // print all....

	/* append uid... */
	for(let i=0; i<TAB.length; i++){if(TAB[i]) TAB[i]['uid'] = "link-id-"+i;}

	var html = '';
	for(let i=0; i<temp_abc.length; i++){
		if(temp_abc[i]) {
			let ABC = temp_abc[i];
			html += '<div class="link-group">'; 
			html += '<div class="link-header">'+ ABC.name+ '</div>';
			html += '<div class="link-data">'+ generateAllLinks(ABC.list)+ '</div>';
			html += '</div>'; 
		}
	}
	showLinksHtml(html);
}



  
  //help function
  function findP(KEY, VAL){
	let list = getMasterPList();
	for(let i=0;i<list.length;i++) if(list[i] && VAL === list[i][KEY]) return list[i];
	return null;
 }
 
  //help function
  function findP_contains(KEY, VAL){
	let list = getMasterPList();
	VAL = VAL.toLowerCase();
	for(let i=0;i<list.length;i++) if(list[i] && list[i][KEY] && list[i][KEY].toLowerCase().includes(VAL)) return list[i];
	return null;
 }
 
  //help function
  function findP_equals(KEY, VAL){
	let list = getMasterPList();
	for(let i=0;i<list.length;i++) if(list[i] && list[i][KEY] === VAL) return list[i];
	return null;
 }
 
  //help function
  function findP_equalsIgnoreCase(KEY, VAL){
	let list = getMasterPList();
	VAL = VAL.toLowerCase();
	for(let i=0;i<list.length;i++) if(list[i] && list[i][KEY] && list[i][KEY].toLowerCase() === VAL) return list[i];
	return null;
 }
 
  //help function
  function findP_ByUid(UID){
	return findP_equals('uid',UID);
 }
 
  //link click function
  function openLinkByUID(UID){
	  let p = findP_ByUid(UID);
	  if(p) openP(p);
 }
 

  

  