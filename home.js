function openPage(link){
//		window.location.href = "https://example.com"; // open in same tab...
//		window.open("https://example.com", "_blank"); // open in new tab
    window.location.href = link;
}

function open_HashLinks(event){
  // चेक करें कि क्लिक किया गया एलिमेंट या उसका पैरेंट '#vegetablestore' लिंक है या नहीं
  let link = event.target.closest('a[href="#visit-store"]');
  if (link) {openPage(''); return; }
  
  if ((link = event.target.closest('a[href="#show-wm"]'))) {openPage('wm.html'); return; }
  if ((link = event.target.closest('a[href="#show-ka"]'))) {openPage('ka.html'); return; }
  if ((link = event.target.closest('a[href="#show-ref"]'))) {openPage('ref.html'); return; }
  if ((link = event.target.closest('a[href="#show-ac"]'))) {openPage('ac.html'); return; }
  if ((link = event.target.closest('a[href="#show-finance"]'))) {openPage('resources/bajaj-finanace.html'); return; }
  
  //https://nkg26.github.io/ifb/webp.html
  
  if(!link) return;
  
  //alert(event.target);
  // यदि आप डिफ़ॉल्ट जंप रोककर खुद स्क्रिप्ट से हैंडल करना चाहते हैं:
  //event.preventDefault();
  console.log("#visit-store लिंक पर क्लिक हुआ!");
}

/*
// Close mobile menu when clicking a link
      document.querySelectorAll('.nav-links a').forEach(link => {
          link.addEventListener('click', () => {
              if (window.innerWidth <= 820) {
                  navLinks.classList.remove('open');
              }
          });
      });
*/



