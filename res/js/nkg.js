
//const default_master_links=[];
{
	let MASTER = default_master_links;
	let root = 'https://nkg26.github.io/NE';

	autoAddP_InList(MASTER, 'name', 'follow', 			'html-file', root+'/res/html/connect.html'); 
	autoAddP_InList(MASTER, 'name', 'connect', 			'html-file', root+'/res/html/connect.html'); 
	autoAddP_InList(MASTER, 'name', 'connect-qr', 		'html-file', root+'/res/html/connect.html'); 

			
let temp_TAB1 = [
	// tid:'01' = daily use
	{tid:'01', url:"https://dealerportal.ifbsupport.com", name:"Dealer Portal IFB - 1044820"},
	{tid:'01', url:"https://nkg26.github.io/NE/tmp/naveen.html", name:"CSR"},
	{tid:'01', url:"https://nkg26.github.io/ifb/res/ne.html", name:"ifb Repo html"},

	// tid:'02' = nitin ent  
	{tid:'02', url:"https://nkg26.github.io/NE", name:"Home Page - NE"},
	{tid:'02', url:"https://nkg26.github.io/NE/resources/pvt-all-qr.html", name:"Payment QR"},
	{tid:'02', url:"https://nkg26.github.io/NE/connect.html", name:"Social Connect"},
	{tid:'02', url:"https://nkg26.github.io/NE/resources/bajaj-finanace.html", name:"Bajaj Finance"},
	{tid:'02', url:"https://nkg26.github.io/NE/resources/location-ne.html", name:"Google Location"},
	{tid:'02', url:"https://nkg26.github.io/NE/resources/contact-us.html", name:"Contact Us"},
	{tid:'02', url:"https://nkg26.github.io/libs/html/qr-gen2.html", name:"QR Gen - 2"},

	// tid:'03' = online links  
	{tid:'03', url:"https://www.ifbappliances.com", name:"IFB.com"},
	{tid:'03', url:"https://www.flipkart.com", name:"flipkart.com"},
	{tid:'03', url:"https://www.amazon.in", name:"amazon.in"},
	
	// tid:'04' = ifb-ne
	{tid:'04', url:"https://nkg26.github.io/ifb", name:"GIT-IFB"},
	{tid:'04', url:"https://nkg26.github.io/ifb/webp.html", name:"IFB-Planogram(webp)"},
	{tid:'04', url:"https://nkg26.github.io/ifb/see3.html", name:"Table View (Sheets)"},
	{tid:'04', url:"https://nkg26.github.io/ifb/res/sapcodes/sap.html", name:"AI SAP - 261111"},
	
	// tid:'05' = google form/drive
	{tid:'05', url:"https://forms.gle/6dQ2ZrhGcTyeewcSA", name:"Daily G-Form 2611"},
	{tid:'05', url:"https://docs.google.com/spreadsheets/d/12eDPew8w6gOywSvrUd6RPuxP_vg7c-wRLrKHVPX5u78", name:"Google-IMG Pruchase"},
	{tid:'05', url:"https://sites.google.com/view/nkgarg", name:"G-Website - NK"},
	{tid:'05', url:"https://sites.google.com/view/nitin-enterprises", name:"G-Website- NE"},

	{
		tid_list:'01,02,03,04,05',
		names: [
			{tid:'01', display_name:'Daily Use'},
			{tid:'02', display_name:'Website - Nitin Enterprises'},
			{tid:'04', display_name:'NE-IFB'},
			{tid:'03', display_name:'Online'},
			{tid:'05', display_name:'Google'}
		  ]
	},
];
		  





	
}
//function open_HashLinks_V2(event){}
