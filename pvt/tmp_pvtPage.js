//	window.location.href = "https://example.com"; // open in same tab...
//	window.open("https://example.com", "_blank"); // open in new tab
//	document.getElementById("reload").href = window.location.href;


let url = 'https://nkg26.github.io/NE/pvt/tmp_pvtPage_pane.html';
// file reader function...
  async function includeHtmlContentAndStart(){
		try{
			const res = await fetch(url);
			let text = await res.text();
			document.getElementById('dynamic').innerHTML = text;
			//setTimeout(start123, 2000);
			start123();
		}catch(e){
			console.log(e);
		}
	}

setTimeout(includeHtmlContentAndStart, 500);


	// start point....
	function start123(){
		showLinksHtml("no start123() defined...");
	}


	function deleteCookies(){
		try{
		  //const frame = document.querySelector("iframe");
		  const frame = document.getElementById("center-iframe");
		  frame.contentWindow.document.cookie ="userToken=; Max-Age=0; path=/";
		  console.log("cookie deleted...");
		}catch(e){	  console.log("cookie deleted error : "+e);}
	}

	function showLinksPane(){
		document.getElementById("b2").style.display='inline';
		document.getElementById("b1").style.display='none';
		document.getElementById("center-iframe").style.display='none';
		document.getElementById("main-links").style.display='block';
  }
  
	function showFramePane(){
	document.getElementById("b1").style.display='inline';
	document.getElementById("b2").style.display='none';
	document.getElementById("center-iframe").style.display='block';
	document.getElementById("main-links").style.display='none';
  }
  
	function showLinksHtml(links_html){
	document.getElementById("main-links").innerHTML = links_html;
	showLinksPane();
  }
  
   		// master open function...
	function openP(p){
		let sel = document.getElementById("cb1").checked;
		let url  = p.url;
		/* below 2 codes came from web-ne.js*/
		url = url ? url : p['link'];
		url = url ? url : p['html_file'];

		if(p['target']==='_this') sel=false;
		if(p['target']==='_iframe') sel=true;

		if(document.getElementById("cb2").checked)
		url += (url.includes("?")?";":"?")+RN_KEY;

		if(sel){
			showFramePane();
			document.getElementById("center-iframe").src=url;
		}else{
			window.location.href = url; // open in same tab...
		}
	}	

	//help function
	function generateHtmlLinkTag(P){
		var html = '';
		html += '<a class="link" href="javascript:void(0);" onclick="openLinkByUID('+"'"+P.uid+"'"+')"> '+ P.name +'</a>';
		return html;
	}

	function generateAllLinks(LIST){
		  var html = '';
		  for(let i=0;i<LIST.length;i++)  html += generateHtmlLinkTag(LIST[i]);
		  return html;
	}     
	
	const RN_KEY = 'rnd='+Math.floor(Math.random()*10000);
	var UrlKeyMap;
	window.addEventListener('DOMContentLoaded', () => {UrlKeyMap = new URLSearchParams(window.location.search);});
  
    //let pvtPage =null; 
	
	//link click function
	function openLinkByUID(UID){
		let p = pvtPage.findP_ByUid(UID);
		if(p) openP(p);
	}
		
	class PVT_PAGE{
		// menu links and all...
		MASTER_TAB_LIST = [];
		
		getPList(){
			return this.MASTER_TAB_LIST;
		}

		//help function
		findP(KEY, VAL){
			let list = this.getPList();
			for(let i=0;i<list.length;i++) if(list[i] && VAL === list[i][KEY]) return list[i];
			return null;
		}

		//help function
		findP_contains(KEY, VAL){
			let list = this.getPList();
			VAL = VAL.toLowerCase();
			for(let i=0;i<list.length;i++) if(list[i] && list[i][KEY] && list[i][KEY].toLowerCase().includes(VAL)) return list[i];
			return null;
		}

		//help function
		findP_equals(KEY, VAL){
			let list = this.getPList();
			for(let i=0;i<list.length;i++) if(list[i] && list[i][KEY] === VAL) return list[i];
			return null;
		}

		//help function
		findP_equalsIgnoreCase(KEY, VAL){
			let list = this.getPList();
			VAL = VAL.toLowerCase();
			for(let i=0;i<list.length;i++) if(list[i] && list[i][KEY] && list[i][KEY].toLowerCase() === VAL) return list[i];
			return null;
		}

		//help function
		findP_ByUid(UID){
			return this.findP_equals('uid',UID);
		}


	}

  
 
  

  
