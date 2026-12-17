
//const default_master_links=[];
{
	const MASTER = default_master_links;
	const REPO_NE = 'https://nkg26.github.io/NE';
	const REPO_IFB = 'https://nkg26.github.io/ifb';
	const REPO_LIB = 'https://nkg26.github.io/libs';
			
	let temp_TAB1 = [
		// tid:'01' = daily use
		{tid:'01', url:"https://dealerportal.ifbsupport.com", name:"Dealer Portal IFB - 1044820"},
		{tid:'01', url:REPO_NE + "/tmp/naveen.html", name:"CSR"},
		{tid:'01', url:REPO_IFB + "/res/ne.html", name:"ifb Repo html"},
	
		// tid:'02' = nitin ent  
		{tid:'02', url:REPO_NE, name:"Home Page - NE"},
		{tid:'02', url:REPO_NE + "/resources/pvt-all-qr.html", name:"Payment QR"},
		{tid:'02', url:REPO_NE + "/connect.html", name:"Social Connect"},
		{tid:'02', url:REPO_NE + "/resources/bajaj-finanace.html", name:"Bajaj Finance"},
		{tid:'02', url:REPO_NE + "/resources/location-ne.html", name:"Google Location"},
		{tid:'02', url:REPO_NE + "/resources/contact-us.html", name:"Contact Us"},
		{tid:'02', url:REPO_LIB + "/html/qr-gen2.html", name:"QR Gen - 2"},
	
		// tid:'03' = online links  
		{tid:'03', url:"https://www.ifbappliances.com", name:"IFB.com"},
		{tid:'03', url:"https://www.flipkart.com", name:"flipkart.com"},
		{tid:'03', url:"https://www.amazon.in", name:"amazon.in"},
		
		// tid:'04' = ifb-ne
		{tid:'04', url:REPO_IFB + "", name:"GIT-IFB"},
		{tid:'04', url:REPO_IFB + "/webp.html", name:"IFB-Planogram(webp)"},
		{tid:'04', url:REPO_IFB + "/see3.html", name:"Table View (Sheets)"},
		{tid:'04', url:REPO_IFB + "/res/sapcodes/sap.html", name:"AI SAP - 261111"},
		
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

	/* insert uid in each p and add into master list*/
	let uid=0;
	temp_TAB1.forEach(P=>{
		if(P && P['tid']){
			MASTER.push(P);
			P['display-text'] = P['name'];
			P['name'] = "uid_"+ ++uid;
		}
	});

	/* new we create ui*/
	let HEADERS = [
				{tid:'01', header_name:'Daily Use'},
				{tid:'02', header_name:'Website - Nitin Enterprises'},
				{tid:'04', header_name:'NE-IFB'},
				{tid:'03', header_name:'Online'},
				{tid:'05', header_name:'Google'}
			  ];
	var html = '';
	HEADERS.forEach(P1=>{
		if(P1 && P1.tid){
			html += '<div class="link-group">'; 
			html += '<div class="link-header">'+ P1['header_name']+ '</div>';
			html += '<div class="link-data">';
			MASTER.forEach(P2=>{
				if(P2 && P1.tid===P2.tid) html += `<a href="#${P2.name}" class="link">${P2['display-text']}</a>`;
			});
			html += '</div>'; 
			html += '</div>'; 
		}
	});

	
	showLinksHtml(html);	
}
//function open_HashLinks_V2(event){}
